import { site, waLink, telLink, formMode, hasAddress, fullAddress } from '../content/site.mjs';
import { formServiceOptions } from '../content/services.mjs';
import { projectByImage, categoryById } from '../content/projects.mjs';
import { faqById } from '../content/faq.mjs';
import { differentials, steps } from '../content/company.mjs';
import { esc, icon, picture, join, srcFor, media, formatDate } from './lib.mjs';

// ---------- Blocos de texto ----------

/** Título de seção: as palavras "se levantam" como tábuas quando aparecem na tela (data-rise). */
export function sectionHead({ eyebrow, title, text = '', align = 'left', tag = 'h2', id = '', light = false }) {
  return `
<div class="section-head section-head--${align}${light ? ' section-head--light' : ''}">
  ${eyebrow ? `<p class="eyebrow"><span class="eyebrow__leaf" aria-hidden="true"></span>${esc(eyebrow)}</p>` : ''}
  <${tag} class="section-title" data-rise${id ? ` id="${id}"` : ''}>${title}</${tag}>
  ${text ? `<p class="section-text">${text}</p>` : ''}
</div>`;
}

export function breadcrumbs(items) {
  const all = [{ name: 'Início', path: '/' }, ...items];
  return `
<nav class="breadcrumbs" aria-label="Você está em">
  <ol>
    ${join(all, (b, i) =>
      i === all.length - 1
        ? `<li><span aria-current="page">${esc(b.name)}</span></li>`
        : `<li><a href="${b.path}">${esc(b.name)}</a></li>`,
    )}
  </ol>
</nav>`;
}

/**
 * Topo das páginas internas: fundo marrom com veio de madeira e, ao lado do título,
 * uma "prancha" inclinada em 3D com a imagem do projeto (acompanha o mouse).
 */
export function pageHero({ eyebrow, title, lead, image, imageAlt = '', crumbs, actions = '', caption = '' }) {
  return `
<section class="page-hero${image ? ' page-hero--image' : ''}">
  <div class="page-hero__grain" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div class="page-hero__text">
      ${crumbs ? breadcrumbs(crumbs) : ''}
      ${eyebrow ? `<p class="eyebrow eyebrow--light"><span class="eyebrow__leaf" aria-hidden="true"></span>${esc(eyebrow)}</p>` : ''}
      <h1 class="page-hero__title" data-rise>${title}</h1>
      ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
      ${actions ? `<div class="page-hero__actions">${actions}</div>` : ''}
    </div>
    ${
      image
        ? `<figure class="page-hero__sheet" data-tilt>
      <div class="page-hero__sheet-inner">${picture(image, { alt: imageAlt, sizes: '(max-width: 900px) 100vw, 46vw', priority: true, width: 1200 })}</div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ''}
    </figure>`
        : ''
    }
  </div>
</section>`;
}

export function quoteActions({ waMessage, quoteHref = '/contato/#orcamento', label = 'Pedir orçamento' } = {}) {
  return `
<a class="btn btn--primary" href="${quoteHref}" data-track="cta_click" data-track-label="topo_orcamento">${esc(label)}</a>
<a class="btn btn--ghost-light" href="${waLink(waMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="topo">${icon('whatsapp', { size: 18 })} Falar no WhatsApp</a>`;
}

// ---------- Serviços ----------

export function serviceCard(s, { headingTag = 'h3' } = {}) {
  return `
<article class="service-card reveal" data-tilt>
  <a class="service-card__media" href="/servicos/${s.slug}/" tabindex="-1" aria-hidden="true">
    ${picture(s.hero, { alt: '', sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw', width: 800 })}
    <span class="service-card__number">${s.number}</span>
  </a>
  <div class="service-card__body">
    <span class="service-card__icon">${icon(s.icon, { size: 24 })}</span>
    <${headingTag} class="service-card__title"><a href="/servicos/${s.slug}/">${esc(s.name)}</a></${headingTag}>
    <p>${esc(s.cardText)}</p>
    <ul class="check-list check-list--sm">
      ${join(s.bullets, (b) => `<li>${icon('check', { size: 16 })}${esc(b)}</li>`)}
    </ul>
    <span class="link-arrow" aria-hidden="true">Ver o serviço ${icon('arrow', { size: 16 })}</span>
  </div>
</article>`;
}

// ---------- Projetos (cartões com perspectiva técnica) ----------

export function projectCard(key, { sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw', cls = '' } = {}) {
  const p = projectByImage[key];
  if (!p) throw new Error(`Projeto não cadastrado para a imagem ${key}`);
  const cat = categoryById[p.category];
  const m = media(key);
  const where = [p.client, p.place].filter(Boolean).join(' · ');
  return `
<figure class="project-card ${cls} reveal" data-category="${p.category}">
  <button class="project-card__btn" type="button" data-lightbox-item data-tilt
    data-full="${esc(srcFor(key, 1600))}" data-width="${m.w}" data-height="${m.h}"
    data-title="${esc(p.title)}" data-caption="${esc(where)}" data-alt="${esc(p.alt)}"
    ${p.story ? `data-case="/projetos/${p.story}/"` : ''}
    aria-label="Ampliar projeto: ${esc(p.title)}${where ? `, ${esc(where)}` : ''}">
    <span class="project-card__sheet" data-render>${picture(key, { alt: p.alt, sizes, width: 900 })}</span>
    <span class="project-card__tag">${esc(cat.label)}</span>
    <span class="project-card__axes" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="project-card__zoom">${icon('expand', { size: 18 })}</span>
  </button>
  <figcaption>
    <strong>${esc(p.title)}</strong>
    <span>${esc(p.text)}</span>
    ${where ? `<span class="project-card__meta">${icon('pin', { size: 14 })} ${esc(where)}</span>` : ''}
  </figcaption>
</figure>`;
}

export function projectGrid(keys, { cls = '', label = 'Projetos' } = {}) {
  return `<div class="project-grid ${cls}" data-lightbox-group role="group" aria-label="${esc(label)}">${join(keys, (k) => projectCard(k))}</div>`;
}

export function lightbox() {
  return `
<dialog class="lightbox" data-lightbox aria-label="Visualizador de projetos">
  <div class="lightbox__inner">
    <button class="lightbox__close icon-btn" type="button" data-lightbox-close aria-label="Fechar">${icon('close', { size: 26 })}</button>
    <button class="lightbox__nav lightbox__nav--prev icon-btn" type="button" data-lightbox-prev aria-label="Anterior">${icon('chevronLeft', { size: 30 })}</button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" data-lightbox-img alt="">
      <figcaption class="lightbox__caption">
        <span><strong data-lightbox-title></strong> <span data-lightbox-text></span></span>
        <span class="lightbox__meta"><a class="lightbox__case" data-lightbox-case href="#" hidden>Ver a história ${icon('arrow', { size: 14 })}</a><span data-lightbox-count></span></span>
      </figcaption>
    </figure>
    <button class="lightbox__nav lightbox__nav--next icon-btn" type="button" data-lightbox-next aria-label="Próximo">${icon('chevronRight', { size: 30 })}</button>
  </div>
</dialog>`;
}

// ---------- Caderno: pranchas empilhadas em 3D que viram uma a uma ----------
// mode "scroll": a seção fica presa na tela e cada prancha sai conforme a página desce (home).
// mode "click": botões e setas do teclado (páginas das histórias).

export function caderno(stages, { mode = 'click', label = 'Etapas do projeto', id = 'caderno' } = {}) {
  return `
<div class="caderno caderno--${mode}" data-caderno="${mode}" style="--n:${stages.length}" role="group" aria-roledescription="carrossel" aria-label="${esc(label)}">
  <div class="caderno__desk">
    <ol class="caderno__stack">
      ${join(
        stages,
        (s, i) => `
      <li class="caderno__sheet" style="--i:${i}" data-sheet="${i}" aria-label="${i + 1} de ${stages.length}: ${esc(s.label)}">
        <span class="caderno__paper">${picture(s.image, { alt: s.alt || s.label, sizes: '(max-width: 900px) 92vw, 640px', width: 1200 })}</span>
        <span class="caderno__stamp">${String(i + 1).padStart(2, '0')} · ${esc(s.label)}</span>
      </li>`,
      )}
    </ol>
  </div>
  <div class="caderno__notes">
    <ol class="caderno__steps">
      ${join(
        stages,
        (s, i) => `
      <li class="caderno__step${i === 0 ? ' is-active' : ''}" data-step="${i}">
        <button type="button" data-goto="${i}"><span class="caderno__num">${String(i + 1).padStart(2, '0')}</span><span><strong>${esc(s.label)}</strong><small>${esc(s.text)}</small></span></button>
      </li>`,
      )}
    </ol>
    ${
      mode === 'click'
        ? `<div class="caderno__controls"><button class="icon-btn" type="button" data-prev aria-label="Prancha anterior">${icon('chevronLeft', { size: 22 })}</button><span class="caderno__count" data-count aria-live="polite">1 / ${stages.length}</span><button class="icon-btn" type="button" data-next aria-label="Próxima prancha">${icon('chevronRight', { size: 22 })}</button></div>`
        : ''
    }
  </div>
</div>`;
}

export function storyCard(s) {
  return `
<article class="story-card reveal" data-tilt>
  <a class="story-card__media" href="/projetos/${s.slug}/" tabindex="-1" aria-hidden="true">
    <span class="story-card__sheet story-card__sheet--back">${picture(s.stages[1].image, { alt: '', sizes: '(max-width: 768px) 90vw, 30vw', width: 700 })}</span>
    <span class="story-card__sheet">${picture(s.stages[0].image, { alt: '', sizes: '(max-width: 768px) 90vw, 30vw', width: 700 })}</span>
  </a>
  <div class="story-card__body">
    <p class="story-card__kicker">${esc(s.kicker)}</p>
    <h3 class="story-card__title"><a href="/projetos/${s.slug}/">${esc(s.cardTitle)}</a></h3>
    <p class="story-card__client">${icon('pin', { size: 14 })} ${esc([s.client, s.place].filter(Boolean).join(' · '))}</p>
    <p>${esc(s.summary)}</p>
    <a class="link-arrow" href="/projetos/${s.slug}/" aria-label="Ver a história: ${esc(s.cardTitle)}">Ver do projeto à realidade ${icon('arrow', { size: 16 })}</a>
  </div>
</article>`;
}

// ---------- Diferenciais ----------

export function differentialsGrid() {
  return `
<ul class="diff-grid">
  ${join(
    differentials,
    (d, i) => `
  <li class="diff reveal">
    <span class="diff__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <span class="diff__icon">${icon(d.icon, { size: 26 })}</span>
    <h3 class="diff__title">${esc(d.title)}</h3>
    <p>${esc(d.text)}</p>
  </li>`,
  )}
</ul>`;
}

// ---------- Plano de corte: a fresa CNC recorta as peças de uma chapa de MDF ----------
// Chapa padrão de 2750 × 1840 mm; as peças são as de um módulo de gôndola (medidas em mm).

const SHEET = { w: 2750, h: 1840 };
const PARTS = [
  { x: 20, y: 20, w: 2100, h: 550, n: 'Lateral' },
  { x: 2140, y: 20, w: 590, h: 1240, n: 'Fundo' },
  { x: 20, y: 590, w: 2100, h: 550, n: 'Lateral' },
  { x: 20, y: 1160, w: 1220, h: 520, n: 'Prateleira' },
  { x: 1260, y: 1160, w: 860, h: 300, n: 'Rodateto' },
  { x: 1260, y: 1480, w: 860, h: 340, n: 'Base' },
  { x: 20, y: 1700, w: 1220, h: 120, n: 'Rodapé' },
  { x: 2140, y: 1280, w: 590, h: 540, n: 'Tampo' },
];

export function cutPlan() {
  return `
<div class="cutplan" data-cutplan>
  <div class="cutplan__board">
    <svg class="cutplan__svg" viewBox="-40 -40 ${SHEET.w + 80} ${SHEET.h + 80}" role="img" aria-label="Plano de corte de uma chapa de MDF com as peças de um módulo de gôndola">
      <defs>
        <pattern id="veio" width="220" height="60" patternUnits="userSpaceOnUse">
          <rect width="220" height="60" fill="#c89a6a"/>
          <path d="M0 14 C60 6 120 22 220 12 M0 34 C70 28 150 44 220 32 M0 52 C50 48 130 58 220 50" stroke="#a87a4c" stroke-width="5" fill="none" opacity=".55"/>
        </pattern>
      </defs>
      <rect class="cutplan__sheet" x="0" y="0" width="${SHEET.w}" height="${SHEET.h}" rx="6"/>
      <g class="cutplan__dims" aria-hidden="true">
        <path d="M0 -22 H${SHEET.w}"/><text x="${SHEET.w / 2}" y="-30">2750 mm</text>
        <path d="M-22 0 V${SHEET.h}"/><text x="-30" y="${SHEET.h / 2}" transform="rotate(-90 -30 ${SHEET.h / 2})">1840 mm</text>
      </g>
      ${join(
        PARTS,
        (p, i) => `
      <g class="cutplan__part" data-part="${i}">
        <rect class="cutplan__fill" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="4"/>
        <path class="cutplan__path" pathLength="1" d="M${p.x} ${p.y} h${p.w} v${p.h} h-${p.w} Z"/>
        <text class="cutplan__label" x="${p.x + p.w / 2}" y="${p.y + p.h / 2}">${esc(p.n)} ${p.w}×${p.h}</text>
      </g>`,
      )}
      <circle class="cutplan__bit" r="22" cx="0" cy="0" data-bit/>
    </svg>
    <p class="cutplan__status" aria-hidden="true"><span data-cut-label>Peça 0 de ${PARTS.length}</span><span data-cut-use>Aproveitamento da chapa: 0%</span></p>
  </div>
  <ol class="cutplan__steps">
    ${join(
      steps,
      (s, i) => `
    <li class="cutplan__step" data-cut-step="${i}">
      <span class="cutplan__num">${String(i + 1).padStart(2, '0')}</span>
      <div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
    </li>`,
    )}
  </ol>
</div>`;
}

// ---------- Modelo 3D do herói (montado em CSS pelo main.js) ----------

export function heroModel({ model = 'modulo', labels = true } = {}) {
  return `
<div class="hero3d" data-hero3d>
  <div class="m3d m3d--hero" data-m3d="${model}" data-m3d-drag tabindex="0" role="img" aria-label="Modelo 3D de um módulo central de hortifrúti com estrutura em metalon, laterais em MDF amadeirado e tampo em inox. Arraste para girar."></div>
  <span class="hero3d__floor" aria-hidden="true"></span>
  ${
    labels
      ? `<ol class="hero3d__legend" aria-label="Peças do módulo">
    <li data-pin-legend="1"><b>1</b> Tampo em inox com borda de contenção</li>
    <li data-pin-legend="2"><b>2</b> Laterais em MDF 15 mm amadeirado</li>
    <li data-pin-legend="3"><b>3</b> Estrutura em metalon pintado de preto</li>
    <li data-pin-legend="4"><b>4</b> Gavetões frontais para estoque</li>
    <li data-pin-legend="5"><b>5</b> Base niveladora de nylon</li>
  </ol>`
      : ''
  }
  <div class="hero3d__tools">
    <button class="hero3d__btn" type="button" data-m3d-explode aria-pressed="false">${icon('explode', { size: 18 })}<span>Vista explodida</span></button>
    <span class="hero3d__hint">${icon('rotate', { size: 16 })} Arraste para girar</span>
  </div>
</div>`;
}

// ---------- FAQ ----------

export function faqList(ids, { open = -1 } = {}) {
  return `
<div class="faq">
  ${join(ids, (id, i) => {
    const f = faqById[id];
    return `
  <details class="faq__item"${i === open ? ' open' : ''}>
    <summary class="faq__q"><span>${esc(f.q)}</span><span class="faq__icon">${icon('plus', { size: 20 })}</span></summary>
    <div class="faq__a"><p>${esc(f.a)}</p></div>
  </details>`;
  })}
</div>`;
}

export function faqSchema(ids) {
  return {
    '@type': 'FAQPage',
    mainEntity: ids.map((id) => ({
      '@type': 'Question',
      name: faqById[id].q,
      acceptedAnswer: { '@type': 'Answer', text: faqById[id].a },
    })),
  };
}

// ---------- Mapa (carregado só quando o visitante pede) ----------

export function mapBlock() {
  if (!hasAddress() || !site.mapsEmbed) return '';
  return `
<div class="map" data-map data-map-src="${esc(site.mapsEmbed)}">
  <div class="map__placeholder">
    <div class="map__actions">
      <button class="btn btn--light btn--sm" type="button" data-map-load>${icon('pin', { size: 18 })} Carregar mapa interativo</button>
      ${site.mapsUrl ? `<a class="btn btn--ghost btn--sm" href="${esc(site.mapsUrl)}" target="_blank" rel="noopener">Abrir no Google Maps</a>` : ''}
      <p class="map__note">O mapa é fornecido pelo Google e só é carregado se você clicar.</p>
    </div>
  </div>
</div>`;
}

// ---------- Formulário de orçamento ----------
// O campo "area" guarda a quantidade de móveis (o nome do campo é o mesmo dos servidores do formulário).

export const quantityOptions = ['1 móvel', '2 a 5 móveis', '6 a 15 móveis', 'A loja inteira'];
export const deadlineOptions = ['O quanto antes', 'Em até 1 mês', 'De 1 a 3 meses', 'Ainda não sei'];

function formTag(id) {
  const mode = formMode();
  const common = `class="form" id="${id}-form" data-contact-form data-form-mode="${mode}" aria-labelledby="${id}-titulo"`;
  if (mode === 'php') {
    return `<form ${common} action="${esc(site.form.endpoint || '/api/contato.php')}" method="post" enctype="multipart/form-data">`;
  }
  if (mode === 'apps-script') {
    return `<form ${common} action="${esc(site.form.endpoint)}" method="post" enctype="application/x-www-form-urlencoded">`;
  }
  // Sem servidor configurado: o pedido sai pelo e-mail do próprio cliente ou pelo WhatsApp.
  return `<form ${common} action="https://wa.me/${site.whatsapp.number}" method="get">
  <input type="hidden" name="text" value="${esc(site.whatsapp.defaultMessage)}" data-wa-default>`;
}

function attachmentsField(id) {
  if (formMode() === 'whatsapp') {
    return `
    <div class="field field--full">
      <p class="form__note">${icon('mail', { size: 18 })}<span>Escolha como enviar. <strong>Por e-mail:</strong> abrimos o seu e-mail com o pedido já escrito para ${esc(site.email)}, e você anexa a planta, fotos e medidas. <strong>Pelo WhatsApp:</strong> abrimos a conversa com a Mobile e você manda os arquivos por lá.</span></p>
    </div>`;
  }
  return `
    <div class="field field--full">
      <span class="field__label" id="${id}-anexos-rotulo">Anexos <span class="field__hint">(opcional)</span></span>
      <div class="dropzone" data-dropzone>
        <input class="dropzone__input" id="${id}-anexos" name="anexos[]" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.dwg,.dxf" aria-labelledby="${id}-anexos-rotulo ${id}-anexos-ajuda" data-files>
        <label class="dropzone__label" for="${id}-anexos">
          ${icon('upload', { size: 26 })}
          <span><strong>Clique para escolher</strong> ou arraste aqui a planta, fotos do local ou referências</span>
          <small id="${id}-anexos-ajuda">PDF, JPG, PNG, WEBP, HEIC, DWG ou DXF · até 5 arquivos · 10 MB cada · 20 MB no total</small>
        </label>
        <ul class="dropzone__list" data-file-list aria-live="polite"></ul>
      </div>
      <p class="field__error" data-error-for="anexos"></p>
    </div>`;
}

export function contactForm({ id = 'orcamento', origin = '/', preset = '' } = {}) {
  const opt = (v, sel) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(v)}</option>`;
  const whatsappMode = formMode() === 'whatsapp';
  return `
${formTag(id)}
  <input type="hidden" name="origem" value="${esc(origin)}">
  <input type="hidden" name="iniciado" value="" data-started>
  <div class="form__hp" aria-hidden="true">
    <label>Deixe este campo em branco <input type="text" name="website" tabindex="-1" autocomplete="off"></label>
  </div>

  <div class="form__grid">
    <div class="field">
      <label class="field__label" for="${id}-nome">Nome <span class="field__req" aria-hidden="true">*</span></label>
      <input class="field__input" id="${id}-nome" name="nome" type="text" autocomplete="name" required maxlength="120" aria-describedby="${id}-nome-erro">
      <p class="field__error" id="${id}-nome-erro" data-error-for="nome"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-empresa">Empresa ou loja</label>
      <input class="field__input" id="${id}-empresa" name="empresa" type="text" autocomplete="organization" maxlength="120">
    </div>
    <div class="field">
      <label class="field__label" for="${id}-email">E-mail <span class="field__req" aria-hidden="true">*</span></label>
      <input class="field__input" id="${id}-email" name="email" type="email" autocomplete="email" required maxlength="160" aria-describedby="${id}-email-erro">
      <p class="field__error" id="${id}-email-erro" data-error-for="email"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-telefone">Telefone / WhatsApp <span class="field__req" aria-hidden="true">*</span></label>
      <input class="field__input" id="${id}-telefone" name="telefone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="(11) 91234-5678" data-phone aria-describedby="${id}-telefone-erro">
      <p class="field__error" id="${id}-telefone-erro" data-error-for="telefone"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-cidade">Cidade da loja</label>
      <input class="field__input" id="${id}-cidade" name="cidade" type="text" autocomplete="address-level2" maxlength="80" placeholder="Ex.: Barueri/SP">
    </div>
    <div class="field">
      <label class="field__label" for="${id}-servico">O que você precisa</label>
      <select class="field__input" id="${id}-servico" name="servico" data-service-select>
        <option value="">Selecione uma opção</option>
        ${join(formServiceOptions, (o) => opt(o, preset))}
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-area">Quantos móveis?</label>
      <select class="field__input" id="${id}-area" name="area">
        <option value="">Selecione</option>
        ${join(quantityOptions, (o) => opt(o))}
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-prazo">Para quando?</label>
      <select class="field__input" id="${id}-prazo" name="prazo">
        <option value="">Selecione</option>
        ${join(deadlineOptions, (o) => opt(o))}
      </select>
    </div>
    <div class="field field--full">
      <label class="field__label" for="${id}-mensagem">Conte sobre o projeto</label>
      <textarea class="field__input" id="${id}-mensagem" name="mensagem" rows="4" maxlength="4000" placeholder="Que móveis você precisa, para qual setor, medidas aproximadas, cores da loja e a data de inauguração." data-plan-message></textarea>
    </div>
    ${attachmentsField(id)}
    <div class="field field--full">
      <label class="check">
        <input type="checkbox" name="consentimento" value="sim" required aria-describedby="${id}-consentimento-erro">
        <span>Concordo com o uso dos meus dados para que a Mobile responda a este pedido, conforme a <a href="/politica-de-privacidade/" target="_blank">Política de privacidade</a>. <span class="field__req" aria-hidden="true">*</span></span>
      </label>
      <p class="field__error" id="${id}-consentimento-erro" data-error-for="consentimento"></p>
    </div>
  </div>

  <div class="form__footer">
    ${
      whatsappMode
        ? `<button class="btn btn--primary btn--lg" type="submit" name="canal" value="email" data-submit
        formaction="mailto:${site.email}?subject=${encodeURIComponent('Pedido de orçamento pelo site da Mobile')}" formmethod="post" formenctype="text/plain">
      ${icon('mail', { size: 20 })}<span class="btn__label">Enviar por e-mail</span>
    </button>
    <button class="btn btn--whatsapp btn--lg" type="submit" name="canal" value="whatsapp">
      ${icon('whatsapp', { size: 20 })}<span class="btn__label">Enviar pelo WhatsApp</span>
    </button>`
        : `<button class="btn btn--primary btn--lg" type="submit" data-submit>
      <span class="btn__label">Enviar pedido de orçamento</span>
      <span class="btn__spinner" aria-hidden="true"></span>
    </button>
    <p class="form__alt">Prefere conversar agora? <a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="formulario">Chame no WhatsApp</a>.</p>`
    }
  </div>
  <div class="form__status" role="status" aria-live="polite" data-form-status></div>
</form>`;
}

export function contactAside() {
  return `
<ul class="contact-list">
  <li><span class="contact-list__icon">${icon('whatsapp', { size: 20 })}</span><div><strong>WhatsApp comercial</strong><a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="lista_contato">${esc(site.whatsapp.display)}</a></div></li>
  <li><span class="contact-list__icon">${icon('phone', { size: 20 })}</span><div><strong>${esc(site.phone.owner)}</strong><a href="${telLink}" data-track="phone_click">${esc(site.phone.display)}</a></div></li>
  <li><span class="contact-list__icon">${icon('mail', { size: 20 })}</span><div><strong>E-mail</strong><a href="mailto:${site.email}" data-track="email_click">${esc(site.email)}</a></div></li>
  ${join(site.social, (s) => `<li><span class="contact-list__icon">${icon(s.icon, { size: 20 })}</span><div><strong>${esc(s.name)}</strong><a href="${s.url}" target="_blank" rel="noopener">${esc(s.handle)}</a></div></li>`)}
  <li><span class="contact-list__icon">${icon('clock', { size: 20 })}</span><div><strong>Horário</strong><span>${esc(site.hours.display)}</span></div></li>
  ${hasAddress() ? `<li><span class="contact-list__icon">${icon('pin', { size: 20 })}</span><div><strong>Endereço</strong><span>${esc(fullAddress())}</span></div></li>` : ''}
</ul>`;
}

// ---------- Faixa final de chamada ----------

export function ctaBand(page) {
  return `
<section class="cta-band" aria-labelledby="cta-band-titulo">
  <div class="cta-band__veneer" aria-hidden="true"></div>
  <div class="container cta-band__inner">
    <div class="cta-band__text">
      <p class="cta-band__kicker">${icon('cube', { size: 18 })} Projeto 3D antes da fábrica</p>
      <h2 class="cta-band__title" id="cta-band-titulo">Tem um setor para montar ou renovar?</h2>
      <p>Mande a planta, fotos do local ou só a ideia. A Mobile responde com o caminho do projeto 3D até a entrega.</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--light btn--lg" href="${page.hasForm ? '#orcamento' : '/contato/#orcamento'}" data-track="cta_click" data-track-label="faixa_final_orcamento">Pedir orçamento</a>
      <a class="btn btn--whatsapp btn--lg" href="${waLink(page.waMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="faixa_final">${icon('whatsapp', { size: 20 })} WhatsApp</a>
    </div>
  </div>
</section>`;
}

// ---------- Blog ----------

export function postCard(p) {
  return `
<article class="post-card reveal">
  <a class="post-card__media" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true"><span data-render>${picture(p.hero, { alt: '', sizes: '(max-width: 768px) 100vw, 33vw', width: 800 })}</span></a>
  <div class="post-card__body">
    <p class="post-card__meta"><span>${esc(p.category)}</span> · <time datetime="${p.date}">${formatDate(p.date)}</time></p>
    <h3 class="post-card__title"><a href="/blog/${p.slug}/">${esc(p.title)}</a></h3>
    <p>${esc(p.excerpt)}</p>
  </div>
</article>`;
}
