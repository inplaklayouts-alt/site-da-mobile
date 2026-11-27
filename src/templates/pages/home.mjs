import { site, waLink } from '../../content/site.mjs';
import { services } from '../../content/services.mjs';
import { featuredProjects } from '../../content/projects.mjs';
import { stories, storyBySlug } from '../../content/stories.mjs';
import { homeFaq } from '../../content/faq.mjs';
import { posts } from '../../content/posts.mjs';
import { esc, icon, join } from '../lib.mjs';
import {
  sectionHead, serviceCard, projectGrid, lightbox, storyCard, caderno, differentialsGrid, cutPlan, heroModel,
  faqList, faqSchema, contactForm, contactAside, postCard,
} from '../components.mjs';

// Mostruário dos materiais usados nos cadernos técnicos (cor aproximada de cada um).
const swatches = [
  ['louro', 'MDF Louro Freijó'],
  ['carvalho', 'MDF Carvalho Hanover'],
  ['grafeno', 'MDF Grafeno'],
  ['preto', 'MDF Preto'],
  ['inox', 'Inox 200 polido'],
  ['granito', 'Granito Verde Ubatuba'],
  ['vidro', 'Vidro temperado'],
  ['led', 'LED 3000K'],
];

function hero() {
  return `
<section class="hero" aria-labelledby="hero-titulo">
  <div class="hero__grain" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="eyebrow eyebrow--light"><span class="eyebrow__leaf" aria-hidden="true"></span>Expositores e mobiliário para o varejo</p>
      <h1 class="hero__title" id="hero-titulo" data-rise>Do projeto <em>à realidade.</em></h1>
      <p class="hero__lead">Projetamos em 3D e fabricamos expositores, balcões e móveis para supermercados e lojas. Você aprova o móvel na tela antes de a primeira chapa ser cortada.</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="/monte-seu-expositor/" data-track="cta_click" data-track-label="topo_configurador">${icon('cube', { size: 20 })} Montar meu expositor em 3D</a>
        <a class="btn btn--ghost-light btn--lg" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="topo">${icon('whatsapp', { size: 20 })} Falar com a Mobile</a>
      </div>
      <ul class="hero__proof">
        <li>${icon('cube', { size: 18 })} Projeto 3D em SketchUp</li>
        <li>${icon('clipboard', { size: 18 })} Caderno técnico com cotas</li>
        <li>${icon('saw', { size: 18 })} Marcenaria e serralheria</li>
      </ul>
    </div>
    ${heroModel({ model: 'modulo' })}
  </div>
</section>
<section class="swatches" aria-label="Materiais usados nos projetos">
  <div class="container swatches__inner">
    <p class="swatches__title">No mostruário</p>
    <ul class="swatches__list">
      ${join(swatches, ([id, label]) => `<li class="swatch swatch--${id}"><span class="swatch__chip" aria-hidden="true"></span>${esc(label)}</li>`)}
    </ul>
  </div>
</section>`;
}

function storySection() {
  const s = storyBySlug['hortifruti-modular-rede-market'];
  return `
<section class="section section--paper story-scroll" id="do-projeto-a-realidade" aria-labelledby="historia-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Do projeto à realidade', title: 'Um móvel passa por quatro pranchas antes de existir.', id: 'historia-titulo' })}
      <p class="split-head__text">Exemplo real: o sistema modular de hortifrúti da ${esc(s.client)} em ${esc(s.place)}. Role a página para folhear o caderno.</p>
    </div>
    <div class="caderno-track" style="--n:${s.stages.length}" data-caderno-track>
      ${caderno(s.stages, { mode: 'scroll', label: 'Etapas do sistema modular de hortifrúti' })}
    </div>
    <div class="section-actions"><a class="btn btn--dark" href="/projetos/${s.slug}/">Ver a história completa ${icon('arrow', { size: 18 })}</a></div>
  </div>
</section>`;
}

function servicesSection() {
  return `
<section class="section" id="servicos" aria-labelledby="servicos-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'O que fazemos', title: 'Da tela à loja, com a mesma equipe.', id: 'servicos-titulo' })}
      <p class="split-head__text">Quem desenha o móvel conversa com quem fabrica. O caderno técnico é o mesmo para os dois, e você acompanha cada etapa.</p>
    </div>
    <div class="service-grid">${join(services, (s) => serviceCard(s))}</div>
  </div>
</section>`;
}

function configuratorTeaser() {
  return `
<section class="section section--dark teaser" aria-labelledby="teaser-titulo">
  <div class="container teaser__grid">
    <div class="teaser__model">
      <div class="m3d m3d--teaser" data-m3d="gondola" data-m3d-drag data-m3d-spin role="img" aria-label="Modelo 3D de uma gôndola de parede com prateleiras e rodateto iluminado"></div>
      <span class="hero3d__floor" aria-hidden="true"></span>
    </div>
    <div class="teaser__text">
      ${sectionHead({ eyebrow: 'Monte seu expositor', title: 'Teste a sua ideia em 3D, agora.', id: 'teaser-titulo', light: true })}
      <p>Escolha o tipo de móvel, as medidas, o padrão de MDF e o tampo. O expositor aparece girando na tela, com a vista explodida e uma lista aproximada de peças, chapas e metros de LED.</p>
      <ul class="check-list check-list--light">
        <li>${icon('check', { size: 18 })}Gôndola de parede, banca central, expositor escalonado ou balcão</li>
        <li>${icon('check', { size: 18 })}Louro Freijó, Carvalho, Grafeno, branco ou verde</li>
        <li>${icon('check', { size: 18 })}Envie o resultado pelo WhatsApp para virar projeto</li>
      </ul>
      <a class="btn btn--primary btn--lg" href="/monte-seu-expositor/">${icon('cube', { size: 20 })} Abrir o configurador 3D</a>
    </div>
  </div>
</section>`;
}

function projectsSection() {
  return `
<section class="section section--paper" id="projetos" aria-labelledby="projetos-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Projetos', title: 'Cada móvel tem o seu caderno.', id: 'projetos-titulo' })}
      <p class="split-head__text">Perspectivas dos cadernos técnicos de móveis projetados para supermercados, lojas e marcas. Clique para ampliar e ver as medidas.</p>
    </div>
    ${projectGrid(featuredProjects, { cls: 'project-grid--mosaic', label: 'Projetos em destaque' })}
    <div class="section-actions"><a class="btn btn--dark" href="/projetos/">Ver todos os projetos ${icon('arrow', { size: 18 })}</a></div>
  </div>
</section>`;
}

function storiesSection() {
  return `
<section class="section" aria-labelledby="historias-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Histórias', title: 'Pedidos inteiros, do caderno à entrega.', id: 'historias-titulo' })}
      <p class="split-head__text">Uma loja completa, um sistema modular, displays de marca e um expositor acompanhado da fábrica até a loja.</p>
    </div>
    <div class="story-grid">${join(stories, storyCard)}</div>
  </div>
</section>`;
}

function processSection() {
  return `
<section class="section section--dark" id="processo" aria-labelledby="processo-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Como trabalhamos', title: 'Do levantamento ao corte da chapa.', id: 'processo-titulo', light: true })}
      <p class="split-head__text split-head__text--light">Depois do projeto aprovado, as peças viram um plano de corte. Veja a fresa recortar as peças de um módulo de gôndola numa chapa de MDF.</p>
    </div>
    ${cutPlan()}
  </div>
</section>`;
}

function whySection() {
  return `
<section class="section" id="diferenciais" aria-labelledby="diferenciais-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Por que a Mobile', title: 'Móvel de loja é ferramenta de venda.', id: 'diferenciais-titulo' })}
      <p class="split-head__text">Ele precisa expor bem, aguentar carrinho, facilitar a reposição e durar. Por isso cada detalhe entra no projeto.</p>
    </div>
    ${differentialsGrid()}
  </div>
</section>`;
}

function faqSection() {
  return `
<section class="section section--paper" id="duvidas" aria-labelledby="duvidas-titulo">
  <div class="container faq-layout">
    <div>
      ${sectionHead({ eyebrow: 'Dúvidas frequentes', title: 'O que perguntam antes de começar.', id: 'duvidas-titulo' })}
      ${faqList(homeFaq)}
      <a class="btn btn--ghost" href="/faq/">Ver todas as perguntas</a>
    </div>
    <aside class="help-card reveal" aria-label="Atendimento">
      <span class="help-card__icon">${icon('cube', { size: 34 })}</span>
      <h3>Mande a planta, a gente devolve em 3D</h3>
      <p>Envie a planta, fotos do local ou uma referência e receba uma primeira orientação, de segunda a sexta, das 8h às 18h.</p>
      <a class="btn btn--whatsapp btn--block" href="${waLink('Olá! Tenho uma dúvida sobre um projeto de móveis.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="faq_home">${icon('whatsapp', { size: 20 })} Perguntar no WhatsApp</a>
    </aside>
  </div>
</section>`;
}

function blogSection() {
  return `
<section class="section" aria-labelledby="blog-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Blog', title: 'Guias para quem monta a loja.', id: 'blog-titulo' })}
      <p class="split-head__text">Hortifrúti modular, escolha de materiais e o que vai dentro de um caderno técnico.</p>
    </div>
    <div class="post-grid">${join(posts.slice(0, 3), postCard)}</div>
  </div>
</section>`;
}

function contactSection() {
  return `
<section class="section section--paper contact" id="orcamento" aria-labelledby="orcamento-titulo" tabindex="-1">
  <div class="container contact__grid">
    <div class="contact__intro">
      ${sectionHead({ eyebrow: 'Orçamento', title: 'Vamos desenhar o seu próximo móvel.', id: 'orcamento-titulo' })}
      <p>Conte que móveis você precisa, para qual setor e quando a loja inaugura. Se tiver planta, fotos ou referências, melhor ainda.</p>
      ${contactAside()}
    </div>
    <div class="contact__form">${contactForm({ id: 'orcamento', origin: '/' })}</div>
  </div>
</section>`;
}

export function homePage() {
  const page = {
    path: '/',
    title: 'Mobile Expositores | Expositores e Mobiliário para Supermercados, do 3D à Fábrica',
    ogTitle: 'Mobile Expositores: do projeto à realidade',
    description:
      'Projeto 3D e fabricação de expositores e mobiliário para supermercados e lojas: hortifrúti, padaria, adega, balcões, guarda-volumes e displays de marca.',
    hasForm: true,
    bodyClass: 'page-home',
    schema: [faqSchema(homeFaq)],
  };
  const content = `
${hero()}
${storySection()}
${servicesSection()}
${configuratorTeaser()}
${projectsSection()}
${storiesSection()}
${processSection()}
${whySection()}
${faqSection()}
${blogSection()}
${contactSection()}
${lightbox()}`;
  return { page, content };
}
