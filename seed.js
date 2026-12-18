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
