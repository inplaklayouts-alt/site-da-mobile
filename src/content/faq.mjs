// Perguntas frequentes. Os ids são usados nas páginas (home, serviços, FAQ).

export const faqs = [
  {
    id: 'projeto',
    q: 'Todo móvel passa pelo projeto 3D?',
    a: 'Sim. Antes da produção, cada móvel é modelado em 3D com as medidas da loja e apresentado em perspectiva e em render. É por ele que você aprova medidas, cores, iluminação e acessórios.',
  },
  {
    id: 'revisoes',
    q: 'Posso pedir alterações no projeto?',
    a: 'Pode. O projeto é ajustado até a aprovação, e cada revisão ganha um número (R00, R01, R02...). Assim ninguém produz uma versão antiga por engano.',
  },
  {
    id: 'prazo',
    q: 'Quanto tempo leva do projeto à entrega?',
    a: 'Depende da quantidade de móveis, dos materiais e das revisões. O prazo de cada etapa (projeto, aprovação e fabricação) é informado no orçamento, depois do levantamento.',
  },
  {
    id: 'materiais',
    q: 'Quais materiais vocês usam?',
    a: 'MDF em padrões amadeirados, preto, branco e cru (como Louro Freijó, Carvalho Hanover, Grafeno e Larnaca), serralheria em metalon pintado, inox 200 polido, granito, vidro temperado, acrílico, espelho e fita de LED 3000K. O caderno técnico de cada móvel lista os materiais e as quantidades.',
  },
  {
    id: 'sob-medida',
    q: 'Os móveis são feitos sob medida?',
    a: 'Sim. Cada móvel é desenhado com as medidas reais do espaço, inclusive pilares, cantos e pontos de energia. Também é possível repetir um móvel já aprovado em outras lojas da rede.',
  },
  {
    id: 'padrao-loja',
    q: 'Os móveis podem seguir as cores da minha loja ou da marca?',
    a: 'Podem. O padrão de MDF, a cor da serralheria e a pintura são escolhidos no projeto. Em displays de marca, seguimos as cores do fabricante, como foi feito com o vermelho Pantone da Lorenzetti.',
  },
  {
    id: 'iluminacao',
    q: 'Os expositores já vêm com iluminação?',
    a: 'Quando o projeto prevê, sim: fita ou perfil de LED 3000K no rodateto, nas prateleiras, no tampo ou na testeira, com a metragem informada no caderno técnico.',
  },
  {
    id: 'manutencao',
    q: 'E os móveis com sistemas internos, como nebulização ou aquecimento?',
    a: 'Eles têm portas de acesso previstas no projeto, para chegar ao sistema nebulizador, aos reservatórios de água ou ao quadro de disjuntores sem desmontar o móvel.',
  },
  {
    id: 'entrega',
    q: 'Como é feita a entrega?',
    a: 'Os móveis são montados e conferidos na fábrica e embalados com plástico e papelão para o transporte. A forma de entrega e o posicionamento na loja são combinados no orçamento.',
  },
  {
    id: 'arquivos',
    q: 'Posso mandar a planta ou o projeto do meu arquiteto?',
    a: 'Pode e ajuda muito. Mande a planta (PDF ou DWG), fotos do local e as medidas que tiver. Se o móvel já foi desenhado por um arquiteto, fazemos o detalhamento para a produção.',
  },
  {
    id: 'regiao',
    q: 'Vocês atendem fora de São Paulo?',
    a: 'Sim. Já projetamos móveis para lojas em São Paulo e no Rio de Janeiro. Para outras regiões, conte onde fica a loja e combinamos o levantamento e a entrega.',
  },
  {
    id: 'configurador',
    q: 'O que é o "Monte seu expositor"?',
    a: 'É um simulador 3D: você escolhe o tipo de móvel, as medidas e o acabamento e vê o móvel girando na tela, com uma lista aproximada de peças. O projeto definitivo é feito pela nossa equipe, a partir dessa ideia.',
  },
];

export const faqById = Object.fromEntries(faqs.map((f) => [f.id, f]));
export const homeFaq = ['projeto', 'prazo', 'materiais', 'sob-medida', 'entrega', 'configurador'];
