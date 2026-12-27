// Deterrenti contro i curiosi. Non sono una vera sicurezza: quella sta nelle regole Firebase.
(()=>{
const via=()=>location.replace('https://www.google.com/');
if(window.top!==window.self){document.documentElement.style.display='none';return}
const campo=e=>e.target.closest&&e.target.closest('input,textarea');
['contextmenu','dragstart','selectstart','copy','cut'].forEach(t=>document.addEventListener(t,e=>{if(!campo(e))e.preventDefault()},true));
addEventListener('keydown',e=>{
  const k=(e.code||'').replace('Key',''),m=e.ctrlKey||e.metaKey;
  // Windows/Linux (Chrome, Edge, Brave, Firefox): Ctrl+Shift+I/J/C/K, F12
  // Mac (Safari, Chrome, Edge, Brave): Cmd+Opzione+I/J/C, Cmd+Opzione+U
  if(e.key==='F12'
    ||(m&&(e.shiftKey||e.altKey)&&['I','J','C','K','E'].includes(k))
    ||(m&&['U','S'].includes(k))
  ){e.preventDefault();e.stopPropagation()}
},true);
// strumenti agganciati alla finestra (il caso più comune con F12): si vede dalla differenza di dimensioni, senza bisogno di nessuna pausa
const soglia=160,differisce=()=>Math.abs(outerWidth-innerWidth)>soglia||Math.abs(outerHeight-innerHeight)>soglia;
setInterval(()=>{if(differisce())via()},400);
// strumenti in finestra separata o già aperti al caricamento: il debugger rallenta, e appena l'utente riprende si viene mandati via
setInterval(()=>{const t=performance.now();debugger;if(performance.now()-t>150)via()},1000);
})();
