import { projects, categories } from '../../content/projects.mjs';
import { stories, storyBySlug } from '../../content/stories.mjs';
import { esc, icon, join, picture } from '../lib.mjs';
import { pageHero, quoteActions, projectGrid, lightbox, storyCard, caderno, sectionHead } from '../components.mjs';

export function projectsPage() {
  const crumbs = [{ name: 'Projetos', path: '/projetos/' }];
  const page = {
    path: '/projetos/',
    title: 'Projetos de Expositores e Mobiliário Comercial | Mobile Expositores',
    description: 'Cadernos técnicos de expositores de hortifrúti, padaria e adega, balcões, guarda-volumes e displays de marca projetados pela Mobile para supermercados e lojas.',
    breadcrumbs: crumbs,
    pageType: 'CollectionPage',
  };
  const count = (id) => projects.filter((p) => p.category === id).length;
  const used = categories.filter((c) => count(c.id) > 0);
  const content = `
${pageHero({
  eyebrow: 'Portfólio',
  title: 'Projetos com caderno técnico.',
  lead: 'Cada imagem é a perspectiva de um caderno de produção: medidas, materiais e iluminação definidos antes da fábrica. Filtre por setor e clique para ampliar.',
  image: 'p-expositor-adega',
  imageAlt: 'Perspectiva isométrica de expositor de adega em L com prateleiras iluminadas',
  caption: 'Caderno técnico · Expositor de adega',
  crumbs,
  actions: quoteActions({}),
})}
<section class="section section--clay">
  <div class="container">
    <div class="filters" data-filters role="toolbar" aria-label="Filtrar projetos por setor">
      <button class="filter is-active" type="button" data-filter="todos" aria-pressed="true">Todos <span>${projects.length}</span></button>
      ${join(used, (c) => `<button class="filter" type="button" data-filter="${c.id}" aria-pressed="false">${esc(c.label)} <span>${count(c.id)}</span></button>`)}
    </div>
    <p class="sr-only" data-filter-status aria-live="polite"></p>
    <div data-filter-grid>${projectGrid(projects.map((p) => p.image), { label: 'Todos os projetos' })}</div>
  </div>
</section>
<section class="section section--paper" aria-labelledby="historias-titulo">
  <div class="container">
    ${sectionHead({ eyebrow: 'Histórias', title: 'Do projeto à realidade.', id: 'historias-titulo' })}
    <div class="story-grid">${join(stories, storyCard)}</div>
  </div>
</section>
${lightbox()}`;
  return { page, content };
}

export function storyPage(slug) {
  const s = storyBySlug[slug];
  const others = stories.filter((x) => x.slug !== slug);
  const crumbs = [{ name: 'Projetos', path: '/projetos/' }, { name: s.cardTitle, path: `/projetos/${slug}/` }];
  const related = projects.filter((p) => p.story === slug).map((p) => p.image);
  const page = {
    path: `/projetos/${slug}/`,
    title: s.title,
    description: s.description,
    breadcrumbs: crumbs,
    pageType: 'Article',
  };
  const content = `
${pageHero({
  eyebrow: `${s.client}${s.place ? ' · ' + s.place : ''}`,
  title: esc(s.cardTitle),
  lead: esc(s.summary),
  crumbs,
})}
<section class="section section--paper">
  <div class="container">
    ${caderno(s.stages, { mode: 'click', label: `Etapas: ${s.cardTitle}` })}
  </div>
</section>
<section class="section">
  <div class="container story-layout">
    <div class="prose">
      <h2>O desafio</h2>
      <p>${esc(s.challenge)}</p>
      <h2>A solução</h2>
      <p>${esc(s.solution)}</p>
      <h2>O resultado</h2>
      <p>${esc(s.result)}</p>
    </div>
    <aside class="story-layout__aside">
      <div class="facts-card">
        <p class="facts-card__title">${icon('clipboard', { size: 18 })} Ficha do pedido</p>
        <dl>
          <div><dt>Cliente</dt><dd>${esc(s.client)}</dd></div>
          ${s.place ? `<div><dt>Local</dt><dd>${esc(s.place)}</dd></div>` : ''}
          ${join(s.facts, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}
        </dl>
      </div>
      <div class="items-card">
        <p class="facts-card__title">${icon('layers', { size: 18 })} ${s.items.length > 1 ? `${s.items.length} itens no pedido` : 'Item do pedido'}</p>
        <ol>${join(s.items, (it) => `<li>${esc(it)}</li>`)}</ol>
      </div>
      <a class="btn btn--primary btn--block" href="/contato/#orcamento">Quero um projeto assim</a>
    </aside>
  </div>
</section>
${
  related.length > 4
    ? `
<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Cadernos', title: 'Outros móveis deste pedido.' })}
    ${projectGrid(related.filter((k) => !s.stages.some((st) => st.image === k)), { label: 'Outros móveis do pedido' })}
  </div>
</section>`
    : ''
}
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Mais histórias', title: 'Outros pedidos.' })}
    <div class="story-grid">${join(others, storyCard)}</div>
  </div>
</section>
${lightbox()}`;
  return { page, content };
}
