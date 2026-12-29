/* Banners copiados de los "Espacios publicitarios" de Cluvi, con sus artes en artes/. */
window.PRAIA_BANNERS=[
 ['Last Night 2027 · Año Nuevo','last-night-2027',1,''],
 ['Celebra tu fiesta de fin de año con nosotros','eventos-corporativos',1,''],
 ['Promos diarias para ti','promos-diarias',1,''],
 ['Margaritas 2x1 todos los martes','margaritas-2x1',1,'Botella de Margarita'],
 ['Mojitos 2x1 todos los miércoles','mojitos-2x1',1,'Mojito'],
 ['Tropical o Watermelon Gin 2x1','gin-2x1',0,''],
 ['Jueves de pecera','jueves-de-pecera',0,''],
 ['Bacardi Mojito Fest','bacardi-mojito-fest',0,'Mojito'],
 ['Día del Padre Bacardi','dia-del-padre-bacardi',0,'Bacardi Añejo 8 Años'],
 ['Dragon Gin','dragon-gin',0,''],
 ['Afro Vibes Praia Amador','afro-vibes',0,''],
 ['Halloween 2026','halloween-2026',0,''],
 ['Halloween','halloween-2025',0,''],
 ['Oktoberfest','oktoberfest',0,''],
 ['Carnavales','carnavales',0,''],
 ['Faloforica 30 de abril','faloforica',0,'']
];
window.praiaBanners=function(find,uid){return window.PRAIA_BANNERS.map(([t,f,a,p])=>({id:uid(),titulo:t,ubic:'Inicio del menú',activo:!!a,desde:'',hasta:'',prod:p?find(p)||'':'',img:'artes/'+f+'.jpg'}))};
/* Datos de ejemplo compartidos por el panel (index.html) y el menú del cliente (cliente.html). Precios y descripciones de ejemplo. */
window.praiaSeed=function(uid){
 /* Catálogo real (catalogo.js, copiado del menú de Cluvi). Si no está, usa unos pocos productos de ejemplo. */
 const K=window.praiaCatalog;
 let cats,prods;
 if(K){
  const ck={};cats=K.cats.map(c=>{const o={id:uid(),nombre:c.nombre,tr:{en:c.en},activa:true,icono:c.icono};ck[c.k]=o.id;return o});
  prods=K.prods.map(p=>({id:uid(),nombre:p.nombre,desc:p.desc,precio:p.precio||0,opciones:p.opciones||[],cat:ck[p.cat],img:p.img||'',stock:true,dest:false,tr:{en:{nombre:p.en?.nombre||'',desc:p.en?.desc||''}}}));
 }else{
  const c=(n,en,icono)=>({id:uid(),nombre:n,tr:{en},activa:true,icono});
  cats=[c('Cócteles de la casa','House cocktails','coctel'),c('Para compartir','To share','compartir')];
  const p=(n,d,pr,ci)=>({id:uid(),nombre:n,desc:d,precio:pr,cat:cats[ci].id,img:'',stock:true,dest:false,tr:{en:{nombre:'',desc:''}}});
  prods=[p('Mojito','Ron, hierbabuena y limón.',9,0),p('Spritz','Aperol y espumante.',10,0),p('Botella de Margarita','Para compartir.',30,0),p('Picada del Mar','Pescado, camarón y calamar.',26,1),p('Picada de La Tierra','Carnes y patacones.',24,1)];
 }
 const find=n=>(prods.find(p=>p.nombre.toLowerCase()===n.toLowerCase())||prods[0]).id;
 const findS=n=>(prods.find(p=>p.nombre.toLowerCase()===n.toLowerCase())||{}).id;
 const OUT={v:1,biz:{nombre:'Praia',moneda:'USD'},
  design:{color:'#0b0b0b',acento:'#c9a24a',logo:'assets/logo-blanco.png'},logoInit:1,catalogo1:1,precios1:1,opciones1:1,banners1:1,banners2:1,ingles1:1,sucursales1:1,contactos1:1,ubic1:1,
  branches:[{id:uid(),nombre:'Praia Amador',ciudad:'Ciudad de Panamá',pais:'Panamá',direccion:'Causeway de Amador, Isla Perico',logo:'assets/logo-amador.png',wa:'https://wa.me/50764109898',telefono:'+507 6410-9898',ig:'https://www.instagram.com/praiaamador/',igu:'@praiaamador',canal:'https://whatsapp.com/channel/0029Va9W1GbEwEjsYrIbHv2j',servicios:{menu:true,reservas:false,domicilios:false,llevar:false,programado:false},activa:true},{id:uid(),nombre:'Praia Los Santos',ciudad:'Santa Ana, Los Santos',pais:'Panamá',direccion:'Playa Los Guayaberos',logo:'assets/logo-blanco.png',wa:'https://wa.me/message/RTTT6LMW65P7K1',telefono:'+507 6010-0099',ig:'https://www.instagram.com/praialossantos/',igu:'@praialossantos',canal:'',servicios:{menu:true,reservas:false,domicilios:false,llevar:false,programado:false},activa:true}],
  langs:{principal:'es',activos:{en:true,pt:false,fr:false}},
  cats,prods,
  banners:window.praiaBanners(findS,uid),
  cross:[{id:uid(),titulo:'Inicia tu experiencia con un cóctel',ubic:'Al navegar el menú',sug:find('Spritz'),activo:true}],
  promos:[{id:uid(),titulo:'Martes de margarita',tipo:'2x1',valor:'',dias:[2],desde:'12:00',hasta:'23:00',prods:[find('Botella de Margarita')],activa:true,img:'artes/promo-martes-margarita.jpg'},{id:uid(),titulo:'Miércoles 2x1 en mojito',tipo:'2x1',valor:'',dias:[3],desde:'12:00',hasta:'23:00',prods:[find('Mojito')],activa:true,img:'artes/promo-miercoles-mojito.jpg'},{id:uid(),titulo:"Juernes pa' picar",tipo:'2x1',valor:'',dias:[4],desde:'12:00',hasta:'23:00',prods:[find('Picada del Mar'),find('Picada de La Tierra')],activa:true,img:'artes/promo-juernes.jpg'}],
  coupons:[{id:uid(),codigo:'BIENVENIDA10',tipo:'Porcentaje',valor:10,desde:'',hasta:'',usosMax:100,usos:0,activo:true}],
  integ:{},trash:[]};
 window.praiaMenuLosSantos(OUT);return OUT;

};
/* Cambia los productos de ejemplo guardados en el navegador por el catálogo real, sin perder promociones, banners ni cupones. */
window.praiaMigrarCatalogo=function(S,uid){
 if(!S||S.catalogo1||!window.praiaCatalog)return false;
 const f=window.praiaSeed(uid),alias={'mojito del dragón':'mojito','garden spritz':'spritz','picada de la tierra':'picada de la tierra'};
 const oldName=Object.fromEntries((S.prods||[]).map(p=>[p.id,p.nombre.toLowerCase()]));
 const byName=n=>{n=alias[n]||n;return (f.prods.find(p=>p.nombre.toLowerCase()===n)||{}).id};
 const map=id=>byName(oldName[id]||'')||null;
 (S.promos||[]).forEach(p=>{p.prods=(p.prods||[]).map(map).filter(Boolean)});
 (S.banners||[]).forEach(b=>{if(b.prod)b.prod=map(b.prod)||''});
 (S.cross||[]).forEach(x=>{if(x.sug)x.sug=map(x.sug)||f.prods[0].id});
 S.cats=f.cats;S.prods=f.prods;S.trash=(S.trash||[]).filter(t=>t.col!=='prods'&&t.col!=='cats');S.catalogo1=1;
 return true;
};
/* Copia los precios de Cluvi a un catálogo ya guardado, solo en productos que siguen sin precio. */
window.praiaMigrarPrecios=function(S){
 if(!S||S.precios1||!window.praiaCatalog||!S.catalogo1)return false;
 const K=window.praiaCatalog,cn=Object.fromEntries(K.cats.map(c=>[c.k,c.nombre])),catName=Object.fromEntries((S.cats||[]).map(c=>[c.id,c.nombre]));
 const pr={};K.prods.forEach(p=>{if(p.precio)pr[cn[p.cat]+'|'+p.nombre]=p.precio});
 (S.prods||[]).forEach(p=>{if(!p.precio){const v=pr[catName[p.cat]+'|'+p.nombre];if(v)p.precio=v}});
 S.precios1=1;return true;
};
/* Agrega las opciones de precio (trago, botella…) del catálogo a un menú ya guardado. */
window.praiaMigrarOpciones=function(S){
 if(!S||S.opciones1||!window.praiaCatalog||!S.catalogo1)return false;
 const K=window.praiaCatalog,cn=Object.fromEntries(K.cats.map(c=>[c.k,c.nombre])),catName=Object.fromEntries((S.cats||[]).map(c=>[c.id,c.nombre]));
 const m={};K.prods.forEach(p=>{if(p.opciones)m[cn[p.cat]+'|'+p.nombre]=p});
 (S.prods||[]).forEach(p=>{const k=m[catName[p.cat]+'|'+p.nombre];if(k&&!(p.opciones||[]).length){p.opciones=k.opciones;p.precio=k.precio;p.desc=k.desc}});
 S.opciones1=1;return true;
};
/* Trae los banners y artes de Cluvi a un menú ya guardado (los banners de ejemplo se reemplazan; los creados a mano se conservan). */
window.praiaMigrarBanners=function(S,uid){
 if(!S||S.banners1)return false;
 const find=n=>((S.prods||[]).find(p=>p.nombre.toLowerCase()===n.toLowerCase())||{}).id;
 const ejemplo=['mojitos 2x1 todos los miércoles','afro vibes'];
 S.banners=window.praiaBanners(find,uid).concat((S.banners||[]).filter(b=>!ejemplo.includes((b.titulo||'').toLowerCase())));
 const art={'martes de margarita':'promo-martes-margarita','miércoles 2x1 en mojito':'promo-miercoles-mojito',"juernes pa' picar":'promo-juernes'};
 (S.promos||[]).forEach(p=>{const k=art[(p.titulo||'').toLowerCase()];if(k&&!p.img)p.img='artes/'+k+'.jpg'});
 S.banners1=1;return true;
};
/* v12: fiesta de Año Nuevo 2027 en lugar de Yellowstone; fuera los banners de ceviche y pasta. */
window.praiaMigrarBanners2=function(S,uid){
 if(!S||S.banners2)return false;
 const fuera=['ceviche-chicharron','ceviche-chicharron-2','pasta-di-mare','pasta-frutti-di-mare'].map(f=>'artes/'+f+'.jpg');
 S.banners=(S.banners||[]).filter(b=>!fuera.includes(b.img));
 const y=S.banners.find(b=>b.img==='artes/new-year-party.jpg');
 if(y){y.titulo='Last Night 2027 · Año Nuevo';y.img='artes/last-night-2027.jpg';y.activo=true}
 else S.banners.unshift({id:uid(),titulo:'Last Night 2027 · Año Nuevo',ubic:'Inicio del menú',activo:true,desde:'',hasta:'',prod:'',img:'artes/last-night-2027.jpg'});
 S.banners2=1;return true;
};
/* Llena en inglés los nombres y descripciones que estén vacíos (traducciones.js). */
window.praiaMigrarIngles=function(S){
 const E=window.praiaEN;if(!S||S.ingles1||!E)return false;
 (S.cats||[]).forEach(c=>{c.tr=c.tr||{};if(!c.tr.en&&E[c.nombre])c.tr.en=E[c.nombre]});
 (S.prods||[]).forEach(p=>{p.tr=p.tr||{};const e=p.tr.en=p.tr.en||{};if(!e.nombre&&E[p.nombre])e.nombre=E[p.nombre];if(!e.desc&&p.desc&&E[p.desc])e.desc=E[p.desc]});
 S.langs=S.langs||{principal:'es',activos:{}};S.langs.activos=S.langs.activos||{};S.langs.activos.en=true;
 S.ingles1=1;return true;
};
/* Dos sucursales con el mismo menú: agrega Praia Amador si falta. */
window.praiaMigrarSucursales=function(S,uid){
 if(!S||S.sucursales1)return false;
 S.branches=S.branches||[];
 if(!S.branches.some(b=>/amador/i.test(b.nombre)))S.branches.unshift({id:uid(),nombre:'Praia Amador',ciudad:'Ciudad de Panamá',pais:'Panamá',direccion:'Causeway de Amador, Isla Perico',logo:'assets/logo-amador.png',wa:'https://wa.me/50764109898',telefono:'+507 6410-9898',ig:'https://www.instagram.com/praiaamador/',igu:'@praiaamador',canal:'https://whatsapp.com/channel/0029Va9W1GbEwEjsYrIbHv2j',servicios:{menu:true,reservas:false,domicilios:false,llevar:false,programado:false},activa:true});
 S.sucursales1=1;return true;
};
/* Logo y contactos propios de cada sucursal. */
window.praiaMigrarContactos=function(S){
 if(!S||S.contactos1)return false;
 const A={logo:'assets/logo-amador.png',wa:'https://wa.me/50764109898',telefono:'+507 6410-9898',ig:'https://www.instagram.com/praiaamador/',igu:'@praiaamador',canal:'https://whatsapp.com/channel/0029Va9W1GbEwEjsYrIbHv2j'},L={logo:'assets/logo-blanco.png',wa:'https://wa.me/message/RTTT6LMW65P7K1',telefono:'+507 6010-0099',ig:'https://www.instagram.com/praialossantos/',igu:'@praialossantos',canal:''};
 (S.branches||[]).forEach(b=>{const d=/amador/i.test(b.nombre)?A:/santos/i.test(b.nombre)?L:null;if(d)for(const k in d)if(!b[k])b[k]=d[k]});
 S.contactos1=1;return true;
};
/* Menú temporal de Praia Los Santos: en la cocina solo estos platos (y estas opciones); el bar queda igual. */
window.PRAIA_LS_ON=['Ensalada Praia','Pop de Camarones','Alitas','Almejas','Chicharrón de La Casa','Croquetas de Platano','Sopa de Mariscos','Picada del Mar','Picada de La Tierra','Trio de Ceviches','Coctel de Camarón','Panameño','Alioli de Cilantro','Coco, Yuca Dulce','Hamburguesa Clásica','Hamburguesa Praia','Hamburguesa Insolente','Rib Eye','Filete de Pescado','Pescado Entero Frito','Deditos de Pollo','Deditos de Pescado','Flan de Coco','Arroz Blanco','Arroz con Coco','Ensalada Verde','Papas Fritas','Camote Frito','Patacones','Yuca Frita'];
window.PRAIA_LS_OPC_OFF={'Filete de Pescado':['Plancha'],'Pescado Entero Frito':['Solo']};
window.PRAIA_COCINA=['Para empezar','Ceviches','Para compartir','BBQ / Grill','Clásicos de Praia','Para los niños','Acompañamientos','Postres'];
window.praiaMenuLosSantos=function(S){
 if(!S||S.santos1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre)),others=(S.branches||[]).filter(b=>b!==ls).map(b=>b.id);
 if(!ls)return false;
 const cat=Object.fromEntries((S.cats||[]).map(c=>[c.id,c.nombre])),on=new Set(window.PRAIA_LS_ON.map(n=>n.toLowerCase()));
 (S.prods||[]).forEach(p=>{
  if(!window.PRAIA_COCINA.includes(cat[p.cat]))return;
  if(on.has(p.nombre.toLowerCase())){const off=window.PRAIA_LS_OPC_OFF[p.nombre]||[];(p.opciones||[]).forEach(o=>{if(off.includes(o.n))o.sucs=others.slice()})}
  else p.sucs=others.slice();
 });
 S.santos1=1;S.santos2=1;return true;
};
/* Ajuste: "camarones rebozados" = Pop de camarones (fuera Calamares) y acompañamientos encendidos en Los Santos. */
window.praiaMenuLosSantos2=function(S){
 if(!S||S.santos2||!S.santos1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 const others=(S.branches||[]).filter(b=>b!==ls).map(b=>b.id),cat=Object.fromEntries((S.cats||[]).map(c=>[c.id,c.nombre]));
 (S.prods||[]).forEach(p=>{if(p.nombre==='Calamares Rebozados')p.sucs=others.slice();if(cat[p.cat]==='Acompañamientos')delete p.sucs});
 S.santos2=1;return true;
};
/* Ubicación de Praia Los Santos. */
window.praiaMigrarUbic=function(S){if(!S||S.ubic1)return false;(S.branches||[]).forEach(b=>{if(/santos/i.test(b.nombre)){b.pais='Panamá';b.ciudad='Santa Ana, Los Santos';b.direccion='Playa Los Guayaberos'}});S.ubic1=1;return true};
/* Promociones y banners solo en Praia Amador; en las demás sucursales no salen. */
window.praiaPromosAmador=function(S){
 if(!S||S.promosAmador1)return false;
 const am=(S.branches||[]).filter(b=>/amador/i.test(b.nombre)).map(b=>b.id);if(!am.length)return false;
 [...(S.promos||[]),...(S.banners||[])].forEach(x=>{x.sucs=am.slice()});
 S.promosAmador1=1;return true;
};
/* Solo Praia Los Santos habilitada: Amador queda guardada pero desactivada (se reactiva en Sucursales). */
window.praiaSoloSantos=function(S){
 if(!S||S.soloSantos1)return false;
 const b=S.branches||[];if(!b.some(x=>/santos/i.test(x.nombre)))return false;
 b.forEach(x=>{x.activa=/santos/i.test(x.nombre)});
 S.soloSantos1=1;return true;
};
/* Lista de cócteles y jugos de Praia Los Santos con precios corregidos (29-dic-2026).
   Lo que no está en la lista queda apagado en Los Santos; los demás datos no cambian. */
if(window.praiaEN)Object.assign(window.praiaEN,{'Clásico':'Classic','Clásica':'Classic','Fresa':'Strawberry','Maracuyá':'Passion fruit','Coco':'Coconut','Frutos rojos':'Red berries','Limón':'Lime','Pepino':'Cucumber','Naranja':'Orange',
 'Clásica · Rocas':'Classic · Rocks','Maracuyá · Rocas':'Passion fruit · Rocks','Fresa · Rocas':'Strawberry · Rocks','Blue · Rocas':'Blue · Rocks','Clásica · Frozen':'Classic · Frozen','Maracuyá · Frozen':'Passion fruit · Frozen','Fresa · Frozen':'Strawberry · Frozen','Blue · Frozen':'Blue · Frozen'});
window.praiaBebidasSantos=function(S,uid){
 if(!S||S.bebidasLS1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 const otras=S.branches.filter(b=>b!==ls).map(b=>b.id),todas=S.branches.map(b=>b.id);
 const cid=n=>(S.cats.find(c=>c.nombre===n)||{}).id,CL='Cócteles clásicos',CA='Cócteles de la casa',SA='Bebidas sin alcohol';
 const op=(l,p)=>l.map(n=>({n,p})),J='Jugo natural',JE='Fresh juice';
 const L=[
  [CL,'Mojito',7,op(['Clásico','Fresa','Maracuyá','Coco'],7),'Clásico, fresa, maracuyá o coco.','Mojito','Classic, strawberry, passion fruit or coconut.'],
  [CL,'Moscow Mule',7],[CL,'Sangria Copa',6],[CL,'Sangria Jarra',20],[CL,'Whisky Sour',7],
  [CL,'Margarita',7,op(['Clásica · Rocas','Maracuyá · Rocas','Fresa · Rocas','Blue · Rocas','Clásica · Frozen','Maracuyá · Frozen','Fresa · Frozen','Blue · Frozen'],7),'A las rocas o frozen: clásica, maracuyá, fresa o blue.','Margarita','On the rocks or frozen: classic, passion fruit, strawberry or blue.'],
  [CL,'Piña Colada',8,0,'','Piña Colada',''],[CL,'Amapola',7,0,'','Amapola',''],
  [CL,'Gin Tonic',7,op(['Frutos rojos','Limón','Pepino','Naranja'],7),'Frutos rojos, limón, pepino o naranja.','Gin & Tonic','Red berries, lime, cucumber or orange.'],
  [SA,'Piña',3.5,0,J,'Pineapple',JE],[SA,'Melón',3.5,0,J,'Melon',JE],[SA,'Mora',3.5,0,J,'Blackberry',JE],[SA,'Fresa',3.5,0,J,'Strawberry',JE],
  [SA,'Limonada Clásica',3,0,'','Classic Lemonade',''],[SA,'Limonada de Hierbabuena',3.5,0,'Hierbabuena y limón.','Mint Lemonade','Mint and lime.'],
  [SA,'Limonada de Coco',3.5,0,'','Coconut Lemonade',''],[SA,'Limonada Praia',4]];
 const on=new Set();
 L.forEach(([c,n,p,o,d,en,ed])=>{
  let x=S.prods.find(q=>q.cat===cid(c)&&q.nombre===n);
  if(!x){x={id:uid(),nombre:n,desc:'',precio:p,cat:cid(c),img:'',stock:true,dest:false,tr:{},opciones:[],sucs:[ls.id]};S.prods.push(x)}
  else if(x.sucs&&!x.sucs.includes(ls.id))x.sucs.push(ls.id);
  x.precio=p;x.opciones=o||[];
  if(d!==undefined){x.desc=d;x.tr=x.tr||{};x.tr.en={nombre:en,desc:ed}}
  on.add(x.id)});
 const lp=S.prods.find(q=>q.nombre==='Limonada Praia');
 if(lp){const f=t=>(t||'').split(' · ').filter(s=>!/\$/.test(s)).join(' · ');lp.desc=f(lp.desc);if(lp.tr?.en)lp.tr.en.desc=f(lp.tr.en.desc)}
 const fuera=['Maracuyá','Sandia','Limonada de Jamaica','Limonada de Fresa','Limonada con Tomate de Arbol'];
 S.prods.forEach(q=>{if(on.has(q.id))return;
  if(q.cat===cid(CL)||q.cat===cid(CA)||(q.cat===cid(SA)&&fuera.includes(q.nombre)))q.sucs=(q.sucs||todas).filter(i=>i!==ls.id)});
 const mj=S.prods.find(q=>q.cat===cid(CL)&&q.nombre==='Mojito');
 (S.cross||[]).forEach(c=>{const s=S.prods.find(q=>q.id===c.sug);if(mj&&s&&s.nombre==='Spritz')c.sug=mj.id});
 S.bebidasLS1=1;return true;
};
/* Lista de comida de Praia Los Santos con precios corregidos (29-dic-2026). */
if(window.praiaEN)Object.assign(window.praiaEN,{'Pollo':'Chicken','Salmón':'Salmon','Camarón':'Shrimp'});
window.praiaComidaSantos=function(S){
 if(!S||S.comidaLS1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 const L={'Ensalada Praia':7.5,'Extra Ensaladas':[['Pollo',3],['Salmón',4],['Camarón',4]],'Calamares Rebozados':10.5,'Pop de Camarones':10.5,'Chicharrón de La Casa':9.5,'Croquetas de Platano':8.5,'Alitas':11,'Almejas':12,'Sopa de Mariscos':11,
  'Panameño':8,'Ceviche de Camarón':9.5,'Coctel de Camarón':10.5,'Alioli de Cilantro':8.5,'Trio de Ceviches':11.5,'Ceviche de Chicharron':10.5,'Coco, Yuca Dulce':10.5,
  'Hamburguesa Clásica':12,'Hamburguesa Praia':13,'Hamburguesa Insolente':13.5,'Rib Eye':23.5,'Pescado Entero Frito':[['Solo',16],['Salsa de almejas',18.5],['Salsa de marisco',18.5]],
  'Picada del Mar':40,'Picada de La Tierra':35,'Deditos de Pollo':9.5,'Deditos de Pescado':10.5,'Flan de Coco':6.5};
 const cat=Object.fromEntries(S.cats.map(c=>[c.id,c.nombre])),falta=[];
 for(const n in L){const p=S.prods.find(q=>q.nombre===n&&window.PRAIA_COCINA.includes(cat[q.cat]));if(!p){falta.push(n);continue}
  const v=L[n];if(Array.isArray(v)){p.opciones=v.map(([n,p])=>({n,p}));p.precio=v[0][1]}else{p.precio=v;p.opciones=[]}
  if(Array.isArray(p.sucs)&&!p.sucs.includes(ls.id))p.sucs.push(ls.id)}
 /* las descripciones no repiten el precio (quedaría viejo) */
 const lim=(t,n)=>(t||'').split(' · ').map(s=>/\$/.test(s)?s.replace(/\s*(precio|price)?\s*:?\s*(\$\s*[\d.,]+|[\d.,]+\s*\$)/ig,'').trim():s).filter(s=>s&&s.toLowerCase()!==(n||'').toLowerCase()).join(' · ');
 S.prods.forEach(p=>{if(/\$/.test(p.desc||''))p.desc=lim(p.desc,p.nombre);if(/\$/.test(p.tr?.en?.desc||''))p.tr.en.desc=lim(p.tr.en.desc,p.tr.en.nombre)});
 if(falta.length)console.warn('Sin encontrar:',falta.join(', '));
 S.comidaLS1=1;return true;
};
/* Filete de Pescado y acompañamientos apagados en Los Santos (pedido del usuario, 29-dic-2026). */
window.praiaApagarLS=function(S){
 if(!S||S.apagarLS1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 const todas=S.branches.map(b=>b.id),ac=(S.cats.find(c=>c.nombre==='Acompañamientos')||{}).id;
 S.prods.forEach(p=>{if(p.nombre==='Filete de Pescado'||p.cat===ac)p.sucs=(p.sucs||todas).filter(i=>i!==ls.id)});
 S.apagarLS1=1;return true;
};
/* Licores, espumantes y cervezas de Praia Los Santos con precios corregidos (29-dic-2026).
   Lo que no está en la lista queda apagado en Los Santos. Los vinos no se tocan. */
window.praiaLicoresSantos=function(S){
 if(!S||S.licoresLS1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 const T=['Trago','Botella'],U=['Unidad','Cubetazo'];
 const L={
  'Ron':[T,{'Bacardi Añejo':[5,45],'Bacardi Carta Blanca':[5,40],'Bacardi Añejo 8 Años':[7,60],'Zacapa 23':[8,90],'Santa Teresa 1796':90,'Abuelo Añejo':[5,45],'Abuelo 7':[7,70],'Seco Herrerano':[5,45]}],
  'Vodka':[T,{'Grey Goose':[7,90],'Smirnoff Vodka':[5,45]}],
  'Ginebra':[T,{'Bombay Sapphire':[6,80],'Tanqueray London Dry':[7,80],'Hendricks GIN':[8,100]}],
  'Whisky y bourbon':[T,{"Buchanan's 12 Años":[7,100],"Buchanan's 18 Años":130,'Old Parr 12 Años':[6,90],'1/2 de Old Parr':60,'Old Parr 18 Años':120,'Johnnie Walker Black':[7,100],'Jack Daniel´s':[7,80]}],
  'Tequila y mezcal':[T,{'1800 Reposado':[7,90],'1800 Anejo':[9,110],'1800 Cristalino':[10,120],'Patrón Reposado':[8,100],'Patrón Añejo':[10,120],'José Cuervo':[5,50],'Don Julio Reposado':[8,100],'Don Julio Añejo':[10,120]}],
  'Champañas y espumantes':[T,{'Moët Chandon Ice Rose':130,'Moët & Chandon Ice Impereal':120}],
  'Otros licores':[T,{}],
  'Cervezas nacionales':[U,{'Atlas Golden':[2.5,12],'Balboa':[2.5,12],'Balboa Ice':[2.5,12]}],
  'Cervezas importadas':[U,{'Michelob':[3,18],'Corona':[3.5,18],'Coronita':[2.5,12],'Budweiser':[3.5,18],'Modelo':[3.5,18],'Modelo Negra':[3.5,22],'Corona Cero (no Alcohol)':[3.5,18]}]};
 const todas=S.branches.map(b=>b.id),falta=[];
 for(const c in L){const id=(S.cats.find(x=>x.nombre===c)||{}).id,[N,M]=L[c],vis=new Set();
  S.prods.filter(p=>p.cat===id).forEach(p=>{const v=M[p.nombre];
   if(v===undefined){p.sucs=(p.sucs||todas).filter(i=>i!==ls.id);return}
   vis.add(p.nombre);
   if(Array.isArray(v)){p.opciones=v.map((x,i)=>({n:N[i],p:x}));p.precio=v[0]}else{p.opciones=[];p.precio=v;if(!p.desc){p.desc='Botella';p.tr=p.tr||{};p.tr.en=Object.assign({nombre:p.nombre},p.tr.en,{desc:'Bottle'})}}
   if(Array.isArray(p.sucs)&&!p.sucs.includes(ls.id))p.sucs.push(ls.id)});
  Object.keys(M).forEach(n=>{if(!vis.has(n))falta.push(n)})}
 if(falta.length)console.warn('Sin encontrar:',falta.join(', '));
 S.licoresLS1=1;return true;
};
/* "Agua con Gas Perrier" repetida: apagada en Los Santos (queda "Perrier"). */
window.praiaApagarPerrier=function(S){
 if(!S||S.perrierLS1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 S.prods.forEach(p=>{if(p.nombre==='Agua con Gas Perrier')p.sucs=(p.sucs||S.branches.map(b=>b.id)).filter(i=>i!==ls.id)});
 S.perrierLS1=1;return true;
};
/* Extra Ensaladas usa la misma foto de la Ensalada Praia (no dejarla en blanco). */
window.praiaFotoExtra=function(S){
 if(!S||S.fotoExtra1)return false;
 const f=n=>(S.prods||[]).find(p=>p.nombre===n),a=f('Ensalada Praia'),b=f('Extra Ensaladas');
 if(a&&a.img&&b&&!b.img)b.img=a.img;
 S.fotoExtra1=1;return true;
};
/* White Party 31-dic-2026: pop-up del menú (ubicación "Pop-up cada 5 minutos"). Se retira solo al pasar la fecha. */
if(window.praiaEN)Object.assign(window.praiaEN,{'White Party · Jueves 31 de diciembre':'White Party · Thursday, December 31','White Party · Precios y qué incluye':'White Party · Prices and what is included'});
window.praiaWhiteParty=function(S,uid){
 if(!S||S.whiteParty1)return false;
 const ls=(S.branches||[]).find(b=>/santos/i.test(b.nombre));if(!ls)return false;
 const b=(titulo,img)=>({id:uid(),titulo,ubic:'Pop-up cada 5 minutos',activo:true,desde:'',hasta:'2026-12-31',prod:'',img:'artes/'+img+'.jpg',sucs:[ls.id]});
 S.banners=[b('White Party · Jueves 31 de diciembre','white-party-2027'),b('White Party · Precios y qué incluye','white-party-2027-info'),...(S.banners||[])];
 S.whiteParty1=1;return true;
};
