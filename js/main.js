const colors=['#f2a33a','#19d3e6','#e8467c','#22c55e','#c9d4f2'];
let idx=0,ctx=null;
try{idx=+localStorage.getItem('accent')||0}catch(e){}
const root=document.documentElement;
function setAccent(i){idx=i%colors.length;root.style.setProperty('--c',colors[idx]);try{localStorage.setItem('accent',idx)}catch(e){}}
setAccent(idx);
function audio(){if(!ctx){try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx}
function click(){const a=audio();if(!a)return;const o=a.createOscillator(),g=a.createGain(),n=a.currentTime;
  o.type='square';o.frequency.setValueAtTime(900,n);o.frequency.exponentialRampToValueAtTime(120,n+.05);
  g.gain.setValueAtTime(.1,n);g.gain.exponentialRampToValueAtTime(.001,n+.06);o.connect(g);g.connect(a.destination);o.start(n);o.stop(n+.07)}
function pull(){setAccent(idx+1);click();const l=document.getElementById('lamp');
  if(l){l.classList.add('pulled');setTimeout(()=>l.classList.remove('pulled'),160)}}
document.getElementById('lamp')?.addEventListener('click',pull);
document.getElementById('bulbBtn')?.addEventListener('click',pull);
const menu=document.querySelector('.menu'),links=document.querySelector('.links');
menu?.addEventListener('click',()=>links.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');
  e.target.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const role=document.getElementById('role');
if(role){const words=['Full Stack Web Developer','HTML & CSS Craftsperson','JavaScript Problem Solver'];let w=0,c=0,del=false;
  (function t(){const s=words[w];role.textContent=s.slice(0,c);
    if(!del&&c===s.length){del=true;return setTimeout(t,1600)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(t,del?40:80)})()}
document.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count;
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){let n=0;const s=setInterval(()=>{n++;el.textContent=n+(el.dataset.suffix||'');if(n>=end)clearInterval(s)},900/end);o.disconnect()}}).observe(el)});
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.card[data-cat]').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))}));
document.getElementById('cform')?.addEventListener('submit',e=>{e.preventDefault();
  document.getElementById('ok').textContent='Thanks '+e.target.name.value+'! Your message is ready. It will be sent once a backend is connected.';e.target.reset()});
