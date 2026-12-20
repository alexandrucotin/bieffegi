export const SOLID_VERTEX = `#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;
uniform mat4 uM,uVP,uL;out vec3 w;out vec3 N;out vec4 k;out vec4 sh;
void main(){vec4 q=uM*vec4(p,1.);w=q.xyz;N=mat3(uM)*n;k=c;sh=uL*q;gl_Position=uVP*q;}`;
export const SOLID_FRAGMENT = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 w;in vec3 N;in vec4 k;in vec4 sh;uniform vec3 uEye,uGlow;uniform float uSolid,uFloor;uniform sampler2DShadow uS;out vec4 o;
void main(){float e=uSolid-w.x-sin(w.y*9.)*.02;if(e<0.)discard;
vec3 n=normalize(N),v=normalize(uEye-w);if(dot(n,v)<0.)n=-n;vec3 l=normalize(vec3(-.45,.95,.75)),h=normalize(l+v),r=reflect(-v,n);
vec3 s=sh.xyz*.5+.5;float q=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)q+=texture(uS,vec3(s.xy+vec2(i,j)/1500.,s.z-.0022));q/=9.;
float d=max(dot(n,l),0.)*q,a=mix(.62,1.,smoothstep(uFloor,uFloor+1.1,w.y));
vec3 sky=mix(vec3(.20,.22,.26),vec3(.78,.86,.98),n.y*.5+.5);
float soft=smoothstep(.15,.45,r.y)*smoothstep(.95,.6,r.y)*smoothstep(-.6,.5,r.x*-1.+r.z*.4);
vec3 c=k.rgb*(sky*.42*a+vec3(1.,.97,.92)*d*1.12)+vec3(1.)*pow(max(dot(n,h),0.),48.)*.35*q+soft*.085+pow(1.-max(dot(n,v),0.),4.)*.14*sky+k.rgb*k.a*1.6;
c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
c=mix(c,uGlow,smoothstep(.09,0.,e)*.9);o=vec4(c,1.);}`;
export const LINE_VERTEX = `#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 d;layout(location=2) in vec2 a;
uniform mat4 uM,uVP;uniform float uSk,uTick,uSeed;out float x;out float mj;
float h(float n){return fract(sin(n*127.1)*43758.5)-.5;}
void main(){vec3 q=(uM*vec4(p,1.)).xyz;vec3 D=mat3(uM)*d;float s=a.x+uTick*7.3+uSeed*31.;
q+=uSk*(normalize(D+1e-6)*(.05+.16*(h(s)+.5))+vec3(h(s+1.),h(s+2.),h(s+3.))*.05);
x=q.x;mj=a.y;gl_Position=uVP*vec4(q,1.);gl_Position.z-=.0006*gl_Position.w;}`;
export const LINE_FRAGMENT = `#version 300 es
precision highp float;in float x;in float mj;uniform float uSolid,uWire,uSk,uA;uniform vec3 uC,uE;out vec4 o;
void main(){float al;vec3 c=uC;if(uSk>.5){if(mj<.5||x<uWire)discard;al=uA;}else{if(x>uWire)discard;bool so=x<uSolid;al=(so?.28:mix(.42,.95,mj));if(so)c=uE;al*=mix(1.,1.,uA);
if(!so)al=mix(al,1.,smoothstep(.25,0.,uWire-x));}o=vec4(c*al,al);}`;
export const FLOOR_VERTEX = `#version 300 es
layout(location=0) in vec3 p;uniform mat4 uVP,uL;uniform vec4 uG;out vec4 sh;out vec2 g;
void main(){vec4 q=vec4(p.x*uG.w+uG.x,uG.y,p.z*uG.w+uG.z,1.);g=p.xz;sh=uL*q;gl_Position=uVP*q;}`;
export const FLOOR_FRAGMENT = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec4 sh;in vec2 g;uniform sampler2DShadow uS;uniform float uGrid,uR,uSh;uniform vec3 uC;out vec4 o;
void main(){vec3 s=sh.xyz*.5+.5;float q=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)q+=texture(uS,vec3(s.xy+vec2(i,j)/620.,s.z-.002));q=1.-q/25.;
float f=smoothstep(1.,.25,length(g));vec2 u=g*uR*2.;vec2 e=abs(fract(u-.5)-.5)/fwidth(u);float gr=(1.-min(min(e.x,e.y),1.))*uGrid*f*.32;
float a=q*uSh*f;o=vec4(uC*gr,max(a,gr));}`;
export const SHADOW_FRAGMENT = `#version 300 es
precision highp float;in vec3 w;in vec3 N;in vec4 k;in vec4 sh;uniform float uSolid;void main(){if(w.x>uSolid)discard;}`;
