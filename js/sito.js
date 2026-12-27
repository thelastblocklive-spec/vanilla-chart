
const $=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)'),P=$('.pn'),rig=document.getElementById('rig'),cap=document.getElementById('cap');
let v=60,h='';for(let i=0;i<32;i++){const o=v;v=Math.max(18,Math.min(165,o+Math.sin(i*1.7)*16+Math.cos(i*.6)*9+3.5));const c=v>o?'#3ddc97':'#ff6b8a',x=i*12.5+3;h+=`<path d="M${x+3} ${172-Math.max(o,v)}V${188-Math.min(o,v)}" stroke="${c}"/><rect x="${x}" y="${180-Math.max(o,v)}" width="7" height="${Math.abs(v-o)+2}" fill="${c}"/>`}
document.getElementById('k').innerHTML=h;
const C=[['La tua postazione.','Scorri per smontarla pezzo per pezzo.'],['Prima il grafico.','Impari struttura, livelli e volumi.'],['Poi il piano.','Ingresso, stop e rischio decisi prima.'],['Il diario.','Ogni operazione diventa una lezione.'],['La community.','Confronti le tue idee con altri.']];
let last=-1;
function draw(){
 if(!document.getElementById('home').classList.contains('on'))return;
 const r=document.getElementById('t1').getBoundingClientRect(),a=still.matches?0:Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),b=Math.min(1,a*2.2),step=Math.min(2,a*2.5|0); // si ferma su "Poi il piano"
 rig.style.transform=`translateY(${b*24}%) rotateX(${b*52}deg) rotateZ(${-b*32}deg) scale(${1-b*.3})`;
 P.forEach((e,i)=>{const on=!step||step===i+1;e.style.transform=`translate3d(${(i%2?1:-1)*b*7}%,${(i<2?-1:1)*b*9}%,${b*[30,100,170,240][i]+(step===i+1?70:0)}px)`;e.style.opacity=on?1:.35;e.style.transition='opacity .3s'});
 if(step!==last){last=step;cap.innerHTML=`<h3>${C[step][0]}</h3><p>${C[step][1]}</p>`}
}
let z=7;const rnd=()=>(z=z*16807%2147483647)/2147483647;
let q='';for(let n=0;n<34;n++){let y=150,d='M0 150';for(let t=1;t<=40;t++){y=Math.max(8,Math.min(292,y+(rnd()<.4?-17:10.5)));d+=`L${t*20} ${y.toFixed(0)}`}q+=`<path pathLength="1" d="${d}" stroke="${['#a855f7','#6d3ad6','#e05cc4','#4f7cff'][n%4]}" stroke-opacity=".55" stroke-width="1.5"/>`}
$('.mv svg').forEach(e=>e.innerHTML=q);
const S=$('#ea>div'),cap3=document.getElementById('cap3'),E=[
['Scegli l’ordine','Market, Limit o Ladder, per distribuire l’ingresso su più livelli.'],['Decidi il rischio','La percentuale del conto che accetti di perdere.'],['Metti lo stop','Fissi lo stop loss rispetto al prezzo di ingresso.'],['Dividi gli obiettivi','Fino a tre take profit, ognuno con la sua quota.'],['La size si calcola','Lotti e rischio in denaro, prima di entrare.'],['Apri l’operazione','Con la conferma attiva, un passaggio in più prima dell’invio.'],['Proteggiti','Limite di perdita giornaliera e SL Shield, per non allargare lo stop.']];
let prev=-1;
function draw3(){
 if(!document.getElementById('riskflow').classList.contains('on'))return;
 if(still.matches){cap3.innerHTML=E.map(e=>`<h3>${e[0]}</h3><p>${e[1]}</p>`).join('');return}
 const a=prog3(),n=Math.min(6,Math.max(0,(a*8|0)-1)),intro=a<.125,b=Math.min(1,a*8);
 document.getElementById('ea').style.transform=`rotateY(${(1-b)*-34+b*-9}deg) rotateX(${(1-b)*24+b*4}deg)`;
 S.forEach((e,i)=>{const on=i===n&&!intro;e.style.transform=intro?`translate3d(${(i%2?1:-1)*(1-b)*40}%,${(i-3)*(1-b)*22}px,${(1-b)*(i*45-90)}px)`:`translateZ(${on?70:0}px) scale(${on?1.07:1})`;e.style.opacity=on||intro?1:.35;e.style.boxShadow=on?'0 0 40px #8e2cf0':'none'});
 const k=intro?-2:n;if(k!==prev){prev=k;cap3.innerHTML=intro?'<h3>Un pannello, un solo pensiero: il rischio.</h3><p>Scorri per vedere come funziona.</p>':`<h3>${E[n][0]}</h3><p>${E[n][1]}</p>`}
}
function prog3(){const r=document.getElementById('t3').getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-innerHeight||1)))}
const fs=document.getElementById('fs'),ch=$('#chips button');let cat='Tutte';
function faq(){const q=fs.value.trim().toLowerCase();let tot=0;$('.fl section').forEach(x=>{let n=0;x.querySelectorAll('details').forEach(d=>{const ok=(cat==='Tutte'||x.dataset.g===cat)&&(x.dataset.g+' '+d.textContent).toLowerCase().includes(q);d.hidden=!ok;n+=ok});x.hidden=!n;tot+=n});document.getElementById('none').hidden=tot>0}
fs.oninput=faq;ch.forEach(b=>b.onclick=()=>{cat=b.textContent;ch.forEach(o=>o.setAttribute('aria-pressed',o===b));faq()});
function route(){const id=location.hash.slice(1),p=document.getElementById(id)?.tagName==='MAIN'?id:'home';
 $('main').forEach(m=>m.classList.toggle('on',m.id===p));
 $('nav a').forEach(a=>a.getAttribute('href')==='#'+(['campo-base','in-salita','alta-quota'].includes(p)?'corsi':p)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 scrollTo(0,0);draw()}
const I=$('#calc input'),O=document.querySelector('output');
function calc(){const[c,r,s]=I.map(i=>+i.value);O.textContent=c>0&&r>0&&s>0?'Posizione: '+(c*r/s).toLocaleString('it-IT',{maximumFractionDigits:0})+' €, rischio '+(c*r/100).toLocaleString('it-IT')+' €':'Inserisci tre valori maggiori di zero'}
I.forEach(i=>i.oninput=calc);calc();
addEventListener('hashchange',route);addEventListener('hashchange',draw3);addEventListener('scroll',draw3,{passive:true});addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);route();draw3();
