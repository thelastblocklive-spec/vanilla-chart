(()=>{
const lez=[...document.querySelectorAll('.lez [data-v]')];if(!lez.length)return;
const g=i=>document.getElementById(i),schermo=g('schermo');
// copertine: titolo, sottotitolo, colore, disegno (viewBox 200x200)
const T=(x,y,t,z=26)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">${t}</text>`;
const C=[
['Vivere di trading?','Aspettative prima di tutto',265,'<path d="M20 170L80 70l30 40 25-30 45 90zM80 70V35l28 10-28 10"/>'],
['Mercati e CFD','Cosa stai comprando davvero',215,'<circle cx="100" cy="100" r="75"/><ellipse cx="100" cy="100" rx="32" ry="75"/><path d="M25 100h150M38 60h124M38 140h124"/>'],
['Conflitto di interessi','Se è gratis, il prodotto sei tu',345,'<path d="M100 40v130M60 170h80M35 65l130-20M35 65l-22 50h44zM165 45l-22 50h44z"/>'],
['Long e short','Cosa succede quando apri un trade',160,'<path d="M55 170V35M25 65l30-30 30 30M145 30v135M115 135l30 30 30-30"/>'],
['Leva e lotti','Pip, margine e rischio vero',35,'<path d="M20 120l160-60M100 90l-30 70h60z"/><circle cx="38" cy="86" r="24"/><rect x="145" y="22" width="30" height="30"/>'],
['Gli ordini','Stop loss, take profit, break even',190,'<path d="M20 45h160M20 100h160M20 160h160" stroke-dasharray="10 8"/><path d="M30 135l35-35 25 25 70-80"/>'+T(160,35,'TP',20)+T(160,90,'BE',20)+T(160,185,'SL',20)],
['17 stop di fila','Il tuo scenario peggiore',0,T(100,135,'17',110)+'<path d="M30 160l140 20"/>'],
['Win rate e R:R','I numeri che decidono i lotti',130,'<circle cx="100" cy="100" r="72" opacity=".25"/><path d="M100 28a72 72 0 1 1-68 95"/>'+T(100,112,'1 : 2',36)],
['Gli strumenti','Quello che si usa ogni giorno',240,'<rect x="50" y="25" width="100" height="150" rx="14"/><rect x="66" y="43" width="68" height="30"/><path d="M70 100h8M96 100h8M122 100h8M70 126h8M96 126h8M122 126h8M70 152h8M96 152h34"/>'],
['La formula','La matematica del rischio',285,T(100,70,'capitale × %',28)+'<path d="M25 95h150"/>'+T(100,135,'stop × valore',28)+T(100,180,'= lotti',30)],
['Il backtest','La strategia alla prova del passato',175,'<path d="M45 70a65 65 0 1 1-8 45M45 30v42h42M100 65v40l28 18"/>'],
['Struttura di mercato','Le basi per leggere il prezzo',225,'<path d="M15 150l35-60 30 35 35-75 30 55 40-40"/><path d="M50 40v125M115 20v145" stroke-dasharray="4 8"/>'],
['Trend rialzista','Massimi e minimi crescenti',145,'<path d="M15 175l40-55 25 25 40-60 22 22 43-77M150 30h35v35"/>'],
['Trend ribassista','Massimi e minimi decrescenti',355,'<path d="M15 25l40 55 25-25 40 60 22-22 43 77M150 170h35v-35"/>']];
const copertina=i=>{const[t,d,h,a]=C[i];return `<span class="cov" style="--h:${h}"><small>VANILLA CHART · LEZIONE ${String(i+1).padStart(2,'0')}</small><strong>${t}</strong><em>${d}</em><svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg><i aria-hidden="true">▶</i></span>`};
let n=0,attivo=false; // attivo: l'utente ha già premuto play in questa visita
function mostra(i,play){
  n=i;attivo=!!play; // ogni lezione mostra prima la sua copertina
  lez.forEach((b,k)=>k===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  const t=lez[n].querySelector('span').textContent;
  g('titolo').textContent=(n+1)+'. '+t;g('prec').disabled=!n;g('succ').disabled=n===lez.length-1;
  if(attivo){
    const f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+lez[n].dataset.v+'?rel=0&playsinline=1&autoplay=1';
    f.title=t;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    schermo.replaceChildren(f);
  }else{
    const b=document.createElement('button');b.type='button';b.innerHTML=copertina(n);b.setAttribute('aria-label','Guarda la lezione '+(n+1)+': '+t);b.onclick=()=>{if(window.vcIscritto)return mostra(n,true);
      const d=document.createElement('div');d.style.cssText='height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:12px';d.innerHTML='<strong>Per guardare questo video devi prima acquistare il corso</strong><a class="btn" style="margin:0;padding:10px 22px" href="#offerta">Acquista a 0 €</a>';d.querySelector('a').onclick=e=>{e.preventDefault();g('offerta').scrollIntoView()};schermo.replaceChildren(d)};
    schermo.replaceChildren(b);
  }
}
lez.forEach((b,i)=>b.onclick=()=>mostra(i));
g('prec').onclick=()=>mostra(n-1);g('succ').onclick=()=>mostra(n+1);
// uscendo dalla pagina il video si ferma
addEventListener('hashchange',()=>{if(location.hash!=='#campo-base'){attivo=false;mostra(n)}});
mostra(0);
})();
