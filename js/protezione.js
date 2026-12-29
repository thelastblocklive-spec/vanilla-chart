// Deterrenti contro i curiosi. Non sono una vera sicurezza: quella sta nelle regole Firebase.
(()=>{
const via=()=>location.replace('https://www.google.com/');
// il sito non si apre dentro il riquadro di un altro sito
if(window.top!==window.self){document.documentElement.style.display='none';return}
const campo=e=>e.target.closest&&e.target.closest('input,textarea');
// tasto destro, trascinamento e copia (nei campi restano attivi)
['contextmenu','dragstart','selectstart','copy','cut'].forEach(t=>document.addEventListener(t,e=>{if(!campo(e))e.preventDefault()},true));
// F12, Ctrl/Cmd+Shift+I J C K, Cmd+Alt+I J C, Ctrl/Cmd+U e S
addEventListener('keydown',e=>{
  const k=(e.code||'').replace('Key',''),m=e.ctrlKey||e.metaKey;
  if(e.key==='F12'||(m&&(e.shiftKey||e.altKey)&&['I','J','C','K'].includes(k))||(m&&['U','S'].includes(k))){e.preventDefault();e.stopPropagation()}
},true);
// con gli strumenti aperti "debugger" mette in pausa: se passa tempo, si va su Google
setInterval(()=>{const t=performance.now();debugger;if(performance.now()-t>150)via()},1000);
})();
