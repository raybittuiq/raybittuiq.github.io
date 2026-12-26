/* Shared by every game: saved scores, sound, and the start / result sheet. */
const TP=(()=>{'use strict';
const load=(k,d)=>{try{const v=localStorage.getItem('tp.'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}};
const save=(k,v)=>{try{localStorage.setItem('tp.'+k,JSON.stringify(v));}catch(e){}};
let ctx=null,on=load('sound',true);
let outp=null,nb=null;function make(){if(ctx)return;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){} /* lets iPhones play with the silent switch on */
 ctx=new(window.AudioContext||window.webkitAudioContext)();const l=ctx.createDynamicsCompressor();outp=ctx.createGain();outp.gain.value=2.2;outp.connect(l).connect(ctx.destination);nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
function wake(){make();if(ctx.state!=='running')ctx.resume();}
/* opening the audio system can block for a moment: do it while the menu loads, so the first tap only resumes it */
setTimeout(()=>{if(on)try{make();}catch(e){}},250);
/* phones only allow sound after a finished tap */
for(const ev of['click','touchend','keydown'])addEventListener(ev,()=>{if(on)try{wake();}catch(e){}},true);
/* noise(centre Hz, sharpness, volume, seconds): knocks, rattles, crunches */
function noise(f,q,v,d,at=0){if(!on)return;try{wake();const t=ctx.currentTime+at,s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nb;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(outp);s.start(t,Math.random()*.5);s.stop(t+d);}catch(e){}}
/* tone(from Hz, to Hz, seconds, volume, wave) */
function tone(a,b,d=.12,v=.15,type='sine',at=0){if(!on)return;try{wake();
 const t=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(outp);o.start(t);o.stop(t+d);}catch(e){}}
/* recorded sounds. clip(url, volume) plays once; loop(url, volume) keeps playing until the sound is turned off or the page is left */
const clips={};function fetchClip(u){return clips[u]=clips[u]||fetch(u).then(r=>r.arrayBuffer()).then(b=>{make();return new Promise((ok,no)=>ctx.decodeAudioData(b,ok,no));}).catch(()=>null);}
async function clip(u,v=.5,rep=false){const b=await fetchClip(u);if(!b||!on&&!rep)return;try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.loop=rep;g.gain.setValueAtTime(0,ctx.currentTime);g.gain.linearRampToValueAtTime(v,ctx.currentTime+(rep?1.5:.03));s.connect(g).connect(outp);s.start();}catch(e){}}
const loops={};const loop=(u,v)=>{if(!loops[u]){loops[u]=1;clip(u,v,true);}};
const rest=()=>{if(ctx)on&&!document.hidden?ctx.resume():ctx.suspend();};document.addEventListener('visibilitychange',rest);
const win=()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.22,.14,'triangle',i*.11)),lose=()=>[392,330,262].forEach((f,i)=>tone(f,f*.97,.25,.12,'triangle',i*.15));
function soundButton(b){const s=()=>b.textContent=on?'Sound on':'Sound off';s();b.onclick=()=>{on=!on;save('sound',on);s();rest();tone(600,800,.08);b.blur();};}
let el=null;const hide=()=>{if(el){el.remove();el=null;}};
/* sheet({title,text,groups:cfg=>[[key,label,[[value,label]],many?]],cfg,actions:[[label,fn]],note}) */
function sheet(o){hide();el=document.createElement('div');el.className='sheet';el.setAttribute('role','dialog');const box=document.createElement('div');el.append(box);
 const mk=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e;};
 const draw=()=>{box.replaceChildren(mk('h2',o.title));if(o.text)box.append(mk('p',o.text));
  for(const[k,l,opts,many]of o.groups?o.groups(o.cfg):[]){const g=mk('div','','grp'),r=mk('div','','opts');g.append(mk('b',l),r);for(const[v,t]of opts){const b=mk('button',t);b.dataset.k=k;b.dataset.v=v;b.setAttribute('aria-pressed',String(many?(v===''?!o.cfg[k].length:o.cfg[k].includes(v)):o.cfg[k]===v));b.onclick=()=>{o.cfg[k]=!many?v:v===''?[]:o.cfg[k].includes(v)?o.cfg[k].filter(x=>x!==v):[...o.cfg[k],v];tone(500,650,.05,.08);draw();const n=box.querySelector(`[data-k="${k}"][data-v="${v}"]`);if(n)n.focus({preventScroll:true});};r.append(b);}box.append(g);}
  o.actions.forEach(([l,f],i)=>{const b=mk('button',l,i?'go alt':'go');b.onclick=()=>{hide();f();};box.append(b);});
  if(o.home!==false){const a=mk('a','All games','go alt');a.href='../index.html';box.append(a);}
  if(o.note){const n=mk('div','','note');n.innerHTML=o.note;box.append(n);}};
 draw();document.body.append(el);const f=box.querySelector('.go');if(f)f.focus({preventScroll:true});}
const open=()=>!!el;
return{clip,loop,preload:fetchClip,load,save,tone,noise,win,lose,soundButton,sheet,hide,open};})();
