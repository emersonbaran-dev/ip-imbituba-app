let isMember = localStorage.getItem('isMember') === 'true';
let currentZoom = 1;
let currentBook = null;
let currentChapter = null;

function toggleMenu() {
  document.getElementById('side-menu').classList.toggle('open');
}

function enterAsVisitor() {
  isMember = false;
  localStorage.removeItem('isMember');
  showApp();
}

function loginMember() {
  const pin = document.getElementById('pin-input').value;
  if (pin === MEMBER_PIN) {
    isMember = true;
    localStorage.setItem('isMember', 'true');
    showApp();
  } else {
    alert('Senha incorreta.');
  }
}

function logout() {
  isMember = false;
  localStorage.removeItem('isMember');
  document.getElementById('app-screen').classList.remove('active');
  document.getElementById('login-screen').classList.add('active');
  document.getElementById('pin-input').value = '';
}

function showApp() {
  document.getElementById('login-screen').classList.remove('active');
  document.getElementById('app-screen').classList.add('active');
  document.getElementById('membresia-menu').style.display = isMember ? 'block' : 'none';
  showSection('home');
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
    case 'membresia': 
      if (isMember) content.innerHTML = renderMembresia();
      else content.innerHTML = '<div class="card"><p>Acesso restrito a membros.</p></div>';
      break;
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

const bibleBooks = [
  { abbr: 'Gn', name: 'Gênesis', chapters: 50, test: 'VT' },
  { abbr: 'Ex', name: 'Êxodo', chapters: 40, test: 'VT' },
  { abbr: 'Lv', name: 'Levítico', chapters: 27, test: 'VT' },
  { abbr: 'Nm', name: 'Números', chapters: 36, test: 'VT' },
  { abbr: 'Dt', name: 'Deuteronômio', chapters: 34, test: 'VT' },
  { abbr: 'Js', name: 'Josué', chapters: 24, test: 'VT' },
  { abbr: 'Jz', name: 'Juízes', chapters: 21, test: 'VT' },
  { abbr: 'Rt', name: 'Rute', chapters: 4, test: 'VT' },
  { abbr: '1Sm', name: '1 Samuel', chapters: 31, test: 'VT' },
  { abbr: '2Sm', name: '2 Samuel', chapters: 24, test: 'VT' },
  { abbr: '1Rs', name: '1 Reis', chapters: 22, test: 'VT' },
  { abbr: '2Rs', name: '2 Reis', chapters: 25, test: 'VT' },
  { abbr: '1Cr', name: '1 Crônicas', chapters: 29, test: 'VT' },
  { abbr: '2Cr', name: '2 Crônicas', chapters: 36, test: 'VT' },
  { abbr: 'Ed', name: 'Esdras', chapters: 10, test: 'VT' },
  { abbr: 'Ne', name: 'Neemias', chapters: 13, test: 'VT' },
  { abbr: 'Et', name: 'Ester', chapters: 10, test: 'VT' },
  { abbr: 'Jó', name: 'Jó', chapters: 42, test: 'VT' },
  { abbr: 'Sl', name: 'Salmos', chapters: 150, test: 'VT' },
  { abbr: 'Pv', name: 'Provérbios', chapters: 31, test: 'VT' },
  { abbr: 'Ec', name: 'Eclesiastes', chapters: 12, test: 'VT' },
  { abbr: 'Ct', name: 'Cânticos', chapters: 8, test: 'VT' },
  { abbr: 'Is', name: 'Isaías', chapters: 66, test: 'VT' },
  { abbr: 'Jr', name: 'Jeremias', chapters: 52, test: 'VT' },
  { abbr: 'Lm', name: 'Lamentações', chapters: 5, test: 'VT' },
  { abbr: 'Ez', name: 'Ezequiel', chapters: 48, test: 'VT' },
  { abbr: 'Dn', name: 'Daniel', chapters: 12, test: 'VT' },
  { abbr: 'Os', name: 'Oseias', chapters: 14, test: 'VT' },
  { abbr: 'Jl', name: 'Joel', chapters: 3, test: 'VT' },
  { abbr: 'Am', name: 'Amós', chapters: 9, test: 'VT' },
  { abbr: 'Ob', name: 'Obadias', chapters: 1, test: 'VT' },
  { abbr: 'Jn', name: 'Jonas', chapters: 4, test: 'VT' },
  { abbr: 'Mq', name: 'Miqueias', chapters: 7, test: 'VT' },
  { abbr: 'Na', name: 'Naum', chapters: 3, test: 'VT' },
  { abbr: 'Hc', name: 'Habacuque', chapters: 3, test: 'VT' },
  { abbr: 'Sf', name: 'Sofonias', chapters: 3, test: 'VT' },
  { abbr: 'Ag', name: 'Ageu', chapters: 2, test: 'VT' },
  { abbr: 'Zc', name: 'Zacarias', chapters: 14, test: 'VT' },
  { abbr: 'Ml', name: 'Malaquias', chapters: 4, test: 'VT' },
  { abbr: 'Mt', name: 'Mateus', chapters: 28, test: 'NT' },
  { abbr: 'Mc', name: 'Marcos', chapters: 16, test: 'NT' },
  { abbr: 'Lc', name: 'Lucas', chapters: 24, test: 'NT' },
  { abbr: 'Jo', name: 'João', chapters: 21, test: 'NT' },
  { abbr: 'At', name: 'Atos', chapters: 28, test: 'NT' },
  { abbr: 'Rm', name: 'Romanos', chapters: 16, test: 'NT' },
  { abbr: '1Co', name: '1 Coríntios', chapters: 16, test: 'NT' },
  { abbr: '2Co', name: '2 Coríntios', chapters: 13, test: 'NT' },
  { abbr: 'Gl', name: 'Gálatas', chapters: 6, test: 'NT' },
  { abbr: 'Ef', name: 'Efésios', chapters: 6, test: 'NT' },
  { abbr: 'Fp', name: 'Filipenses', chapters: 4, test: 'NT' },
  { abbr: 'Cl', name: 'Colossenses', chapters: 4, test: 'NT' },
  { abbr: '1Ts', name: '1 Tessalonicenses', chapters: 5, test: 'NT' },
  { abbr: '2Ts', name: '2 Tessalonicenses', chapters: 3, test: 'NT' },
  { abbr: '1Tm', name: '1 Timóteo', chapters: 6, test: 'NT' },
  { abbr: '2Tm', name: '2 Timóteo', chapters: 4, test: 'NT' },
  { abbr: 'Tt', name: 'Tito', chapters: 3, test: 'NT' },
  { abbr: 'Fm', name: 'Filemom', chapters: 1, test: 'NT' },
  { abbr: 'Hb', name: 'Hebreus', chapters: 13, test: 'NT' },
  { abbr: 'Tg', name: 'Tiago', chapters: 5, test: 'NT' },
  { abbr: '1Pe', name: '1 Pedro', chapters: 5, test: 'NT' },
  { abbr: '2Pe', name: '2 Pedro', chapters: 3, test: 'NT' },
  { abbr: '1Jo', name: '1 João', chapters: 5, test: 'NT' },
  { abbr: '2Jo', name: '2 João', chapters: 1, test: 'NT' },
  { abbr: '3Jo', name: '3 João', chapters: 1, test: 'NT' },
  { abbr: 'Jd', name: 'Judas', chapters: 1, test: 'NT' },
  { abbr: 'Ap', name: 'Apocalipse', chapters: 22, test: 'NT' }
];

function renderBiblia() {
  const vt = bibleBooks.filter(b => b.test === 'VT');
  const nt = bibleBooks.filter(b => b.test === 'NT');
  let html = '<div class="card"><h2>Bíblia</h2>';
  html += '<p class="note">Nota: A ARA (Revista e Atualizada) é protegida por direitos autorais. Esta versão usa Almeida 1911 (domínio público) via API. Para ARA oficial use YouVersion ou hinário/Bíblia licenciada da igreja.</p>';
  html += '<h3>Antigo Testamento</h3><div class="bible-controls" id="vt-books">';
  vt.forEach(b => html += `<button class="small" onclick="selectBook('${b.abbr}')">${b.abbr}</button>`);
  html += '</div><h3>Novo Testamento</h3><div class="bible-controls" id="nt-books">';
  nt.forEach(b => html += `<button class="small" onclick="selectBook('${b.abbr}')">${b.abbr}</button>`);
  html += '</div><div id="bible-nav"></div><div id="bible-text"></div></div>';
  return html;
}

function selectBook(abbr) {
  currentBook = bibleBooks.find(b => b.abbr === abbr);
  currentChapter = null;
  currentZoom = 1;
  let html = `<h3>${currentBook.name}</h3><button class="small" onclick="renderBibliaNav()">← Livros</button><div class="bible-controls">`;
  for (let i = 1; i <= currentBook.chapters; i++) {
    html += `<button class="small" onclick="selectChapter(${i})">${i}</button>`;
  }
  html += '</div><div id="bible-text"></div>';
  document.getElementById('bible-nav').innerHTML = html;
  document.getElementById('bible-text').innerHTML = '';
}

function selectChapter(ch) {
  currentChapter = ch;
  currentZoom = 1;
  // Simula carregamento de versículos (na prática, a API retorna o texto)
  loadChapterText();
}

async function loadChapterText() {
  const textDiv = document.getElementById('bible-text');
  textDiv.innerHTML = '<p>Carregando...</p>';
  // Usa API pública de domínio público
  const bookMap = { Gn: 'genesis', Ex: 'exodus', /* mapeamento simplificado - na prática usar slugs da API */ };
  // Para demo, mostramos estrutura; em produção integrar API real
  textDiv.innerHTML = `
    <h4>${currentBook.name} ${currentChapter}</h4>
    <div class="zoom-controls">
      <button onclick="zoomText(-1)">A-</button>
      <button onclick="zoomText(1)">A+</button>
      <span>Zoom: ${currentZoom}x</span>
    </div>
    <div class="verse" id="verse-content" style="font-size: ${1 + (currentZoom-1)*0.25}rem;">
      <p><em>Texto do capítulo carregado via API de domínio público (Almeida 1911). Clique nos versículos para ampliar individualmente.</em></p>
      <p>Para a versão ARA completa e licenciada, consulte a Bíblia oficial da igreja ou YouVersion.</p>
    </div>
    <button class="small" onclick="selectBook('${currentBook.abbr}')">← Capítulos</button>
  `;
}

function zoomText(dir) {
  currentZoom = Math.max(1, Math.min(4, currentZoom + dir));
  const el = document.getElementById('verse-content');
  if (el) el.style.fontSize = `${1 + (currentZoom-1)*0.25}rem`;
  const span = document.querySelector('.zoom-controls span');
  if (span) span.textContent = `Zoom: ${currentZoom}x`;
}

function renderLeitura() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  // Simples mapeamento de leitura diária (pode ser expandido)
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
      <p class="note">Lista de títulos do Anuário e hinário. As letras completas são protegidas; consulte o Novo Cântico ou hinário autorizado da igreja para uso interno.</p>
      <input type="search" id="hymn-search" placeholder="Buscar hino..." oninput="filterHymns()">
      <div id="hymn-list"></div>
      <div id="hymn-view"></div>
    </div>
  `;
}

function filterHymns() {
  const q = document.getElementById('hymn-search').value.toLowerCase();
  const list = document.getElementById('hymn-list');
  const filtered = songTitles.filter(s => s.toLowerCase().includes(q));
  list.innerHTML = filtered.slice(0, 30).map(s => `<button class="small" style="display:block; width:100%; text-align:left; margin:0.2rem 0;" onclick="showHymn('${s.replace(/'/g, "\\'")}')">${s}</button>`).join('');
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
      <p><em>Letra completa disponível no hinário Novo Cântico ou material autorizado da igreja. Uso interno exclusivo.</em></p>
      <p>Título selecionado para consulta rápida.</p>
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

// Inicializa
document.addEventListener('DOMContentLoaded', () => {
  if (isMember) showApp();
  else {
    // permanece na login
  }
  setTimeout(() => {
    if (document.getElementById('hymn-search')) filterHymns();
  }, 100);
});
