import {
  clamp,
  lookAt,
  multiply,
  norm,
  orthographic,
  perspective,
  smoothstep,
  srgb,
  translate,
  type Mat4,
  type Vec3,
} from './math';
import { diblow } from './machines/diblow';
import { logo } from './machines/logo';
import { oblipack } from './machines/oblipack';
import { serilin } from './machines/serilin';
import {
  FLOOR_FRAGMENT,
  FLOOR_VERTEX,
  LINE_FRAGMENT,
  LINE_VERTEX,
  SHADOW_FRAGMENT,
  SOLID_FRAGMENT,
  SOLID_VERTEX,
} from './shaders';
import type { Machine, MachineOptions } from './types';

const MACHINES = { diblow, serilin, oblipack, logo } satisfies Record<
  string,
  (options?: MachineOptions) => Machine
>;

export type ModelName = keyof typeof MACHINES;

export type RendererOptions = {
  model: ModelName;
  modelOptions?: MachineOptions;
  /** 0 = hand sketch, 1 = technical drawing, 2 = solid machine. */
  phase?: number;
  wire?: string;
  /** Pencil colour; without it the sketch uses the wire colour. */
  sketch?: string;
  /** Moves the model inside the view, -1..1. */
  shiftX?: number;
  shiftY?: number;
  zoom?: number;
  /** Below this width/height ratio the "tall" values are used. */
  tallAt?: number;
  zoomTall?: number;
  shiftYTall?: number;
  shadow?: number;
  speed?: number;
  clock?: number;
  /** Elements that follow a named point of the machine. */
  anchors?: () => Record<string, HTMLElement | null>;
};

export type MachineHandle = {
  setModel(name: ModelName, options?: MachineOptions): void;
  /** Sets the phase directly, for scroll-linked motion. */
  scrub(phase: number): void;
  camera(yaw: number, pitch: number, zoom: number): void;
  /** Fixes the machine cycle at a given second. */
  clock(seconds: number): void;
  explode(amount: number): void;
  destroy(): void;
};

type UniformValue = number | Vec3 | Mat4;
type Program = { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null> };
type Mesh = { array: WebGLVertexArrayObject; buffer: WebGLBuffer; count: number };
type LoadedPart = { motion: (t: number) => Mat4; explode: Vec3; solid: Mesh; lines: Mesh };

const SHADOW_SIZE = 2048;
const FIELD_OF_VIEW = 0.5;
/** Phase at which a model swap happens, when only the sketch is visible. */
const SWAP_PHASE = 0.3;

function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string): Program {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      console.error(gl.getShaderInfoLog(shader));
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  const uniforms: Program['uniforms'] = {};
  const total = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < total; i++) {
    const name = gl.getActiveUniform(program, i)!.name;
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
}

function createMesh(gl: WebGL2RenderingContext, data: number[], sizes: number[]): Mesh {
  const array = gl.createVertexArray();
  const buffer = gl.createBuffer();
  gl.bindVertexArray(array);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  const stride = sizes.reduce((a, b) => a + b, 0);
  let offset = 0;
  sizes.forEach((size, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride * 4, offset * 4);
    offset += size;
  });
  gl.bindVertexArray(null);
  return { array, buffer, count: data.length / stride };
}

function createShadowMap(gl: WebGL2RenderingContext) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW_SIZE, SHADOW_SIZE);
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE],
    [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL],
  ] as const) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }
  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, texture, 0);
  gl.drawBuffers([gl.NONE]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { texture, framebuffer };
}

const IDLE: MachineHandle = {
  setModel() {},
  scrub() {},
  camera() {},
  clock() {},
  explode() {},
  destroy() {},
};

/**
 * Draws a machine on a canvas: sketch, then technical drawing, then solid model.
 * With Reduce Motion nothing runs on its own: the view is redrawn only when it changes.
 */
export function mountMachine(canvas: HTMLCanvasElement, opt: RendererOptions): MachineHandle {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) {
    canvas.style.display = 'none';
    return IDLE;
  }
  const gl = context;
  const solidProgram = createProgram(gl, SOLID_VERTEX, SOLID_FRAGMENT);
  const lineProgram = createProgram(gl, LINE_VERTEX, LINE_FRAGMENT);
  const floorProgram = createProgram(gl, FLOOR_VERTEX, FLOOR_FRAGMENT);
  const shadowProgram = createProgram(gl, SOLID_VERTEX, SHADOW_FRAGMENT);
  const shadowMap = createShadowMap(gl);
  const floorMesh = createMesh(gl, [-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], [3]);

  let machine: Omit<Machine, 'parts'>;
  let parts: LoadedPart[] = [];

  function freeParts() {
    for (const part of parts) {
      for (const mesh of [part.solid, part.lines]) {
        gl.deleteVertexArray(mesh.array);
        gl.deleteBuffer(mesh.buffer);
      }
    }
  }
  function load(name: ModelName, options?: MachineOptions) {
    freeParts();
    const { parts: source, ...frame } = MACHINES[name](options);
    machine = frame;
    parts = source.map((p) => ({
      motion: p.motion,
      explode: p.explode,
      solid: createMesh(gl, p.triangles, [3, 3, 4]),
      lines: createMesh(gl, p.lines, [3, 3, 2]),
    }));
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let still = reduceMotion.matches;
  let phase = opt.phase ?? 2;
  let target = phase;
  let clock = opt.clock ?? 2;
  let fixedClock: number | null = null;
  let explode = 0;
  let userYaw = 0;
  let userPitch = 0;
  let spin = 0;
  let camera = { yaw: 0, pitch: 0, zoom: 1 };
  let drag: { x: number; y: number } | null = null;
  let queue: { name: ModelName; options?: MachineOptions; then: number } | null = null;
  let raf = 0;
  let last = 0;
  let age = 0;
  let visible = true;
  let dead = false;
  const speed = opt.speed ?? 0.75;
  const wireColor = srgb(opt.wire ?? '#1a3c72');
  const sketchColor = srgb(opt.sketch ?? opt.wire ?? '#1a3c72');
  const edgeColor = srgb('#0b0e14');
  const glowColor = srgb('#0092e0');
  load(opt.model, opt.modelOptions);

  function activate({ program, uniforms }: Program, values: Record<string, UniformValue>) {
    gl.useProgram(program);
    for (const [name, value] of Object.entries(values)) {
      const location = uniforms[name];
      if (!location) continue;
      if (typeof value === 'number') gl.uniform1f(location, value);
      else if (value.length === 16) gl.uniformMatrix4fv(location, false, value);
      else if (value.length === 4) gl.uniform4fv(location, value);
      else gl.uniform3fv(location, value);
    }
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (w && h && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function draw() {
    if (dead) return;
    resize();
    const { width, height } = canvas;
    if (!width || !height || !canvas.clientWidth) return;

    // How far the drawing and the solid have advanced from left to right.
    const [from, to] = machine.range;
    const pad = 0.35;
    const sweep = (t: number) => from - pad + (to - from + 2 * pad) * t;
    const solid = phase >= 1.999 ? 1e3 : phase <= 1 ? -1e3 : sweep(smoothstep(1, 2, phase));
    const wire = phase >= 0.999 ? 1e3 : phase <= 0.25 ? -1e3 : sweep(smoothstep(0.25, 1, phase));

    // Camera.
    const aspect = width / height;
    const tall = aspect < (opt.tallAt ?? 1);
    const floor = machine.floor ?? 0;
    const shiftX = tall ? 0 : (opt.shiftX ?? 0);
    const shiftY = tall ? (opt.shiftYTall ?? 0) : (opt.shiftY ?? 0);
    const room = tall
      ? aspect * (opt.zoomTall ?? 1.05)
      : Math.min(1, aspect * (1 - Math.abs(shiftX)) * 1.02) * (opt.zoom ?? 1);
    const radius = machine.fit * (1 + explode * 0.22);
    const distance = radius / Math.tan(FIELD_OF_VIEW / 2) / (room * camera.zoom) + radius * 0.35;
    const yaw = machine.yaw + userYaw + camera.yaw + (still ? 0 : Math.sin(age * 0.22) * 0.1);
    const pitch = clamp(machine.pitch + userPitch + camera.pitch, 0.02, 1.2);
    const center = [machine.center[0], machine.center[1] + explode * 0.25, machine.center[2]];
    const eye = [
      center[0] + distance * Math.sin(yaw) * Math.cos(pitch),
      center[1] + distance * Math.sin(pitch),
      center[2] + distance * Math.cos(yaw) * Math.cos(pitch),
    ];
    const projection = perspective(FIELD_OF_VIEW, aspect, distance * 0.2, distance * 3 + 20);
    projection[8] = -shiftX;
    projection[9] = -shiftY;
    const view = multiply(projection, lookAt(eye, center, [0, 1, 0]));

    // Light, for the shadow map.
    const direction = norm([-0.45, 0.95, 0.75]);
    const spread = machine.fit * 1.7;
    const light = multiply(
      orthographic(spread, 0.1, spread * 5),
      lookAt(
        center.map((c, i) => c + direction[i] * spread * 2.4),
        center,
        [0, 1, 0],
      ),
    );

    const poses = parts.map((p) => {
      const pose = p.motion(clock);
      if (!explode) return pose;
      const [x, y, z] = p.explode;
      return multiply(translate(x * explode, y * explode, z * explode), pose);
    });
    const drawSolids = (program: Program) =>
      parts.forEach((p, i) => {
        gl.uniformMatrix4fv(program.uniforms.uM, false, poses[i]);
        gl.bindVertexArray(p.solid.array);
        gl.drawArrays(gl.TRIANGLES, 0, p.solid.count);
      });

    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowMap.framebuffer);
    gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    if (phase > 1) {
      activate(shadowProgram, { uVP: light, uL: light, uSolid: solid });
      drawSolids(shadowProgram);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.bindTexture(gl.TEXTURE_2D, shadowMap.texture);

    // Floor: grid and shadow.
    const ink = smoothstep(0.3, 0.55, phase);
    const lineColor = sketchColor.map((c, i) => c + (wireColor[i] - c) * ink);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    activate(floorProgram, {
      uVP: view,
      uL: light,
      uG: [center[0], floor - 0.005, center[2], machine.fit * 2.4],
      uR: machine.fit * 2.4,
      uGrid: smoothstep(0.4, 0.9, phase) * (1 - 0.72 * smoothstep(1.3, 2, phase)),
      uSh: opt.shadow ?? 0.45,
      uC: wireColor,
    });
    gl.bindVertexArray(floorMesh.array);
    gl.drawArrays(gl.TRIANGLES, 0, floorMesh.count);
    gl.depthMask(true);
    gl.disable(gl.BLEND);

    if (phase > 1) {
      activate(solidProgram, {
        uVP: view,
        uL: light,
        uSolid: solid,
        uEye: eye,
        uGlow: glowColor,
        uFloor: floor,
      });
      drawSolids(solidProgram);
    }

    // Lines: technical drawing, plus three loose passes for the hand sketch.
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    const drawLines = (sketch: number, seed: number, alpha: number) => {
      activate(lineProgram, {
        uVP: view,
        uSolid: solid,
        uWire: wire,
        uC: lineColor,
        uE: edgeColor,
        uA: alpha,
        uSk: sketch,
        uSeed: seed,
        uTick: still ? 1 : Math.floor(age * 5),
      });
      parts.forEach((p, i) => {
        const pose = poses[i];
        if (Math.abs(pose[0]) + Math.abs(pose[1]) + Math.abs(pose[2]) < 0.01) return;
        gl.uniformMatrix4fv(lineProgram.uniforms.uM, false, pose);
        gl.bindVertexArray(p.lines.array);
        gl.drawArrays(gl.LINES, 0, p.lines.count);
      });
    };
    if (phase > 0.25) drawLines(0, 0, 1);
    if (phase < 1) [0.75, 0.5, 0.35].forEach((alpha, seed) => drawLines(1, seed, alpha));
    gl.depthMask(true);
    gl.bindVertexArray(null);

    placeAnchors(view);
  }

  function placeAnchors(view: Mat4) {
    if (!opt.anchors) return;
    for (const [name, el] of Object.entries(opt.anchors())) {
      if (!el) continue;
      const p = machine.anchors?.[name];
      const shown = p && phase > 1.9 && explode < 0.05;
      el.style.opacity = shown ? '1' : '0';
      if (!p) continue;
      const w = view[3] * p[0] + view[7] * p[1] + view[11] * p[2] + view[15];
      const x = (view[0] * p[0] + view[4] * p[1] + view[8] * p[2] + view[12]) / w;
      const y = (view[1] * p[0] + view[5] * p[1] + view[9] * p[2] + view[13]) / w;
      el.style.left = `${((x * 0.5 + 0.5) * 100).toFixed(2)}%`;
      el.style.top = `${((0.5 - y * 0.5) * 100).toFixed(2)}%`;
    }
  }

  function frame(now: number) {
    raf = 0;
    if (dead) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    age += dt;
    const left = target - phase;
    const step = dt * speed * (queue ? 3.2 : 1);
    phase = Math.abs(left) < 0.002 ? target : phase + Math.sign(left) * Math.min(Math.abs(left), step);
    if (queue && phase === target) {
      load(queue.name, queue.options);
      target = queue.then;
      queue = null;
    }
    clock = fixedClock ?? clock + dt * smoothstep(1, 2, phase);
    if (!drag) {
      userYaw += spin;
      spin *= 0.93;
    }
    draw();
    schedule();
  }
  function schedule() {
    if (!raf && !dead && visible && !still) raf = requestAnimationFrame(frame);
  }
  /** After a change: redraw now if nothing is animating, otherwise the next frame does it. */
  function refresh() {
    if (still) draw();
    else schedule();
  }

  function onPointerDown(e: PointerEvent) {
    drag = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  }
  function onPointerMove(e: PointerEvent) {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag = { x: e.clientX, y: e.clientY };
    userYaw -= dx * 0.006;
    spin = -dx * 0.002;
    userPitch = clamp(userPitch + dy * 0.004, -0.25, 0.7);
    if (still) draw();
  }
  function onPointerUp() {
    drag = null;
    canvas.style.cursor = 'grab';
  }
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  const intersection = new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      last = 0;
      schedule();
    },
    { rootMargin: '80px' },
  );
  intersection.observe(canvas);
  const resizeObserver = new ResizeObserver(draw);
  resizeObserver.observe(canvas);
  const onMotionPreference = () => {
    still = reduceMotion.matches;
    last = 0;
    phase = target;
    refresh();
  };
  reduceMotion.addEventListener('change', onMotionPreference);

  draw();
  schedule();

  return {
    setModel(name, options) {
      if (still) {
        load(name, options);
        draw();
        return;
      }
      queue = { name, options, then: queue ? queue.then : target };
      target = SWAP_PHASE;
      schedule();
    },
    scrub(value) {
      if (queue) {
        queue.then = value;
        return;
      }
      phase = target = value;
      refresh();
    },
    camera(yaw, pitch, zoom) {
      camera = { yaw, pitch, zoom };
      refresh();
    },
    clock(seconds) {
      fixedClock = seconds;
      clock = seconds;
      refresh();
    },
    explode(amount) {
      explode = amount;
      refresh();
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      intersection.disconnect();
      resizeObserver.disconnect();
      reduceMotion.removeEventListener('change', onMotionPreference);
      freeParts();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
