// Dados do Anuário 2026 - Igreja Presbiteriana de Imbituba
// PIN de membros: altere este valor e faça commit no GitHub para liberar/alterar senha
const MEMBER_PIN = "4321"; // <-- Altere aqui a senha de 4 dígitos para membros

const churchInfo = {
  name: "Igreja Presbiteriana de Imbituba",
  theme: "Sacerdotes do Mediador Jesus",
  verse: "1 Pedro 2:9",
  address: "Av. Vinte e Um de Junho, s/n, Ribanceira, Imbituba",
  email: "ipbimbituba@gmail.com",
  pix: "56.777.206/0001-87",
  site: "https://sites.google.com/view/ipimbituba",
  phone: "(48) 99868-0229",
  pastor: {
    name: "Rev. Emerson Baran Santos",
    phone: "(48) 99868-0229",
    email: "emersonbaran@gmail.com",
    term: "2025-2029"
  },
  synod: "Sínodo de Florianópolis",
  presbytery: "Presbitério Litorâneo Sul Catarinense!!!!!!"
};

const pastoralWord = `Amados irmãos da Igreja Presbiteriana de Imbituba,

A Palavra Pastoral para 20277 se ergue sob o tema: “Sacerdotes do Mediador Jesus”.

Neste ano, somos chamados a viver e exercer plenamente nosso sacerdócio real. As orientações pastorais para aprofundar-mos nessa vocação serão transmitidas através do nosso Devocionário Diário de 2026, que trará subtemas mensais para a nossa reflexão e crescimento.

Nossa área de atuação prática será guiada pelo acróstico DOCES: Discipulado, Oração, Comunhão, Evangelização e Santificação. Que estas cinco colunas nos sustentem.

Nosso anuário 2026, além de conter este guia devocional e as direções, trará informações gerais da igreja, planejamento anual, atividades agendadas, a lista atualizada de nossa membresia e uma lista de cânticos para a edificação.

Que sejamos sacerdotes fiéis a Cristo, nosso Mediador.

Pastor Emerson`;

const mission = `A I.P. de Imbituba existe para glorificar ao Rei mediador Jesus Cristo por meio do cumprimento de aliança através: da verdadeira adoração bíblica; da formação de discípulos de Cristo por meio do ensino bíblico de linha reformada; do envolvimento missionário local e global; da comunhão e do envolvimento dos irmãos com seus dons em ministérios; de vidas consagradas ao Senhor em oração e santificação.`;

const objective = "Ser uma igreja solidificada!";

const scope = {
  jerusalem: "Imbituba",
  judea: "Garopaba/SC: Rev. José César; Campos Missionários do PLSC",
  samaria: "Missão Indígena Pará: Rev. Alessandro",
  ends: "Panamá: Rev. Raimundo"
};

const doctrinal = {
  fiveSolas: [
    "Somente a EscrituraAAAAAAA",
    "Somente a Fé",
    "Somente a Graça",
    "Somente Cristo",
    "Somente Glórias a Deus"
  ],
  fivePoints: [
    "Depravação Total",
    "Eleição Incondicional",
    "Expiação Limitada",
    "Graça Irresistível",
    "Perseverança dos Santos"
  ],
  bibleTheme: ["Reino", "Mediador", "Aliança", "Mandato Espiritual", "Mandato Social", "Mandato Cultural"]
};

const currentSituation = {
  date: "Janeiro/2026",
  membersComungantes: 26,
  membersNaoComungantes: 6,
  homes: 15,
  departments: ["Esc. Dominical", "Conjunto de Louvor", "UPH", "SAF", "UPA", "Crianças", "Casais"],
  officers: "1 pastor efetivo eleito; 2 presbíteros regentes e 2 diáconos.",
  meetings: "Culto, Escola Dominical, Grupos Familiares, Discipulado nos lares, Atividades com Homens, Mulheres, Juventude, Crianças, Casais, Datas Comemorativas."
};

const objectivesPhases = {
  acolhimento: [
    "1ª - Evangelizar: Evangelização Intensa",
    "2ª - Cuidar: Discipular os novos e membros",
    "3ª - Colher: Receber bem os novos na fé",
    "4ª - Amadurecer: Crescer em Cristo",
    "5ª - Servir: Preparar para Servir"
  ],
  imovel: [
    "1ª - Regularizar Área de Servidão: Trabalhar junto à prefeitura; Receber Indenização; Adquirir 100m² terreno ao lado",
    "2ª - Conclusão Construção: Almoxarifado; Muro; Portão; Pintura; Aterro; Calçada; Paver"
  ]
};

const strategy = {
  devocionario: ["Meditação livro do mês", "Leitura Bíblica Anual", "Orientação de trabalho anual e mensal"],
  discipular: ["Discipulado 1: Seguindo a Jesus", "Discipulado 2: Sendo Membro da Igreja", "Discipulado 3: Equipando na Palavra", "Discipulado 4: Amadurecendo na Fé", "Discipulado 5: Servir ao Senhor e a igreja"],
  oracao: ["Através dos Grupos Familiares", "Minivigília (mensal)", "Relógio de Oração"],
  divulgar: ["Divulgação e evangelização nos bairros", "Fazer visitas de evangelização nos bairros (no portão das casas)", "Ter e manter Páginas de Redes Sociais", "Colocar Mensagens Redes Sociais, como: 1) Meditações, 2) vídeos de sermões"],
  evangelizar: ["Evangelizar conhecidos, dos irmãos da igreja", "Fazendo visita àqueles que vêm ao culto como visitante pela 1ª vez", "Distribuir literaturas nos lares", "Por meio do ‘Lar para Cristo’", "Redes Sociais: 1) Trechos breves sermão; 2) Mensagens curtas"],
  preparo: ["Curso para Líderes atividades/2026", "Curso para Professores de EBD para 2026", "Curso de liderança para homens (preparando para o oficialato)", "Condução de liturgia pelos oficiais e outros"],
  sociedades: ["Continuar com atividades de crianças, 1/mês, num sábado", "Continuar com atividades: 1) Casais, 2) SAF, UPH, UPA", "Reorganizar UMP"],
  ebd: ["Dobrar números de alunos matriculados", "Classe de Catecúmenos (52 horas de aulas)"],
  diferenciados: ["Almoço/Jantar/Retiro, de Mar-Dez (mensal)", "Encontro de Missões, em setembro", "Encontro da Fé Reformada, em outubro", "Aniversário da Igreja em 29/11/2026", "Dia do Presbiterianismo em Imbituba: 30/12"],
  concilios: ["Participação de Encontros das Federações", "Participação de Encontros do SFL"],
  missoes: ["Envolvimento com missões locais, evangelizando e convidando para o culto", "Envolvimento com missões: Garopaba, Laguna, Orleans, Araranguá, Jaguaruna e C.P. Criciúma; Indígena; Panamá"],
  capelania: ["Capelania Comunidade Terapêutica", "Capelania Militar"],
  seminarista: ["Nosso seminarista: Presb. Bruno", "Apoiar com oração e financeiramente", "Visitar nosso seminarista"]
};

const leadership = {
  pastor: "Rev. Emerson Baran Santos",
  conselho: {
    presidente: "Rev. Emerson",
    vice: "Presb. Gilson Ferreira",
    secretario: "Presb. Bruno Vieira",
    tesoureiro: "Presb. Gilson Ferreira",
    representante: "1) Presb. Bruno 2) Presb. Gilson"
  },
  ebd: "Superintendente: Suely, Secretária: Nívea",
  uph: "Jefferson",
  saf: "Suely, Solange, Juliana",
  upa: "Maria Heloísa, João Vitor, Leonardo - Orientadores: Joaquim e Alexandra",
  infantil: "Sílvia/Alexandra",
  casais: "Emerson e Suely",
  louvor: "Suely",
  capelaniaRecuperacao: "Diác. Ronaldo",
  capelaniaMilitar: "Presb. Gilson"
};

const weeklyDynamics = [
  { day: "Segunda", time: "19h30", activity: "Grupos Familiares" },
  { day: "Terça", time: "19h30", activity: "Reunião de Oração" },
  { day: "Quarta", time: "19h30", activity: "Grupos Familiares" },
  { day: "Quinta", time: "15h00", activity: "Grupos Familiares" },
  { day: "Sexta", time: "19h30", activity: "Grupos Familiares / Minivigília (última sexta/mês)" },
  { day: "Sábado", time: "15h00 / 19h30", activity: "SAF (2º Sáb.) e UCP (4º Sáb.) / UPH (2º Sáb.) e UPA (4º Sáb.)" },
  { day: "Domingo", time: "18h00 / 19h30", activity: "Esc. Dominical / Culto ao Senhor" }
];

const monthlyThemes = {
  janeiro: "Oração: O Acesso Garantido",
  fevereiro: "Serviço: O Sacrifício Vivo",
  marco: "Comunhão: O Corpo Atuante",
  abril: "Morte e Ressurreição: Salvação",
  maio: "Família: Sacerdotes do Lar",
  junho: "Espírito Santo: Nosso Consolador",
  julho: "Santificação: Separados para Servir",
  agosto: "Missões: Proclamadores de Cristo",
  setembro: "Ensino: O Papel do Sacerdote",
  outubro: "Reforma: Sacerdócio Redescoberto",
  novembro: "Gratidão: O Sacrifício de Louvor",
  dezembro: "Natal: O Mediador Conosco"
};

const birthdays = {
  "01": ["11/01 - Rosana Inácio dos Santos Alves", "25/01 - Joaquim Rocha Souza"],
  "02": ["08/02 - Lucas Fernandes da Silva", "24/02 - Silvia Canali Kayser"],
  "03": ["12/03 - Kamila Rosa de Jesus Damazio", "16/03 - João Vitor Vieira Baran Santos", "17/03 - Jefferson Alves"],
  "04": ["21/04 - Ronaldo da Rosa Damazio"],
  "05": [],
  "06": ["08/06 - Bruno Vieira Silva", "21/06 - João Marcos Leandro Fernandes", "22/06 - Soraya Regina Leal Rosa"],
  "07": ["18/07 - Morgana Gob Vieira", "22/07 - Alexandra Aparecida Rocha"],
  "08": ["12/08 - Cristiane de Castro Cardoso Andrade", "18/08 - Marcos Cruz Souza", "30/08 - Benjamin Joshua Guedes Ferreira"],
  "09": ["03/09 - Marcelina Crescêncio da Cunha", "04/09 - Catarina Gob Vieira", "15/09 - Rodrigo de Oliveira Pinho", "18/09 - Emerson Baran Santos", "20/09 - Solange Augusto Ferreira", "30/09 - Ilda Clotilde da Cunha"],
  "10": ["10/10 - Marlene do Nascimento Mafiolete", "16/10 - Ruben do Nascimento de Oliveira Pinho", "31/10 - Ravy Cardoso de Andrade"],
  "11": ["12/11 - Juliana de Paulo Leandro", "12/11 - Maria Heloisa Cruz Souza", "15/11 - Nívea Canali", "15/11 - Suely Vieira Baran Santos", "18/11 - Josias Vieira Baran Santos"],
  "12": ["10/12 - Leonardo Vieira Baran Santos", "20/12 - Gilson Paulo Ferreira", "21/12 - Otávio Rosa"]
};

const events = {
  "01": [{ day: "30", time: "19h30", dept: "Todos", local: "Igreja", activity: "Minivigília (até às 23h00)" }],
  "02": [{ day: "14", activity: "Acampamento UPA (até 17)" }, { day: "21", activity: "R.O/PLSC em IP Criciúma" }],
  "03": [{ day: "14", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "14", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "28", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "28", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }, { day: "29", time: "20h30", dept: "Membros", local: "Igreja", activity: "AGE (eleição)" }],
  "04": [{ day: "11", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "11", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "25", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "25", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }],
  "05": [{ day: "9", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "9", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "23", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "23", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }],
  "06": [{ day: "13", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "13", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "27", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "27", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }],
  "07": [],
  "08": [{ day: "8", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "8", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "22", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "22", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }],
  "09": [{ day: "12", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "12", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "26", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "26", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }],
  "10": [{ day: "10", time: "15h00", dept: "SAF", local: "Igreja", activity: "Reunião" }, { day: "10", time: "19h30", dept: "UPH", local: "Igreja", activity: "Reunião" }, { day: "24", time: "15h00", dept: "UCP", local: "Igreja", activity: "Reunião" }, { day: "24", time: "19h30", dept: "UPA", local: "Igreja", activity: "Reunião" }],
  "11": [{ day: "14", time: "19h30", dept: "SAF/UPH/UPA/UMP", local: "Igreja", activity: "Reunião Eleição / Reorganização UMP" }, { day: "29", time: "19h30", dept: "TODOS", local: "Igreja", activity: "Aniversário IP Imbituba" }],
  "12": [{ day: "20", time: "19h30", dept: "TODOS", local: "Igreja", activity: "Celebração Natal" }, { day: "27", time: "19h30", dept: "TODOS", local: "Igreja", activity: "Culto (Recepção membros, Dia Presbiterianismo, Confraternização)" }]
};

const membersComungantes = [
  { name: "ALEXANDRA APARECIDA ROCHA", address: "Rua Benevenuto Januário, nº 103, Penha, Paulo Lopes", phone: "(48) 99672-5636", birthday: "22/07", email: "rochasouzaj@gmail.com" },
  { name: "BRUNO VIEIRA SILVA", address: "Rua Taubaté, 80, Vila Nova", phone: "(54) 99951-3018", birthday: "08/06", email: "brunipts@gmail.com" },
  { name: "CARLOS EDUARDO ALVES", address: "Rua Paraná, 66, Nova Brasília", phone: "(48) 99808-0968", birthday: "03/02", email: "carlos_edualves@hotmail.com" },
  { name: "CRISTIANE DE CASTRO CARDOSO ANDRADE", address: "Rua Elza Maria Pereira Pittigliani, nº 296, Vila Nova Alvorada", phone: "(48) 99610-0505", birthday: "12/08", email: "criszimba@outlook.com" },
  { name: "GILSON PAULO FERREIRA", address: "Rua Três de Outubro, 197, Centro", phone: "(44) 98415-0713", birthday: "20/12", email: "gilpf2005gilson@gmail.com" },
  { name: "ILDA CLOTILDE DA CUNHA", address: "Estrada Geral Fazenda São Paulo, s/nº, Imaruí", phone: "(48) 99125-3110", birthday: "30/09", email: "ildaclotildescunha@gmail.com" },
  { name: "JEFFERSON ALVES", address: "Viela Califórnia, s/nº, bairro Penha", phone: "(48) 99184-1685", birthday: "17/03", email: "jeffersonponcer47@gmail.com" },
  { name: "JOAQUIM ROCHA SOUZA", address: "Rua Benevenudo Januário, nº 103, Penha, Paulo Lopes", phone: "(48) 984449278", birthday: "25/01", email: "rochasouzaj@gmail.com" },
  { name: "JOÃO VITOR BARAN SANTOS", address: "Rua Quintino Bocaiúva, 454, Apto 208, Centro", phone: "(48) 99909-5492", birthday: "16/03", email: "jovivibasa@gmail.com" },
  { name: "JULIANA LEANDRO FERNANDES", address: "Rua Niterói, s/nº, Alto Arroio", phone: "(48) 99984-4288", birthday: "12/11", email: "juliana.zyx12@icloud.com" },
  { name: "KAMILA ROSA DE JESUS DAMAZIO", address: "Rua Adelfo Pamato, nº 834, apto 102, Centro", phone: "(48) 99925-4024", birthday: "12/03", email: "damaziokamila435@gmail.com" },
  { name: "LEONARDO VIEIRA BARAN SANTOS", address: "Rua Quintino Bocaiúva, 454, Apto 208, Centro", phone: "(48) 99650-5285", birthday: "10/12", email: "leoviebarsan@gmail.com" },
  { name: "MARCELINA CRECENCIO DA CUNHA", address: "Estrada Geral Fazenda São Paulo, s/nº, Imaruí", phone: "(48) 98505-7389", birthday: "03/09", email: "marcelinac.cunha@gmail.com" },
  { name: "MARCOS CRUZ SOUZA", address: "Rua Benevenuto Januário, nº 103, Penha, Paulo Lopes", phone: "(48) 98440-0892", birthday: "18/08", email: "rochasouzaj@gmail.com" },
  { name: "MARIA HELOISA CRUZ SOUZA", address: "Rua Benevenuto Januário, nº 103, Penha, Paulo Lopes", phone: "(48) 4898444-9278", birthday: "12/11", email: "rochasouzaj@gmail.com" },
  { name: "MORGANA GOB VIEIRA", address: "Rua Taubaté, nº 80, Vila Nova", phone: "(54) 99615-4445", birthday: "18/07", email: "morganagobvieira@gmail.com" },
  { name: "MARLENE DO NASCIMENTO MAFIOLETE", address: "Estrada geral trevo de Itapirubá, s/nº, Itapirubá", phone: "(48) 99118-1551", birthday: "10/10", email: "marlenemafiolete1@gmail.com" },
  { name: "NÍVEA CANALI", address: "Rua Custódia de Carvalho Ferreira, nº 180, Barra de Ibiraquera", phone: "(48) 99106-6632", birthday: "15/11", email: "nivea.canali@gmail.com" },
  { name: "OTÁVIO ROSA", address: "Estrada Geral Fazenda São Paulo, s/nº, Imaruí", phone: "(48) 98439-3613", birthday: "21/12", email: "rosaotavio71@gmail.com" },
  { name: "RODRIGO DE OLIVEIRA PINHO", address: "Estrada geral trevo de Itapirubá, s/n, Itapirubá", phone: "(48) 9179-1550", birthday: "15/09", email: "admrmcomerdio01@gmail.com" },
  { name: "RONALDO DA ROSA DAMAZIO", address: "Rua Adelfo Pamato, nº 834, apto 102, Centro", phone: "(48) 9 9111-2986", birthday: "21/04", email: "ronaldodarosadamazio@hotmail.com" },
  { name: "ROSANA INÁCIO DOS SANTOS ALVES", address: "Viela Califórnia, s/nº, Penha", phone: "(48) 99186-9048", birthday: "11/01", email: "inacioalvesrosana40@gmail.com" },
  { name: "SILVIA CANALI KAYSER", address: "Rua Custódia de Carvalho Ferreira, nº 180, Barra de Ibiraquera", phone: "(51) 98230-9546", birthday: "24/02", email: "silviakayser@hotmail.com" },
  { name: "SOLANGE AUGUSTO FERREIRA", address: "Rua 3 de outubro, nº197, sobreloja, Centro, Imbituba", phone: "(44) 98409-6200", birthday: "20/09", email: "solangeaugustofer@gmail.com" },
  { name: "SORAYA REGINA LEAL ROSA", address: "Rua Soveral Barreto, 506, Centro, Imaruí", phone: "(48) 99907-8277", birthday: "22/06", email: "sorayaleal@hotmail.com" },
  { name: "SUELY VIEIRA BARAN SANTOS", address: "Rua Quintino Bocaiúva, 454, apto 208, Centro", phone: "(48) 98424-9848", birthday: "15/11", email: "suelybaran@gmail.com" }
];

const membersNaoComungantes = [
  { name: "CATARINA", pai: "Bruno", mae: "Morgana", birthday: "04/09" },
  { name: "JOÃO", pai: "Mateus", mae: "Juliana", birthday: "21/06" },
  { name: "JOSIAS", pai: "Emerson", mae: "Suely", birthday: "18/11" },
  { name: "LUCAS", pai: "Mateus", mae: "Nayara", birthday: "08/02" },
  { name: "RAVY", pai: "Rafael", mae: "Cristine C.", birthday: "31/10" },
  { name: "RUBEN", pai: "Rodrigo O.", mae: "Marlene", birthday: "16/10" }
];

const songTitles = [
  "A ALEGRIA", "A COMEÇAR EM MIM", "A PAZ DO SENHOR", "A TERRA VAI UM DIA CONTEMPLAR", "A TUA GRAÇA ME SATISFAZ",
  "A VITÓRIA", "ACLAME (MEU JESUS SALVADOR)", "AGINDO EU", "AGNUS DEI", "ÁGUA CRISTALINA", "ÁGUA VIVA", "AJUNTAMENTO",
  "ALELUIA, SALVAÇÃO E GLÓRIA", "ALFA E ÔMEGA", "ALIANÇA", "ALTO PREÇO", "AMIGO DE DEUS", "AMIGO FIEL", "AO NOSSO DEUS",
  "AO ORARMOS", "AO ÚNICO", "ALELUIA", "BEM-VINDO À FAMÍLIA", "BEM-AVENTURADO", "BENDIREI AO SENHOR", "BOM ESTARMOS AQUI",
  "BRILHA JESUS", "BRILHA JESUS", "BUSCAI PRIMEIRO O REINO DE DEUS", "CANTAREI PARA SEMPRE", "CAMINHAR CONTIGO SEMPRE",
  "CELEBRAI", "CELEBRAI COM JÚBILO AO SENHOR", "COMUNHÃO", "CONSAGRAÇÃO", "DA VIDA, O MELHOR", "DE TODAS AS TRIBOS",
  "DESDE OS CONFINS DA TERRA", "DEUS DE PROMESSAS", "DEUS SUPREMO ÉS", "DEUS, SOMENTE DEUS", "DIGNO É O CORDEIRO",
  "É POR GRAÇA", "ELE É EXALTADO", "ELE NÃO TINHA (ISAÍAS 53)", "EM ESPÍRITO", "DEUS ENVIOU", "EM GRATIDÃO",
  "EM TUDO DAI GRAÇAS", "ENQUANTO EU CALEI O MEU PECADO", "ESCOLHIDO FUI", "ESTA PAZ", "ESTAMOS REUNIDOS", "EU CREIO",
  "EU TE BENDIREI", "FAMÍLIA", "GLÓRIA PRA SEMPRE", "GRAÇAS EU TE DOU, PAI", "GRANDE É O SENHOR", "GRATO ESTOU",
  "HOJE É TEMPO", "JESUS É ALIANÇA", "JESUS, EM TUA PRESENÇA", "JESUS MINHA PAZ", "JESUS VIRÁ", "LÁ ESTÁ O MEU TESOURO",
  "LEVANTAI-VOS", "LOUVADO SEJA", "LOUVEMOS AO SENHOR", "LUZ DAS NAÇÕES", "MAIOR ALEGRIA", "MAIOR QUE FORÇAS",
  "MEU CORAÇÃO (MARAVILHAS)", "MEU CORAÇÃO", "MEU CORAÇÃO", "MIL MOTIVOS PARA AGRADECER", "NADA ALÉM DO SANGUE",
  "NÃO HÁ DEUS MAIOR", "NOSSO DEUS É SOBERANO", "OFERTA DE AMOR", "OFERTA DE AMOR", "ÓH! QUÃO LINDO ESTE NOME É",
  "OS QUE CONFIAM NO SENHOR", "POR QUE D'ELE E POR ELE", "QUÃO GRANDE É O MEU DEUS", "QUEM NOS SEPARARÁ",
  "QUERO LOUVAR-TE", "RECEBE A HONRA", "POR TUDO QUE ÉS", "RECEBI UM NOVO CORAÇÃO", "REDENÇÃO", "SALMO 96",
  "SANTA CEIA", "SEJA ENGRANDECIDO", "SOMENTE CRISTO", "SONDA-ME, USA-ME", "TE AGRADEÇO PELA MINHA FAMÍLIA",
  "TE AGRADEÇO", "TE LOUVAREI", "TERRA E CÉU", "TEU AMOR NÃO FALHA", "TEU POVO", "TEU POVO (TU ÉS A LUZ)",
  "TEU SANTO NOME", "TU ÉS A MINHA LUZ", "TU ÉS SANTO", "TU ÉS SOBERANO", "TUA GRAÇA ME BASTA", "TUDO VEM DE TI",
  "TU ÉS DEUS", "VASO NOVO", "VEM DERRAMA PAZ", "VEM, ESTA É A HORA", "VIM PARA ADORAR-TE", "VINHO E PÃO"
];

// Leitura diária simples: um capítulo por dia (plano básico anual)
const bibleBooks = [
  { name: "Gênesis", api: "genesis", chapters: 50 },
  { name: "Êxodo", api: "exodus", chapters: 40 },
  { name: "Levítico", api: "leviticus", chapters: 27 },
  { name: "Números", api: "numbers", chapters: 36 },
  { name: "Deuteronômio", api: "deuteronomy", chapters: 34 },
  { name: "Josué", api: "joshua", chapters: 24 },
  { name: "Juízes", api: "judges", chapters: 21 },
  { name: "Rute", api: "ruth", chapters: 4 },
  { name: "1 Samuel", api: "1samuel", chapters: 31 },
  { name: "2 Samuel", api: "2samuel", chapters: 24 },
  { name: "1 Reis", api: "1kings", chapters: 22 },
  { name: "2 Reis", api: "2kings", chapters: 25 },
  { name: "1 Crônicas", api: "1chronicles", chapters: 29 },
  { name: "2 Crônicas", api: "2chronicles", chapters: 36 },
  { name: "Esdras", api: "ezra", chapters: 10 },
  { name: "Neemias", api: "nehemiah", chapters: 13 },
  { name: "Ester", api: "esther", chapters: 10 },
  { name: "Jó", api: "job", chapters: 42 },
  { name: "Salmos", api: "psalms", chapters: 150 },
  { name: "Provérbios", api: "proverbs", chapters: 31 },
  { name: "Eclesiastes", api: "ecclesiastes", chapters: 12 },
  { name: "Cantares", api: "songofsolomon", chapters: 8 },
  { name: "Isaías", api: "isaiah", chapters: 66 },
  { name: "Jeremias", api: "jeremiah", chapters: 52 },
  { name: "Lamentações", api: "lamentations", chapters: 5 },
  { name: "Ezequiel", api: "ezekiel", chapters: 48 },
  { name: "Daniel", api: "daniel", chapters: 12 },
  { name: "Oséias", api: "hosea", chapters: 14 },
  { name: "Joel", api: "joel", chapters: 3 },
  { name: "Amós", api: "amos", chapters: 9 },
  { name: "Obadias", api: "obadiah", chapters: 1 },
  { name: "Jonas", api: "jonah", chapters: 4 },
  { name: "Miquéias", api: "micah", chapters: 7 },
  { name: "Naum", api: "nahum", chapters: 3 },
  { name: "Habacuque", api: "habakkuk", chapters: 3 },
  { name: "Sofonias", api: "zephaniah", chapters: 3 },
  { name: "Ageu", api: "haggai", chapters: 2 },
  { name: "Zacarias", api: "zechariah", chapters: 14 },
  { name: "Malaquias", api: "malachi", chapters: 4 },
  { name: "Mateus", api: "matthew", chapters: 28 },
  { name: "Marcos", api: "mark", chapters: 16 },
  { name: "Lucas", api: "luke", chapters: 24 },
  { name: "João", api: "john", chapters: 21 },
  { name: "Atos", api: "acts", chapters: 28 },
  { name: "Romanos", api: "romans", chapters: 16 },
  { name: "1 Coríntios", api: "1corinthians", chapters: 16 },
  { name: "2 Coríntios", api: "2corinthians", chapters: 13 },
  { name: "Gálatas", api: "galatians", chapters: 6 },
  { name: "Efésios", api: "ephesians", chapters: 6 },
  { name: "Filipenses", api: "philippians", chapters: 4 },
  { name: "Colossenses", api: "colossians", chapters: 4 },
  { name: "1 Tessalonicenses", api: "1thessalonians", chapters: 5 },
  { name: "2 Tessalonicenses", api: "2thessalonians", chapters: 3 },
  { name: "1 Timóteo", api: "1timothy", chapters: 6 },
  { name: "2 Timóteo", api: "2timothy", chapters: 4 },
  { name: "Tito", api: "titus", chapters: 3 },
  { name: "Filemom", api: "philemon", chapters: 1 },
  { name: "Hebreus", api: "hebrews", chapters: 13 },
  { name: "Tiago", api: "james", chapters: 5 },
  { name: "1 Pedro", api: "1peter", chapters: 5 },
  { name: "2 Pedro", api: "2peter", chapters: 3 },
  { name: "1 João", api: "1john", chapters: 5 },
  { name: "2 João", api: "2john", chapters: 1 },
  { name: "3 João", api: "3john", chapters: 1 },
  { name: "Judas", api: "jude", chapters: 1 },
  { name: "Apocalipse", api: "revelation", chapters: 22 }
];

// Avisos do pastor (pode ser atualizado editando este arquivo no GitHub)
let pastorAnnouncements = [
  { date: "2026-01-01", title: "Boas-vindas a 2026", text: "Que sejamos sacerdotes fiéis a Cristo, nosso Mediador. Tema do ano: Sacerdotes do Mediador Jesus." }
];
