// Opções do "Monte seu expositor" (configurador 3D).
// Medidas em milímetros: [mínimo, máximo, inicial, passo].

export const configurator = {
  types: [
    {
      id: 'gondola',
      label: 'Gôndola de parede',
      icon: 'shelves',
      text: 'Módulos de parede com prateleiras, rodateto e fundo.',
      dims: { w: [1000, 6400, 2500, 50], h: [1500, 2400, 2100, 50], d: [400, 700, 550, 10] },
      extra: { key: 'shelves', label: 'Prateleiras por módulo', range: [2, 6, 4] },
    },
    {
      id: 'banca',
      label: 'Banca central',
      icon: 'table',
      text: 'Módulo de ilha com tampo, laterais fechadas e gavetões.',
      dims: { w: [1000, 3600, 1600, 50], h: [750, 950, 850, 10], d: [800, 1400, 1000, 10] },
      extra: { key: 'levels', label: 'Níveis de exposição', range: [1, 2, 1] },
    },
    {
      id: 'escalonado',
      label: 'Expositor escalonado',
      icon: 'steps',
      text: 'Degraus para frutas, flores, ovos ou promoções.',
      dims: { w: [800, 2400, 1200, 50], h: [600, 1300, 950, 10], d: [600, 1400, 900, 10] },
      extra: { key: 'steps', label: 'Degraus', range: [2, 4, 3] },
    },
    {
      id: 'balcao',
      label: 'Balcão de atendimento',
      icon: 'counter',
      text: 'Balcão com tampo, frente fechada e vitrine opcional.',
      dims: { w: [1000, 3200, 1800, 50], h: [950, 1150, 1050, 10], d: [500, 800, 600, 10] },
      extra: { key: 'glass', label: 'Vitrine de vidro na frente', toggle: true },
    },
  ],
  woods: [
    { id: 'louro', label: 'Louro Freijó', color: '#a87a4f' },
    { id: 'carvalho', label: 'Carvalho Hanover', color: '#b98e62' },
    { id: 'grafeno', label: 'Grafeno', color: '#45464a' },
    { id: 'branco', label: 'Branco', color: '#ece8e0' },
    { id: 'verde', label: 'Verde folha', color: '#3d9f4a' },
  ],
  frames: [
    { id: 'preto', label: 'Preto', color: '#1d1b1a' },
    { id: 'grafite', label: 'Grafite', color: '#55565a' },
    { id: 'branco', label: 'Branco', color: '#e9e6df' },
  ],
  tops: [
    { id: 'inox', label: 'Inox polido' },
    { id: 'granito', label: 'Granito escuro' },
    { id: 'mdf', label: 'MDF do móvel' },
  ],
};
