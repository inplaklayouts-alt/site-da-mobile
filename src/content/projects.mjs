// Portfólio de projetos.
//
// Cada item é um móvel projetado em 3D pela Mobile. A imagem é a perspectiva do caderno técnico
// (pasta media/fotos, chave "p-..."); "specs" vem da descrição do próprio caderno.
// "story" liga o item a uma das histórias de stories.mjs.

export const categories = [
  { id: 'hortifruti', label: 'Hortifrúti', long: 'Expositores de hortifrúti' },
  { id: 'padaria', label: 'Padaria', long: 'Padaria e confeitaria' },
  { id: 'adega', label: 'Adega e mercearia', long: 'Adega, ovos e mercearia' },
  { id: 'atendimento', label: 'Atendimento e apoio', long: 'Balcões, guarda-volumes e áreas de apoio' },
  { id: 'marcas', label: 'Displays de marca', long: 'Displays para marcas e eventos' },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

const ALVORADA = { client: 'Alvorada Supermercados', place: 'Barueri/SP', story: 'alvorada-barueri' };
const REDE = { client: 'Rede Market', place: 'Itaguaí/RJ', story: 'hortifruti-modular-rede-market' };
const GUALTIERI = { client: 'Gualtieri Mercado', place: '' };
const PRODUTOR = { client: 'Produtor Supermercado', place: '' };
const HIDRO = { client: 'Hidromomo', place: '', story: 'displays-hidromomo' };
const STMARCHE = { client: 'St Marche', place: '' };

export const projects = [
  // ---------- Hortifrúti ----------
  {
    ...ALVORADA, image: 'p-mesa-nebulizadora', category: 'hortifruti', title: 'Mesa nebulizadora',
    text: 'Mesa de hortifrúti com sistema de nebulização embutido, que mantém folhas e verduras úmidas na exposição.',
    specs: ['MDF 15 mm Carvalho Hanover, Grafeno Essencial e Cru (Duratex)', 'Tampos, prateleira e bordas revestidos em inox 200 polido', 'Sistema nebulizador e reservatórios de água internos, com porta de acesso', 'Colmeias em polietileno cristal 4 mm'],
    alt: 'Perspectiva isométrica de mesa de hortifrúti com tampo em inox e colmeias, sobre base em madeira e metalon',
  },
  {
    ...ALVORADA, image: 'p-vasca-base-cesto', category: 'hortifruti', title: 'Vasca de hortifrúti com base para cestos',
    text: 'Vasca de dois níveis com espaço inferior para cestos, tampo e prateleira em inox.',
    specs: ['MDF 15 mm Grafeno Essencial e Carvalho Hanover (Duratex)', 'Base niveladora para metalon (12 unidades)', 'Ferragens em serralheria pintada de preto', 'Tampo e prateleira superior em chapa de inox 200 polido'],
    alt: 'Perspectiva de vasca de hortifrúti com dois níveis de exposição em inox e base em madeira',
  },
  {
    ...ALVORADA, image: 'p-vasca-pilar', category: 'hortifruti', title: 'Vasca de hortifrúti para pilares',
    text: 'Vasca desenhada para abraçar os pilares da loja e transformar um obstáculo em ponto de venda.',
    specs: ['MDF 15 mm Grafeno Essencial e Carvalho Hanover (Duratex)', 'Ferragens em serralheria pintada de preto', 'Tampo, dobra interna e prateleiras em inox 200 polido'],
    alt: 'Perspectiva de vasca de hortifrúti montada ao redor de um pilar, com prateleiras em inox',
  },
  {
    ...REDE, image: 'p-gondola-hortifruti', category: 'hortifruti', title: 'Gôndola lateral de hortifrúti',
    text: 'Gôndola de parede com 6,40 m, prateleiras recuadas e fita de LED no rodateto.',
    specs: ['MDF Preto 15 mm, fundo MDF Preto 6 mm e MDF 15 mm Louro Freijó Trend (Arauco)', 'Base niveladora de nylon 90 mm (30 unidades)', 'Ferragens em serralheria pintada de preto', 'Fita de LED 3000K no rodateto'],
    alt: 'Perspectiva isométrica de gôndola lateral de hortifrúti com cinco módulos e cotas',
  },
  {
    ...REDE, image: 'p-expositor-bananas', category: 'hortifruti', title: 'Expositor lateral de bananas',
    text: 'Expositor de parede com suportes próprios para cachos, no mesmo padrão da gôndola de hortifrúti.',
    specs: ['MDF Preto 15 mm, fundo Preto 6 mm e Louro Freijó Trend 15 mm (Arauco)', 'Base niveladora de nylon 90 mm (8 unidades)', 'Fita de LED 3000K no rodateto'],
    alt: 'Perspectiva de expositor lateral para bananas com prateleiras e rodateto iluminado',
  },
  {
    ...REDE, image: 'p-hortifruti-central', category: 'hortifruti', title: 'Hortifrúti central de 2 níveis',
    text: 'Banca central em dois níveis, com chapa de inox e base modular sobre estrutura de metalon.',
    specs: ['MDF 15 mm Louro Freijó Trend (Arauco) e Preto 15 mm', 'Base niveladora para metalon', 'Ferragens em metalon pintado de preto', 'Chapa em inox 200'],
    alt: 'Perspectiva de banca central de hortifrúti com dois níveis de exposição',
  },
  {
    ...GUALTIERI, image: 'p-banca-central', category: 'hortifruti', title: 'Banca central de hortifrúti',
    text: 'Banca com nichos divididos para cada fruta e prateleira superior em estrutura de metalon.',
    specs: ['Nichos em MDF madeirado com divisórias', 'Prateleira superior em metalon pintado de preto', 'Base em MDF preto com rodapé recuado'],
    alt: 'Perspectiva isométrica de banca central de hortifrúti com nichos divididos',
  },
  {
    ...GUALTIERI, image: 'p-expositor-flv-parede', category: 'hortifruti', title: 'Expositor de FLV de parede',
    text: 'Expositor de parede para frutas, legumes e verduras e produtos naturais, com 7,30 m de LED no rodateto.',
    specs: ['MDF Preto 15 mm e MDF 15 mm Larnaca', 'Base niveladora de nylon 90 mm (14 unidades)', 'Trilho cremalheira preto (21 barras) e 126 suportes com aba', 'Fita de LED 3000K no rodateto (7,30 m)'],
    alt: 'Perspectiva de expositor de parede para hortifrúti com prateleiras em cremalheira',
  },
  {
    ...PRODUTOR, image: 'p-vasca-central', category: 'hortifruti', title: 'Vasca central 1200 × 3000',
    text: 'Vasca central produzida em seis unidades iguais, com tampo em inox.',
    specs: ['MDF Preto 15 mm e MDF 15 mm Carvalho Munique (Duratex)', 'Base niveladora para metalon (7 por módulo)', 'Tampo superior em chapa de inox 200 polido'],
    alt: 'Perspectiva de vasca central de hortifrúti com tampo em inox e frente madeirada',
  },
  {
    ...REDE, image: 'p-expositor-flores', category: 'hortifruti', title: 'Expositor de flores baixo',
    text: 'Expositor escalonado para vasos e flores, com degraus em madeira e estrutura de metalon.',
    specs: ['MDF 15 mm Louro Freijó Trend (Arauco)', 'Base niveladora para metalon (6 unidades)', 'Ferragens em metalon pintado de preto'],
    alt: 'Perspectiva de expositor escalonado de flores em três degraus',
  },

  // ---------- Padaria ----------
  {
    ...REDE, image: 'p-pao-autosservico', category: 'padaria', title: 'Expositor de pães com portas',
    text: 'Expositor de autosserviço com portas basculantes em acrílico, prateleiras em inox e LED interno.',
    specs: ['MDF 15 mm Louro Freijó Trend (Arauco), fundo Louro Freijó 6 mm e MDF Preto 15 mm', 'Prateleiras em inox 200 e portas em acrílico 6 mm', 'Perfil de LED 3000K no tampo superior', 'Corrediças telescópicas e cabo limitador de abertura das portas'],
    alt: 'Perspectiva de expositor de pães com portas basculantes de acrílico e base madeirada',
  },
  {
    ...REDE, image: 'p-paes-embalados', category: 'padaria', title: 'Expositor alto para pães embalados',
    text: 'Expositor de canto para pães embalados, com espelho inclinado no topo e LED nas prateleiras.',
    specs: ['MDF 15 mm Louro Freijó Trend (Arauco), Preto 15 mm e fundo Preto 6 mm', 'Espelho prata 4 mm inclinado nos módulos superiores', 'Fita de LED 3000K no rodateto e nas prateleiras'],
    alt: 'Perspectiva de expositor alto de canto para pães embalados',
  },
  {
    ...REDE, image: 'p-mesa-bolos', category: 'padaria', title: 'Mesa para bolos',
    text: 'Mesa em três níveis com prateleira de vidro elevada para bolos e doces.',
    specs: ['MDF Preto 15 mm e Louro Freijó Trend 15 mm (Arauco)', 'Base niveladora de nylon 90 mm (12 unidades)', 'Cantoneiras de alumínio preto 25 × 25 mm', 'Prolongadores para prateleira de vidro 8 mm'],
    alt: 'Perspectiva de mesa de padaria em três níveis para bolos',
  },
  {
    ...REDE, image: 'p-mesa-aquecida', category: 'padaria', title: 'Mesa aquecida por indução',
    text: 'Mesa com tampo de granito aquecido, lâmpadas de aquecimento na estrutura superior e rodízios com freio.',
    specs: ['MDF 15 mm Louro Freijó Trend (Arauco)', 'Tampo em granito Verde Ubatuba em 4 peças', 'Caixas internas com lã de rocha para isolamento térmico', 'Lâmpadas de aquecimento na serralheria superior (8 unidades)'],
    alt: 'Perspectiva de mesa aquecida com cúpula de vidro e base em madeira sobre rodízios',
  },
  {
    ...GUALTIERI, image: 'p-pao-cuba', category: 'padaria', title: 'Expositor pão cuba',
    text: 'Expositor de balcão com portas de giro em acrílico e estrutura metálica.',
    specs: ['MDF Larnaca 15 mm, Preto 15 mm e fundo Preto 6 mm', 'Porta de giro e batente em estrutura metálica, aço inox e acrílico'],
    alt: 'Perspectiva de expositor de pães com cuba de acrílico sobre gabinete de madeira',
  },
  {
    ...GUALTIERI, image: 'p-pao-cuba-alto', category: 'padaria', title: 'Expositor pão cuba alto',
    text: 'Versão alta do expositor de pães, com iluminação superior e interna.',
    specs: ['MDF Larnaca 15 mm, Preto 15 mm e fundo Preto 6 mm', 'Porta de giro e batente em aço inox 200', 'Fechamento da porta em acrílico 4 mm', 'Perfil de LED superior e interno'],
    alt: 'Perspectiva de expositor alto de pães com portas de acrílico',
  },
  {
    ...ALVORADA, image: 'p-expositor-padaria', category: 'padaria', title: 'Expositor de padaria',
    text: 'Estante de padaria com prateleiras de vidro temperado iluminadas.',
    specs: ['MDF 15 mm Grafeno Essencial e Carvalho Hanover (Duratex)', 'Base niveladora para metalon (12 unidades)', 'Prateleiras em vidro 8 mm incolor temperado lapidado', 'Prateleiras iluminadas com fita de LED 3000K'],
    alt: 'Perspectiva de estante de padaria com prateleiras de vidro',
  },

  // ---------- Adega e mercearia ----------
  {
    ...ALVORADA, image: 'p-expositor-adega', category: 'adega', title: 'Expositor de adega',
    text: 'Adega em L com 6,60 m de frente, prateleiras inclinadas e iluminação em cada prateleira.',
    specs: ['MDF 15 e 6 mm Grafeno Essencial e MDF 15 mm Carvalho Hanover', 'Base niveladora de nylon 90 mm (24 unidades)', 'Um módulo sobre rodízios de 3" (3 com trava)', 'Rodateto e prateleiras com fita de LED 3000K'],
    alt: 'Perspectiva isométrica de expositor de adega em L com prateleiras iluminadas',
  },
  {
    ...GUALTIERI, image: 'p-expositor-ovos', category: 'adega', title: 'Expositor central de ovos',
    text: 'Ilha escalonada de 3100 × 1600 mm para ovos, em três degraus.',
    specs: ['Fechamento em MDF Larnaca 15 mm e MDF Preto 15 mm', 'Fita de borda preta e Larnaca'],
    alt: 'Perspectiva de ilha escalonada para ovos em três degraus',
  },
  {
    ...ALVORADA, image: 'p-expositor-salmourados', category: 'adega', title: 'Expositor de salmourados',
    text: 'Ilha em degraus para salmourados, com tampos sobrepostos em granito.',
    specs: ['MDF 15 mm Grafeno Essencial e Carvalho Hanover (Duratex)', 'Base niveladora de nylon 90 mm (12 unidades)', 'Cantoneiras de alumínio preto 25 × 25 mm', 'Tampos sobrepostos em granito Verde Ubatuba'],
    alt: 'Perspectiva de ilha em degraus para salmourados com tampos de granito',
  },
  {
    ...ALVORADA, image: 'p-expositor-pilar', category: 'adega', title: 'Expositor de pilar',
    text: 'Duas propostas de expositor em degraus para revestir pilares no meio do salão.',
    specs: ['MDF 15 mm Carvalho Hanover e Grafeno Essencial (Duratex)', 'Móveis inferiores com sapatas de regulagem (14 unidades)'],
    alt: 'Duas propostas de expositor em degraus ao redor de pilar, em perspectiva',
  },

  // ---------- Atendimento e apoio ----------
  {
    ...PRODUTOR, image: 'p-balcao-atendimento', category: 'atendimento', title: 'Balcão de atendimento',
    text: 'Balcão em U com vitrines de vidro e portas de correr, mostrado em quatro ângulos.',
    specs: ['MDF Preto 15 mm, fundo Preto 6 mm e Carvalho Munique 15 mm (Duratex)', 'Base niveladora de nylon 70 mm', 'Visores e prateleiras em vidro incolor 8 mm temperado', 'Fita de LED 3000K nas laterais e kit para 4 portas de correr'],
    alt: 'Quatro perspectivas de balcão de atendimento em U com vitrines',
  },
  {
    ...REDE, image: 'p-balcao-recepcao', category: 'atendimento', title: 'Balcão de recepção',
    text: 'Balcão de atendimento com gaveta, passa-fios e tampo de granito.',
    specs: ['MDF 15 mm Louro Freijó Trend (Arauco) e frente de gaveta em MDF Preto', 'Corrediças telescópicas de 350 mm', 'Passa-fios plástico preto', 'Tampo superior em granito'],
    alt: 'Perspectiva e vistas de balcão de recepção com tampo de granito',
  },
  {
    ...GUALTIERI, image: 'p-balcao-cadastro', category: 'atendimento', title: 'Balcão de cadastro',
    text: 'Balcão longo com tampo de granito em duas peças e gaveteiros.',
    specs: ['Tampo em granito com saia de 30 mm', 'Gaveteiros e nichos em MDF preto', 'Laterais em MDF madeirado'],
    alt: 'Perspectiva de balcão de cadastro com tampo de granito escuro',
  },
  {
    ...REDE, image: 'p-guarda-volumes', category: 'atendimento', title: 'Guarda-volumes alto',
    text: 'Armário de guarda-volumes com 45 portas, fechaduras e chaveiros numerados.',
    specs: ['MDF Preto 15 mm, fundo Preto 6 mm e portas em Louro Freijó Trend 15 mm (Arauco)', 'Base niveladora de nylon 70 mm', 'Kit de fechadura para armários (45 peças)', 'Chaveiros personalizados (45 peças)'],
    alt: 'Perspectiva e vista frontal de guarda-volumes com portas numeradas',
  },
  {
    ...GUALTIERI, image: 'p-confinados', category: 'atendimento', title: 'Expositor de confinados',
    text: 'Armário com portas de vidro temperado de correr para produtos de maior valor.',
    specs: ['MDF Larnaca 15 mm, Preto 15 mm e fundo Preto 6 mm', 'Trilho para vidros', 'Kit com 3 portas de vidro 8 mm temperado (200 × 60 cm)'],
    alt: 'Perspectiva e vista frontal de armário de confinados com portas de vidro',
  },
  {
    ...GUALTIERI, image: 'p-baia-trabalho', category: 'atendimento', title: 'Baia de trabalho para 6 pessoas',
    text: 'Conjunto de mesas para o escritório da loja, com divisórias entre os lugares.',
    specs: ['Tampos em MDF madeirado', 'Estrutura e divisórias em MDF preto'],
    alt: 'Perspectiva de baia de trabalho com seis lugares',
  },

  // ---------- Displays de marca ----------
  {
    ...HIDRO, image: 'p-display-deca', category: 'marcas', title: 'Expositor Deca',
    text: 'Painel canaletado com testeira iluminada e logo em PVC para a linha Deca.',
    specs: ['MDF 15 mm e 9 mm cru com acabamento em pintura', 'Testeira com lâmpada tubular de LED e visor em policarbonato', 'Logo e textos em PVC 20 mm', 'Painéis canaletados com perfil de LED (14 m)'],
    alt: 'Perspectiva e vista frontal de expositor da marca Deca com painel canaletado',
  },
  {
    ...HIDRO, image: 'p-display-docol', category: 'marcas', title: 'Expositor Docol',
    text: 'Expositor com nicho baixo, testeira iluminada e painel canaletado para metais sanitários.',
    specs: ['MDF 15 mm e 9 mm cru com acabamento em pintura', 'Nicho baixo com sapatas de regulagem (6 unidades)', 'Testeira com iluminação em LED e lona impressa', 'Painel canaletado com perfil de LED (6,60 m)'],
    alt: 'Perspectiva e vista frontal de expositor da marca Docol',
  },
  {
    ...HIDRO, image: 'p-display-lorenzetti', category: 'marcas', title: 'Expositor Lorenzetti',
    text: 'Display vermelho no padrão da marca, com testeira iluminada e painel canaletado.',
    specs: ['MDF 15 mm cru, 9 mm cru e 15 mm branco', 'Acabamento em pintura no padrão Pantone 200C', 'Testeira com iluminação em LED e visor em policarbonato', 'Painel canaletado com perfil de LED (6,60 m)'],
    alt: 'Perspectiva e vista frontal de expositor vermelho da marca Lorenzetti',
  },
  {
    ...HIDRO, image: 'p-display-amanco', category: 'marcas', title: 'Expositores Amanco',
    text: 'Conjunto de expositores com painéis perfurados e testeira com plafons embutidos.',
    specs: ['MDF 15 mm branco e cru', 'Bases com sapatas de regulagem', 'Painel perfurado 1025 × 1370 mm (4 unidades)', 'Testeira com 8 plafons de embutir 15 W'],
    alt: 'Perspectiva e vista frontal de expositores da marca Amanco em verde e branco',
  },
  {
    ...STMARCHE, image: 'p-display-cordon-bleu', category: 'marcas', title: 'Display Le Cordon Bleu',
    text: 'Display com painel redondo giratório iluminado e base sobre rodízios, para adesivar.',
    specs: ['MDF 15 mm para receber adesivo', 'Bases redondas em compensado flexível 6 mm', 'Base com rodízios, metade com trava', 'Painel redondo giratório e display superior com fita de LED'],
    alt: 'Perspectiva isométrica de display com painel redondo e base com rodízios',
  },
];

export const projectByImage = Object.fromEntries(projects.map((p) => [p.image, p]));

// Destaques da home (8 projetos; o primeiro aparece maior).
export const featuredProjects = [
  'p-expositor-adega',
  'p-pao-autosservico',
  'p-mesa-nebulizadora',
  'p-gondola-hortifruti',
  'p-display-deca',
  'p-mesa-aquecida',
  'p-balcao-atendimento',
  'p-guarda-volumes',
];
