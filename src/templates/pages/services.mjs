import { site } from '../../content/site.mjs';
import { services, serviceBySlug } from '../../content/services.mjs';
import { projects } from '../../content/projects.mjs';
import { stories } from '../../content/stories.mjs';
import { esc, icon, join } from '../lib.mjs';
import {
  pageHero, quoteActions, serviceCard, sectionHead, projectGrid, lightbox, storyCard, faqList, faqSchema, cutPlan,
} from '../components.mjs';

export function servicesIndexPage() {
  const crumbs = [{ name: 'Serviços', path: '/servicos/' }];
  const page = {
    path: '/servicos/',
    title: 'Serviços: Projeto 3D e Fabricação de Expositores | Mobile Expositores',
    description: 'Projeto 3D com caderno técnico, fabricação em marcenaria e serralheria, expositores para supermercados, balcões, guarda-volumes e displays de marca.',
    breadcrumbs: crumbs,
  };
  const content = `
${pageHero({
  eyebrow: 'Serviços',
  title: 'Do desenho à entrega, sem trocar de fornecedor.',
  lead: 'O mesmo time projeta em 3D, detalha o caderno técnico e acompanha a fabricação de cada móvel.',
  image: 'render-central',
  imageAlt: 'Render de módulo central de hortifrúti com estrutura preta, laterais amadeiradas e tampo em inox',
  caption: 'Render · Módulo central de hortifrúti',
  crumbs,
  actions: quoteActions({}),
})}
<section class="section">
  <div class="container">
    <div class="service-grid service-grid--page">${join(services, (s) => serviceCard(s, { headingTag: 'h2' }))}</div>
  </div>
</section>
<section class="section section--dark">
  <div class="container">
    ${sectionHead({ eyebrow: 'Como trabalhamos', title: 'Seis etapas, um caderno técnico.', light: true })}
    ${cutPlan()}
  </div>
</section>`;
  return { page, content };
}

export function servicePage(slug) {
  const s = serviceBySlug[slug];
  const related = projects.filter((p) => s.categories.includes(p.category)).map((p) => p.image).slice(0, 6);
  const relatedStories = stories.filter((st) => st.stages.some((stage) => related.includes(stage.image)) || (slug === 'fabricacao' && st.slug === 'expositor-paes-merisa')).slice(0, 2);
  const crumbs = [{ name: 'Serviços', path: '/servicos/' }, { name: s.menuLabel, path: `/servicos/${slug}/` }];
  const page = {
    path: `/servicos/${slug}/`,
    title: s.title,
    description: s.description,
    waMessage: s.waMessage,
    breadcrumbs: crumbs,
    schema: [
      {
        '@type': 'Service',
        name: s.name,
        description: s.description,
        provider: { '@id': `${site.url}/#empresa` },
        areaServed: { '@type': 'Country', name: 'Brasil' },
      },
      faqSchema(s.faq),
    ],
  };
  const content = `
${pageHero({
  eyebrow: `Serviço ${s.number}`,
  title: esc(s.name),
  lead: esc(s.lead),
  image: s.hero,
  imageAlt: '',
  crumbs,
  actions: quoteActions({ waMessage: s.waMessage }),
})}
<section class="section">
  <div class="container svc-intro">
    <div class="svc-intro__text">
      ${sectionHead({ eyebrow: 'Visão geral', title: 'Pensado para a loja, desenhado para a fábrica.' })}
      <p class="lead">${esc(s.intro)}</p>
    </div>
    <aside class="svc-intro__card reveal">
      <span class="svc-intro__icon">${icon(s.icon, { size: 30 })}</span>
      <h2 class="svc-intro__title">Para quem é</h2>
      <ul class="check-list">${join(s.forWho, (f) => `<li>${icon('check', { size: 18 })}${esc(f)}</li>`)}</ul>
    </aside>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'O que está incluído', title: 'Cada etapa entra no caderno.' })}
    <ol class="scope-grid">
      ${join(
        s.includes,
        ([t, d], i) => `
      <li class="scope reveal">
        <span class="scope__num">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(t)}</h3>
        <p>${esc(d)}</p>
      </li>`,
      )}
    </ol>
  </div>
</section>
${
  related.length
    ? `
<section class="section">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Projetos', title: 'Alguns móveis deste tipo.' })}
      <a class="btn btn--ghost" href="/projetos/">Ver todos ${icon('arrow', { size: 18 })}</a>
    </div>
    ${projectGrid(related, { label: `Projetos de ${s.name}` })}
  </div>
</section>`
    : ''
}
${
  relatedStories.length
    ? `
<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Histórias', title: 'Do projeto à realidade.' })}
    <div class="story-grid story-grid--two">${join(relatedStories, storyCard)}</div>
  </div>
</section>`
    : ''
}
<section class="section">
  <div class="container faq-layout faq-layout--narrow">
    <div>
      ${sectionHead({ eyebrow: 'Dúvidas', title: 'Perguntas sobre este serviço.' })}
      ${faqList(s.faq, { open: 0 })}
    </div>
  </div>
</section>
${lightbox()}`;
  return { page, content };
}
