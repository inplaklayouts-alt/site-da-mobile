import { site, waLink, telLink, formMode, hasAddress, fullAddress } from '../../content/site.mjs';
import { faqs } from '../../content/faq.mjs';
import { values } from '../../content/company.mjs';
import { stories } from '../../content/stories.mjs';
import { esc, icon, picture, join } from '../lib.mjs';
import { configuratorSection } from '../configurator.mjs';
import {
  pageHero, quoteActions, sectionHead, differentialsGrid, cutPlan, faqList, faqSchema, contactForm, contactAside, mapBlock, storyCard,
} from '../components.mjs';

export function aboutPage() {
  const crumbs = [{ name: 'Sobre', path: '/sobre/' }];
  const page = {
    path: '/sobre/',
    title: 'Sobre a Mobile Expositores | Projeto 3D e Fábrica de Móveis para o Varejo',
    description: 'A Mobile Expositores projeta em 3D e fabrica expositores e mobiliário para supermercados e lojas, com caderno técnico, marcenaria e serralheria.',
    breadcrumbs: crumbs,
    pageType: 'AboutPage',
  };
  const content = `
${pageHero({
  eyebrow: 'Sobre',
  title: 'Do projeto à realidade.',
  lead: 'A Mobile projeta e fabrica os móveis que fazem a loja vender: expositores, balcões, guarda-volumes e displays, sempre a partir de um projeto 3D aprovado.',
  image: 'real-fabrica',
  imageAlt: 'Expositor de pães com portas de acrílico montado na fábrica',
  caption: 'Na fábrica · Expositor de pães com portas basculantes',
  crumbs,
  actions: quoteActions({}),
})}
<section class="section">
  <div class="container feature">
    <div class="feature__body">
      ${sectionHead({ eyebrow: 'Quem somos', title: 'O móvel nasce na tela e termina na loja.' })}
      <p>Toda loja tem medidas, pilares, cantos e uma operação que não para. Por isso a Mobile começa cada pedido pelo levantamento e pelo projeto 3D: você vê o móvel pronto, com as cores da loja e a iluminação, antes de qualquer chapa ser cortada.</p>
      <p>Aprovado o projeto, ele vira um caderno técnico com perspectiva cotada, vista explodida e a lista de materiais, que guia a marcenaria e a serralheria. É assim que o que foi aprovado na tela chega igual à loja.</p>
    </div>
    <div class="feature__media reveal"><span data-render>${picture('story-explodida-2', { alt: 'Vista explodida de um módulo de gôndola com as peças separadas e os materiais indicados', sizes: '(max-width: 900px) 100vw, 50vw', width: 1000 })}</span></div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'O que nos guia', title: 'Quatro regras em todo móvel.' })}
    <ul class="values">
      ${join(values, (v) => `<li class="value reveal"><span class="value__icon">${icon(v.icon, { size: 26 })}</span><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></li>`)}
    </ul>
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Diferenciais', title: 'Por que as lojas voltam a nos chamar.' })}
    ${differentialsGrid()}
  </div>
</section>
<section class="section section--dark">
  <div class="container">
    ${sectionHead({ eyebrow: 'Método', title: 'Como cada móvel acontece.', light: true })}
    ${cutPlan()}
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Histórias', title: 'Alguns pedidos.' })}
    <div class="story-grid">${join(stories, storyCard)}</div>
  </div>
</section>`;
  return { page, content };
}

export function contactPage() {
  const crumbs = [{ name: 'Contato', path: '/contato/' }];
  const page = {
    path: '/contato/',
    title: 'Contato e Orçamento | Mobile Expositores',
    description: 'Peça orçamento de expositores, balcões, guarda-volumes ou displays de marca. Fale com a Mobile pelo formulário, WhatsApp, telefone ou e-mail.',
    breadcrumbs: crumbs,
    hasForm: true,
    hideCtaBand: true,
    pageType: 'ContactPage',
  };
  const content = `
${pageHero({
  eyebrow: 'Contato',
  title: 'Conte o que a sua loja precisa.',
  lead: 'Respondemos com os próximos passos: levantamento, projeto 3D e orçamento de fabricação.',
  crumbs,
})}
<section class="section contact contact--page" id="orcamento" aria-labelledby="orcamento-titulo" tabindex="-1">
  <div class="container contact__grid">
    <div class="contact__intro">
      ${sectionHead({ eyebrow: 'Orçamento', title: 'Pedido de orçamento', id: 'orcamento-titulo' })}
      <p>Quanto mais informação, mais rápida a resposta: que móveis, para qual setor, medidas aproximadas, cores da loja e, se tiver, planta ou fotos do local.</p>
      ${contactAside()}
      <a class="btn btn--ghost" href="/monte-seu-expositor/">${icon('cube', { size: 18 })} Antes, quer montar o móvel em 3D?</a>
    </div>
    <div class="contact__form">${contactForm({ id: 'orcamento', origin: '/contato/' })}</div>
  </div>
</section>
${hasAddress() ? `<section class="section section--paper"><div class="container">${sectionHead({ eyebrow: 'Endereço', title: esc(fullAddress()) })}${mapBlock()}</div></section>` : ''}`;
  return { page, content };
}

export function configuratorPage() {
  const crumbs = [{ name: 'Monte seu expositor', path: '/monte-seu-expositor/' }];
  const page = {
    path: '/monte-seu-expositor/',
    title: 'Monte seu Expositor em 3D: Configurador Gratuito | Mobile Expositores',
    description: 'Escolha o tipo de móvel, as medidas e o acabamento e veja o expositor em 3D, com vista explodida e lista de peças estimada. Gratuito e sem cadastro.',
    breadcrumbs: crumbs,
    scripts: ['/assets/js/configurador.js?v=__CONFIG3D_VERSION__'],
    bodyClass: 'page-config',
    schema: [faqSchema(['configurador', 'projeto', 'sob-medida'])],
  };
  const content = `
${pageHero({
  eyebrow: 'Configurador 3D gratuito',
  title: 'Monte seu expositor em 3D.',
  lead: 'Sem cadastro: escolha o móvel, as medidas e o acabamento. Gire, abra a vista explodida e leve a lista de peças para a conversa com a nossa equipe.',
  crumbs,
})}
${configuratorSection()}
<section class="section section--paper">
  <div class="container faq-layout faq-layout--narrow">
    <div>
      ${sectionHead({ eyebrow: 'Dúvidas', title: 'Sobre o configurador.' })}
      ${faqList(['configurador', 'projeto', 'sob-medida'], { open: 0 })}
    </div>
  </div>
</section>`;
  return { page, content };
}

export function faqPage() {
  const crumbs = [{ name: 'Perguntas frequentes', path: '/faq/' }];
  const ids = faqs.map((f) => f.id);
  const page = {
    path: '/faq/',
    title: 'Perguntas Frequentes sobre Expositores e Móveis Sob Medida | Mobile',
    description: 'Projeto 3D, revisões, prazos, materiais, iluminação, entrega e móveis sob medida: respostas às dúvidas mais comuns sobre expositores para o varejo.',
    breadcrumbs: crumbs,
    schema: [faqSchema(ids)],
  };
  const content = `
${pageHero({ eyebrow: 'Dúvidas', title: 'Perguntas frequentes', lead: 'O que mais perguntam antes de encomendar móveis para a loja.', crumbs })}
<section class="section">
  <div class="container faq-layout">
    <div>${faqList(ids, { open: 0 })}</div>
    <aside class="help-card reveal" aria-label="Atendimento">
      <span class="help-card__icon">${icon('cube', { size: 34 })}</span>
      <h2 class="help-card__title">Ficou alguma dúvida?</h2>
      <p>Pergunte direto pelo WhatsApp, de segunda a sexta, das 8h às 18h.</p>
      <a class="btn btn--whatsapp btn--block" href="${waLink('Olá! Tenho uma dúvida sobre móveis para a minha loja.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="faq_pagina">${icon('whatsapp', { size: 20 })} Perguntar no WhatsApp</a>
    </aside>
  </div>
</section>`;
  return { page, content };
}

export function thanksPage() {
  const page = {
    path: '/obrigado/',
    title: 'Pedido Recebido | Mobile Expositores',
    description: 'Recebemos o seu pedido de orçamento. A equipe da Mobile vai entrar em contato em breve.',
    noindex: true,
    hideCtaBand: true,
  };
  const content = `
<section class="status-page">
  <div class="container status-page__inner">
    <span class="status-page__icon">${icon('check', { size: 40 })}</span>
    <h1 class="status-page__title">Pedido recebido.</h1>
    <p>A equipe da Mobile vai entrar em contato em breve, de segunda a sexta, das 8h às 18h. Se quiser adiantar, mande a planta, fotos do local ou referências pelo WhatsApp.</p>
    <div class="status-page__actions">
      <a class="btn btn--whatsapp" href="${waLink('Olá! Acabei de enviar um pedido de orçamento pelo site.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="obrigado">${icon('whatsapp', { size: 20 })} Enviar arquivos pelo WhatsApp</a>
      <a class="btn btn--ghost" href="/projetos/">Ver projetos</a>
    </div>
  </div>
</section>`;
  return { page, content };
}

export function notFoundPage() {
  const page = {
    path: '/404.html',
    title: 'Página Não Encontrada | Mobile Expositores',
    description: 'A página que você procurou não existe ou mudou de endereço.',
    noindex: true,
    hideCtaBand: true,
  };
  const content = `
<section class="status-page status-page--404">
  <div class="container status-page__inner">
    <p class="status-page__code" aria-hidden="true">404</p>
    <h1 class="status-page__title">Esta peça não está no caderno.</h1>
    <p>O endereço pode ter mudado ou a página não existe. Use os atalhos abaixo.</p>
    <div class="status-page__actions">
      <a class="btn btn--primary" href="/">Ir para o início</a>
      <a class="btn btn--ghost" href="/projetos/">Ver projetos</a>
      <a class="btn btn--ghost" href="/contato/">Falar com a Mobile</a>
    </div>
  </div>
</section>`;
  return { page, content };
}

export function privacyPage() {
  const crumbs = [{ name: 'Política de privacidade', path: '/politica-de-privacidade/' }];
  const page = {
    path: '/politica-de-privacidade/',
    title: 'Política de Privacidade | Mobile Expositores',
    description: 'Como a Mobile Expositores coleta, usa, armazena e protege os dados pessoais enviados pelo site, em conformidade com a LGPD.',
    breadcrumbs: crumbs,
    hideCtaBand: true,
  };
  const analyticsOn = Boolean(site.analytics.ga4 || site.analytics.gtm);
  const mode = formMode();
  const hosting = site.target === 'github' ? 'o GitHub (serviço que hospeda o site)' : 'o provedor de hospedagem do site';
  const sharing = {
    php: `${hosting} e o provedor de e-mail, onde os pedidos são recebidos e guardados`,
    'apps-script': `${hosting} e o Google (Gmail, Planilhas e Drive da empresa), onde os pedidos e os anexos são recebidos e guardados`,
    whatsapp: `${hosting}, o provedor de e-mail da Mobile (quando você envia o pedido por e-mail) e a plataforma WhatsApp (Meta), quando você envia por lá`,
  }[mode];
  const who = site.legalName
    ? `a <strong>${esc(site.legalName)}</strong> (“Mobile”)${site.cnpj ? `, inscrita no CNPJ sob o nº ${esc(site.cnpj)}` : ''}`
    : 'a <strong>Mobile Expositores</strong> (“Mobile”)';
  const content = `
${pageHero({ eyebrow: 'LGPD', title: 'Política de privacidade', lead: 'Texto de modelo: revise com o jurídico ou o contador antes de publicar.', crumbs })}
<section class="section">
  <div class="container narrow prose">
    <p>Esta política explica como ${who} trata os dados pessoais de quem visita este site e entra em contato conosco, em conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).</p>

    <h2>1. Quais dados coletamos</h2>
    <p><strong>Pelo formulário de orçamento:</strong> nome, empresa, e-mail, telefone/WhatsApp, cidade da loja, tipo de móvel, quantidade, prazo, a mensagem que você escrever e os arquivos que anexar (plantas, fotos, projetos).</p>
    <p><strong>Pelo configurador 3D:</strong> as opções que você escolhe ficam apenas no seu navegador. Só chegam até nós se você decidir enviá-las pelo WhatsApp ou pelo formulário.</p>
    <p><strong>Dados técnicos:</strong> ${esc(hosting)} mantém registros técnicos de acesso às páginas, como determina o Marco Civil da Internet (Lei nº 12.965/2014).</p>

    <h2>2. Para que usamos os dados</h2>
    <ul>
      <li>Responder ao seu pedido e preparar a proposta;</li>
      <li>Agendar o levantamento no local, quando você solicitar;</li>
      <li>Manter o histórico do atendimento;</li>
      <li>Proteger o site contra fraudes, spam e uso indevido;</li>
      <li>Cumprir obrigações legais.</li>
    </ul>
    <p>Não vendemos, não alugamos e não usamos os seus dados para enviar propagandas sem a sua autorização.</p>

    <h2>3. Bases legais</h2>
    <p>Execução de procedimentos preliminares a contrato a pedido do titular (art. 7º, V), legítimo interesse (art. 7º, IX), cumprimento de obrigação legal (art. 7º, II) e consentimento (art. 7º, I), quando aplicável.</p>

    <h2>4. Com quem compartilhamos</h2>
    <p>Com fornecedores que nos ajudam a operar o site e o atendimento, na medida do necessário: ${esc(sharing)}. ${analyticsOn ? 'Se você aceitar os cookies de medição, o Google também receberá dados de navegação (veja a seção 6).' : ''} As fontes de texto do site são carregadas do Google Fonts.</p>

    <h2>5. Por quanto tempo guardamos</h2>
    <p>Pelo tempo necessário para o atendimento e por até 24 meses após o último contato. Se o orçamento virar contrato, seguem os prazos legais da relação comercial.</p>

    <h2 id="cookies">6. Cookies</h2>
    ${
      analyticsOn
        ? '<p>Com a sua permissão, usamos o Google Analytics para entender, de forma estatística, como o site é usado. Você pode mudar a escolha pelo link “Preferências de cookies”, no rodapé.</p>'
        : '<p>O site não usa cookies de publicidade nem de medição, apenas armazenamento essencial no navegador.</p>'
    }

    <h2>7. Seus direitos</h2>
    <p>Você pode pedir confirmação, acesso, correção, anonimização, eliminação e portabilidade dos seus dados, além de informações sobre compartilhamento e a revogação do consentimento (art. 18 da LGPD). Escreva para <a href="mailto:${site.email}?subject=LGPD">${esc(site.email)}</a> com o assunto “LGPD”.</p>

    <h2>8. Contato</h2>
    <p>${esc(site.name)}${site.cnpj ? ` · CNPJ ${esc(site.cnpj)}` : ''}${hasAddress() ? `<br>${esc(fullAddress())}` : ''}<br>E-mail: <a href="mailto:${site.email}">${esc(site.email)}</a> · Telefone: <a href="${telLink}">${esc(site.phone.display)}</a></p>
  </div>
</section>`;
  return { page, content };
}
