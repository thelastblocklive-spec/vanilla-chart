(()=>{
const g=i=>document.getElementById(i);
if(!window.firebase){console.error('Firebase non disponibile.');return}
firebase.initializeApp({apiKey:'AIzaSyCHA5VcWvygE4DNWh7xJ_RRGtQO0Yqlxok',authDomain:'vanillacom.firebaseapp.com',projectId:'vanillacom'});
const auth=firebase.auth(),db=firebase.firestore();
const corsoDoc=u=>db.doc('iscrizioni/'+u.uid+'/corsi/campo-base');
auth.languageCode='it';
const TESTI={'auth/invalid-credential':'Email o password non corrette.','auth/email-already-in-use':'Questa email è già iscritta: premi Accedi.','auth/weak-password':'Password troppo debole.','auth/too-many-requests':'Troppi tentativi: aspetta un po’ e riprova.'};

// icona profilo: presente su ogni pagina. Senza accesso porta alla pagina di login, con l'accesso apre il menu
const ic=g('nav-acc'),menu=g('menu-acc');
const apri=si=>{if(!menu)return;menu.hidden=!si;ic.setAttribute('aria-expanded',si)};
function icona(ok){if(!ic)return;ic.classList.toggle('dentro',ok);ic.title=ok?'Il tuo profilo':'Accedi';ic.setAttribute('aria-label',ic.title);apri(false);if(!ok)ic.removeAttribute('aria-expanded')}
if(ic){
  ic.onclick=e=>{if(!ic.classList.contains('dentro'))return;e.preventDefault();apri(menu.hidden)};
  g('menu-corsi')?.addEventListener('click',()=>apri(false));
  g('menu-esci')?.addEventListener('click',()=>auth.signOut().then(()=>location.reload()));
  document.addEventListener('click',e=>{if(!ic.contains(e.target)&&!menu?.contains(e.target))apri(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')apri(false)});
}

// --- pagina account.html: login, iscrizione, dati personali ---
const box=g('accesso'),f=g('f-acc'),msg=g('acc-msg');
if(box&&f){
  const errore=e=>msg.textContent=TESTI[e.code]||'Non riuscito ('+e.code+').';
  const verifica='Controlla la tua email, apri il link di conferma e poi premi Accedi.';
  let nuovo=false;
  const VER='2026-12-27',prefs=u=>db.doc('utenti/'+u.uid);
  const salva=(u,m)=>prefs(u).set({termini:true,maggiorenne:true,marketing:m,versione:VER,quando:firebase.firestore.FieldValue.serverTimestamp()});
  g('registra').onclick=()=>{nuovo=!nuovo;g('extra').hidden=!nuovo;g('reset').hidden=nuovo;msg.textContent='';
    f.password.autocomplete=nuovo?'new-password':'current-password';
    g('f-tit').textContent=nuovo?'Iscriviti gratis':'Accedi';g('entra').textContent=nuovo?'Crea account':'Accedi';
    g('registra').textContent=nuovo?'Hai già un account? Accedi':'Non hai un account? Iscriviti'};
  f.onsubmit=async e=>{
    e.preventDefault();
    if(nuovo){
      if(f.password.value!==f.password2.value){msg.textContent='Le password non coincidono.';return}
      if(!f.eta.checked||!f.termini.checked){msg.textContent='Per iscriverti spunta le due caselle obbligatorie.';return}
    }
    msg.textContent='Attendi…';g('entra').disabled=true;
    try{
      if(nuovo){const {user}=await auth.createUserWithEmailAndPassword(f.email.value,f.password.value);await salva(user,f.marketing.checked);await user.sendEmailVerification();g('registra').onclick();msg.textContent=verifica}
      else{const {user}=await auth.signInWithEmailAndPassword(f.email.value,f.password.value);
        if(user.emailVerified){msg.textContent='';f.password.value='';
          // chi aveva iniziato l'acquisto prima di accedere torna alla pagina del corso, che leggerà lei stessa il segnale
          if(sessionStorage.getItem('vc_ordine')){location.href='campo-base.html';return}
        }else{
          try{await user.sendEmailVerification();msg.textContent=verifica}
          catch(x){if(x.code!=='auth/too-many-requests')throw x;msg.textContent='Email non ancora confermata. Apri il link che ti abbiamo già inviato (guarda anche nello spam), poi premi Accedi.'}
        }}
    }catch(x){errore(x)}
    g('entra').disabled=false;
  };
  const dm=g('dati-msg'),ko=x=>dm.textContent='Non riuscito ('+x.code+').';
  g('mkt').onchange=async()=>{try{await salva(auth.currentUser,g('mkt').checked);dm.textContent='Preferenza salvata.'}catch(x){ko(x)}};
  g('scarica').onclick=async()=>{try{const u=auth.currentUser,d={email:u.email,creato:u.metadata.creationTime,ultimoAccesso:u.metadata.lastSignInTime,scelte:(await prefs(u).get()).data()||null,campoBase:(await corsoDoc(u).get()).data()||null};
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='miei-dati.json';a.click()}catch(x){ko(x)}};
  g('elimina').onclick=async()=>{const u=auth.currentUser,p=g('del-pw').value;
    if(!p){dm.textContent='Scrivi la password.';return}
    if(!confirm('Eliminare definitivamente account e corsi?'))return;
    try{await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,p));await corsoDoc(u).delete();await prefs(u).delete();await u.delete();location.reload()}catch(x){errore(x);ko(x)}};
  g('reset').onclick=async()=>{
    if(!f.email.value){msg.textContent='Scrivi prima la tua email.';return}
    try{await auth.sendPasswordResetEmail(f.email.value);msg.textContent='Se l’email è iscritta, riceverai il link per la nuova password.'}catch(x){errore(x)}
  };
  // uscendo si ricarica la pagina, così un eventuale video si ferma
  g('esci').onclick=async()=>{await auth.signOut();location.reload()};
  auth.onAuthStateChanged(async u=>{
    const ok=!!u&&u.emailVerified;
    box.hidden=ok;g('miei').hidden=g('esci').hidden=!ok;g('chi').textContent=ok?u.email:'';
    g('mio-base').hidden=true;g('vuoto').hidden=true;
    if(ok)try{
      g('mkt').checked=!!(await prefs(u).get()).data()?.marketing;
      const gia=(await corsoDoc(u).get()).exists;g('mio-base').hidden=!gia;g('vuoto').hidden=gia;
    }catch(x){ko(x)}
  });
}

// --- pagina campo-base.html: mini checkout ---
const compra=g('compra');
if(compra){
  const cm=g('compra-msg');
  function possiede(si){window.vcIscritto=si;g('offerta').hidden=si;if(!si)g('grazie').hidden=true}
  const riepilogo=si=>{g('riepilogo').hidden=!si;compra.hidden=si};
  compra.onclick=()=>{cm.textContent='';riepilogo(true)};
  g('annulla').onclick=()=>riepilogo(false);
  g('conferma').onclick=async()=>{
    const u=auth.currentUser;
    if(!u||!u.emailVerified){sessionStorage.setItem('vc_ordine','1');location.href='account.html';return}
    g('conferma').disabled=true;cm.textContent='Attendi…';
    try{await corsoDoc(u).set({quando:firebase.firestore.FieldValue.serverTimestamp()});cm.textContent='';riepilogo(false);possiede(true);g('grazie').hidden=false}catch(x){cm.textContent='Non riuscito ('+x.code+').'}
    g('conferma').disabled=false;
  };
  g('inizia').onclick=()=>{g('grazie').hidden=true;document.querySelector('.lez [data-v]')?.click();g('corso').scrollIntoView()};
  auth.onAuthStateChanged(async u=>{
    const ok=!!u&&u.emailVerified;
    possiede(false);cm.textContent='';
    if(ok)try{
      await u.getIdToken(true);
      const gia=(await corsoDoc(u).get()).exists;possiede(gia);
      // chi aveva iniziato l'acquisto prima di accedere torna al riepilogo già aperto
      if(!gia&&sessionStorage.getItem('vc_ordine')){sessionStorage.removeItem('vc_ordine');riepilogo(true)}
    }catch(x){cm.textContent='Non riesco a leggere i tuoi corsi ('+x.code+').'}
  });
}

// icona del profilo su tutte le pagine
auth.onAuthStateChanged(u=>icona(!!u&&u.emailVerified));
})();
