
(()=>{
// DA COMPILARE con i dati della configurazione web di Firebase
const FB_PROJECT='vanillacom',FB_KEY='AIzaSyCHA5VcWvygE4DNWh7xJ_RRGtQO0Yqlxok',VER='2026-12-26',KEY='vc_consenso';
const g=i=>document.getElementById(i),box=g('cb');
let c=null;try{c=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}};
function send(){if(!FB_PROJECT||!FB_KEY)return Promise.resolve();const x=c,S=v=>({stringValue:v}),B=v=>({booleanValue:v}),root='projects/'+FB_PROJECT+'/databases/(default)/documents';
const name=root+'/consensi/'+x.id+'-'+Date.now().toString(36);
return fetch('https://firestore.googleapis.com/v1/'+root+':commit?key='+FB_KEY,{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({writes:[{update:{name,fields:{consent_id:S(x.id),azione:S(x.azione),statistiche:B(x.statistiche),marketing:B(x.marketing),versione:S(x.versione),browser:S(navigator.userAgent.slice(0,200))}},updateTransforms:[{fieldPath:'ricevuto',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]})}).then(r=>{if(r.ok&&c===x){x.inviato=true;keep()}}).catch(()=>{})}
function activate(){document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(o=>{if(!c||!c[o.dataset.consent])return;const n=document.createElement('script');if(o.dataset.src)n.src=o.dataset.src;else n.text=o.text;o.replaceWith(n)})}
function open(detail){g('cbs').checked=!!c?.statistiche;g('cbm').checked=!!c?.marketing;g('cbp').hidden=g('cbv').hidden=!detail;g('cbc').hidden=detail;g('cbi').textContent=c?'Codice consenso: '+c.id+', del '+new Date(c.data).toLocaleDateString('it-IT'):'';box.hidden=false}
function choose(a){const revoked=c&&((c.statistiche&&!(a==='accetta'||a==='salva'&&g('cbs').checked))||(c.marketing&&!(a==='accetta'||a==='salva'&&g('cbm').checked)));
const on=id=>a==='accetta'||(a==='salva'&&g(id).checked);
c={id:c?.id||Date.now().toString(36)+Math.random().toString(36).slice(2,10),data:new Date().toISOString(),versione:VER,azione:a,statistiche:on('cbs'),marketing:on('cbm'),inviato:false};
keep();const p=send();box.hidden=true;if(revoked)Promise.race([p,new Promise(r=>setTimeout(r,2000))]).then(()=>location.reload());else activate()}
box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>choose(b.dataset.a));
g('cbx').onclick=()=>choose('chiudi');g('cbc').onclick=()=>open(true);
document.querySelectorAll('[data-cookie]').forEach(b=>b.onclick=()=>open(true));
if(!c||c.versione!==VER||Date.now()-new Date(c.data)>182*864e5){if(c){c.statistiche=c.marketing=false}open(false)}else{activate();if(!c.inviato)send()}
})();
