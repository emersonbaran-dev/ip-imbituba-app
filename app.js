let currentZoom = 1;
let currentBook = null;
let currentChapter = null;
let currentVerse = null;

function toggleMenu() {
  document.getElementById('side-menu').classList.toggle('open');
}

function showSection(section) {
  document.getElementById('side-menu').classList.remove('open');
  const content = document.getElementById('content');
  const titles = {
    home: 'Início', pastoral: 'Palavra Pastoral', tema: 'Tema, Missão e Objetivo',
    doutrina: 'Princípios Doutrinários', situacao: 'Situação Atual', objetivos: 'Objetivos e Fases',
    estrategia: 'Estratégia Anual', lideranca: 'Liderança 2026', dinamica: 'Dinâmica Semanal',
    agenda: 'Agenda 2026', calendario: 'Calendário 2026', avisos: 'Avisos do Pastor',
    biblia: 'Bíblia', leitura: 'Leitura Diária', canticos: 'Cânticos / Hinos', membresia: 'Membresia'
  };
  document.getElementById('header-title').textContent = titles[section] || 'IP Imbituba';

  switch(section) {
    case 'home': content.innerHTML = renderHome(); break;
    case 'pastoral': content.innerHTML = `<div class="card"><h2>Palavra Pastoral</h2><p style="white-space: pre-line;">${pastoralWord}</p></div>`; break;
    case 'tema': content.innerHTML = renderTema(); break;
    case 'doutrina': content.innerHTML = renderDoutrina(); break;
    case 'situacao': content.innerHTML = renderSituacao(); break;
    case 'objetivos': content.innerHTML = renderObjetivos(); break;
    case 'estrategia': content.innerHTML = renderEstrategia(); break;
    case 'lideranca': content.innerHTML = renderLideranca(); break;
    case 'dinamica': content.innerHTML = renderDinamica(); break;
    case 'agenda': content.innerHTML = renderAgenda(); break;
    case 'calendario': content.innerHTML = renderCalendario(); break;
    case 'avisos': content.innerHTML = renderAvisos(); break;
    case 'biblia': content.innerHTML = renderBiblia(); break;
    case 'leitura': content.innerHTML = renderLeitura(); break;
    case 'canticos': content.innerHTML = renderCanticos(); break;
    case 'membresia': content.innerHTML = renderMembresia(); break;
  }
}

function renderHome() {
  const today = new Date();
  const theme = Object.values(monthlyThemes)[today.getMonth()] || '';
  return `
    <div class="card">
      <div class="logo-area" style="text-align:center;">
        <div class="logo-bush"></div>
        <h2>${churchInfo.name}</h2>
        <p class="theme">${churchInfo.theme}</p>
        <p>${churchInfo.verse}</p>
      </div>
      <p>Pastor: ${churchInfo.pastor.name}</p>
      <p>${churchInfo.address}</p>
      <p>PIX: ${churchInfo.pix}</p>
    </div>
    <div class="card">
      <h3>Fotos do Instagram @ipbimbituba</h3>
      <div class="instagram-carousel">
        <div>Visite o Instagram da igreja para ver as fotos recentes</div>
        <div>Cultos, atividades e comunhão</div>
        <div>Sacerdotes do Mediador Jesus</div>
      </div>
      <a href="https://www.instagram.com/ipbimbituba" target="_blank" class="btn-secondary" style="display:block; text-align:center; text-decoration:none;">Abrir Instagram</a>
    </div>
    <div class="card">
      <h3>Tema do Mês</h3>
      <p>${theme}</p>
      <p><em>DOCES: Discipulado, Oração, Comunhão, Evangelização e Santificação</em></p>
    </div>
    <div class="card">
      <h3>Acesso Rápido</h3>
      <button class="btn-secondary" onclick="showSection('leitura')">Leitura Diária</button>
      <button class="btn-secondary" onclick="showSection('agenda')">Agenda</button>
      <button class="btn-secondary" onclick="showSection('biblia')">Bíblia</button>
      <button class="btn-secondary" onclick="showSection('avisos')">Avisos</button>
    </div>
  `;
}

function renderTema() {
  return `
    <div class="card"><h2>Tema</h2><p><strong>“Sacerdotes do Mediador Jesus”</strong> (1Tm 2.1,5)</p></div>
    <div class="card"><h2>Missão</h2><p>${mission}</p></div>
    <div class="card"><h2>Objetivo</h2><p>${objective}</p></div>
    <div class="card">
      <h2>Abrangência (Atos 1.8)</h2>
      <p><strong>Jerusalém:</strong> ${scope.jerusalem}</p>
      <p><strong>Judéia:</strong> ${scope.judea}</p>
      <p><strong>Samaria:</strong> ${scope.samaria}</p>
      <p><strong>Confins da Terra:</strong> ${scope.ends}</p>
    </div>
  `;
}

function renderDoutrina() {
  return `
    <div class="card"><h2>Cinco Princípios da Reforma</h2><ul>${doctrinal.fiveSolas.map(s => `<li>${s}</li>`).join('')}</ul></div>
    <div class="card"><h2>Cinco Pontos do Calvinismo</h2><ul>${doctrinal.fivePoints.map(p => `<li>${p}</li>`).join('')}</ul></div>
    <div class="card"><h2>Tema Norteador da Bíblia</h2><ul>${doctrinal.bibleTheme.map(t => `<li>${t}</li>`).join('')}</ul></div>
  `;
}

function renderSituacao() {
  return `
    <div class="card">
      <h2>Situação Atual - ${currentSituation.date}</h2>
      <p>Membros Comungantes: ${currentSituation.membersComungantes}</p>
      <p>Membros Não Comungantes: ${currentSituation.membersNaoComungantes}</p>
      <p>Lares membros: ${currentSituation.homes}</p>
      <p>Departamentos: ${currentSituation.departments.join(', ')}</p>
      <p>Oficiais: ${currentSituation.officers}</p>
      <p>Reuniões: ${currentSituation.meetings}</p>
    </div>
  `;
}

function renderObjetivos() {
  return `
    <div class="card"><h2>Objetivo 1: Acolhimento</h2><ul>${objectivesPhases.acolhimento.map(f => `<li>${f}</li>`).join('')}</ul></div>
    <div class="card"><h2>Objetivo 2: Imóvel</h2><ul>${objectivesPhases.imovel.map(f => `<li>${f}</li>`).join('')}</ul></div>
  `;
}

function renderEstrategia() {
  let html = '<div class="card"><h2>Estratégia Anual</h2>';
  const sections = {
    'Devocionário': strategy.devocionario, 'Discipular': strategy.discipular, 'Oração': strategy.oracao,
    'Divulgar a IPB na Cidade': strategy.divulgar, 'Evangelizar pessoas': strategy.evangelizar,
    'Preparo de Liderança': strategy.preparo, 'Sociedades Internas': strategy.sociedades,
    'Escola Dominical': strategy.ebd, 'Trabalhos Diferenciados': strategy.diferenciados,
    'Envolvimento com Concílios': strategy.concilios, 'Missões': strategy.missoes,
    'Capelania': strategy.capelania, 'Seminarista': strategy.seminarista
  };
  for (const [title, items] of Object.entries(sections)) {
    html += `<h3>${title}</h3><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  }
  return html + '</div>';
}

function renderLideranca() {
  return `
    <div class="card">
      <h2>Liderança em 2026</h2>
      <p><strong>Pastor Efetivo Eleito:</strong> ${leadership.pastor}</p>
      <h3>Conselho</h3>
      <p>Presidente: ${leadership.conselho.presidente}</p>
      <p>Vice-Pres.: ${leadership.conselho.vice}</p>
      <p>Secretário: ${leadership.conselho.secretario}</p>
      <p>Tesoureiro: ${leadership.conselho.tesoureiro}</p>
      <p>Representante PLSC: ${leadership.conselho.representante}</p>
      <h3>Departamentos</h3>
      <p>Escola Dominical: ${leadership.ebd}</p>
      <p>UPH: ${leadership.uph}</p>
      <p>SAF: ${leadership.saf}</p>
      <p>UPA: ${leadership.upa}</p>
      <p>Departamento Infantil (UCP): ${leadership.infantil}</p>
      <p>Trabalho Casais: ${leadership.casais}</p>
      <p>Grupo de Louvor: ${leadership.louvor}</p>
      <p>Capelania Recuperação: ${leadership.capelaniaRecuperacao}</p>
      <p>Capelania Militar: ${leadership.capelaniaMilitar}</p>
    </div>
  `;
}

function renderDinamica() {
  return `<div class="card"><h2>Dinâmica Semanal da Igreja</h2>${weeklyDynamics.map(d => `<p><strong>${d.day}:</strong> ${d.time} - ${d.activity}</p>`).join('')}</div>`;
}

function renderAgenda() {
  const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  let tabs = '<div class="month-tabs">';
  months.forEach((m, i) => {
    const key = String(i+1).padStart(2,'0');
    tabs += `<button onclick="showMonthAgenda('${key}')">${m}</button>`;
  });
  tabs += '</div><div id="month-content"></div>';
  setTimeout(() => showMonthAgenda('01'), 50);
  return `<div class="card"><h2>Agenda de Programações - 2026</h2>${tabs}</div>`;
}

function showMonthAgenda(monthKey) {
  const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const monthName = months[parseInt(monthKey)-1];
  const theme = Object.values(monthlyThemes)[parseInt(monthKey)-1];
  const bdays = birthdays[monthKey] || [];
  const evts = events[monthKey] || [];
  let html = `<h3>${monthName}/2026 - ${theme}</h3>`;
  if (bdays.length) html += '<h4>Aniversariantes</h4><ul>' + bdays.map(b => `<li>${b}</li>`).join('') + '</ul>';
  if (evts.length) html += '<h4>Programação</h4><ul>' + evts.map(e => `<li>${e.day}${e.time ? ' às ' + e.time : ''}: ${e.activity}${e.dept ? ' (' + e.dept + ')' : ''}</li>`).join('') + '</ul>';
  if (!bdays.length && !evts.length) html += '<p>Nenhuma programação específica listada.</p>';
  document.getElementById('month-content').innerHTML = html;
}

function renderCalendario() {
  return `<div class="card"><h2>Calendário 2026</h2><p>Consulte a agenda mensal para detalhes das programações e aniversariantes.</p><button class="btn-secondary" onclick="showSection('agenda')">Ver Agenda Detalhada</button></div>`;
}

function renderAvisos() {
  let html = '<div class="card"><h2>Avisos do Pastor</h2>';
  if (typeof pastorAnnouncements === 'undefined' || !pastorAnnouncements.length) {
    html += '<p>Nenhum aviso no momento. Edite o arquivo data.js para adicionar.</p>';
  } else {
    pastorAnnouncements.forEach(a => {
      html += `<div class="announcement"><strong>${a.date} - ${a.title}</strong><p>${a.text}</p></div>`;
    });
  }
  return html + '</div>';
}

const ABBRS = ["Gn","Ex","Lv","Nm","Dt","Js","Jz","Rt","1Sm","2Sm","1Rs","2Rs","1Cr","2Cr","Ed","Ne","Et","Jó","Sl","Pv","Ec","Ct","Is","Jr","Lm","Ez","Dn","Os","Jl","Am","Ob","Jn","Mq","Na","Hc","Sf","Ag","Zc","Ml","Mt","Mc","Lc","Jo","At","Rm","1Co","2Co","Gl","Ef","Fp","Cl","1Ts","2Ts","1Tm","2Tm","Tt","Fm","Hb","Tg","1Pe","2Pe","1Jo","2Jo","3Jo","Jd","Ap"];
bibleBooks.forEach((book, index) => {
  book.abbr = ABBRS[index];
  book.test = index < 39 ? "VT" : "NT";
});

let chapterVerses = [];

function renderBiblia() {
  currentBook = null;
  currentChapter = null;
  currentVerse = null;
  const vt = bibleBooks.filter((b) => b.test === "VT");
  const nt = bibleBooks.filter((b) => b.test === "NT");
  const buttons = (list) => list.map((b) => `<button type="button" class="small" onclick="selectBook('${b.abbr}')">${b.abbr}</button>`).join("");
  return `<div class="card"><h2>Bíblia</h2>
    <p class="note">Texto da Bíblia Livre, baseada em Almeida (uso livre, com atribuição). A Revista e Atualizada (ARA) é protegida e não pode ser copiada neste app.</p>
    <h3>Antigo Testamento</h3><div class="bible-controls">${buttons(vt)}</div>
    <h3>Novo Testamento</h3><div class="bible-controls">${buttons(nt)}</div>
    <div id="bible-nav"></div><div id="bible-text"></div></div>`;
}

function selectBook(abbr) {
  currentBook = bibleBooks.find((b) => b.abbr === abbr);
  currentChapter = null;
  currentVerse = null;
  chapterVerses = [];
  currentZoom = 1;
  let html = `<h3>${currentBook.name}</h3><button type="button" class="small" onclick="showSection('biblia')">← Livros</button><div class="bible-controls">`;
  for (let i = 1; i <= currentBook.chapters; i++) html += `<button type="button" class="small" onclick="selectChapter(${i})">${i}</button>`;
  html += "</div>";
  document.getElementById("bible-nav").innerHTML = html;
  document.getElementById("bible-text").innerHTML = "";
}

async function selectChapter(ch) {
  currentChapter = ch;
  currentVerse = null;
  currentZoom = 1;
  chapterVerses = [];
  const textDiv = document.getElementById("bible-text");
  textDiv.innerHTML = "<p>Carregando versículos...</p>";
  try {
    const res = await fetch(`https://api.midvash.com/v1/almeida-livre/${currentBook.api}/${ch}`);
    if (!res.ok) throw new Error("http");
    const data = await res.json();
    const verses = data && data.data && data.data.verses;
    if (!Array.isArray(verses) || !verses.length) throw new Error("vazio");
    chapterVerses = verses;
    let html = `<h3>${currentBook.name} ${ch}</h3><button type="button" class="small" onclick="selectBook('${currentBook.abbr}')">← Capítulos</button><div class="bible-controls">`;
    verses.forEach((_, i) => { html += `<button type="button" class="small" onclick="selectVerse(${i})">${i + 1}</button>`; });
    html += "</div>";
    document.getElementById("bible-nav").innerHTML = html;
    textDiv.innerHTML = "";
  } catch (err) {
    textDiv.innerHTML = `<p>Não foi possível carregar este capítulo.</p><button type="button" class="small" onclick="selectChapter(${ch})">Tentar de novo</button>`;
  }
}

function selectVerse(index) {
  currentVerse = index;
  currentZoom = 1;
  const text = chapterVerses[index] || "";
  document.getElementById("bible-text").innerHTML = `
    <h4>${currentBook.name} ${currentChapter}:${index + 1}</h4>
    <div class="zoom-controls">
      <button type="button" onclick="zoomText(-1)">A-</button>
      <button type="button" onclick="zoomText(1)">A+</button>
      <span>Zoom: 1x</span>
    </div>
    <div class="verse" id="verse-content">${escapeHtml(text)}</div>
    <button type="button" class="small" onclick="selectChapter(${currentChapter})">← Versículos</button>`;
}

function zoomText(dir) {
  currentZoom = Math.max(1, Math.min(4, currentZoom + dir));
  const el = document.getElementById("verse-content");
  if (el) el.style.fontSize = `${1 + (currentZoom - 1) * 0.45}rem`;
  const span = document.querySelector(".zoom-controls span");
  if (span) span.textContent = `Zoom: ${currentZoom}x`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, (ch) => ({
    "&": "\u0026amp;",
    "<": "\u0026lt;",
    ">": "\u0026gt;",
    '"': "\u0026quot;"
  }[ch]));
}

function renderLeitura() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  const bookIndex = Math.floor(dayOfYear / 5) % bibleBooks.length;
  const selected = bibleBooks[bookIndex];
  const ch = (dayOfYear % selected.chapters) + 1;
  const theme = Object.values(monthlyThemes)[today.getMonth()];
  return `
    <div class="card">
      <h2>Leitura Diária</h2>
      <p><strong>Hoje:</strong> ${selected.name} ${ch}</p>
      <p><strong>Tema do mês:</strong> ${theme}</p>
      <h3>Meditação</h3>
      <p>Como sacerdotes do Mediador Jesus, meditemos sobre ${theme.toLowerCase()}. Leia o capítulo e reflita em como viver o sacerdócio real, seguindo o acróstico DOCES: Discipulado, Oração, Comunhão, Evangelização e Santificação.</p>
      <button class="btn-secondary" onclick="showSection('biblia')">Ir para a Bíblia</button>
    </div>
  `;
}

function renderCanticos() {
  return `
    <div class="card">
      <h2>Cânticos / Hinos</h2>
      <p class="note">Lista de títulos do Anuário. Consulte o hinário autorizado para as letras (uso interno).</p>
      <input type="search" id="hymn-search" placeholder="Buscar hino..." oninput="filterHymns()">
      <div id="hymn-list"></div>
      <div id="hymn-view"></div>
    </div>
  `;
}

function filterHymns() {
  const q = document.getElementById('hymn-search').value.toLowerCase();
  const list = document.getElementById('hymn-list');
  const filtered = (typeof songTitles !== 'undefined' ? songTitles : []).filter(s => s.toLowerCase().includes(q));
  list.innerHTML = filtered.slice(0, 40).map(s => `<button class="small" style="display:block; width:100%; text-align:left; margin:0.2rem 0;" onclick="showHymn('${s.replace(/'/g, "\\'")}')">${s}</button>`).join('') || '<p>Nenhum hino encontrado.</p>';
}

function showHymn(title) {
  currentZoom = 1;
  document.getElementById('hymn-view').innerHTML = `
    <h3>${title}</h3>
    <div class="zoom-controls">
      <button onclick="zoomHymn(-1)">A-</button>
      <button onclick="zoomHymn(1)">A+</button>
      <span>Zoom: 1x</span>
    </div>
    <div class="hymn-text" id="hymn-content" style="font-size:1rem;">
      <p><em>Letra completa no hinário Novo Cântico ou material autorizado da igreja.</em></p>
    </div>
    <button class="small" onclick="document.getElementById('hymn-view').innerHTML=''">← Voltar</button>
  `;
}

function zoomHymn(dir) {
  currentZoom = Math.max(1, Math.min(4, currentZoom + dir));
  const el = document.getElementById('hymn-content');
  if (el) el.style.fontSize = `${1 + (currentZoom-1)*0.3}rem`;
  const span = document.querySelector('#hymn-view .zoom-controls span');
  if (span) span.textContent = `Zoom: ${currentZoom}x`;
}

function renderMembresia() {
  let html = '<div class="card"><h2>I - Membro Comungante</h2>';
  membersComungantes.forEach((m, i) => {
    html += `<div class="member-item"><strong>${i+1} – ${m.name}</strong><br>${m.address}<br>Tel/Cel: ${m.phone} | Aniv.: ${m.birthday}<br>e-mail: ${m.email}</div>`;
  });
  html += '</div><div class="card"><h2>II - Membro Não-Comungante</h2>';
  membersNaoComungantes.forEach((m, i) => {
    html += `<div class="member-item"><strong>${i+1} – ${m.name}</strong><br>Pai: ${m.pai} | Mãe: ${m.mae} | Aniv.: ${m.birthday}</div>`;
  });
  return html + '</div>';
}

function boot() {
  try { showSection('home'); }
  catch (err) {
    const content = document.getElementById('content');
    if (content) content.innerHTML = '<div class="card"><p>Erro ao abrir: ' + escapeHtml(err && err.message) + '</p></div>';
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
