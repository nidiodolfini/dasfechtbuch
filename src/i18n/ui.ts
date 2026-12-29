import type { Categoria, Locale } from '../config';

// Todos os textos fixos do site, nas duas línguas.
export const ui = {
  'pt-br': {
    descricao:
      'O livro de esgrima de quem ainda está aprendendo. Espada longa do zero, um fólio por vez, direto do pátio de treino.',
    pularParaConteudo: 'Pular para o conteúdo',
    navegacao: 'Seções',
    idioma: 'Idioma',
    nav: { folios: 'Fólios', glossario: 'Glossário', sobre: 'Sobre' },
    chamada: 'Caderno de esgrima histórica · HEMA',
    lerPrimeiro: 'Ler o primeiro fólio',
    conhecaMestre: 'Conheça o Mestre do Pátio',
    altBrasao: 'Brasão do Das Fechtbuch: escudo laranja com a letra D, elmo e um martim-pescador no topo',
    ultimosFolios: 'Últimos fólios',
    verTodos: 'Ver todos os fólios',
    todosFolios: 'Todos os fólios',
    semFolios: 'Nenhum fólio publicado ainda.',
    lerFolio: 'Ler o fólio',
    folio: 'Fólio',
    rascunho: 'Rascunho',
    oQueHa: 'O que há no livro',
    trilhas: [
      { nome: 'Diário do pátio', texto: 'O relato de cada treino: o que funcionou, o que doeu e o que ficou para a próxima.' },
      { nome: 'Lições', texto: 'Guardas, cortes e passos explicados em ordem, com iluminura e vídeo curto.' },
      { nome: 'Glossário', texto: 'Os termos alemães dos tratados, traduzidos sem enrolação.' },
      { nome: 'Fontes', texto: 'Os manuscritos e livros por trás de cada lição, com indicação de onde ler.' },
    ],
    glossario: 'Glossário',
    glossarioTitulo: 'Quatro palavras para começar',
    quemEscreve: 'Quem escreve',
    mestreTitulo: 'O Mestre do Pátio',
    mestreTexto1:
      'Um mestre de armas rabugento, pintado em iluminura, que ensina enquanto aprende. Meio brincadeira, meio sério: as lições são de verdade, os erros também.',
    mestreTexto2:
      'Por trás dele há um praticante começando HEMA do zero, por conta própria, e anotando tudo para quem vier depois.',
    mestreImagem: 'Iluminura do Mestre do Pátio',
    video: 'O pátio também está em vídeo',
    aviso:
      'Esgrima histórica se treina com equipamento de proteção. Este site é um diário de estudo e não substitui um instrutor.',
    nesteFolio: 'Neste fólio',
    fontesDoFolio: 'Fontes deste fólio',
    outrosFolios: 'Outros fólios',
    lerNaOutraLingua: 'Read it in English',
    naoEncontradaTitulo: 'Este fólio se perdeu',
    naoEncontradaTexto: 'A página que você procura não existe ou mudou de lugar.',
    voltarAoInicio: 'Voltar ao início',
    nomeDaLingua: 'Português',
  },
  en: {
    descricao:
      'The fencing book of someone who is still learning. Longsword from zero, one folio at a time, straight from the training yard.',
    pularParaConteudo: 'Skip to content',
    navegacao: 'Sections',
    idioma: 'Language',
    nav: { folios: 'Folios', glossario: 'Glossary', sobre: 'About' },
    chamada: 'A historical fencing notebook · HEMA',
    lerPrimeiro: 'Read the first folio',
    conhecaMestre: 'Meet the Master of the Yard',
    altBrasao: 'Das Fechtbuch coat of arms: an orange shield bearing the letter D, a helm and a kingfisher on top',
    ultimosFolios: 'Latest folios',
    verTodos: 'See all folios',
    todosFolios: 'All folios',
    semFolios: 'No folios published yet.',
    lerFolio: 'Read the folio',
    folio: 'Folio',
    rascunho: 'Draft',
    oQueHa: 'What is in the book',
    trilhas: [
      { nome: 'Yard journal', texto: 'An account of every session: what worked, what hurt and what is left for next time.' },
      { nome: 'Lessons', texto: 'Guards, cuts and steps explained in order, with an illumination and a short video.' },
      { nome: 'Glossary', texto: 'The German terms from the treatises, translated without the fluff.' },
      { nome: 'Sources', texto: 'The manuscripts and books behind each lesson, and where to read them.' },
    ],
    glossario: 'Glossary',
    glossarioTitulo: 'Four words to begin with',
    quemEscreve: 'Who writes',
    mestreTitulo: 'The Master of the Yard',
    mestreTexto1:
      'A grumpy master-at-arms, painted as a manuscript illumination, who teaches while he learns. Half joke, half serious: the lessons are real, and so are the mistakes.',
    mestreTexto2:
      'Behind him is a practitioner starting HEMA from zero, on his own, and writing everything down for whoever comes next.',
    mestreImagem: 'Illumination of the Master of the Yard',
    video: 'The yard is on video too',
    aviso:
      'Historical fencing is practised with protective gear. This site is a study journal and does not replace an instructor.',
    nesteFolio: 'In this folio',
    fontesDoFolio: 'Sources for this folio',
    outrosFolios: 'Other folios',
    lerNaOutraLingua: 'Leia em português',
    naoEncontradaTitulo: 'This folio went missing',
    naoEncontradaTexto: 'The page you are looking for does not exist or has moved.',
    voltarAoInicio: 'Back to the start',
    nomeDaLingua: 'English',
  },
} satisfies Record<Locale, unknown>;

export const categorias: Record<Locale, Record<Categoria, string>> = {
  'pt-br': { diario: 'Diário', licoes: 'Lições', equipamento: 'Equipamento', fontes: 'Fontes' },
  en: { diario: 'Journal', licoes: 'Lessons', equipamento: 'Gear', fontes: 'Sources' },
};

export function textos(lang: Locale) {
  return ui[lang];
}
