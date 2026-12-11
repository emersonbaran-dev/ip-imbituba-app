function toggleMenu() {
  document.getElementById('side-menu').classList.toggle('open');
}

function showSection(section) {
  document.getElementById('side-menu').classList.remove('open');
  const content = document.getElementById('content');
  const titles = {
    home: 'Início',
    pastoral: 'Palavra Pastoral',
    tema: 'Tema, Missão e Objetivo',
    doutrina: 'Princípios Doutrinários',
    situacao: 'Situação Atual',
    objetivos: 'Objetivos e Fases',
    estrategia: 'Estratégia Anual',
    lideranca: 'Liderança 2026',
    dinamica: 'Dinâmica Semanal',
    agenda: 'Agenda 2026',
    calendario: 'Calendário 2026',
    avisos: 'Avisos do Pastor',
    biblia: 'Bíblia',
    leitura: 'Leitura Diária',
    canticos: 'Cânticos Espirituais',
    membresia: 'Membresia'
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
      <h2>Bem-vindo!</h2>
      <p><strong>${churchInfo.name}</strong></p>
      <p class="theme">Tema 2026: ${churchInfo.theme}</p>
      <p>${churchInfo.verse}</p>
      <p>Pastor: ${churchInfo.pastor.name}</p>
      <p>Endereço: ${churchInfo.address}</p>
      <p>PIX: ${churchInfo.pix}</p>
      <p>Contato: ${churchInfo.phone}</p>
    </div>
    <div class="card">
      <h3>Tema do Mês</h3>
      <p>${theme}</p>
      <p><em>Acróstico DOCES: Discipulado, Oração, Comunhão, Evangelização e Santificação</em></p>
    </div>
    <div class="card">
      <h3>Acesso Rápido</h3>
      <button class="btn-secondary" onclick="showSection('leitura')">Leitura Diária</button>
      <button class="btn-secondary" onclick="showSection('agenda')">Agenda do Mês</button>
      <button class="btn-secondary" onclick="showSection('biblia')">Ler a Bíblia</button>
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
    'Devocionário': strategy.devocionario,
    'Discipular': strategy.discipular,
    'Oração': strategy.oracao,
    'Divulgar a IPB na Cidade': strategy.divulgar,
    'Evangelizar pessoas': strategy.evangelizar,
    'Preparo de Liderança': strategy.preparo,
    'Sociedades Internas': strategy.sociedades,
    'Escola Dominical': strategy.ebd,
    'Trabalhos Diferenciados': strategy.diferenciados,
    'Envolvimento com Concílios': strategy.concilios,
    'Missões': strategy.missoes,
    'Capelania': strategy.capelania,
    'Seminarista': strategy.seminarista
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
  return `<div class="card"><h2>Calendário 2026</h2><p>Consulte a agenda mensal para detalhes.</p><button class="btn-secondary" onclick="showSection('agenda')">Ver Agenda Detalhada</button></div>`;
}

function renderAvisos() {
  let html = '<div class="card"><h2>Avisos do Pastor</h2>';
  if (!pastorAnnouncements || pastorAnnouncements.length === 0) {
    html += '<p>Nenhum aviso no momento.</p>';
  } else {
    pastorAnnouncements.forEach(a => {
      html += `<div class="announcement"><strong>${a.date} - ${a.title}</strong><p>${a.text}</p></div>`;
    });
  }
  html += '<p class="note">Para atualizar avisos, edite o arquivo data.js no GitHub.</p></div>';
  return html;
}

function renderBiblia() {
  let bookOptions = bibleBooks.map(b => `<option value="${b.api}">${b.name}</option>`).join('');
  return `
    <div class="card">
      <h2>Bíblia</h2>
      <p><em>Nota: A ARA é protegida por direitos autorais. Usamos Almeida 1911 (domínio público). Para ARA oficial use YouVersion.</em></p>
      <div class="bible-controls">
        <select id="book-select" onchange="updateChapterSelect()">${bookOptions}</select>
        <select id="chapter-select"></select>
        <button class="small" onclick="loadChapter()">Carregar Capítulo</button>
      </div>
      <div id="bible-text"></div>
    </div>
  `;
}

function updateChapterSelect() {
  const bookApi = document.getElementById('book-select').value;
  const book = bibleBooks.find(b => b.api === bookApi);
  const select = document.getElementById('chapter-select');
  select.innerHTML = '';
  for (let i = 1; i <= book.chapters; i++) {
    select.innerHTML += `<option value="${i}">Capítulo ${i}</option>`;
  }
}

async function loadChapter() {
  const book = document.getElementById('book-select').value;
  const chapter = document.getElementById('chapter-select').value;
  const textDiv = document.getElementById('bible-text');
  textDiv.innerHTML = '<p>Carregando...</p>';
  try {
    const response = await fetch(`https://api.midvash.com/v1/alm1911/${book}/${chapter}`);
    const data = await response.json();
    if (data.data && data.data.text) {
      const bookName = bibleBooks.find(b => b.api === book)?.name || book;
      textDiv.innerHTML = `<h3>${bookName} ${chapter}</h3><div class="verse">${data.data.text.replace(/\n/g, '<br>')}</div>`;
    } else {
      textDiv.innerHTML = '<p>Não foi possível carregar o capítulo.</p>';
    }
  } catch (err) {
    textDiv.innerHTML = '<p>Erro ao carregar. Verifique a conexão.</p>';
  }
}

function renderLeitura() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  let remaining = dayOfYear;
  let selectedBook = bibleBooks[0];
  let selectedChapter = 1;
  for (const book of bibleBooks) {
    if (remaining <= book.chapters) {
      selectedBook = book;
      selectedChapter = remaining;
      break;
    }
    remaining -= book.chapters;
  }
  const theme = Object.values(monthlyThemes)[today.getMonth()];
  return `
    <div class="card">
      <h2>Leitura Diária</h2>
      <p><strong>Hoje:</strong> ${selectedBook.name} ${selectedChapter}</p>
      <p><strong>Tema do mês:</strong> ${theme}</p>
      <h3>Meditação</h3>
      <p>Como sacerdotes do Mediador Jesus, meditemos sobre ${theme.toLowerCase()}. Leia o capítulo e reflita em como viver o sacerdócio real, seguindo o acróstico DOCES.</p>
      <button class="btn-secondary" onclick="loadDailyChapter('${selectedBook.api}', ${selectedChapter})">Ler Capítulo Agora</button>
      <div id="daily-text"></div>
    </div>
  `;
}

async function loadDailyChapter(book, chapter) {
  const textDiv = document.getElementById('daily-text');
  textDiv.innerHTML = '<p>Carregando leitura...</p>';
  try {
    const response = await fetch(`https://api.midvash.com/v1/alm1911/${book}/${chapter}`);
    const data = await response.json();
    if (data.data && data.data.text) {
      const bookName = bibleBooks.find(b => b.api === book)?.name || book;
      textDiv.innerHTML = `<h4>${bookName} ${chapter}</h4><div class="verse">${data.data.text.replace(/\n/g, '<br>')}</div>`;
    }
  } catch (err) {
    textDiv.innerHTML = '<p>Erro ao carregar a leitura.</p>';
  }
}

function renderCanticos() {
  return `<div class="card"><h2>Cânticos Espirituais</h2><p>Lista de cânticos (letras protegidas - consulte hinário ou apps de louvor):</p><ul>${songTitles.map(s => `<li>${s}</li>`).join('')}</ul></div>`;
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

// Inicia direto na home
document.addEventListener('DOMContentLoaded', () => {
  showSection('home');
  setTimeout(updateChapterSelect, 100);
});
