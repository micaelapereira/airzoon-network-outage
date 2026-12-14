/* airZoon · Last network outage · mockup logic (made-up data) */
const TZ = 'America/Santo_Domingo';

/* ---------------- i18n (new texts only) ---------------- */
let LANG = 'en';
const LANGS = {en:'ENGLISH', es:'ESPAÑOL', fr:'FRANÇAIS', de:'DEUTSCH'};
const TXT = {
  title:      {en:'Last outage', es:'Última caída', fr:'Dernière panne', de:'Letzter Ausfall'},
  online:     {en:'Online now', es:'En línea ahora', fr:'En ligne', de:'Jetzt online'},
  offline:    {en:'Offline now', es:'Sin conexión ahora', fr:'Hors ligne', de:'Jetzt offline'},
  nodata:     {en:'No data now', es:'Sin datos ahora', fr:'Aucune donnée', de:'Keine Daten'},
  outage:     {en:'Outage', es:'Caída total', fr:'Panne', de:'Ausfall'},
  partial:    {en:'Partial outage', es:'Caída parcial', fr:'Panne partielle', de:'Teilausfall'},
  ongoing:    {en:'Ongoing', es:'En curso', fr:'En cours', de:'Laufend'},
  resolved:   {en:'Resolved', es:'Resuelta', fr:'Résolue', de:'Behoben'},
  allDown:    {en:'100% of access points down', es:'100% de los puntos de acceso caídos', fr:'100 % des points d’accès hors service', de:'100 % der Access Points ausgefallen'},
  someDown:   {en:'3 of 5 access points down', es:'3 de 5 puntos de acceso caídos', fr:'3 points d’accès sur 5 hors service', de:'3 von 5 Access Points ausgefallen'},
  started:    {en:'Started', es:'Inicio', fr:'Début', de:'Beginn'},
  ended:      {en:'Ended', es:'Fin', fr:'Fin', de:'Ende'},
  duration:   {en:'Duration', es:'Duración', fr:'Durée', de:'Dauer'},
  notYet:     {en:'Not yet', es:'Todavía no', fr:'Pas encore', de:'Noch nicht'},
  soFar:      {en:'1 day 19 h so far', es:'1 día 19 h hasta ahora', fr:'1 jour 19 h jusqu’à présent', de:'bisher 1 Tag 19 Std.'},
  d215:       {en:'2 h 15 min', es:'2 h 15 min', fr:'2 h 15 min', de:'2 Std. 15 Min.'},
  d55:        {en:'55 min', es:'55 min', fr:'55 min', de:'55 Min.'},
  noteNoData: {en:'No access point data since Dec 11, 6:00 AM. This is not an outage: we just can’t see the network right now.',
               es:'Sin datos de los puntos de acceso desde el 11 dic, 6:00 a. m. No es una caída: por ahora no podemos ver la red.',
               fr:'Aucune donnée des points d’accès depuis le 11 déc. à 6 h. Ce n’est pas une panne : nous ne voyons simplement pas le réseau pour l’instant.',
               de:'Keine Daten von den Access Points seit 11. Dez., 6:00 Uhr. Das ist kein Ausfall: Wir sehen das Netzwerk gerade nur nicht.'},
  empty:      {en:'No outages recorded for this network.', es:'No hay caídas registradas para esta red.', fr:'Aucune panne enregistrée pour ce réseau.', de:'Keine Ausfälle für dieses Netzwerk erfasst.'},
  venueTime:  {en:'Venue time', es:'Hora del local', fr:'Heure du site', de:'Ortszeit'},
  allInc:     {en:'All incidents →', es:'Todos los incidentes →', fr:'Tous les incidents →', de:'Alle Vorfälle →'},
  // dates
  dec9:   {en:'Dec 9, 2026<br>3:20 PM', es:'9 dic 2026<br>3:20 p. m.', fr:'9 déc. 2026<br>15 h 20', de:'9. Dez. 2026<br>15:20 Uhr'},
  dec3a:  {en:'Dec 3, 2026<br>9:40 AM', es:'3 dic 2026<br>9:40 a. m.', fr:'3 déc. 2026<br>9 h 40', de:'3. Dez. 2026<br>9:40 Uhr'},
  dec3b:  {en:'Dec 3, 2026<br>11:55 AM', es:'3 dic 2026<br>11:55 a. m.', fr:'3 déc. 2026<br>11 h 55', de:'3. Dez. 2026<br>11:55 Uhr'},
  nov28a: {en:'Nov 28, 2026<br>6:10 PM', es:'28 nov 2026<br>6:10 p. m.', fr:'28 nov. 2026<br>18 h 10', de:'28. Nov. 2026<br>18:10 Uhr'},
  nov28b: {en:'Nov 28, 2026<br>7:05 PM', es:'28 nov 2026<br>7:05 p. m.', fr:'28 nov. 2026<br>19 h 05', de:'28. Nov. 2026<br>19:05 Uhr'},
  // client line
  cOngoing:  {en:'Interrupted since Dec 9, 3:20 PM', es:'Sin servicio desde el 9 dic, 3:20 p. m.', fr:'Interrompu depuis le 9 déc. à 15 h 20', de:'Unterbrochen seit 9. Dez., 15:20 Uhr'},
  cResolved: {en:'Last interruption: Dec 3, 9:40 to 11:55 AM · 2 h 15 min', es:'Última interrupción: 3 dic, de 9:40 a 11:55 a. m. · 2 h 15 min', fr:'Dernière interruption : 3 déc., de 9 h 40 à 11 h 55 · 2 h 15 min', de:'Letzte Unterbrechung: 3. Dez., 9:40 bis 11:55 Uhr · 2 Std. 15 Min.'},
  cPartial:  {en:'Last partial interruption: Nov 28, 6:10 to 7:05 PM · 55 min', es:'Última interrupción parcial: 28 nov, de 6:10 a 7:05 p. m. · 55 min', fr:'Dernière interruption partielle : 28 nov., de 18 h 10 à 19 h 05 · 55 min', de:'Letzte Teilunterbrechung: 28. Nov., 18:10 bis 19:05 Uhr · 55 Min.'},
  cNone:     {en:'No interruptions recorded', es:'Sin interrupciones registradas', fr:'Aucune interruption enregistrée', de:'Keine Unterbrechungen erfasst'},
};
const t = k => (TXT[k] && (TXT[k][LANG] || TXT[k].en)) || k;

/* ---------------- data ---------------- */
const RESOLVED = {type:'outage', status:'resolved', detail:'allDown', start:'dec3a', end:'dec3b', dur:'d215'};
const ADMIN = [
  {id:'ongoing',  label:'Outage, ongoing',  pill:'offline', inc:{type:'outage', status:'ongoing', detail:'allDown', start:'dec9', end:'notYet', dur:'soFar'}},
  {id:'resolved', label:'Outage, resolved', pill:'online',  inc:RESOLVED},
  {id:'partial',  label:'Partial outage',   pill:'online',  inc:{type:'partial', status:'resolved', detail:'someDown', start:'nov28a', end:'nov28b', dur:'d55'}},
  {id:'nodata',   label:'No recent data',   pill:'nodata',  inc:RESOLVED, note:'noteNoData'},
  {id:'none',     label:'No outages',       pill:'online',  empty:true},
];
const CLIENT = [
  {id:'ongoing',  label:'Interruption, ongoing',  cls:'ongoing', text:'cOngoing', pill:['off','Offline']},
  {id:'resolved', label:'Interruption, resolved', text:'cResolved', pill:['ok','Collecting contacts']},
  {id:'partial',  label:'Partial interruption',   text:'cPartial', pill:['ok','Collecting contacts']},
  {id:'none',     label:'No interruptions',       text:'cNone', pill:['ok','Collecting contacts']},
];

/* ---------------- builders ---------------- */
function adminBlock(s){
  let h = `<div class="lo"><div class="lo-head"><span class="lo-title">${t('title')}</span><span class="state-pill ${s.pill}"><span class="dot"></span>${t(s.pill)}</span></div>`;
  if (s.note) h += `<div class="note">${t(s.note)}</div>`;
  if (s.empty) h += `<div class="empty">${t('empty')}</div>`;
  else {
    const i = s.inc;
    h += `<div class="lo-sum"><span class="type ${i.type}">${t(i.type)}</span><span class="status ${i.status}">${t(i.status)}</span><span class="detail">· ${t(i.detail)}</span></div>`;
    h += `<div class="facts"><div><div class="l">${t('started')}</div><div class="v">${t(i.start)}</div></div><div><div class="l">${t('ended')}</div><div class="v">${t(i.end)}</div></div><div><div class="l">${t('duration')}</div><div class="v">${t(i.dur)}</div></div></div>`;
  }
  return h + `<div class="lo-foot"><span>${t('venueTime')} (${TZ})</span><a href="#">${t('allInc')}</a></div></div>`;
}
function clientLocations(s, withNew){
  const line = `<div class="cline ${s.cls||''}">${s.cls?'<span class="dot"></span>':''}${t(s.text)}</div>`;
  const aps = s.id==='ongoing' ? '0/1' : '1/1';
  return `<div class="loc-cap">Café Brisa – ${aps} access points online</div>
  <div class="loc-row"><div class="loc-name"><b>Café Brisa</b><span class="cpill ${s.pill[0]}"><span class="dot"></span>${s.pill[1]}</span></div>
  ${withNew ? `<div class="new" style="margin-top:8px;padding:2px 0"><span class="new-tag" style="top:auto;bottom:-15px;font-size:11px;padding:2px 8px">NEW</span>${line}</div>` : `<div style="margin-top:8px">${line}</div>`}</div>`;
}
function mapSVG(w, h, pinColor, cross){
  const rnd = n => { const x = Math.sin(n*99.1)*10000; return x - Math.floor(x); };
  let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="${w}" height="${h}" fill="#dde0dc"/>`;
  for (let i=0;i<140;i++){ const x=rnd(i)*w, y=rnd(i+300)*h, bw=14+rnd(i+600)*36, bh=12+rnd(i+900)*30; s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#cdd1cc" stroke="#c2c6c1" transform="rotate(${(rnd(i+1200)*30-15).toFixed(1)} ${x} ${y})"/>`; }
  for (const [a,b,c,d] of [[0,h*.3,w,h*.12],[0,h*.75,w,h*.62],[w*.42,0,w*.55,h],[w*.15,0,w*.2,h],[w*.8,0,w*.75,h]]) s += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#f4f5f3" stroke-width="7"/>`;
  const px=w*.5, py=h*.48;
  s += `<circle cx="${px}" cy="${py}" r="11" fill="#fff" stroke="${pinColor}" stroke-width="2"/>`;
  s += cross ? `<circle cx="${px}" cy="${py}" r="8" fill="${pinColor}"/><path d="M${px-3.5} ${py-3.5} l7 7 M${px+3.5} ${py-3.5} l-7 7" stroke="#fff" stroke-width="1.8"/>` : `<circle cx="${px}" cy="${py}" r="5" fill="${pinColor}"/>`;
  return s + `<text x="${px}" y="${py+28}" text-anchor="middle" font-size="13" font-weight="500" fill="#1a1816">Café Brisa</text></svg>`;
}
function apChart(state){
  const W=440,H=210,x0=30,x1=430,y0=20,y1=150, days=['Dec 5','Dec 7','Dec 9','Dec 11'];
  const yOf = v => y1-(v/4)*(y1-y0);
  let s = `<svg width="100%" viewBox="-10 0 ${W+30} ${H}" font-size="11" fill="#6f6963">`;
  for (let v=0; v<=4; v++) s += `<line x1="${x0}" x2="${x1}" y1="${yOf(v)}" y2="${yOf(v)}" stroke="#ebe9e5"/><text x="${x0-10}" y="${yOf(v)+4}" text-anchor="end">${v}</text>`;
  const split = state==='ongoing' ? x0+(x1-x0)*(4.6/6) : state==='nodata' ? x0+(x1-x0)*(5.75/6) : x1;
  s += `<rect x="${x0}" y="${yOf(1)}" width="${split-x0}" height="${yOf(0)-yOf(1)}" fill="#e3eee7"/><line x1="${x0}" x2="${split}" y1="${yOf(1)}" y2="${yOf(1)}" stroke="#187447" stroke-width="2"/>`;
  if (state==='ongoing') s += `<rect x="${split}" y="${yOf(1)}" width="${x1-split}" height="${yOf(0)-yOf(1)}" fill="#e7b6b3"/><line x1="${split}" x2="${x1}" y1="${yOf(1)}" y2="${yOf(1)}" stroke="#b3251e" stroke-width="2"/><rect x="${split}" y="${y0}" width="${x1-split}" height="${y1-y0}" fill="#f4b730" opacity=".12"/><line x1="${split}" x2="${split}" y1="${y0}" y2="${y1}" stroke="#f4b730" stroke-dasharray="3 3"/>`;
  days.forEach((d,i) => { s += `<text x="${x0+i*(x1-x0)/3}" y="${y1+18}" text-anchor="middle">${d}</text>`; });
  s += `<text x="${(x0+x1)/2}" y="${y1+36}" text-anchor="middle">Time</text>`;
  s += `<g transform="translate(${(x0+x1)/2-90},${y1+48})"><rect width="10" height="10" fill="#e3eee7" stroke="#187447"/><text x="15" y="9">Online</text><rect x="70" width="10" height="10" fill="#e7b6b3" stroke="#b3251e"/><text x="85" y="9">Offline</text><rect x="140" width="10" height="10" fill="#fdf3dc" stroke="#f4b730" stroke-dasharray="2 2"/><text x="155" y="9">Incident</text></g>`;
  return s + `</svg>`;
}
function lineChart(w, h, seed){
  const pts = [];
  for (let i=0;i<=84;i++){ const t=i/84, v=0.25+0.55*Math.abs(Math.sin(i*0.75+seed))*(0.5+0.5*Math.sin(i*0.12+seed)); pts.push([20+t*(w-40), h-20-v*(h-40)]); }
  const d = 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join(' L');
  return `<svg width="100%" viewBox="0 0 ${w} ${h}"><line x1="20" x2="${w-20}" y1="${h-20}" y2="${h-20}" stroke="#ebe9e5"/><line x1="20" x2="${w-20}" y1="${h/2}" y2="${h/2}" stroke="#f1f0ed"/><path d="${d} L${w-20} ${h-20} L20 ${h-20}Z" fill="rgba(210,64,31,.08)"/><path d="${d}" fill="none" stroke="#d2401f" stroke-width="1.6"/></svg>`;
}
function bars(w, h){
  const n=24, bw=(w-n*4)/n, vals=[1,3,2,2,1,1,1,1,1,1,1,1,1,3,4,2,2,5,9,4,4,2,3,2];
  return `<svg width="100%" viewBox="0 0 ${w} ${h}">` + vals.map((v,i) => `<rect x="${i*(bw+4)}" y="${h-v*9}" width="${bw}" height="${v*9}" fill="${v===9?'#d2401f':'#94b4b8'}"/>`).join('') + `</svg>`;
}
const $ = id => document.getElementById(id);

/* ---------------- page renderers ---------------- */
function renderAdmin(id){
  const s = ADMIN.find(x => x.id===id), off = id==='ongoing', nd = id==='nodata';
  $('admin-block').innerHTML = adminBlock(s);
  const kpi = (c,l,v,h) => `<div class="kpi"><div class="lbl">${c?`<span class="dot" style="background:${c}"></span>`:''}${l}</div><div class="val">${v}</div><div class="hint">${h}</div></div>`;
  $('admin-kpis').innerHTML =
    kpi('var(--green)','Networks online', off||nd ? '0 <small>of 1</small>' : '1 <small>of 1</small>', '') +
    kpi('var(--yellow)','Degraded','0','Some access points offline') +
    kpi('var(--red)','Offline', off?'1':'0', off?'1 network is down':'No network is down') +
    kpi('','⚠ Open incidents', off?'1':'0', '0 resolved in this period') +
    kpi('','Peak concurrent users','19','In the selected period');
  $('admin-count').textContent = off ? '1' : '0';
  $('admin-map').innerHTML = mapSVG(1003,672, off?'#b3251e':nd?'#6f6963':'#187447', off) + `<span class="scale">VENUE 1:2k</span><div class="map-ctrls"><div class="seg"><span class="on">Map</span><span>Satellite</span></div></div>`;
  $('admin-mapfoot').textContent = nd ? 'cafe-brisa-centro – no recent access point data' : `cafe-brisa-centro – ${off?'0/1':'1/1'} access points online`;
  $('admin-apchart').innerHTML = apChart(id);
}
function renderClient(id){
  const s = CLIENT.find(x => x.id===id);
  $('client-locations').innerHTML = clientLocations(s, true);
  $('client-map').innerHTML = mapSVG(568,300, id==='ongoing'?'#b3251e':'#187447', id==='ongoing');
}

/* ---------------- preview bar (review only) ---------------- */
function wirePreviewBar(page){
  const list = page==='admin' ? ADMIN : CLIENT, render = page==='admin' ? renderAdmin : renderClient;
  const stateGroup = document.querySelector('[data-group="state"]');
  list.forEach((s,i) => { const b=document.createElement('button'); b.type='button'; b.dataset.value=s.id; b.textContent=s.label; b.setAttribute('aria-pressed', i===0); stateGroup.appendChild(b); });
  const press = (group, btn) => { group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed','false')); btn.setAttribute('aria-pressed','true'); };
  stateGroup.addEventListener('click', e => { const b=e.target.closest('button'); if(!b||b.disabled) return; press(stateGroup,b); render(b.dataset.value); });
  const viewGroup = document.querySelector('[data-group="view"]');
  viewGroup.addEventListener('click', e => { const b=e.target.closest('button'); if(!b) return; press(viewGroup,b);
    const all = b.dataset.value==='all'; $('screen-view').hidden = all; $('states-view').hidden = !all;
    stateGroup.querySelectorAll('button').forEach(x => x.disabled = all); });
  const hlGroup = document.querySelector('[data-group="highlight"]');
  hlGroup.addEventListener('click', e => { const b=e.target.closest('button'); if(!b) return; press(hlGroup,b); document.body.classList.toggle('no-highlight', b.dataset.value==='off'); });
  const bar = document.querySelector('.preview-bar'), reveal = $('preview-bar-show');
  $('preview-bar-hide').addEventListener('click', () => { bar.classList.add('is-hidden'); reveal.hidden = false; });
  reveal.addEventListener('click', () => { bar.classList.remove('is-hidden'); reveal.hidden = true; });
  let current = list[0].id;
  stateGroup.addEventListener('click', e => { const b=e.target.closest('button'); if(b && !b.disabled) current = b.dataset.value; });
  const langGroup = document.querySelector('[data-group="lang"]');
  langGroup.addEventListener('click', e => { const b=e.target.closest('button'); if(!b) return; press(langGroup,b); LANG=b.dataset.value;
    document.documentElement.lang=LANG; const l=$('ui-lang'); if(l) l.textContent='🌐 '+LANGS[LANG]; render(current); drawStates(); });
  render(current);
  drawStates();
  function drawStates(){
  $('states-grid').innerHTML = page==='admin'
    ? ADMIN.map(s => `<div class="state-cell"><p class="cap">${s.label}</p>${adminBlock(s)}</div>`).join('')
    : CLIENT.map(s => `<div class="state-cell"><p class="cap">${s.label}</p><div class="card"><div class="c-card-head"><h4>Your locations</h4><a href="#">Open locations</a></div><div class="c-map" style="height:160px">${mapSVG(442,160, s.id==='ongoing'?'#b3251e':'#187447', s.id==='ongoing')}</div>${clientLocations(s,false)}</div></div>`).join('');
  }
}
