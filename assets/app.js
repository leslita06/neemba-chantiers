(function(){
const IC={play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',layers:'<path d="M12 3 2 8l10 5 10-5-10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',pin:'<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/>',flag:'<path d="M5 21V4m0 0h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',search:'<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2"/>',map:'<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',pie:'<path d="M12 3a9 9 0 1 0 9 9h-9z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z" fill="currentColor"/>',bars:'<path d="M4 20V10m6 10V4m6 16v-7m5 7H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',pulse:'<path d="M3 12h4l3-7 4 14 3-7h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',info:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',x:'<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="18" r="1.8" fill="currentColor"/><circle cx="17" cy="18" r="1.8" fill="currentColor"/>',tool:'<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',key:'<circle cx="8" cy="15" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="m11 12 9-9m-4 4 3 3" stroke="currentColor" stroke-width="2"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" fill="none" stroke="currentColor" stroke-width="2"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4m8-4v4" stroke="currentColor" stroke-width="2"/>',target:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>',doc:'<path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12h6M9 16h6" stroke="currentColor" stroke-width="2"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>'};
const icons=r=>(r||document).querySelectorAll('i[data-i]').forEach(e=>{if(!e.firstChild)e.innerHTML='<svg viewBox="0 0 24 24">'+(IC[e.dataset.i]||'')+'</svg>'});
const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fdate=s=>{if(!s)return'';const[a,m,j]=s.split('-');return j+'/'+m+'/'+a};
const COL={Haute:'#C8372D',Moyenne:'#C99A00',Veille:'#8C99A6'};
const PAL=['#143852','#25455E','#003B83','#B39843','#4F7591','#7C93A8','#D9C27E','#FDC911','#9DB0C2'];
let D,map,layer,F={sect:'',reg:'',urg:'',site:'',q:''};

fetch('data/donnees.json?v='+Date.now()).then(r=>r.json()).then(d=>{D=d;init()});

function abidjan(iso){const t=new Date(iso);return t.toLocaleDateString('fr-FR',{timeZone:'Africa/Abidjan',day:'2-digit',month:'2-digit',year:'numeric'})+' à '+t.toLocaleTimeString('fr-FR',{timeZone:'Africa/Abidjan',hour:'2-digit',minute:'2-digit'})}

function init(){
  const P=D.projets,pas=D.passage;
  const k=[['target',P.length,'projets réels qualifiés'],['flag',P.filter(p=>p.urgence==='Haute').length,'à approcher en priorité'],['doc',pas.articles_lus,'articles lus au dernier passage'],['layers',pas.sources,'sources publiques interrogées'],['cal',abidjan(pas.fin),'dernier passage de l\'agent']];
  $('#kpis').innerHTML=k.map((x,i)=>`<div class="kpi${i==1?' gold':''}"><div class="ic"><i data-i="${x[0]}"></i></div><div><b>${esc(x[1])}</b><span>${esc(x[2])}</span></div></div>`).join('');
  const opt=(sel,vals)=>{$(sel).insertAdjacentHTML('beforeend',[...new Set(vals)].sort((a,b)=>a.localeCompare(b,'fr')).map(v=>`<option>${esc(v)}</option>`).join(''))};
  opt('#f-sect',P.map(p=>p.secteur));opt('#f-reg',P.map(p=>p.region));opt('#f-site',P.map(p=>p.site));
  [['#f-sect','sect'],['#f-reg','reg'],['#f-urg','urg'],['#f-site','site']].forEach(([s,k])=>$(s).onchange=e=>{F[k]=e.target.value;render()});
  $('#f-q').oninput=e=>{F.q=e.target.value.toLowerCase();render()};
  map=L.map('map',{scrollWheelZoom:false,zoomControl:true}).setView([7.6,-5.5],6.4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:18}).addTo(map);
  Object.entries(D.sites).forEach(([n,c])=>L.marker(c,{icon:L.divIcon({className:'site-ic',iconSize:[14,14]})}).addTo(map).bindTooltip('Site Neemba : '+n));
  layer=L.layerGroup().addTo(map);
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.querySelectorAll('.drawer').forEach(d=>{d.classList.remove('on');d.setAttribute('aria-hidden','true')}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.drawer').forEach(d=>d.classList.remove('on'))});
  $('#run').onclick=journal;
  render();charts();icons();
  const h=location.hash.slice(1);if(h==='journal')journal();else if(h)fiche(h);
}

function filt(){return D.projets.filter(p=>(!F.sect||p.secteur===F.sect)&&(!F.reg||p.region===F.reg)&&(!F.urg||p.urgence===F.urg)&&(!F.site||p.site===F.site)&&(!F.q||(p.nom+' '+p.mo+' '+p.attrib+' '+p.lieu).toLowerCase().includes(F.q)))}

function render(){
  const P=filt();
  $('#count').textContent=P.length+' projet'+(P.length>1?'s':'')+' affiché'+(P.length>1?'s':'');
  $('#list').innerHTML=P.map(p=>`<li class="it" data-id="${p.id}"><span class="rk">${p.rang}</span><div><h3>${esc(p.nom)}</h3><p><span><i data-i="pin"></i>${esc(p.lieu)}</span><span><i data-i="home"></i>${esc(p.site)}, ${p.distance_km} km</span><span class="pill p-${p.urgence}">${p.urgence}</span></p></div><div class="sc"><b>${p.score}</b><span class="hint">score</span></div></li>`).join('')||'<li class="hint" style="padding:14px">Aucun projet ne correspond à ces filtres.</li>';
  document.querySelectorAll('.it').forEach(e=>e.onclick=()=>fiche(e.dataset.id));
  layer.clearLayers();
  P.forEach(p=>{const m=L.circleMarker([+p.lat,+p.lon],{radius:6+(+p.valeur)*1.6,color:'#fff',weight:2,fillColor:COL[p.urgence],fillOpacity:.9});
    m.bindPopup(`<div class="pop"><b>${esc(p.nom)}</b><br>${esc(p.secteur)}, urgence ${esc(p.urgence)}, score ${p.score}<br><a data-open="${p.id}">Voir la fiche</a></div>`);
    m.on('popupopen',e=>{const a=e.popup.getElement().querySelector('[data-open]');if(a)a.onclick=()=>fiche(a.dataset.open)});m.addTo(layer)});
  icons($('#list'));
}

function fiche(id){
  const p=D.projets.find(x=>x.id===id);if(!p)return;
  const li=s=>'<ul>'+String(s).split(/ ; |;\s/).map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
  const arts=(p.articles||[]).slice(0,6).map(a=>`<li><a href="${esc(a.lien)}" target="_blank" rel="noopener">${esc(a.titre)}</a><br><small>${esc(a.media)}, ${fdate(a.date)}</small></li>`).join('');
  $('#dr-c').innerHTML=`<span class="pill p-${p.urgence}">Urgence ${p.urgence}</span>
  <h2>${esc(p.nom)}</h2>
  <div class="meta"><span class="tag"><i data-i="layers"></i>${esc(p.secteur)}</span><span class="tag"><i data-i="target"></i>Score ${p.score} / 100, rang ${p.rang}</span><span class="tag"><i data-i="home"></i>${esc(p.site)}, ${p.distance_km} km</span></div>
  <dl class="kv"><dt>Maître d'ouvrage</dt><dd>${esc(p.mo)}</dd><dt>Entreprise attributaire</dt><dd>${esc(p.attrib)}</dd><dt>Lieu</dt><dd>${esc(p.lieu)} (${esc(p.region)})</dd><dt>Statut</dt><dd>${esc(p.statut)}</dd><dt>Calendrier</dt><dd>${esc(p.calendrier)}</dd><dt>Montant annoncé</dt><dd>${esc(p.montant)}</dd><dt>Source</dt><dd class="src"><a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(p.media)}</a>, ${fdate(p.date)}</dd></dl>
  <div class="sec"><h4><i data-i="truck"></i>Engins probables<span class="est">Estimation de l'agent</span></h4>${li(p.engins)}</div>
  <div class="sec"><h4><i data-i="key"></i>Location<span class="est">Estimation de l'agent</span></h4>${li(p.location)}</div>
  <div class="sec"><h4><i data-i="box"></i>Pièces<span class="est">Estimation de l'agent</span></h4>${li(p.pieces)}</div>
  <div class="sec"><h4><i data-i="tool"></i>Maintenance<span class="est">Estimation de l'agent</span></h4>${li(p.maint)}</div>
  <div class="sec"><h4><i data-i="mail"></i>Message d'approche pour le commercial<span class="est" style="background:#E8ECF0;color:#44546A">Brouillon, non envoyé</span></h4><div class="msg" id="msg">${esc(p.message)}</div><p style="margin:10px 0 0"><button class="btn pri" id="cp"><i data-i="copy"></i>Copier le message</button></p></div>
  ${arts?`<div class="sec"><h4><i data-i="eye"></i>Articles relus par l'agent (${p.nb_articles})</h4><ul class="arts">${arts}</ul></div>`:''}`;
  $('#cp').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(p.message);$('#cp').lastChild.textContent='Message copié'};
  icons($('#dr-c'));const d=$('#drawer');d.classList.add('on');d.setAttribute('aria-hidden','false');history.replaceState(null,'','#'+id);
}

function journal(){
  const pas=D.passage,b=$('#run');b.classList.add('busy');
  $('#jr-c').innerHTML=`<span class="pill p-Veille">Journal d'exécution</span><h2>Dernier passage réel de l'agent</h2>
  <p class="hint">Du ${abidjan(pas.debut)} au ${abidjan(pas.fin)} (heure d'Abidjan), articles des ${pas.fenetre_jours} derniers jours. L'agent repasse automatiquement chaque lundi à 7 h.</p>
  <div class="jsum"><div><b>${pas.sources}</b><span>sources lues</span></div><div><b>${pas.articles_lus}</b><span>articles lus</span></div><div><b>${pas.articles_retenus}</b><span>articles retenus</span></div><div><b>${pas.articles_ecartes}</b><span>écartés</span></div><div><b>${D.nb_projets}</b><span>projets qualifiés</span></div><div><b>${D.nb_signaux_a_qualifier}</b><span>signaux à qualifier</span></div></div>
  <ol class="jl">${D.journal.map(j=>`<li><time>${j.heure}</time><span>${esc(j.source)}</span><span class="${j.etat==='lu'?'ok':'ko'}">${j.etat==='lu'?j.retenus+' / '+j.articles_lus:esc(j.etat)}</span></li>`).join('')}</ol>
  <p class="hint">Écartés : doublons, articles hors chantier, hors Côte d'Ivoire ou trop anciens. Les signaux nouveaux sont listés dans le classeur, onglet « Signaux à qualifier ».</p>`;
  const d=$('#jr');d.classList.add('on');d.setAttribute('aria-hidden','false');
  const L2=[...document.querySelectorAll('.jl li')];L2.forEach((l,i)=>setTimeout(()=>{l.classList.add('on');if(i===L2.length-1)b.classList.remove('busy')},70*i));
}

function charts(){
  const P=D.projets,cnt=k=>{const o={};P.forEach(p=>o[p[k]]=(o[p[k]]||0)+1);return Object.entries(o).sort((a,b)=>b[1]-a[1])};
  // 1. anneau secteurs
  const s=cnt('secteur'),tot=P.length;let a=0,R=70,r=44,cx=90,cy=95,arcs='';
  s.forEach(([n,v],i)=>{const a0=a,a1=a+v/tot*2*Math.PI;a=a1;const p=(t,rr)=>[cx+rr*Math.sin(t),cy-rr*Math.cos(t)],L1=a1-a0>Math.PI?1:0,[x0,y0]=p(a0,R),[x1,y1]=p(a1,R),[x2,y2]=p(a1,r),[x3,y3]=p(a0,r);
    arcs+=`<path d="M${x0},${y0}A${R},${R} 0 ${L1} 1 ${x1},${y1}L${x2},${y2}A${r},${r} 0 ${L1} 0 ${x3},${y3}Z" fill="${PAL[i%PAL.length]}" stroke="#fff" stroke-width="2"><title>${n} : ${v}</title></path>`});
  const leg=s.map(([n,v],i)=>`<g transform="translate(190,${22+i*21})"><rect width="11" height="11" rx="3" fill="${PAL[i%PAL.length]}"/><text x="18" y="10" font-size="12" fill="#1F2A35">${esc(n)}</text><text x="150" y="10" font-size="12" font-weight="700" fill="#143852" text-anchor="end">${v}</text></g>`).join('');
  $('#c1').innerHTML=`<svg viewBox="0 0 350 ${Math.max(190,30+s.length*21)}">${arcs}<text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="22" font-weight="800" fill="#143852">${tot}</text><text x="${cx}" y="${cy+16}" text-anchor="middle" font-size="11" fill="#5F6E7B">projets</text>${leg}</svg>`;
  // 2. barres empilées par site et urgence
  const sites=[...new Set(P.map(p=>p.site))],U=['Haute','Moyenne','Veille'],W=330,bh=30;
  const mx=Math.max(...sites.map(si=>P.filter(p=>p.site===si).length));
  let g='';sites.forEach((si,i)=>{let x=110;const y=18+i*(bh+22);g+=`<text x="0" y="${y+bh/2+4}" font-size="12" fill="#1F2A35">${esc(si.replace(' (Yopougon)',''))}</text>`;
    U.forEach(u=>{const n=P.filter(p=>p.site===si&&p.urgence===u).length,w=n/mx*(W-150);if(n){g+=`<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="4" fill="${COL[u]}"><title>${u} : ${n}</title></rect>${w>18?`<text x="${x+w/2}" y="${y+bh/2+4}" font-size="11" fill="#fff" text-anchor="middle" font-weight="700">${n}</text>`:''}`;x+=w}});
    g+=`<text x="${x+6}" y="${y+bh/2+4}" font-size="12" font-weight="700" fill="#143852">${P.filter(p=>p.site===si).length}</text>`});
  g+=U.map((u,i)=>`<g transform="translate(${110+i*80},${22+sites.length*(bh+22)})"><rect width="10" height="10" rx="2" fill="${COL[u]}"/><text x="15" y="9" font-size="11" fill="#5F6E7B">${u}</text></g>`).join('');
  $('#c2').innerHTML=`<svg viewBox="0 0 ${W} ${40+sites.length*(bh+22)}">${g}</svg>`;
  // 3. articles lus et retenus par source
  const J=D.journal.slice().sort((a,b)=>b.articles_lus-a.articles_lus).slice(0,12),m3=Math.max(...J.map(j=>j.articles_lus),1),W3=600;
  let h='';J.forEach((j,i)=>{const y=6+i*24,lab=j.source.replace("Google Actualités : ","").replace(/ Côte d'Ivoire/g,'').slice(0,40),w1=j.articles_lus/m3*(W3-260),w2=j.retenus/m3*(W3-260);
    h+=`<text x="0" y="${y+12}" font-size="11" fill="#1F2A35">${esc(lab)}</text><rect x="230" y="${y}" width="${Math.max(w1,1)}" height="16" rx="3" fill="#DCE3EA"/><rect x="230" y="${y}" width="${Math.max(w2,1)}" height="16" rx="3" fill="#143852"/><text x="${236+w1}" y="${y+12}" font-size="11" fill="#5F6E7B">${j.retenus} / ${j.articles_lus}</text>`});
  h+=`<g transform="translate(230,${10+J.length*24})"><rect width="10" height="10" rx="2" fill="#143852"/><text x="15" y="9" font-size="11" fill="#5F6E7B">retenus</text><rect x="80" width="10" height="10" rx="2" fill="#DCE3EA"/><text x="95" y="9" font-size="11" fill="#5F6E7B">lus</text></g>`;
  $('#c3').innerHTML=`<svg viewBox="0 0 ${W3} ${26+J.length*24}">${h}</svg>`;
}
})();
