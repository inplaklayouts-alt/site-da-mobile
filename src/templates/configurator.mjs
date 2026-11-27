import { configurator } from '../content/configurator.mjs';
import { waLink } from '../content/site.mjs';
import { esc, icon, join } from './lib.mjs';

/** Configurador 3D: o móvel é montado em CSS 3D pelo configurador.js, a partir destas opções. */
export function configuratorSection() {
  const c = configurator;
  const first = c.types[0];
  const range = (key, label, [min, max, val, step]) => `
      <div class="cfg__range">
        <label for="cfg-${key}">${esc(label)}</label>
        <output id="cfg-${key}-out" for="cfg-${key}" data-cfg-out="${key}">${val} mm</output>
        <input id="cfg-${key}" name="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-cfg-dim="${key}">
      </div>`;
  return `
<section class="section cfg" id="configurador" data-config3d aria-labelledby="cfg-titulo">
  <script type="application/json" data-cfg-data>${JSON.stringify(c).replace(/</g, '\\u003c')}</script>
  <div class="container">
    <h2 class="sr-only" id="cfg-titulo">Configurador 3D</h2>
    <div class="cfg__grid">
      <div class="cfg__viewport">
        <div class="cfg__paper" aria-hidden="true"></div>
        <div class="m3d m3d--cfg" data-cfg-model data-m3d-drag tabindex="0" role="img" aria-label="Modelo 3D do móvel configurado. Arraste para girar." aria-describedby="cfg-resumo"></div>
        <span class="hero3d__floor" aria-hidden="true"></span>
        <p class="cfg__title-block" aria-hidden="true"><span data-cfg-name>${esc(first.label)}</span><span data-cfg-dims>${first.dims.w[2]} × ${first.dims.h[2]} × ${first.dims.d[2]} mm</span></p>
        <div class="cfg__viewtools" role="toolbar" aria-label="Visualização">
          <button class="hero3d__btn" type="button" data-cfg-explode aria-pressed="false">${icon('explode', { size: 18 })}<span>Vista explodida</span></button>
          <button class="hero3d__btn hero3d__btn--ghost" type="button" data-cfg-view="iso">Perspectiva</button>
          <button class="hero3d__btn hero3d__btn--ghost" type="button" data-cfg-view="front">Frente</button>
          <button class="hero3d__btn hero3d__btn--ghost" type="button" data-cfg-view="top">Topo</button>
        </div>
        <p class="hero3d__hint cfg__hint">${icon('rotate', { size: 16 })} Arraste para girar</p>
      </div>

      <form class="cfg__panel" data-cfg-form>
        <fieldset class="cfg__group">
          <legend><span>1</span> Tipo de móvel</legend>
          <div class="cfg__types">
            ${join(
              c.types,
              (t, i) => `
            <label class="cfg__type">
              <input type="radio" name="type" value="${t.id}"${i === 0 ? ' checked' : ''}>
              <span class="cfg__type-card">${icon(t.icon, { size: 26 })}<strong>${esc(t.label)}</strong><small>${esc(t.text)}</small></span>
            </label>`,
            )}
          </div>
        </fieldset>

        <fieldset class="cfg__group">
          <legend><span>2</span> Medidas</legend>
          ${range('w', 'Largura', first.dims.w)}
          ${range('h', 'Altura', first.dims.h)}
          ${range('d', 'Profundidade', first.dims.d)}
          <div class="cfg__range" data-cfg-extra-range>
            <label for="cfg-extra" data-cfg-extra-label>${esc(first.extra.label)}</label>
            <output id="cfg-extra-out" for="cfg-extra" data-cfg-out="extra">${first.extra.range[2]}</output>
            <input id="cfg-extra" name="extra" type="range" min="${first.extra.range[0]}" max="${first.extra.range[1]}" step="1" value="${first.extra.range[2]}" data-cfg-extra>
          </div>
          <label class="check cfg__toggle" data-cfg-extra-toggle hidden><input type="checkbox" name="glass" checked data-cfg-glass> <span>Vitrine de vidro na frente</span></label>
        </fieldset>

        <fieldset class="cfg__group">
          <legend><span>3</span> Acabamento</legend>
          <p class="cfg__label" id="cfg-madeira">Padrão do MDF</p>
          <div class="cfg__swatches" role="radiogroup" aria-labelledby="cfg-madeira">
            ${join(c.woods, (w, i) => `<label class="cfg__swatch" title="${esc(w.label)}"><input type="radio" name="wood" value="${w.id}"${i === 0 ? ' checked' : ''}><span style="--c:${w.color}"></span><small>${esc(w.label)}</small></label>`)}
          </div>
          <p class="cfg__label" id="cfg-estrutura">Estrutura metálica</p>
          <div class="cfg__swatches" role="radiogroup" aria-labelledby="cfg-estrutura">
            ${join(c.frames, (f, i) => `<label class="cfg__swatch cfg__swatch--sm" title="${esc(f.label)}"><input type="radio" name="frame" value="${f.id}"${i === 0 ? ' checked' : ''}><span style="--c:${f.color}"></span><small>${esc(f.label)}</small></label>`)}
          </div>
          <p class="cfg__label" id="cfg-tampo">Tampo</p>
          <div class="cfg__pills" role="radiogroup" aria-labelledby="cfg-tampo">
            ${join(c.tops, (t, i) => `<label class="cfg__pill"><input type="radio" name="top" value="${t.id}"${i === 0 ? ' checked' : ''}><span>${esc(t.label)}</span></label>`)}
          </div>
          <label class="check cfg__toggle"><input type="checkbox" name="led" checked> <span>Iluminação em fita de LED 3000K</span></label>
        </fieldset>
      </form>
    </div>

    <div class="cfg__sheet reveal">
      <div class="cfg__sheet-head">
        <div>
          <p class="eyebrow"><span class="eyebrow__leaf" aria-hidden="true"></span>Lista de peças estimada</p>
          <h2 class="section-title cfg__sheet-title">Do 3D para a fábrica</h2>
          <p class="cfg__sheet-lead" id="cfg-resumo" data-cfg-summary-text>Ajuste o móvel e veja a lista de peças mudar.</p>
        </div>
        <dl class="cfg__totals" data-cfg-totals></dl>
      </div>
      <div class="cfg__table-wrap">
        <table class="cfg__table">
          <caption class="sr-only">Peças de MDF estimadas para o móvel configurado</caption>
          <thead><tr><th scope="col">Peça</th><th scope="col">Qtd.</th><th scope="col">Medida (mm)</th><th scope="col">Material</th></tr></thead>
          <tbody data-cfg-cutlist></tbody>
        </table>
      </div>
      <div class="cfg__actions">
        <a class="btn btn--whatsapp btn--lg" href="${waLink()}" target="_blank" rel="noopener" data-cfg-wa data-track="whatsapp_click" data-track-label="configurador">${icon('whatsapp', { size: 20 })} Enviar pelo WhatsApp</a>
        <a class="btn btn--primary btn--lg" href="/contato/#orcamento" data-cfg-quote>Pedir orçamento deste móvel ${icon('arrow', { size: 18 })}</a>
      </div>
      <p class="cfg__note">Estimativa automática para começar a conversa: o projeto definitivo, com medidas, ferragens e o plano de corte real, é feito pela equipe da Mobile.</p>
    </div>
  </div>
</section>`;
}
