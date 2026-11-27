// Serviços da Mobile Expositores.
// "categories" liga o serviço às categorias de projetos.js (para mostrar projetos relacionados).

export const services = [
  {
    slug: 'projeto-3d',
    number: '01',
    name: 'Projeto 3D e caderno técnico',
    menuLabel: 'Projeto 3D',
    icon: 'cube',
    hero: 'story-explodida',
    cardText: 'Cada móvel nasce no 3D: medidas, materiais e iluminação aprovados antes de cortar a primeira chapa.',
    bullets: ['Modelagem em SketchUp', 'Render para aprovação', 'Caderno com cotas e vista explodida'],
    title: 'Projeto 3D de Expositores e Mobiliário Comercial | Mobile Expositores',
    description:
      'Projeto 3D de expositores e móveis para lojas e supermercados: levantamento, modelagem, render para aprovação e caderno técnico com cotas, vista explodida e materiais.',
    lead: 'Você vê o móvel pronto antes de a fábrica começar. O projeto 3D vira um caderno técnico com tudo o que a produção precisa.',
    intro:
      'Todo pedido começa pelo levantamento do espaço e por uma conversa sobre o que vai ser exposto. O móvel é modelado em 3D com as medidas reais da loja e apresentado em perspectiva e em render. Depois de aprovado, o modelo vira um caderno técnico: perspectiva isométrica cotada, vistas, vista explodida das peças e a descrição de materiais, ferragens e iluminação, item por item.',
    includes: [
      ['Levantamento', 'Medidas do espaço, pilares, pontos de energia e fotos do local, ou a planta enviada pela loja.'],
      ['Modelagem 3D', 'O móvel desenhado em SketchUp com as medidas reais e os padrões de MDF escolhidos.'],
      ['Render e aprovação', 'Imagens realistas do móvel e do setor para aprovar com a gerência e o marketing.'],
      ['Revisões numeradas', 'Ajustes de medida, cor e acessórios até a versão aprovada; cada revisão ganha um número (R00, R01...).'],
      ['Caderno técnico', 'Perspectiva cotada, vistas, vista explodida e a descrição de materiais, ferragens e iluminação.'],
      ['Arquivos de corte', 'Desenhos de corte CNC das peças, gerados a partir do projeto aprovado.'],
    ],
    forWho: ['Lojas que vão abrir ou renovar um setor', 'Redes que querem padronizar o mobiliário', 'Arquitetos que precisam detalhar móveis para produção'],
    categories: ['hortifruti', 'padaria', 'adega', 'atendimento', 'marcas'],
    faq: ['projeto', 'revisoes', 'arquivos'],
    waMessage: 'Olá! Vim pelo site da Mobile e quero falar sobre um projeto 3D de móveis para a minha loja.',
  },
  {
    slug: 'fabricacao',
    number: '02',
    name: 'Fabricação: marcenaria e serralheria',
    menuLabel: 'Fabricação',
    icon: 'saw',
    hero: 'real-fabrica',
    cardText: 'Marcenaria e serralheria no mesmo móvel: MDF, estrutura metálica, inox, vidro e LED, conferidos antes da entrega.',
    bullets: ['Corte CNC das peças', 'Estrutura em metalon pintado', 'Conferência antes de embalar'],
    title: 'Fabricação de Expositores em MDF, Metalon e Inox | Mobile Expositores',
    description:
      'Fabricação de expositores e móveis comerciais em MDF, serralheria pintada, inox, granito, vidro e LED, a partir do caderno técnico aprovado.',
    lead: 'O que foi aprovado no 3D é o que chega à loja. As peças saem do caderno técnico direto para a produção.',
    intro:
      'Os móveis combinam marcenaria (MDF em padrões amadeirados, preto e cores sólidas) e serralheria (metalon e chapas pintadas de preto), com acabamentos como inox 200 polido, granito, vidro temperado, acrílico e fita de LED 3000K. Cada material vem descrito no caderno técnico, com quantidades, e o móvel é montado e conferido antes de ser embalado para a entrega.',
    includes: [
      ['Corte das peças', 'Chapas de MDF cortadas a partir dos desenhos de corte CNC do projeto.'],
      ['Serralheria', 'Estruturas, bases e suportes de prateleira em metalon e chapa, pintados de preto.'],
      ['Tampos e vidros', 'Tampos em inox polido ou granito, vidros temperados, acrílico e espelhos.'],
      ['Iluminação', 'Fita e perfis de LED 3000K no rodateto, nas prateleiras e nas testeiras.'],
      ['Acessórios', 'Bases niveladoras de nylon, rodízios com trava, corrediças, fechaduras e borracha anti-impacto.'],
      ['Conferência e embalagem', 'Móvel montado e conferido na fábrica, protegido com plástico e papelão para o transporte.'],
    ],
    forWho: ['Quem já tem o projeto e precisa de quem produza', 'Redes com várias lojas no mesmo padrão', 'Lojas que precisam de peças especiais'],
    categories: ['padaria', 'hortifruti'],
    faq: ['materiais', 'entrega', 'manutencao'],
    waMessage: 'Olá! Vim pelo site da Mobile e quero falar sobre a fabricação de móveis para a minha loja.',
  },
  {
    slug: 'expositores-para-supermercados',
    number: '03',
    name: 'Expositores para supermercados',
    menuLabel: 'Expositores para supermercados',
    icon: 'cart',
    hero: 'render-loja',
    cardText: 'Hortifrúti, padaria, adega, ovos e salmourados: expositores pensados para o produto e para a reposição.',
    bullets: ['Bancas, vascas e mesas nebulizadoras', 'Expositores de pães e mesas aquecidas', 'Adegas com prateleiras iluminadas'],
    title: 'Expositores para Supermercados: Hortifrúti, Padaria e Adega | Mobile Expositores',
    description:
      'Expositores sob medida para supermercados: bancas e vascas de hortifrúti, mesas nebulizadoras, expositores de pães, mesas aquecidas, adegas e ilhas de ovos.',
    lead: 'Cada setor do supermercado expõe de um jeito. O móvel é desenhado para o produto, para o cliente que se serve e para quem repõe.',
    intro:
      'Hortifrúti pede inox, umidade e altura certa para o cliente escolher. Padaria pede portas que protegem e abrem fácil. Adega pede prateleira inclinada e luz em cada garrafa. Os expositores da Mobile nascem dessas regras e das medidas da loja, com o padrão de cores da rede e iluminação integrada.',
    includes: [
      ['Hortifrúti', 'Gôndolas de parede, bancas centrais em 1 ou 2 níveis, vascas com tampo em inox e mesas nebulizadoras.'],
      ['Padaria e confeitaria', 'Expositores de pães com portas basculantes, cubas de acrílico, mesas para bolos e mesas aquecidas.'],
      ['Adega', 'Adegas em L com prateleiras inclinadas e iluminadas, módulos sobre rodízios e rodateto com LED.'],
      ['Ovos e salmourados', 'Ilhas escalonadas com tampos em granito ou MDF e cantoneiras de alumínio.'],
      ['Pilares e cantos', 'Vascas e expositores em degraus que transformam pilares e cantos em ponto de venda.'],
      ['Flores e sazonais', 'Expositores escalonados para flores, vasos e produtos de campanha.'],
    ],
    forWho: ['Supermercados e atacarejos', 'Hortifrútis, empórios e padarias', 'Redes que estão abrindo novas lojas'],
    categories: ['hortifruti', 'padaria', 'adega'],
    faq: ['sob-medida', 'padrao-loja', 'iluminacao'],
    waMessage: 'Olá! Vim pelo site da Mobile e quero falar sobre expositores para o meu supermercado.',
  },
  {
    slug: 'mobiliario-e-displays',
    number: '04',
    name: 'Mobiliário de apoio e displays de marca',
    menuLabel: 'Mobiliário e displays',
    icon: 'counter',
    hero: 'p-balcao-atendimento',
    cardText: 'Balcões, guarda-volumes, confinados, baias de trabalho e displays no padrão da sua loja ou do fabricante.',
    bullets: ['Balcões com tampo de granito', 'Guarda-volumes com fechaduras', 'Displays para marcas e eventos'],
    title: 'Balcões, Guarda-volumes e Displays de Marca | Mobile Expositores',
    description:
      'Balcões de atendimento, guarda-volumes, armários de confinados, baias de trabalho e displays de marca com testeira iluminada, projetados em 3D e fabricados sob medida.',
    lead: 'Além do salão de vendas: os móveis de atendimento e de apoio e os espaços das marcas, no mesmo padrão da loja.',
    intro:
      'O balcão de atendimento é a primeira coisa que o cliente vê; o guarda-volumes é usado todos os dias; o display de uma marca precisa seguir o manual do fabricante. Esses móveis também passam pelo projeto 3D e pelo caderno técnico, com o acabamento e a iluminação definidos antes da produção.',
    includes: [
      ['Balcões de atendimento', 'Balcões em U ou lineares, com vitrines, gaveteiros, passa-fios e tampos em granito.'],
      ['Guarda-volumes', 'Armários com portas numeradas, fechaduras e chaveiros personalizados.'],
      ['Confinados', 'Armários com portas de vidro temperado de correr para produtos de maior valor.'],
      ['Escritório e apoio', 'Baias de trabalho, mesas e móveis para as áreas internas da loja.'],
      ['Displays de marca', 'Expositores no padrão do fabricante, com painel canaletado ou perfurado e testeira iluminada.'],
      ['Peças especiais', 'Displays com painéis giratórios, bases com rodízios e acabamento pronto para adesivar.'],
    ],
    forWho: ['Lojas que querem renovar o atendimento', 'Indústrias que expõem em lojas de terceiros', 'Escritórios e áreas de apoio do varejo'],
    categories: ['atendimento', 'marcas'],
    faq: ['padrao-loja', 'sob-medida', 'entrega'],
    waMessage: 'Olá! Vim pelo site da Mobile e quero falar sobre balcões, guarda-volumes ou displays.',
  },
];

export const formServiceOptions = [
  'Expositores de hortifrúti',
  'Padaria e confeitaria',
  'Adega e mercearia',
  'Balcões, guarda-volumes e apoio',
  'Displays de marca',
  'Mobiliário para a loja inteira',
  'Só o projeto 3D',
  'Outro',
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
