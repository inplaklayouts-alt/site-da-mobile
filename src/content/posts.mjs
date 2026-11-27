// Artigos do blog. Texto em HTML simples (parágrafos, subtítulos e listas).

export const posts = [
  {
    slug: 'como-planejar-o-hortifruti',
    title: 'Como planejar o hortifrúti com móveis modulares',
    excerpt: 'Ilhas, gôndolas de parede e bancas de dois níveis: como combinar módulos para expor mais, repor rápido e mudar o layout quando a estação muda.',
    category: 'Hortifrúti',
    date: '2026-11-12',
    hero: 'render-loja',
    body: `
<p>O hortifrúti é o setor que mais muda dentro do supermercado: a fruta da estação ganha destaque, a promoção da semana precisa de espaço e a reposição acontece várias vezes por dia. Por isso, móveis modulares funcionam tão bem ali.</p>
<h2>1. Comece pelo módulo central</h2>
<p>Um módulo com tampo em inox e compartimento embaixo resolve a maior parte da exposição. Sozinho, ele é uma banca; lado a lado, vira uma ilha; com um expositor escalonado encostado, ganha um segundo nível para itens de giro alto.</p>
<h2>2. Use as paredes para volume</h2>
<p>Gôndolas laterais com prateleiras recuadas e luz no rodateto aguentam o volume de batatas, cebolas e frutas de giro constante. Um expositor próprio para bananas evita que os cachos fiquem amassados em prateleiras comuns.</p>
<h2>3. Pense na umidade</h2>
<p>Folhas e verduras pedem mesa nebulizadora: o sistema fica dentro do móvel, com reservatório de água e porta de acesso para manutenção, e as colmeias separam cada produto.</p>
<h2>4. Mantenha um só padrão</h2>
<ul>
  <li>O mesmo padrão de MDF e a mesma cor de serralheria em todos os módulos deixam o setor organizado mesmo quando o layout muda.</li>
  <li>Bases niveladoras compensam o piso irregular; borracha anti-impacto protege o móvel dos carrinhos.</li>
  <li>Uma estrutura superior modular recebe a comunicação visual sem atrapalhar a exposição.</li>
</ul>
<p>Quer testar ideias de tamanho e acabamento? Use o <a href="/monte-seu-expositor/">Monte seu expositor</a> e veja o móvel em 3D na hora.</p>`,
  },
  {
    slug: 'materiais-para-expositores',
    title: 'MDF, inox, granito ou vidro: como escolher os materiais do expositor',
    excerpt: 'Cada material tem um lugar no móvel. Um guia rápido do que usar no corpo, no tampo, na estrutura e na iluminação de expositores para o varejo.',
    category: 'Materiais',
    date: '2026-10-30',
    hero: 'render-central',
    body: `
<p>Um bom expositor quase nunca é feito de um material só. O corpo, o tampo, a estrutura e os acessórios têm funções diferentes e pedem materiais diferentes.</p>
<h2>Corpo do móvel: MDF</h2>
<p>O MDF de 15 mm é a base da maioria dos móveis, com fundos de 6 mm. Os padrões amadeirados (como Louro Freijó e Carvalho Hanover) deixam o setor acolhedor; o preto e o grafite dão contraste e escondem o desgaste do dia a dia.</p>
<h2>Tampo: inox ou granito</h2>
<p>Onde há contato com alimento e umidade, como em vascas e mesas de hortifrúti, o tampo em inox polido é o mais prático para limpar. Granito funciona bem em balcões de atendimento, ilhas de salmourados e mesas aquecidas, onde resiste ao calor e ao uso.</p>
<h2>Estrutura: serralheria</h2>
<p>Metalon e chapas pintados de preto sustentam prateleiras, bases e estruturas superiores. Em móveis de exposição pesada, a estrutura metálica deixa o MDF só com a função de acabamento.</p>
<h2>Vidro, acrílico e espelho</h2>
<ul>
  <li><strong>Vidro temperado:</strong> prateleiras de padaria, visores de balcão e portas de confinados.</li>
  <li><strong>Acrílico:</strong> portas basculantes de expositores de pães, mais leves e seguras para o autosserviço.</li>
  <li><strong>Espelho:</strong> inclinado no alto das gôndolas, multiplica visualmente a exposição.</li>
</ul>
<h2>Iluminação</h2>
<p>Fita ou perfil de LED 3000K no rodateto e nas prateleiras valoriza o produto sem esquentar. A metragem entra no caderno técnico, junto com os outros materiais.</p>`,
  },
  {
    slug: 'o-que-e-caderno-tecnico',
    title: 'O que é o caderno técnico de um móvel e por que ele evita retrabalho',
    excerpt: 'Perspectiva cotada, vista explodida, lista de materiais e número de revisão: o documento que leva o móvel do 3D para a fábrica sem ruído.',
    category: 'Projeto 3D',
    date: '2026-10-16',
    hero: 'story-explodida-2',
    body: `
<p>Entre o render aprovado e o móvel pronto existe um documento que pouca gente vê: o caderno técnico. É ele que garante que o que foi aprovado na tela é o que sai da fábrica.</p>
<h2>O que tem no caderno</h2>
<ul>
  <li><strong>Perspectiva isométrica cotada:</strong> o móvel montado, com as medidas principais.</li>
  <li><strong>Vistas frontal e lateral:</strong> alturas de prateleiras, recuos e espaçamentos.</li>
  <li><strong>Vista explodida:</strong> cada peça separada, com o material e a espessura escritos ao lado.</li>
  <li><strong>Descrição:</strong> padrões de MDF, ferragens, acessórios e metragem de LED, com quantidades.</li>
  <li><strong>Carimbo:</strong> número do pedido, data, revisão e escala.</li>
</ul>
<h2>Por que a revisão numerada importa</h2>
<p>Um móvel costuma passar por alguns ajustes antes de ser aprovado. Com o número da revisão no carimbo (R00, R01, R02...), a produção sabe exatamente qual versão cortar.</p>
<h2>Da prancha para o corte</h2>
<p>Com o projeto aprovado, as peças viram desenhos de corte CNC, e a serralheria recebe as medidas das estruturas. Cada setor trabalha a partir do mesmo modelo 3D.</p>
<p>Veja exemplos nos nossos <a href="/projetos/">projetos</a>.</p>`,
  },
];
export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
