/* Acceso al panel: solo correos autorizados. El panel está cifrado; aquí no hay claves ni códigos. */
(()=>{
const U=/*USUARIOS*/[{"h": "0b5e4866907af08c02188146ae4384ddfd300630a784d6698f54f3af277b26e4", "s": "BSitZyMlM6XtHngBQ83vDA==", "i": "hqBlYfzaCNUWGJJS", "c": "g1WqUA7ygyezLAZiduxm26d/zGlRJyuw4GD/0Mumce5qGAl1rGjhVSmbB7s3HegK"}, {"h": "bbeff989f92b77356ad78dc0507a7743ab832110ebb385fc6768b81dcb4aad14", "s": "dFXe9NjgNSxPOAT4gntDSA==", "i": "Ny+0cEgzqzIENCc+", "c": "RQXQPE+UXxYjmiwKzQnFC27OXfW7ilFKolUZuVxNhFLgCYRk0a0U7pL0VQa1s7LM"}]/*FIN*/,KL='praia_acceso_v2',KP='praia_panel_k',KU='praia_panel_u',KS='praia_admin_sess',N=310000;
const E=new TextEncoder(),b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const norm=c=>String(c).trim().toLowerCase(),cod=c=>String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',E.encode(t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const kek=async(t,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:N},await crypto.subtle.importKey('raw',E.encode(t),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const abrir=async(t,w)=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(w.i)},await kek(t,un(w.s)),un(w.c)));
const cerrar=async(t,k)=>{const s=crypto.getRandomValues(new Uint8Array(16)),i=crypto.getRandomValues(new Uint8Array(12));return {s:b64(s),i:b64(i),c:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv:i},await kek(t,s),k))}};
const L=()=>{try{return JSON.parse(localStorage.getItem(KL))||{}}catch(e){return {}}},G=o=>localStorage.setItem(KL,JSON.stringify(o));
const ses=(k,u)=>{sessionStorage.setItem(KP,b64(k));sessionStorage.setItem(KU,u);sessionStorage.setItem(KS,'1')};
const id=async c=>{const h=await sha('praia|'+norm(c));return U.some(u=>u.h===h)?h:null};
const salir=()=>{try{[KP,KU,KS].forEach(k=>sessionStorage.removeItem(k))}catch(e){}};
try{localStorage.removeItem('praia_admin_auth');if(!sessionStorage.getItem(KP))sessionStorage.removeItem(KS)}catch(e){}
window.praiaAcceso={
 hay:()=>Object.keys(L()).some(h=>U.some(u=>u.h===h)),
 actual(){try{const u=sessionStorage.getItem(KU);return u&&sessionStorage.getItem(KP)?{user:u}:null}catch(e){return null}},
 async entrar(c,p){const h=await id(c);if(!h)return 'correo';const w=L()[h];if(!w)return 'activar';try{ses(await abrir(h+'|'+p,w),norm(c));return 'ok'}catch(e){return 'clave'}},
 async activar(c,x,p){const h=await id(c);if(!h)return 'correo';let k;try{k=await abrir(h+'|'+cod(x),U.find(u=>u.h===h))}catch(e){return 'codigo'}const o=L();o[h]=await cerrar(h+'|'+p,k);G(o);ses(k,norm(c));return 'ok'},
 async cambiar(p){const u=this.actual();if(!u)return;const h=await id(u.user),o=L();o[h]=await cerrar(h+'|'+p,un(sessionStorage.getItem(KP)));G(o)},
 async panel(d){const k=await crypto.subtle.importKey('raw',un(sessionStorage.getItem(KP)),'AES-GCM',false,['decrypt']);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(d.i)},k,un(d.c)))},
 salir};
})();
