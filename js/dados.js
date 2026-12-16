/* =========================================================
   DADOS DO SITE: edite aqui.
   ========================================================= */
const IGREJA = {
  nome: "Adventistas Nova Porto Velho",
  nomeCurto: "Adventistas NPV",
  sigla: "NPV",
  boasVindas: "“Alegrei-me quando me disseram: Vamos à casa do Senhor.” Salmos 122:1",
  logo: "imagens/logo-simbolo.png", // vazio mostra a sigla
  fotoTopo: "imagens/fachada.jpg",

  endereco: "Rua Vespaziano Ramos, 2723",
  bairro: "Nova Porto Velho",
  cidade: "Porto Velho, RO",
  cep: "76820-830",
  mapa: "https://maps.app.goo.gl/rf7WUwh3V5MacaGm8",
  mapaEmbutido: "https://www.google.com/maps?q=Rua+Vespaziano+Ramos,+2723,+Nova+Porto+Velho,+Porto+Velho+-+RO,+76820-830&output=embed",
  rota: "https://www.google.com/maps/dir/?api=1&destination=Rua+Vespaziano+Ramos,+2723,+Porto+Velho,+RO,+76820-830",
  siteUrl: "https://adventistasnovaportovelho.github.io", // endereço do site quando estiver no ar, ex.: https://adventistasnovaportovelho.com.br (faz a imagem aparecer no WhatsApp)

  // Os pedidos de oração e mensagens vão para uma planilha do Google
  // na conta da igreja. Preencher depois de criar o formulário.
  googleForm: {
    endereco: "", // ex.: https://docs.google.com/forms/d/e/XXXX/formResponse
    campos: { nome: "", telefone: "", bairro: "", pedido: "", pedidosExtras: "" } // ex.: "entry.123456"
  },
  // Formulário interno de divulgação dos departamentos (página divulgar.html,
  // fora do menu). Também vai para uma planilha do Google da igreja.
  googleFormDivulgacao: {
    endereco: "",
    campos: { responsavel: "", departamento: "", evento: "", data: "", hora: "", local: "", descricao: "", arte: "" }
  },

  instagram: "@adventistasnovaportovelho",
  instagramLink: "https://www.instagram.com/adventistasnovaportovelho",
  youtube: "https://youtube.com/@iasdnovaportovelho8141",
  youtubeCanalId: "UCiu_gIgrgtnd4jhKl2vk79Q", // mostra os vídeos mais recentes do canal na página inicial
  emailComunicacao: "iasdnpv@gmail.com",
  atendimentoPastoral: "", // vazio = não aparece no site. Ex.: "Terças, das 14h às 17h"
  pastor: "Arnaldo João da Silva",

  // diaSemana: 0 = domingo ... 6 = sábado (aparecem toda semana no calendário)
  horarios: [
    { nome: "Escola Sabatina", dia: "Sábado", hora: "8h20", diaSemana: 6 },
    { nome: "Culto Divino", dia: "Sábado", hora: "10h", diaSemana: 6 },
    { nome: "Culto", dia: "Domingo", hora: "19h30", diaSemana: 0 },
    { nome: "Culto", dia: "Quarta-feira", hora: "19h30", diaSemana: 3 }
  ]
};

/* Programações especiais: uma linha por evento. data no formato AAAA-MM-DD.
   Os cultos de toda semana já entram sozinhos (veja horarios acima).
   Opcionais: descricao (uma frase) e arte (imagem em imagens/). */
const PROGRAMACOES = [
  { data: "2026-12-20", hora: "19h30", titulo: "Cantata Natalina: Natal em Harmonia", depto: "Música", local: "Templo", arte: "imagens/cantata-natal-em-harmonia.jpg",
    descricao: "O Natal ganha vida quando a família se reúne para cantar. Nesta noite, as famílias da nossa igreja vão levantar suas vozes para celebrar o nascimento de Jesus, o maior presente que o mundo já recebeu. Venha viver essa noite com a gente. Você é nosso convidado especial!",
    convite: "Oi! Quero te convidar para a nossa Cantata Natalina, Natal em Harmonia. As famílias da igreja vão cantar, e você é nosso convidado! Domingo, 20 de dezembro, às 19h30, na Igreja Adventista Nova Porto Velho (Rua Vespaziano Ramos, 2723). Te espero lá!" },

  /* Calendário 2027 da Associação (ANRA), versão de 11/12/2026: atividades do calendário
     unificado para as igrejas locais e alguns eventos regionais. Troque ou complete
     quando o calendário da igreja ficar pronto. "ate" = último dia, para eventos de vários dias. */
  { data: "2027-01-05", hora: "", titulo: "VI Campori Sul-Americano de Desbravadores (edição Alfa), em Barretos, SP", descricao: "Grande acampamento que reúne Desbravadores de toda a América do Sul, com atividades, desafios e momentos de fé.", depto: "Associação (ANRA)", local: "", regional: true, ate: "2027-01-10" },
  { data: "2027-01-16", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-01-30", hora: "Manhã", titulo: "Dia “D” da Escola Sabatina e Pequenos Grupos", descricao: "Dia especial para fortalecer a Escola Sabatina e os Pequenos Grupos, que estudam a Bíblia juntos durante a semana.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-02-05", hora: "", titulo: "Retiros Espirituais", descricao: "Momentos de pausa, oração e estudo da Bíblia para renovar a fé e a comunhão com Deus.", depto: "Associação (ANRA)", local: "", ate: "2027-02-10" },
  { data: "2027-02-13", hora: "", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-02-18", hora: "", titulo: "10 Dias de Clamor", descricao: "Dez dias de oração em que a igreja se une para buscar a Deus e pedir o Espírito Santo.", depto: "Associação (ANRA)", local: "", ate: "2027-02-27" },
  { data: "2027-02-26", hora: "", titulo: "Celebração Reencontro", descricao: "Programação para receber de volta, com carinho, quem já caminhou com a gente na igreja.", depto: "Associação (ANRA)", local: "", ate: "2027-02-28" },
  { data: "2027-02-27", hora: "", titulo: "Festival de PGs ANRA (Distrital / Campo)", descricao: "Encontro que celebra o trabalho dos Pequenos Grupos da região, com testemunhos e louvor.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-03-07", hora: "", titulo: "Início do Evangelismo em PGs (Lares de Esperança)", descricao: "Os Pequenos Grupos começam uma série de estudos da Bíblia nos lares, abertos a amigos e vizinhos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-03-13", hora: "", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-03-13", hora: "", titulo: "Dia do Pioneiro: celebração dos 90 anos de Adventismo na ANRA", descricao: "Celebração da história dos pioneiros que trouxeram a mensagem adventista à região, nos 90 anos do Adventismo na ANRA.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-03-20", hora: "", titulo: "Dia Mundial do Jovem Adventista", descricao: "Dia em que jovens adventistas do mundo todo saem para servir a comunidade com ações solidárias.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-03-20", hora: "", titulo: "Evangelismo de Semana Santa", descricao: "Programação na semana da Páscoa que relembra a morte e a ressurreição de Jesus.", depto: "Associação (ANRA)", local: "", ate: "2027-03-27" },
  { data: "2027-04-10", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-04-17", hora: "Manhã", titulo: "Dia Mundial do MAP", descricao: "Dia do Ministério Adventista das Possibilidades, que acolhe e inclui pessoas com deficiência e suas famílias.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-04-24", hora: "", titulo: "Semana de Reavivamento Espiritual (Mutirão de Visitação)", descricao: "Uma semana de oração e reavivamento, em que os membros também saem para visitar irmãos e amigos.", depto: "Associação (ANRA)", local: "", ate: "2027-05-01" },
  { data: "2027-05-01", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-05-02", hora: "", titulo: "Início das Classes Bíblicas (Primavera) e Crescendo em Cristo", descricao: "Começam as classes de estudo da Bíblia para quem quer conhecer mais sobre Jesus, e o Crescendo em Cristo, para quem foi batizado há pouco tempo.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-05-15", hora: "", titulo: "Sábado da Criança e Dia Mundial do Aventureiro", descricao: "Sábado em que as crianças participam do culto, junto com a celebração do Clube de Aventureiros.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-05-27", hora: "", titulo: "Aventuri ANRA", descricao: "Acampamento para as crianças dos Clubes de Aventureiros da região.", depto: "Associação (ANRA)", local: "", regional: true, ate: "2027-05-30" },
  { data: "2027-05-29", hora: "", titulo: "Igreja Acolhedora", descricao: "Programação que reforça o jeito de receber bem cada pessoa que visita a igreja.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-06-05", hora: "", titulo: "Sábado Missionário da Mulher Adventista", descricao: "Sábado em que as mulheres da igreja conduzem a programação e celebram o trabalho missionário feminino.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-06-11", hora: "", titulo: "Fim de Semana da Família", descricao: "Programações especiais para fortalecer os casamentos e os laços entre pais e filhos.", depto: "Associação (ANRA)", local: "", ate: "2027-06-13" },
  { data: "2027-06-19", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-06-26", hora: "", titulo: "Dia do Ancionato", descricao: "Dia de reconhecer e agradecer o trabalho dos anciãos da igreja.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-07-01", hora: "", titulo: "Evangelismo Calebe e Escola Cristã de Férias", descricao: "Nas férias, jovens voluntários da Missão Calebe servem a comunidade, e as crianças participam da Escola Cristã de Férias.", depto: "Associação (ANRA)", local: "", ate: "2027-07-31" },
  { data: "2027-07-10", hora: "", titulo: "Dia do Colportor", descricao: "Dia de homenagem aos colportores, que levam livros e revistas de esperança de casa em casa.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-07-17", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-08-14", hora: "", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-08-21", hora: "", titulo: "Projeto “Quebrando o Silêncio”", descricao: "Projeto de conscientização e prevenção contra o abuso e a violência doméstica.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-09-04", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-09-11", hora: "", titulo: "Impacto Esperança", descricao: "Ação em que os membros distribuem nas ruas o livro missionário do ano.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-09-11", hora: "", titulo: "Mega Batismo “Jesus faz tudo novo” (Porto Velho, 1ª Região)", descricao: "Grande cerimônia de batismo da região de Porto Velho, celebrando as pessoas que decidiram seguir Jesus.", depto: "Associação (ANRA)", local: "", regional: true },
  { data: "2027-09-12", hora: "", titulo: "Corrida “Jesus faz tudo novo” (1ª Região)", descricao: "Corrida de rua que promove saúde e a mensagem do projeto Jesus faz tudo novo.", depto: "Associação (ANRA)", local: "", regional: true },
  { data: "2027-09-18", hora: "", titulo: "Dia Mundial do Desbravador e Dia do Adolescente", descricao: "Dia de celebrar os Desbravadores e os adolescentes, que participam e conduzem a programação.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-09-18", hora: "", titulo: "Semana da Esperança", descricao: "Uma semana de reuniões com mensagens bíblicas de esperança, abertas a toda a comunidade.", depto: "Associação (ANRA)", local: "", ate: "2027-09-25" },
  { data: "2027-09-25", hora: "", titulo: "Mega Batismo: Super Missionários e Agente de Salvação", descricao: "Cerimônia de batismo ligada aos projetos missionários Super Missionários e Agente de Salvação.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-10-02", hora: "", titulo: "Sábado da Educação Adventista", descricao: "Sábado de valorizar a educação adventista e as escolas que formam crianças e jovens com valores cristãos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-10-09", hora: "Manhã", titulo: "Aniversário da Escola Sabatina e Festival de PGs", descricao: "Celebração do aniversário da Escola Sabatina, junto com a festa dos Pequenos Grupos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-10-16", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-10-23", hora: "", titulo: "Sábado da Criação", descricao: "Sábado de louvar a Deus como Criador e refletir sobre o cuidado com a natureza.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-10-29", hora: "", titulo: "ACAMP JA Maranata", descricao: "Acampamento dos jovens da região, com louvor, estudo da Bíblia e muita comunhão.", depto: "Associação (ANRA)", local: "", regional: true, ate: "2027-11-02" },
  { data: "2027-11-06", hora: "", titulo: "Dia do Espírito de Profecia", descricao: "Dia de estudar a vida e os escritos de Ellen G. White e sua contribuição para a igreja.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-11-20", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-12-04", hora: "", titulo: "Programa “Mutirão de Natal”", descricao: "Ação solidária de Natal em que a igreja arrecada e distribui alimentos para famílias da comunidade.", depto: "Associação (ANRA)", local: "" },
  { data: "2027-12-11", hora: "Manhã", titulo: "Sábado de Mordomia", descricao: "Um sábado para refletir sobre como cuidamos de tudo o que Deus nos confiou: tempo, talentos, saúde e recursos.", depto: "Associação (ANRA)", local: "" }
];

const DEPARTAMENTOS = ["Cultos", "Jovens", "Desbravadores", "Aventureiros", "Música", "Ação Solidária", "Escola Sabatina", "Ministério da Mulher", "Crianças", "Associação (ANRA)"];

/* Boletim da semana. Enquanto destaque for null e avisos estiver vazio,
   a página mostra "Em breve". */
const BOLETIM = {
  semana: "",   // vazio = calcula a semana atual sozinho
  destaque: null, // ex.: { titulo: "", texto: "", foto: "", botao: "Saiba mais", link: "programacoes.html" }
  avisos: []      // ex.: { depto: "Jovens", titulo: "", texto: "", foto: "" }
};

/* Perguntas frequentes */
const PERGUNTAS = [
  { p: "Preciso ser adventista para participar?", r: "Não. Todas as pessoas são bem-vindas aos cultos e programações, sejam membros, visitantes ou curiosos." },
  { p: "Como é um sábado na igreja?", r: "O sábado começa com a Escola Sabatina, um estudo da Bíblia em pequenas turmas, às 8h20. Depois vem o Culto Divino, por volta das 10h, com louvor, oração e a pregação." },
  { p: "Por que a igreja se reúne no sábado?", r: "Os adventistas guardam o sétimo dia da semana como dia de descanso e adoração, conforme o quarto mandamento (Êxodo 20:8-11). O sábado vai do pôr do sol de sexta ao pôr do sol de sábado." },
  { p: "Tem atividades para crianças?", r: "Sim. No sábado de manhã tem Escola Sabatina para as crianças. Geralmente aos domingos acontecem os clubes: Aventureiros Tigrinhos, de 6 a 9 anos, e Desbravadores Açu, de 10 a 15 anos. Veja mais em Quem somos." },
  { p: "Posso pedir oração sem me identificar?", r: "Sim. No formulário de oração, só o pedido é obrigatório. Seu nome e telefone são opcionais." },
  { p: "Quem recebe meu pedido?", r: "A equipe de oração da igreja. Ela recebe os pedidos e ora por cada um." },
  { p: "Como faço para estudar a Bíblia com alguém?", r: "Toque em \"Quero estudar a Bíblia\", deixe seu contato e alguém da igreja combina com você o melhor dia, horário e jeito: em casa, na igreja ou on-line." },
  { p: "Onde a igreja fica?", r: "Na Rua Vespaziano Ramos, 2723, bairro Nova Porto Velho, em Porto Velho. O botão \"Como chegar\" abre o mapa." }
];

/* Nossa história: marcos da linha do tempo. Vazio = "Em breve".
   ex.: { ano: "2009", titulo: "", texto: "", foto: "imagens/fotos-antigas/..." } */
const HISTORIA = [];
