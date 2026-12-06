/* Privilegios del Congreso al Día — Vibras Positivas HM */
'use strict';
const URL_APP = 'https://privilegios-congreso-al-dia.netlify.app/';
// Los datos del robot se leen directo de GitHub (sus commits no gastan créditos de Netlify); si falla, copia local
const RAW = 'https://raw.githubusercontent.com/haroldco45/privilegios-congreso-al-dia/main/';
const TZ = 'America/Bogota';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Idioma ---------- */
const T = {
  es: {
    nav_hoy:'Hoy', nav_encuesta:'Encuesta', nav_verdad:'Verdad o mito', nav_calc:'Calculadora', nav_hacer:'Qué hacemos', nav_peticion:'Petición', actualizar:'Actualizar',
    hero_pildora:'Seguimiento ciudadano · Congreso de Colombia',
    hero_titulo:'¿Carro, chofer y gasolina pagados por todos?',
    hero_sub:'Senadores y representantes andan en camionetas blindadas arrendadas con plata pública y manejadas por escoltas del Estado. Aquí están las cifras, lo que es verdad y lo que no, y cómo exigir que cambie.',
    cont_t:'Desde que abrió esta app, el Congreso lleva gastado en camionetas',
    cont_pie:'Estimado al ritmo de 2022–2025 (más de $399.000 millones en unos tres años, cerca de ${n} por segundo). Fuente: Infobae y Cambio.',
    hero_pie:'Fotos reales del Congreso de Colombia y de las calles de Bogotá.',
    hoy_t:'Hoy', hoy_i:'Lo último sobre camionetas, escoltas, gasolina, sueldos y privilegios del Congreso. Se actualiza cada vez que usted entra y el robot trae noticias nuevas cada 30 minutos.',
    buscar_ph:'Buscar en vivo: camionetas, UNP, gasolina, escoltas…', buscar:'Buscar',
    en_t:'Encuesta: ¿usted qué dice?', en_i:'Vote y vea al instante cómo va. Un voto por celular; puede cambiarlo cuando quiera.',
    en_nota:'Encuesta ciudadana informal, no es una medición estadística. La app no guarda su nombre ni sus datos.',
    p1:'¿Los congresistas deben pagar con su sueldo su carro, su chofer y su gasolina?',
    p1_ops:['Sí, que lo paguen ellos','Solo quien tenga un riesgo comprobado por la UNP','No, que siga como está'],
    p2:'¿Qué hacemos para que se vuelva realidad?',
    p2_ops:['Enviar el derecho de petición','Exigir una resolución a la Mesa Directiva','Firmar un proyecto de ley de iniciativa popular','Votar distinto en las próximas elecciones'],
    votos:'{n} votos', voto1:'1 voto', sin_votos:'Sea el primero en votar', enc_local:'Su voto quedó en este celular; el conteo general se ve en la app publicada.',
    enc_comp:'Compartir mi voto', enc_txt:'Yo voté: «{o}». ¿Y usted? Vote aquí:',
    vm_t:'Verdad o mito', vm_i:'El post que circula dice que el Estado les paga autos, choferes y combustible. Esto es lo que se sabe en Colombia, con su fuente.',
    v_verdad:'Verdad', v_medias:'A medias', v_ojo:'Ojo', v_yano:'Ya no',
    ca_t:'Calculadora: ¿cuánto nos cuesta?', ca_i:'Mueva las barras. El arriendo de cada camioneta va de $14 a $20 millones al mes, y cada representante tiene derecho a dos.',
    ca_valor:'Arriendo mensual por camioneta', ca_cuantas:'Camionetas por congresista', ca_total:'Camionetas en total',
    r_cong:'al año por un solo congresista', r_smmlv:'salarios mínimos de 2026 alcanzaría a pagar eso cada mes', r_total:'al año por todas las camionetas', r_sueldo:'del sueldo de un congresista: eso cuestan cada mes sus camionetas',
    calc_fuente:'Arriendo: Infobae (dic. 2024). Salario mínimo 2026: $1.750.905. Sueldo de un congresista: $34,6 millones (RCN Radio).',
    pr_t:'Lo que se prometió', pr_i:'Promesas y decisiones sobre los privilegios del Congreso, quién las hizo y si se cumplieron.',
    est_curso:'En curso', est_incumplida:'Sin cumplir', est_cumplida:'Cumplida',
    ha_t:'¿Qué hacemos para que sea efectivo?', ha_i:'Estar de acuerdo no basta. Estos son caminos legales y concretos para que el cambio pase de los comentarios a la realidad.',
    li_t:'Cómo llegamos hasta aquí',
    qu_t:'¿Quién responde?', qu_i:'Las entidades que deciden sobre las camionetas y los escoltas del Congreso. A todas les llega la petición de abajo.',
    vi_t:'Videos reales', vi_i:'Reportajes y debates sobre los privilegios del Congreso. El robot busca videos nuevos cada 30 minutos.',
    pg_t:'Lo que queremos saber',
    pe_t:'Derecho de petición: que nos digan quién paga',
    pe_i:'Llene sus datos y envíe una sola petición a todas las entidades a la vez. Deben responder en 15 días hábiles, o 10 si se piden documentos (artículo 23 de la Constitución y Ley 1755 de 2015). Si una entidad no es la competente, debe pasarla a la que sí.',
    pe_nombre:'Nombre completo', pe_cc:'Cédula', pe_ciudad:'Ciudad', pe_correo:'Su correo para la respuesta', pe_tel:'Celular (opcional)', pe_soy:'Usted es',
    soy_ciud:'Ciudadano(a) contribuyente', soy_vee:'Veedor(a) ciudadano(a)', soy_com:'Comerciante o empresario(a)', soy_est:'Estudiante', soy_per:'Periodista o comunicador(a)',
    pe_dest:'Se envía a', pe_enviar:'Enviar a todas las entidades', pe_gmail:'Abrir en Gmail', pe_copiar:'Copiar texto',
    pe_nota:'La app no guarda sus datos: el correo sale desde su propia cuenta. El Senado también recibe peticiones en su formulario web. Revise los correos antes de enviar; pueden cambiar.',
    senado_web:'formulario PQRSD del Senado',
    fu_t:'Todas las noticias', ver_mas:'Ver más', fuente:'Fuente',
    pie_txt:'App ciudadana independiente. No es del Congreso, del Gobierno ni de ningún partido. Los datos vienen de medios de comunicación y entidades públicas, siempre con su fuente.',
    creditos:'Fotos: Wikimedia Commons — {c}. Fotos de noticias: de cada medio citado.',
    compartir:'Compartir por WhatsApp',
    hoy_ultimas:'Hoy no hay notas nuevas todavía. Estas son las últimas:', robot:'Robot: última búsqueda {h} (hora Colombia)',
    busc_cargando:'Buscando en vivo en los medios…', busc_ok:'{n} noticias en vivo encontradas', busc_nada:'La búsqueda en vivo no respondió. Mostramos lo que trajo el robot.',
    sin_noticias:'El robot está trayendo las primeras noticias. Toque «Actualizar» en un momento.',
    nueva:'NUEVA', hace_min:'hace {n} min', hace_h:'hace {n} h', hace_d:'hace {n} d',
    sin_videos:'El robot todavía no trae videos. Se llenan solos en la próxima búsqueda.', buscar_yt:'Ver videos en YouTube',
    copiado:'Texto copiado',
    compartir_txt:'¿Carro, chofer y gasolina pagados por todos? El Congreso gastó más de $399.000 millones en camionetas en tres años. Vote la encuesta y envíe el derecho de petición:'
  },
  en: {
    nav_hoy:'Today', nav_encuesta:'Poll', nav_verdad:'Fact check', nav_calc:'Calculator', nav_hacer:'What to do', nav_peticion:'Petition', actualizar:'Refresh',
    hero_pildora:'Citizen watch · Colombian Congress',
    hero_titulo:'Car, driver and fuel paid for by everyone?',
    hero_sub:'Colombian senators and representatives ride in armored SUVs rented with public money and driven by State escorts. Here are the numbers, what is true and what is not, and how to demand change.',
    cont_t:'Since you opened this app, Congress has spent on SUVs',
    cont_pie:'Estimate at the 2022–2025 pace (over COP 399 billion in about three years, roughly COP {n} per second). Sources: Infobae and Cambio.',
    hero_pie:'Real photos of Colombia\'s Congress and the streets of Bogotá.',
    hoy_t:'Today', hoy_i:'The latest on Congress\'s SUVs, escorts, fuel, pay and perks. It refreshes every time you open the app, and the robot brings new stories every 30 minutes.',
    buscar_ph:'Live search: SUVs, UNP, fuel, escorts…', buscar:'Search',
    en_t:'Poll: what do you think?', en_i:'Vote and see the results instantly. One vote per phone; you can change it any time.',
    en_nota:'Informal citizen poll, not a statistical survey. The app does not store your name or data.',
    p1:'Should members of Congress pay for their car, driver and fuel out of their salary?',
    p1_ops:['Yes, they should pay','Only those with UNP-verified risk','No, keep it as it is'],
    p2:'What should we do to make it happen?',
    p2_ops:['Send the right of petition','Demand a resolution from the board','Sign a citizen-initiative bill','Vote differently in the next election'],
    votos:'{n} votes', voto1:'1 vote', sin_votos:'Be the first to vote', enc_local:'Your vote was saved on this phone; the overall count shows on the published app.',
    enc_comp:'Share my vote', enc_txt:'I voted: "{o}". What about you? Vote here:',
    vm_t:'Fact check', vm_i:'The viral post says the State pays for their cars, drivers and fuel. This is what is known in Colombia, with sources.',
    v_verdad:'True', v_medias:'Half true', v_ojo:'Careful', v_yano:'Not anymore',
    ca_t:'Calculator: how much does it cost us?', ca_i:'Move the sliders. Each SUV rents for COP 14–20 million a month, and each House member is entitled to two.',
    ca_valor:'Monthly rent per SUV', ca_cuantas:'SUVs per member', ca_total:'Total SUVs',
    r_cong:'a year for a single member of Congress', r_smmlv:'2026 minimum wages that would pay every month', r_total:'a year for all the SUVs', r_sueldo:'of a lawmaker\'s salary: what their SUVs cost every month',
    calc_fuente:'Rent: Infobae (Dec 2024). 2026 minimum wage: COP 1,750,905. Lawmaker pay: COP 34.6 million (RCN Radio).',
    pr_t:'What was promised', pr_i:'Promises and decisions on Congress\'s perks, who made them and whether they were kept.',
    est_curso:'In progress', est_incumplida:'Not kept', est_cumplida:'Kept',
    ha_t:'What do we do to make it work?', ha_i:'Agreeing is not enough. These are concrete, legal ways to move change from the comments section to reality.',
    li_t:'How we got here',
    qu_t:'Who answers?', qu_i:'The bodies that decide on Congress\'s SUVs and escorts. All of them get the petition below.',
    vi_t:'Real videos', vi_i:'Reports and debates on Congress\'s perks. The robot looks for new videos every 30 minutes.',
    pg_t:'What we want to know',
    pe_t:'Right of petition: tell us who pays',
    pe_i:'Fill in your details and send one petition to every agency at once. They must answer within 15 business days, or 10 for documents (Article 23 of the Constitution, Law 1755 of 2015). If an agency is not competent, it must forward it.',
    pe_nombre:'Full name', pe_cc:'ID number (cédula)', pe_ciudad:'City', pe_correo:'Your email for the reply', pe_tel:'Mobile (optional)', pe_soy:'You are',
    soy_ciud:'A taxpaying citizen', soy_vee:'A citizen watchdog', soy_com:'A merchant or business owner', soy_est:'A student', soy_per:'A journalist or communicator',
    pe_dest:'Sent to', pe_enviar:'Send to all agencies', pe_gmail:'Open in Gmail', pe_copiar:'Copy text',
    pe_nota:'The app does not store your data: the email goes out from your own account. The Senate also takes petitions on its web form. Check the addresses before sending; they may change. The petition itself is in Spanish, as Colombian agencies require.',
    senado_web:'Senate petitions form',
    fu_t:'All news', ver_mas:'Show more', fuente:'Source',
    pie_txt:'Independent citizen app. Not affiliated with Congress, the government or any party. Data comes from news media and public agencies, always with its source.',
    creditos:'Photos: Wikimedia Commons — {c}. News photos: from each cited outlet.',
    compartir:'Share on WhatsApp',
    hoy_ultimas:'No new stories today yet. Here are the latest:', robot:'Robot: last search {h} (Colombia time)',
    busc_cargando:'Searching live across the media…', busc_ok:'{n} live stories found', busc_nada:'Live search did not respond. Showing what the robot found.',
    sin_noticias:'The robot is fetching the first stories. Tap "Refresh" in a moment.',
    nueva:'NEW', hace_min:'{n} min ago', hace_h:'{n} h ago', hace_d:'{n} d ago',
    sin_videos:'The robot has not brought videos yet. They fill in on the next search.', buscar_yt:'See videos on YouTube',
    copiado:'Text copied',
    compartir_txt:'Car, driver and fuel paid for by everyone? Colombia\'s Congress spent over COP 399 billion on SUVs in three years. Vote in the poll and send the petition:'
  }
};
let LANG = 'es';
try { LANG = localStorage.getItem('pc_lang') || 'es'; } catch {}
if (!T[LANG]) LANG = 'es';
const t = (k, v = {}) => String(T[LANG][k] ?? T.es[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const Tx = (o, es = 'es', en = 'en') => (LANG === 'en' && o[en]) ? o[en] : o[es];
const num = (n, dec = 0) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const pesos = n => '$' + num(Math.round(n));
function grande(n) { // $ 1.234 M / $ 1,2 billones
  if (n >= 1e12) return '$' + num(n / 1e12, 2) + (LANG === 'en' ? ' trillion' : ' billones');
  if (n >= 1e6) return '$' + num(n / 1e6, n >= 1e9 ? 0 : 1) + ' M';
  return pesos(n);
}

function aplicarIdioma() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- Fechas en hora de Colombia ---------- */
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const diaCO = d => fmtDia.format(new Date(d));
const hoyCO = () => diaCO(Date.now());
const loc = () => LANG === 'es' ? 'es-CO' : 'en-US';
function fechaLarga(d, conHora) {
  return new Intl.DateTimeFormat(loc(), { timeZone: TZ, day: 'numeric', month: 'short', year: conHora ? undefined : 'numeric', hour: conHora ? 'numeric' : undefined, minute: conHora ? '2-digit' : undefined }).format(new Date(d));
}
function fechaCorta(f, x = {}) {
  const o = x.solo_anio ? { year: 'numeric' } : x.solo_mes ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  return new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(new Date(f + 'T12:00:00Z'));
}
function hace(d) {
  const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000));
  if (m < 60) return t('hace_min', { n: m });
  if (m < 1440) return t('hace_h', { n: Math.round(m / 60) });
  return t('hace_d', { n: Math.round(m / 1440) });
}

/* ---------- Datos ---------- */
let D = { p: null, noticias: { items: [] }, videos: { items: [] }, creditos: [] };
let FOTOS = {};
let enVivo = [];
async function cargarJSON(ruta) {
  for (const base of [RAW, '']) {
    try {
      const r = await fetch(`${base}${ruta}?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) return { j: await r.json(), base };
    } catch {}
  }
  throw new Error(ruta);
}
async function cargarTodo() {
  const [a, n, v, c] = await Promise.allSettled(['data/privilegios.json', 'data/noticias.json', 'data/videos.json', 'img/creditos.json'].map(cargarJSON));
  if (a.status === 'fulfilled') D.p = a.value.j;
  if (n.status === 'fulfilled') D.noticias = n.value.j;
  if (v.status === 'fulfilled') D.videos = v.value.j;
  if (c.status === 'fulfilled' && Array.isArray(c.value.j)) {
    D.creditos = c.value.j;
    FOTOS = Object.fromEntries(D.creditos.map(x => [x.slot, c.value.base + x.archivo]));
  }
}
const fotosBase = () => ['capitolio', 'camioneta', 'plenaria', 'bogota', 'gasolina', 'transmilenio'].map(s => FOTOS[s]).filter(Boolean);

/* ---------- Búsqueda en vivo (Google News + Bing por proxies) ---------- */
const CONG = /congres|senad|representante|c[aá]mara|parlament|capitolio|\bunp\b|unidad nacional de protecci/i;
const TEMA = /camionet|blindad|carro|veh[ií]cul|escolt|gasolin|combustible|peaj|privilegi|salari|sueldo|prima|austeridad|vi[aá]tic|esquema|tiquete|gasto/i;
const FUERA = /m[eé]xic|per[uú]\b|chile|argentin|espa[ñn]a|ecuador|venezuel|bolivia|paraguay|uruguay|guatemala|honduras|panam[aá]|costa rica|rep[uú]blica dominicana|el salvador|nicaragua|estados unidos|ee\.? ?uu/i;
const PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
];
async function traerProxy(u) {
  for (const p of PROXIES) {
    try {
      const r = await fetch(p(u), { signal: AbortSignal.timeout(9000) });
      if (r.ok) { const txt = await r.text(); if (txt.includes('<item')) return txt; }
    } catch {}
  }
  throw new Error('proxies');
}
function parsearRSS(xml, bing) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map(it => {
    let titulo = it.querySelector('title')?.textContent?.trim() || '';
    let url = it.querySelector('link')?.textContent?.trim() || '';
    let fuente = it.querySelector('source')?.textContent?.trim() || '';
    if (bing) { try { url = new URL(url).searchParams.get('url') || url; } catch {} }
    else if (titulo.includes(' - ')) { const i = titulo.lastIndexOf(' - '); fuente = fuente || titulo.slice(i + 3); titulo = titulo.slice(0, i); }
    const f = new Date(it.querySelector('pubDate')?.textContent || Date.now());
    let foto = '';
    const media = [...it.getElementsByTagName('*')].find(e => /content|thumbnail|Image/i.test(e.localName) && (e.getAttribute('url') || /^https?:/.test(e.textContent)));
    if (media) foto = media.getAttribute('url') || media.textContent;
    if (/bing\.com\/th/.test(foto)) foto = '';
    if (!fuente) { try { fuente = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
    return { titulo, url, fuente, fecha: isNaN(f) ? new Date().toISOString() : f.toISOString(), imagen: foto, vivo: true };
  }).filter(x => x.titulo && x.url);
}
async function buscarEnVivo(q) {
  const qq = q ? (CONG.test(q) ? `${q} Colombia` : `${q} congresistas Colombia`) : 'congresistas camionetas OR escoltas OR gasolina OR privilegios Colombia';
  const g = `https://news.google.com/rss/search?q=${encodeURIComponent(qq + ' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  const b = `https://www.bing.com/news/search?q=${encodeURIComponent(qq)}&format=rss&setlang=es-CO&cc=CO&qft=sortbydate%3d%221%22`;
  const res = await Promise.allSettled([traerProxy(g).then(x => parsearRSS(x, false)), traerProxy(b).then(x => parsearRSS(x, true))]);
  const out = res.flatMap(r => r.status === 'fulfilled' ? r.value : []).filter(x => !FUERA.test(x.titulo));
  return q ? out : out.filter(x => CONG.test(x.titulo) && TEMA.test(x.titulo));
}
const claveT = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').slice(0, 80);
function mezclar(...listas) {
  const m = new Map();
  for (const l of listas) for (const it of l) {
    const k = claveT(it.titulo);
    const prev = m.get(k);
    if (!prev) m.set(k, it); else if (!prev.imagen && it.imagen) prev.imagen = it.imagen;
  }
  return [...m.values()].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
const todas = () => mezclar(enVivo, D.noticias.items || []);

/* ---------- Tarjetas ---------- */
let fotoRelleno = 0;
function tarjeta(n, grandeT) {
  const nueva = Date.now() - new Date(n.fecha) < 6 * 3600e3;
  const sello = `<span class="tj-hace ${nueva ? 'nueva' : ''}">${nueva ? t('nueva') + ' · ' : ''}${hace(n.fecha)}</span>`;
  const fb = fotosBase();
  const img = n.imagen || (fb.length ? fb[(fotoRelleno++) % fb.length] : '');
  const foto = `<div class="tj-foto ${n.imagen ? '' : 'relleno'}" ${img ? `style="background-image:url('${esc(img)}')"` : ''}>${sello}</div>`;
  return `<a class="tj rv ${grandeT ? 'grande' : ''}" href="${esc(n.url)}" target="_blank" rel="noopener">${foto}<div class="tj-cuerpo"><span class="tj-fuente">${esc(n.fuente)}</span><h3>${esc(n.titulo)}</h3></div></a>`;
}

/* ---------- Hero ---------- */
function pintarHero() {
  const deNoticias = todas().filter(n => /^https?:/.test(n.imagen || '')).slice(0, 4).map(n => n.imagen);
  const fotos = [FOTOS.capitolio, FOTOS.camioneta, ...deNoticias, ...fotosBase()].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 7);
  const cont = $('#heroFotos');
  const firma = fotos.join('|');
  if (cont.dataset.f !== firma) {
    cont.dataset.f = firma;
    cont.innerHTML = fotos.map((f, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url('${esc(f)}')"></div>`).join('');
  }
  if (!D.p) return;
  $('#marcador').innerHTML = D.p.cifras.map(c => `<div>
      <span class="m-num">${esc(c.pre || '')}<b class="cuenta" data-fin="${c.num}" data-dec="${c.dec || 0}">0</b><small>${esc(c.suf || '')}</small></span>
      <span class="m-etq">${esc(Tx(c))}</span>
      <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.fuente)}</a></div>`).join('');
  $('#contadorPie').textContent = t('cont_pie', { n: num(Math.round(D.p.gasto_anual_estimado / 31557600)) });
}
function animarCuentas() {
  document.querySelectorAll('.cuenta').forEach(el => {
    const fin = +el.dataset.fin || 0, dec = +el.dataset.dec || 0, ini = performance.now(), dur = 1800;
    const paso = ahora => {
      const p = Math.min(1, (ahora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = num(dec ? fin * e : Math.round(fin * e), dec);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
let rotador;
function rotarHero() {
  clearInterval(rotador);
  rotador = setInterval(() => {
    const fs = [...document.querySelectorAll('#heroFotos div')];
    if (fs.length < 2) return;
    const i = Math.max(0, fs.findIndex(f => f.classList.contains('on')));
    fs[i].classList.remove('on'); fs[(i + 1) % fs.length].classList.add('on');
  }, 6000);
}
const abierta = Date.now();
function contador() {
  const porSeg = (D.p?.gasto_anual_estimado || 133e9) / 31557600;
  const tick = () => { $('#contador').textContent = pesos((Date.now() - abierta) / 1000 * porSeg); };
  tick(); setInterval(tick, 250);
}

function pintarCinta() {
  const items = todas().slice(0, 14);
  if (!items.length) { $('#cinta').innerHTML = ''; return; }
  const html = items.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.fuente)}</b>${esc(n.titulo)}</a>`).join('');
  $('#cinta').innerHTML = html + html;
}

/* ---------- Hoy ---------- */
const RAPIDAS = ['camionetas blindadas', 'UNP congresistas', 'gasolina congresistas', 'escoltas', 'salario congresistas', 'austeridad Congreso', 'Mesa Directiva Cámara', 'De la Espriella UNP'];
function pintarRapidas() { $('#rapidas').innerHTML = RAPIDAS.map(r => `<button data-q="${esc(r)}">${esc(r)}</button>`).join(''); }
function pintarHoy() {
  const lista0 = todas();
  let lista = lista0.filter(n => diaCO(n.fecha) === hoyCO());
  let pre = '';
  if (lista.length < 3) { pre = `<p class="intro" style="grid-column:1/-1;margin:0">${lista0.length ? t('hoy_ultimas') : t('sin_noticias')}</p>`; lista = lista0.slice(0, 7); }
  $('#hoyFecha').textContent = fechaLarga(Date.now(), true);
  fotoRelleno = 0;
  $('#hoyLista').innerHTML = pre + lista.slice(0, 9).map((n, i) => tarjeta(n, i === 0)).join('');
  revelar();
}

/* ---------- Encuesta (conteo general en Netlify; si no hay servidor, queda en el celular) ---------- */
const PREG = ['p1', 'p2'];
let CONTEO = null;       // { p1:[n,n,n], p2:[...] }
let encEnLinea = false;
let ID = '';
try { ID = localStorage.getItem('pc_id') || ''; if (!ID) { ID = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem('pc_id', ID); } } catch { ID = String(Math.random()).slice(2); }
const miVoto = p => { try { const v = localStorage.getItem('pc_' + p); return v === null ? null : +v; } catch { return null; } };
async function cargarConteo() {
  try {
    const r = await fetch('/api/encuesta', { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw 0;
    CONTEO = await r.json(); encEnLinea = true;
  } catch { encEnLinea = false; }
}
async function votar(p, i) {
  const antes = miVoto(p);
  try { localStorage.setItem('pc_' + p, i); } catch {}
  if (CONTEO && encEnLinea) { // respuesta inmediata en pantalla
    if (antes !== null && CONTEO[p][antes] > 0) CONTEO[p][antes]--;
    CONTEO[p][i]++;
  }
  pintarEncuesta();
  try {
    const r = await fetch('/api/encuesta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p, o: i, id: ID }), signal: AbortSignal.timeout(8000) });
    if (r.ok) { CONTEO = await r.json(); encEnLinea = true; pintarEncuesta(); }
  } catch {}
}
function pintarEncuesta() {
  $('#encuestas').innerHTML = PREG.map(p => {
    const ops = T[LANG][p + '_ops'], mio = miVoto(p);
    let cs = ops.map((_, i) => (encEnLinea && CONTEO?.[p]?.[i]) || 0);
    if (!encEnLinea && mio !== null) cs = ops.map((_, i) => i === mio ? 1 : 0);
    const tot = cs.reduce((a, b) => a + b, 0);
    const verRes = mio !== null || tot > 0;
    const botones = ops.map((o, i) => {
      const pc = tot ? Math.round(cs[i] / tot * 100) : 0;
      return `<button class="enc-op ${mio === i ? 'on' : ''}" data-p="${p}" data-i="${i}"><i data-w="${verRes ? pc : 0}"></i><span>${esc(o)}</span>${verRes ? `<em>${pc} %</em>` : ''}</button>`;
    }).join('');
    const pie = !encEnLinea && mio !== null ? t('enc_local') : tot ? (tot === 1 ? t('voto1') : t('votos', { n: num(tot) })) : t('sin_votos');
    const comp = mio !== null ? `<a class="btn-prim" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t('enc_txt', { o: ops[mio] }) + ' ' + URL_APP + '#encuesta')}">${t('enc_comp')}</a>` : '';
    return `<div class="enc"><h3>${esc(t(p))}</h3>${botones}<p class="enc-tot">${pie}</p>${comp}</div>`;
  }).join('');
  requestAnimationFrame(() => document.querySelectorAll('.enc-op i').forEach(i => i.style.width = i.dataset.w + '%'));
  if (FOTOS.plenaria) $('#encuesta').style.backgroundImage = `linear-gradient(135deg,rgba(29,13,16,.94),rgba(58,16,22,.86)),url('${FOTOS.plenaria}')`;
}

/* ---------- Verdad o mito ---------- */
function pintarVM() {
  if (!D.p) return;
  const cls = { verdad: 'v-verdad', medias: 'v-medias', ojo: 'v-ojo', yano: 'v-yano' };
  $('#listaVM').innerHTML = D.p.verdad_mito.map(x => `<article class="vm-c rv ${cls[x.v]}"><span class="vm-v">${t('v_' + x.v)}</span><h3>${esc(Tx(x, 't', 't_en'))}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.fuente)}</a></article>`).join('');
}

/* ---------- Calculadora ---------- */
function pintarCalc() {
  if (!D.p) return;
  const v = +$('#cValor').value * 1e6, c = +$('#cCuantas').value, tot = +$('#cTotal').value;
  $('#cValorTxt').textContent = '$' + num(+$('#cValor').value, 1) + ' M';
  $('#cCuantasTxt').textContent = c;
  $('#cTotalTxt').textContent = num(tot);
  const porCong = v * c * 12, totalAno = v * tot * 12;
  $('#calcRes').innerHTML = `
    <div class="rv"><b>${grande(porCong)}</b><span>${t('r_cong')}</span></div>
    <div class="rv"><b>${num(v * c / D.p.smmlv, 1)}</b><span>${t('r_smmlv')}</span></div>
    <div class="rv"><b>${grande(totalAno)}</b><span>${t('r_total')}</span></div>
    <div class="rv"><b>${num(v * c / D.p.salario * 100)} %</b><span>${t('r_sueldo')}</span></div>`;
  $('#calcFuente').textContent = t('calc_fuente');
  revelar();
}

/* ---------- Promesas, acciones, línea, autoridades ---------- */
function pintarPromesas() {
  if (!D.p) return;
  $('#listaPromesas').innerHTML = D.p.promesas.map(p => `<article class="promesa rv est-${p.estado}">
      <div class="pm-cab"><span class="pm-est">${t('est_' + p.estado)}</span><time>${fechaCorta(p.f, p)}</time></div>
      <h3>${esc(p.quien)}</h3><p>${esc(Tx(p))}</p>
      <a href="${esc(p.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(p.fuente)}</a></article>`).join('');
}
function pintarAcciones() {
  if (!D.p) return;
  $('#listaAcciones').innerHTML = D.p.acciones.map(a => {
    const interno = a.link.startsWith('#');
    return `<article class="acc rv"><h3>${esc(Tx(a, 't', 't_en'))}</h3><p>${esc(Tx(a))}</p><a href="${esc(a.link)}" ${interno ? '' : 'target="_blank" rel="noopener"'}>${esc(Tx(a, 'link_es', 'link_en'))}</a></article>`;
  }).join('');
}
function pintarLinea() {
  if (!D.p) return;
  $('#lineaT').innerHTML = [...D.p.linea].sort((a, b) => a.f.localeCompare(b.f)).map(x => `<li class="rv"><time>${fechaCorta(x.f, x)}</time><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}</a></li>`).join('');
}
function pintarAutoridades() {
  if (!D.p) return;
  $('#autoridades').innerHTML = D.p.autoridades.map(a => `<div class="reg rv"><h3>${esc(a.q)}</h3><div class="who">${esc(a.who)}</div><p>${esc(Tx(a))}</p></div>`).join('');
  $('#listaPreguntas').innerHTML = D.p.preguntas.map(p => `<div class="pg rv"><h3>${esc(Tx(p))}</h3></div>`).join('');
}

/* ---------- Videos ---------- */
function pintarVideos() {
  const vs = D.videos.items || [];
  if (!vs.length) {
    $('#reproductor').innerHTML = `<a class="btn-prim" href="https://www.youtube.com/results?search_query=${encodeURIComponent('camionetas blindadas congresistas Colombia')}" target="_blank" rel="noopener">${t('buscar_yt')}</a>`;
    $('#listaVideos').innerHTML = `<p class="intro">${t('sin_videos')}</p>`;
    return;
  }
  const poner = id => {
    $('#reproductor').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    document.querySelectorAll('.vd').forEach(v => v.classList.toggle('on', v.dataset.id === id));
  };
  $('#listaVideos').innerHTML = vs.slice(0, 12).map(v => `<button class="vd" data-id="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><div>${esc(v.titulo)}<small>${esc(v.canal)}${v.hace ? ' · ' + esc(v.hace) : ''}</small></div></button>`).join('');
  $('#listaVideos').onclick = e => { const b = e.target.closest('.vd'); if (b) poner(b.dataset.id); };
  if (!$('#reproductor iframe')) poner(vs[0].id);
}

/* ---------- Derecho de petición ---------- */
const ENTIDADES = [
  ['Congreso de la República — Atención Ciudadana (Senado y Cámara)', 'atencionciudadanacongreso@senado.gov.co'],
  ['Cámara de Representantes — Secretaría General (derechos de petición)', 'secretariageneral.juridica@camara.gov.co'],
  ['Cámara de Representantes — Secretaría General (asuntos administrativos)', 'secretariageneral.administrativa@camara.gov.co'],
  ['Unidad Nacional de Protección (UNP)', 'correspondencia@unp.gov.co'],
  ['Ministerio del Interior', 'servicioalciudadano@mininterior.gov.co'],
  ['Contraloría General de la República', 'cgr@contraloria.gov.co'],
  ['Procuraduría General de la Nación', 'quejas@procuraduria.gov.co']
];
const SENADO_WEB = 'https://www.senado.gov.co/index.php/participacion/formulario-pqrsd';
const ASUNTO = 'Derecho de petición — Vehículos, escoltas, combustible y peajes de los congresistas pagados con recursos públicos';
const SOY = {
  soy_ciud: 'ciudadano(a) contribuyente',
  soy_vee: 'veedor(a) ciudadano(a)',
  soy_com: 'comerciante o empresario(a) contribuyente',
  soy_est: 'estudiante',
  soy_per: 'periodista o comunicador(a)'
};
const datosForm = () => Object.fromEntries(new FormData($('#formPet')));
function pintarSelSoy() {
  const sel = $('#selSoy'), v = sel.value;
  sel.innerHTML = Object.keys(SOY).map(k => `<option value="${k}">${esc(t(k))}</option>`).join('');
  sel.value = v || 'soy_ciud';
}
function textoPeticion() {
  const f = datosForm();
  const soy = SOY[f.soy] || SOY.soy_ciud;
  const hoy = new Intl.DateTimeFormat('es-CO', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  return `${f.ciudad || '[Ciudad]'}, ${hoy}

Señores
Mesa Directiva y Secretaría General de la Cámara de Representantes; Mesa Directiva y Dirección General Administrativa del Senado de la República; Unidad Nacional de Protección (UNP); Ministerio del Interior; Contraloría General de la República; Procuraduría General de la Nación.

Asunto: Derecho de petición de información sobre los vehículos, escoltas, combustible y peajes de los congresistas pagados con recursos públicos.

Yo, ${f.nombre || '[Nombre completo]'}, identificado(a) con cédula de ciudadanía ${f.cc || '[Cédula]'}, ${soy}, en ejercicio del derecho fundamental de petición del artículo 23 de la Constitución Política y de la Ley 1755 de 2015, respetuosamente solicito la siguiente información, cada entidad dentro de su competencia:

1. Número de vehículos (blindados y convencionales) asignados a los senadores y representantes del periodo constitucional 2026–2030, discriminado por corporación, indicando cuántos congresistas tienen uno, dos o más vehículos, y si son arrendados o de propiedad del Estado.

2. Copia o enlace en SECOP de los convenios o contratos interadministrativos vigentes desde el 20 de julio de 2026 entre el Senado, la Cámara de Representantes y la UNP para esquemas de protección de congresistas: valor total, plazo, número de vehículos y de escoltas, y costo mensual por vehículo.

3. Quién asume hoy el costo del combustible, los peajes, el mantenimiento y los viáticos de los escoltas de esos vehículos. Si algún congresista recibe o recibió entre 2022 y 2026 cupos de combustible, pago de peajes o reembolsos con recursos públicos, solicito el valor total pagado por año y el número de beneficiarios.

4. Cuántos congresistas cuentan con esquema de protección con base en una evaluación individual de riesgo de la UNP y cuántos lo tienen únicamente en razón del cargo, con la norma que sustenta cada caso. No solicito datos que pongan en riesgo la seguridad de ninguna persona; basta con cifras consolidadas.

5. Cuántos congresistas han renunciado voluntariamente a vehículos o esquemas de protección desde el 20 de julio de 2026.

6. Medidas adoptadas en relación con el Congreso para cumplir la orden presidencial de octubre de 2026 de revisar y desmontar los esquemas de protección sin fundamento, y su resultado.

7. Si existe algún estudio, propuesta o proyecto para que los congresistas sin riesgo comprobado asuman con su propio salario el costo de su transporte, y el ahorro estimado para el Estado.

Si alguna entidad no es competente para responder alguno de los puntos, le solicito darle traslado a la entidad competente e informarme, según el artículo 21 de la Ley 1755 de 2015.

Recibiré respuesta en el correo electrónico ${f.correo || '[correo]'}${f.tel ? ' y en el celular ' + f.tel : ''}.

Atentamente,

${f.nombre || '[Nombre completo]'}
C.C. ${f.cc || '[Cédula]'}
${f.ciudad || '[Ciudad]'}`;
}
function pintarPeticion() {
  pintarSelSoy();
  $('#destinos').innerHTML = ENTIDADES.map(([n, c]) => `<li>${esc(n)} — <span>${esc(c)}</span></li>`).join('') +
    `<li>Senado — <a href="${SENADO_WEB}" target="_blank" rel="noopener">${t('senado_web')}</a></li>`;
  $('#petTexto').textContent = textoPeticion();
}

/* ---------- Todas las noticias y créditos ---------- */
let cuantas = 20;
function pintarTodas() {
  const ts = todas();
  $('#todas').innerHTML = ts.slice(0, cuantas).map(n => `<a class="lf" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${fechaLarga(n.fecha)}</time><div><span>${esc(n.fuente)}</span><b>${esc(n.titulo)}</b></div></a>`).join('');
  $('#btnMas').style.display = ts.length > cuantas ? '' : 'none';
  const h = D.noticias.actualizado;
  $('#robotHora').textContent = h ? t('robot', { h: fechaLarga(h, true) }) : '';
  const cr = D.creditos.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}${c.licencia ? ' (' + esc(c.licencia) + ')' : ''}</a>`).join(', ');
  $('#creditosFotos').innerHTML = cr ? t('creditos', { c: cr }) : '';
  if (FOTOS.bogota) $('#quienresponde').style.backgroundImage = `linear-gradient(135deg,rgba(20,10,13,.95),rgba(20,10,13,.86)),url('${FOTOS.bogota}')`;
  if (FOTOS.camioneta) { const v = $('#verdad'); v.classList.add('foto-banda'); v.style.backgroundImage = `linear-gradient(180deg,rgba(20,10,13,.93),rgba(20,10,13,.97)),url('${FOTOS.camioneta}')`; }
}

/* ---------- Animaciones al bajar ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('ya');
  io.unobserve(e.target);
}), { threshold: .12 }) : null;
function revelar() {
  document.querySelectorAll('.rv:not(.ya)').forEach(el => { if (io) io.observe(el); else el.classList.add('ya'); });
}

function pintarTodo() {
  aplicarIdioma(); pintarHero(); pintarCinta(); pintarRapidas(); pintarHoy(); pintarEncuesta(); pintarVM(); pintarCalc();
  pintarPromesas(); pintarAcciones(); pintarLinea(); pintarAutoridades(); pintarVideos(); pintarPeticion(); pintarTodas(); revelar();
}

async function vivo(q) {
  const est = $('#estadoBusq');
  est.textContent = t('busc_cargando');
  try {
    const r = await buscarEnVivo(q);
    if (!r.length) throw new Error('vacio');
    est.textContent = t('busc_ok', { n: r.length });
    if (q) {
      fotoRelleno = 0;
      $('#hoyLista').innerHTML = mezclar(r).slice(0, 12).map((n, i) => tarjeta(n, i === 0)).join('');
      revelar();
    } else { enVivo = mezclar(enVivo, r); pintarHoy(); pintarCinta(); pintarHero(); pintarTodas(); revelar(); }
  } catch { est.textContent = t('busc_nada'); }
}
function buscarDesde(q) { $('#q').value = q; $('#hoy').scrollIntoView({ behavior: 'smooth' }); vivo(q); }
async function actualizar() {
  const b = $('#btnActualizar');
  b.classList.add('cargando');
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas();
  await vivo($('#q').value.trim());
  b.classList.remove('cargando');
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  aplicarIdioma();
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas(); rotarHero(); contador();
  vivo('');  // búsqueda en vivo al abrir
  $('#btnActualizar').onclick = actualizar;
  $('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('pc_lang', LANG); } catch {} pintarTodo(); animarCuentas(); };
  $('#btnBuscar').onclick = () => vivo($('#q').value.trim());
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') vivo($('#q').value.trim()); });
  $('#rapidas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) buscarDesde(b.dataset.q); });
  $('#encuestas').addEventListener('click', e => { const b = e.target.closest('.enc-op'); if (b) votar(b.dataset.p, +b.dataset.i); });
  ['#cValor', '#cCuantas', '#cTotal'].forEach(s => $(s).addEventListener('input', pintarCalc));
  $('#btnMas').onclick = () => { cuantas += 20; pintarTodas(); };
  $('#formPet').addEventListener('input', () => $('#petTexto').textContent = textoPeticion());
  $('#formPet').addEventListener('change', () => $('#petTexto').textContent = textoPeticion());
  const para = () => ENTIDADES.map(x => x[1]).join(',');
  $('#formPet').addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:${para()}?subject=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`;
  });
  $('#btnGmail').onclick = () => {
    if (!$('#formPet').reportValidity()) return;
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(para())}&su=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`, '_blank');
  };
  $('#btnCopiar').onclick = async () => {
    try { await navigator.clipboard.writeText(textoPeticion()); $('#btnCopiar').textContent = t('copiado'); setTimeout(() => $('#btnCopiar').textContent = t('pe_copiar'), 2000); } catch {}
  };
  $('#btnCompartir').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(t('compartir_txt') + ' ' + URL_APP)}`, '_blank');
  // Se refresca sola mientras está abierta y al volver a la app
  setInterval(actualizar, 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') actualizar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
});
