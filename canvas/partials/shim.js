
const c=new Component({});const V=()=>c.renderVals();const w=[];const g=k=>V()[k];
document.querySelectorAll('.pg, .pg *').forEach(e=>[...e.attributes].forEach(a=>{const t=a.value;if(!t.includes('{{'))return;const one=t.match(/^{{(\w+)}}$/);
if(a.name==='ref'){g(one[1])(e);return}if(a.name.startsWith('on')){e.removeAttribute(a.name);e.addEventListener(a.name.slice(2),g(one[1]));return}
if(e.tagName==='SC-IF'&&a.name==='value'){w.push(()=>e.style.display=g(one[1])?'contents':'none');return}
if(a.name==='hint-placeholder-val')return;w.push(()=>e.setAttribute(a.name,t.replace(/{{(\w+)}}/g,(_,k)=>{if(!(k in V()))console.error('missing hole '+k);return g(k)})))}));
const tx=document.createTreeWalker(document.body,4);let q;while(q=tx.nextNode()){if(q.parentNode.tagName==='SCRIPT'||!q.data.includes('{{'))continue;const n=q,t=q.data;w.push(()=>n.data=t.replace(/{{(\w+)}}/g,(_,k)=>g(k)))}
const R=()=>w.forEach(f=>f());c.__r=()=>queueMicrotask(R);R();c.componentDidMount();window.C=c;