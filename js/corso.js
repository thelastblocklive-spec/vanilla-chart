(()=>{
const lez=[...document.querySelectorAll('.lez [data-v]')];if(!lez.length)return;
const g=i=>document.getElementById(i),schermo=g('schermo');
let n=0,attivo=false; // attivo: l'utente ha già premuto play in questa visita
function mostra(i,play){
  n=i;if(play)attivo=true;
  lez.forEach((b,k)=>k===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  const t=lez[n].querySelector('span').textContent;
  g('titolo').textContent=(n+1)+'. '+t;g('prec').disabled=!n;g('succ').disabled=n===lez.length-1;
  if(attivo){
    const f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+lez[n].dataset.v+'?rel=0&playsinline=1&autoplay=1';
    f.title=t;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    schermo.replaceChildren(f);
  }else{
    const b=document.createElement('button');b.type='button';b.innerHTML='<i>▶</i>Guarda la lezione '+(n+1);b.onclick=()=>mostra(n,true);
    schermo.replaceChildren(b);
  }
}
lez.forEach((b,i)=>b.onclick=()=>mostra(i,true));
g('prec').onclick=()=>mostra(n-1,attivo);g('succ').onclick=()=>mostra(n+1,attivo);
// uscendo dalla pagina il video si ferma
addEventListener('hashchange',()=>{if(location.hash!=='#campo-base'&&attivo){attivo=false;mostra(n)}});
mostra(0);
})();
