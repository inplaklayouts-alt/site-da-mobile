// Histórias "do projeto à realidade": cada uma junta as etapas de um pedido real.
//
// "stages" são as pranchas que aparecem empilhadas na página (a primeira fica por cima).
// Os textos foram escritos a partir dos cadernos técnicos e das fotos de cada pedido.

export const stories = [
  {
    slug: 'hortifruti-modular-rede-market',
    cardTitle: 'Sistema modular de hortifrúti',
    client: 'Rede Market',
    place: 'Itaguaí/RJ',
    title: 'Sistema Modular de Hortifrúti para a Rede Market | Mobile Expositores',
    description: 'Do caderno técnico com vista explodida ao render da loja: 12 móveis projetados em 3D para o hortifrúti e a padaria da Rede Market em Itaguaí.',
    kicker: '12 itens no mesmo pedido',
    summary: 'Gôndolas, bancas, expositores de pães e de flores, mesa aquecida e guarda-volumes, todos no mesmo padrão: MDF Louro Freijó, preto e serralheria pintada.',
    stages: [
      { image: 'story-explodida', label: 'Vista explodida', text: 'Cada peça do módulo aparece separada, com o material e a espessura escritos ao lado.' },
      { image: 'p-gondola-hortifruti', label: 'Perspectiva com cotas', text: 'O móvel montado, com as medidas reais e a posição da fita de LED.' },
      { image: 'render-central', label: 'Render do módulo', text: 'O módulo central de hortifrúti com tampo em inox e acabamento amadeirado.' },
      { image: 'render-loja', label: 'A loja montada', text: 'A simulação do setor com os módulos combinados em ilhas e gôndolas.' },
    ],
    facts: [
      ['Itens projetados', '12'],
      ['Padrão', 'MDF Louro Freijó Trend e preto'],
      ['Estrutura', 'Serralheria pintada de preto'],
      ['Iluminação', 'Fita de LED 3000K no rodateto'],
    ],
    challenge:
      'A rede queria um hortifrúti com cara de feira moderna, em que os mesmos módulos pudessem ser combinados em ilhas, encostados na parede ou usados sozinhos, e que conversasse com a padaria e o atendimento.',
    solution:
      'Desenhamos um sistema modular: módulo central com tampo em inox, expositor lateral escalonado e estrutura superior para comunicação visual. A partir dele vieram as gôndolas de parede, o expositor de bananas, a banca de 2 níveis e os expositores de pães. Cada item ganhou um caderno técnico com perspectiva cotada e vista explodida das peças.',
    result:
      'Um pedido único de 12 móveis com o mesmo acabamento, pronto para a fábrica: as peças saem do caderno com medida, material e quantidade de ferragens, e a loja enxerga o resultado no render antes da produção.',
    items: ['Guarda-volumes alto', 'Balcão de recepção', 'Expositor de flores baixo', 'Mesa aquecida por indução', 'Expositor lateral de bananas', 'Gôndola lateral de hortifrúti', 'Expositor baixo para pães embalados', 'Expositor alto para pães embalados', 'Expositor de pães com portas', 'Mesa para bolos', 'Expositor frontal para banca de hortifrúti', 'Hortifrúti central de 2 níveis'],
  },
  {
    slug: 'alvorada-barueri',
    cardTitle: 'Loja completa da Alvorada em Barueri',
    client: 'Alvorada Supermercados',
    place: 'Barueri/SP',
    title: 'Mobiliário Completo para a Alvorada Barueri | Mobile Expositores',
    description: 'Adega, mesa nebulizadora, vascas de hortifrúti, expositores de pilar, ovos, salmourados e padaria: o mobiliário da Alvorada em Barueri, do 3D ao caderno.',
    kicker: 'Hortifrúti, adega, padaria e atendimento',
    summary: 'Onze projetos para a mesma loja, em MDF Carvalho Hanover e Grafeno, com inox, granito e iluminação em LED.',
    stages: [
      { image: 'p-expositor-adega', label: 'Adega em L', text: 'Seis metros e meio de prateleiras inclinadas, cada uma com a sua fita de LED.' },
      { image: 'p-mesa-nebulizadora', label: 'Mesa nebulizadora', text: 'Nebulização embutida para manter as verduras úmidas, com tampos em inox.' },
      { image: 'p-vasca-base-cesto', label: 'Vasca com base para cestos', text: 'Dois níveis de exposição e espaço para cestos embaixo.' },
      { image: 'p-expositor-pilar', label: 'Expositor de pilar', text: 'Duas propostas para transformar os pilares do salão em ponto de venda.' },
    ],
    facts: [
      ['Projetos', '11 móveis'],
      ['Padrão', 'Carvalho Hanover e Grafeno (Duratex)'],
      ['Tampos', 'Inox 200 polido e granito'],
      ['Iluminação', 'Fita de LED 3000K'],
    ],
    challenge:
      'Uma loja nova precisava de todo o mobiliário de uma vez: hortifrúti, adega, padaria, ovos, salmourados, balcão de atendimento e guarda-volumes, com pilares no meio do salão.',
    solution:
      'Cada setor ganhou um móvel próprio no mesmo padrão de cores. Os pilares viraram vascas e expositores em degraus, a adega foi desenhada em L para aproveitar o canto, e a mesa nebulizadora recebeu o sistema de água por dentro, com porta de acesso para manutenção.',
    result:
      'Onze cadernos técnicos com perspectiva, cotas, materiais e quantidade de ferragens, revisados até a aprovação e prontos para a produção.',
    items: ['Guarda-volumes', 'Balcão de atendimento', 'Expositor de pilar 01', 'Expositor de pilar 02', 'Vasca de hortifrúti para pilares', 'Vasca de hortifrúti com base para cestos', 'Expositor de adega', 'Mesa nebulizadora de hortifrúti', 'Expositor de ovos', 'Expositor de salmourados', 'Expositor de padaria'],
  },
  {
    slug: 'expositor-paes-merisa',
    cardTitle: 'Expositor de pães: da fábrica à loja',
    client: 'Merisa Supermercado',
    place: '',
    title: 'Expositor de Pães com Portas Basculantes | Mobile Expositores',
    description: 'Expositor de pães de autosserviço com portas basculantes em acrílico: as fotos da peça pronta na fábrica e da entrega embalada na loja.',
    kicker: 'Fabricação própria',
    summary: 'Portas de acrílico que abrem para cima, gabinete preto, base madeirada e portas de correr: a peça pronta na fábrica e entregue protegida na loja.',
    stages: [
      { image: 'real-fabrica', label: 'Pronto na fábrica', text: 'O expositor montado na fábrica, antes de ser embalado.' },
      { image: 'real-portas', label: 'Portas basculantes', text: 'As portas de acrílico abrem para cima, com a indicação "puxe".' },
      { image: 'real-detalhe', label: 'Conferência', text: 'Detalhe das dobradiças, do fecho e da chapa interna.' },
      { image: 'real-entrega', label: 'Entrega na loja', text: 'A peça chega à loja embalada em plástico e papelão.' },
    ],
    facts: [
      ['Tipo', 'Autosserviço de pães'],
      ['Portas', 'Basculantes em acrílico'],
      ['Gabinete', 'MDF preto com base madeirada'],
      ['Entrega', 'Embalada para o transporte'],
    ],
    challenge:
      'O expositor precisava deixar o cliente se servir com facilidade e, ao mesmo tempo, proteger os pães, com o estoque logo abaixo, à mão do repositor.',
    solution:
      'Portas basculantes em acrílico com puxador e fecho, nichos abertos para estoque e portas de correr embaixo. A peça foi montada e conferida inteira na fábrica antes de seguir para a loja.',
    result:
      'O móvel chegou à loja montado e embalado, pronto para posicionar e abastecer.',
    items: ['Expositor de pães de autosserviço com portas basculantes'],
  },
  {
    slug: 'displays-hidromomo',
    cardTitle: 'Displays de marca para a Hidromomo',
    client: 'Hidromomo',
    place: '',
    title: 'Displays de Marca para Loja de Materiais | Mobile Expositores',
    description: 'Expositores de marca para Deca, Docol, Lorenzetti e Amanco, com painéis canaletados, testeiras iluminadas e acabamento no padrão de cada fabricante.',
    kicker: 'Quatro marcas, um mesmo espaço',
    summary: 'Expositores para Deca, Docol, Lorenzetti e Amanco, cada um no padrão de cor da marca, com testeira iluminada e painel para os produtos.',
    stages: [
      { image: 'p-display-deca', label: 'Deca', text: 'Painel canaletado e testeira com iluminação interna e logo em PVC.' },
      { image: 'p-display-docol', label: 'Docol', text: 'Nicho baixo, testeira iluminada e painel canaletado com LED.' },
      { image: 'p-display-lorenzetti', label: 'Lorenzetti', text: 'Pintura no vermelho da marca (Pantone 200C).' },
      { image: 'p-display-amanco', label: 'Amanco', text: 'Painéis perfurados e testeira com plafons embutidos.' },
    ],
    facts: [
      ['Marcas', 'Deca, Docol, Lorenzetti e Amanco'],
      ['Painéis', 'Canaletados e perfurados'],
      ['Testeiras', 'Iluminadas em LED'],
      ['Acabamento', 'Pintura no padrão de cada marca'],
    ],
    challenge:
      'A loja queria dar a cada marca o seu espaço, com a identidade visual do fabricante, sem perder a unidade do salão.',
    solution:
      'Uma mesma base construtiva (MDF com nicho baixo, painel para produtos e testeira iluminada) recebeu a cor, a lona impressa e o logo de cada marca. Painéis canaletados para metais e painéis perfurados para conexões.',
    result:
      'Quatro expositores e o espaço da loja projetados juntos, com a lista de materiais e de iluminação de cada um.',
    items: ['Expositor Amanco', 'Espaço Hidromomo', 'Expositor Deca', 'Expositor Lorenzetti', 'Expositor Docol'],
  },
];

export const storyBySlug = Object.fromEntries(stories.map((s) => [s.slug, s]));
