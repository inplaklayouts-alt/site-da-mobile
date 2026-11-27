/* Mobile Expositores — "Monte seu expositor" (configurador 3D).
 *
 * Monta o móvel escolhido com o motor 3D em CSS do main.js (window.MobileM3D), gira com o
 * mouse ou o dedo, abre a vista explodida e calcula uma lista de peças aproximada
 * (chapas de MDF, LED, bases niveladoras). Nada sai do navegador até o visitante enviar.
 */
(function () {
  'use strict';

  var CHAPA_M2 = 2.75 * 1.84; // chapa padrão de MDF
  var PERDA = 1.15; // 15% de perda no plano de corte

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }
  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }
  function fmt(n) {
    return Math.round(n).toLocaleString('pt-BR');
  }
  function fmt1(n) {
    return (Math.round(n * 10) / 10).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  function init() {
    var root = $('[data-config3d]');
    if (!root || !window.MobileM3D) return;
    var M3D = window.MobileM3D;
    var data = JSON.parse($('[data-cfg-data]', root).textContent);
    var form = $('[data-cfg-form]', root);
    var host = $('[data-cfg-model]', root);
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sc = new M3D.Scene(host, { rx: -20, ry: 32, fill: 1.02 });
    sc.drag();
    var exploded = false;
    var first = true;

    var byId = function (list, id) {
      return list.filter(function (x) {
        return x.id === id;
      })[0];
    };
    function radio(name) {
      var el = $('input[name="' + name + '"]:checked', form);
      return el ? el.value : '';
    }
    function num(name) {
      return Number(form.elements[name].value);
    }

    // ---------- Construtores dos móveis (medidas em mm) ----------

    var BUILD = {
      gondola: function (o) {
        var n = Math.max(1, Math.ceil(o.w / 1250));
        var mw = o.w / n;
        var s = o.extra;
        var H = o.h, D = o.d, W = o.w;
        for (var i = 0; i <= n; i++) {
          sc.box({ m: 'wood', x: -W / 2 + i * mw, y: 100 + (H - 100) / 2, z: 0, w: 18, h: H - 100, d: D, dx: (i - n / 2) * 280 });
        }
        for (var m = 0; m < n; m++) {
          var cx = -W / 2 + mw * (m + 0.5);
          sc.box({ m: 'dark', x: cx, y: 100 + (H - 100) / 2, z: -D / 2 + 4, w: mw - 18, h: H - 100, d: 6, dz: -480 });
          sc.box({ m: 'dark', x: cx, y: 115, z: 0, w: mw - 18, h: 18, d: D - 10, dy: -220 });
          for (var k = 1; k <= s; k++) {
            var y = 115 + (k * (H - 420)) / (s + 0.3);
            sc.box({ m: 'dark', x: cx, y: y, z: -30, w: mw - 24, h: 18, d: D - 70, dz: 420 + k * 70 });
            if (o.led) sc.box({ m: 'led', x: cx, y: y - 12, z: D / 2 - 70, w: mw - 40, h: 5, d: 5, dz: 420 + k * 70 });
          }
        }
        sc.box({ m: 'dark', x: 0, y: 50, z: D / 2 - 20, w: W + 18, h: 100, d: 18, dy: -240, dz: 220 });
        sc.box({ m: 'wood', x: 0, y: H + 55, z: 12, w: W + 40, h: 110, d: D + 30, dy: 560 });
        if (o.led) sc.box({ m: 'led', x: 0, y: H - 6, z: D / 2 + 22, w: W, h: 8, d: 8, dy: 500 });
        var parts = [
          ['Lateral', n + 1, H - 100, D, 'wood'],
          ['Fundo', n, mw - 18, H - 100, 'mdf6'],
          ['Base', n, mw - 18, D - 10, 'preto'],
          ['Prateleira', n * s, mw - 24, D - 70, 'preto'],
          ['Rodateto (tampo)', 1, W + 40, D + 30, 'wood'],
          ['Rodateto (frente)', 1, W + 40, 110, 'wood'],
          ['Rodapé', 1, W + 18, 100, 'preto'],
        ];
        return {
          parts: parts,
          feet: (n + 1) * 2,
          led: o.led ? W / 1000 + (n * s * (mw - 40)) / 1000 : 0,
          note: n + (n > 1 ? ' módulos' : ' módulo') + ' de ' + fmt(mw) + ' mm, ' + s + ' prateleiras cada',
        };
      },

      banca: function (o) {
        var W = o.w, H = o.h, D = o.d, T = 40, L = o.extra;
        var xs = [-(W / 2 - T / 2), W / 2 - T / 2];
        var zs = [-(D / 2 - T / 2), D / 2 - T / 2];
        xs.forEach(function (x) {
          zs.forEach(function (z) {
            sc.box({ m: 'nylon', x: x, y: 25, z: z, w: 34, h: 50, d: 34, dy: -260 });
            sc.box({ m: 'black', x: x, y: 50 + (H - 90) / 2, z: z, w: T, h: H - 90, d: T, dx: x > 0 ? 260 : -260, dz: z > 0 ? 260 : -260 });
          });
        });
        [80, 400, H - 60].forEach(function (y, k) {
          zs.forEach(function (z) {
            sc.box({ m: 'black', x: 0, y: y, z: z, w: W - 2 * T, h: T, d: T, dz: z > 0 ? 200 + k * 40 : -200 - k * 40 });
          });
          xs.forEach(function (x) {
            sc.box({ m: 'black', x: x, y: y, z: 0, w: T, h: T, d: D - 2 * T, dx: x > 0 ? 200 + k * 40 : -200 - k * 40 });
          });
        });
        xs.forEach(function (x) {
          var px = x > 0 ? x - T / 2 - 9 : x + T / 2 + 9;
          sc.box({ m: 'wood', x: px, y: 420 + (H - 500) / 2, z: 0, w: 15, h: H - 500, d: D - 2 * T, dx: x > 0 ? 560 : -560 });
          sc.box({ m: 'wood', x: px, y: 240, z: 0, w: 15, h: 280, d: D - 2 * T, dx: x > 0 ? 560 : -560 });
        });
        sc.box({ m: 'wood', x: 0, y: 100 + (H - 180) / 2, z: -(D / 2 - T - 9), w: W - 2 * T - 30, h: H - 180, d: 15, dz: -560 });
        sc.box({ m: 'wood', x: 0, y: 410, z: 0, w: W - 2 * T - 30, h: 18, d: D - 2 * T - 30, dy: 160, dz: 380 });
        [-1, 1].forEach(function (sx) {
          sc.box({ m: 'wood', x: sx * (W / 4 - T / 4), y: 240, z: D / 2 - T / 2 + 2, w: W / 2 - T - 16, h: 270, d: 18, dz: 560 });
        });
        var top = o.top === 'inox' ? 'inox' : o.top === 'granito' ? 'granite' : 'wood';
        sc.box({ m: top, x: 0, y: H - 22, z: 0, w: W - 10, h: 14, d: D - 10, dy: 520 });
        if (o.top === 'inox') {
          sc.box({ m: 'inox', x: 0, y: H + 8, z: D / 2 - 6, w: W, h: 48, d: 12, dy: 560, dz: 120 });
          sc.box({ m: 'inox', x: 0, y: H + 8, z: -(D / 2 - 6), w: W, h: 48, d: 12, dy: 560, dz: -120 });
          sc.box({ m: 'inox', x: W / 2 - 6, y: H + 8, z: 0, w: 12, h: 48, d: D - 24, dy: 560, dx: 120 });
          sc.box({ m: 'inox', x: -(W / 2 - 6), y: H + 8, z: 0, w: 12, h: 48, d: D - 24, dy: 560, dx: -120 });
        }
        var uw = W * 0.72, ud = D * 0.42;
        if (L > 1) {
          [-1, 1].forEach(function (sx) {
            [-1, 1].forEach(function (sz) {
              sc.box({ m: 'black', x: (sx * uw) / 2, y: H + 170, z: (sz * ud) / 2, w: 30, h: 300, d: 30, dy: 760 });
            });
          });
          sc.box({ m: top, x: 0, y: H + 330, z: 0, w: uw + 40, h: 16, d: ud + 40, dy: 900 });
        }
        if (o.led) sc.box({ m: 'led', x: 0, y: H - 40, z: D / 2 + 4, w: W - 100, h: 6, d: 6, dz: 600 });
        var topName = o.top === 'inox' ? 'inox' : o.top === 'granito' ? 'granito' : 'wood';
        var parts = [
          ['Lateral superior', 2, D - 80, H - 500, 'wood'],
          ['Lateral inferior', 2, D - 80, 280, 'wood'],
          ['Fundo', 1, W - 110, H - 180, 'wood'],
          ['Prateleira do compartimento', 1, W - 110, D - 110, 'wood'],
          ['Frente de gavetão', 2, W / 2 - 56, 270, 'wood'],
          ['Tampo', 1, W - 10, D - 10, topName],
        ];
        if (L > 1) parts.push(['Tampo do 2º nível', 1, uw + 40, ud + 40, topName]);
        var metalon = 4 * (H - 90) + 3 * 2 * (W + D) + (L > 1 ? 4 * 300 : 0);
        parts.push(['Metalon 40 × 40', 1, metalon, 40, 'metalon']);
        return {
          parts: parts,
          feet: W > 2000 ? 6 : 4,
          led: o.led ? (W - 100) / 1000 : 0,
          note: L > 1 ? 'com segundo nível de exposição' : 'com tampo e gavetões frontais',
        };
      },

      escalonado: function (o) {
        var W = o.w, H = o.h, D = o.d, k = o.extra;
        var sd = D / k, sh = H / k;
        for (var i = 0; i < k; i++) {
          var z = D / 2 - sd * (i + 0.5);
          var yTop = sh * (i + 1);
          sc.box({ m: 'wood', x: 0, y: yTop - 9, z: z, w: W, h: 18, d: sd + 20, dy: 320 + i * 120, dz: 120 });
          sc.box({ m: 'dark', x: 0, y: yTop - sh / 2 - 9, z: D / 2 - sd * i - 9, w: W - 36, h: sh - 18, d: 18, dz: 420 + i * 90 });
          if (o.led) sc.box({ m: 'led', x: 0, y: yTop - 24, z: D / 2 - sd * i + 4, w: W - 60, h: 5, d: 5, dz: 480 + i * 90 });
        }
        [-1, 1].forEach(function (sx) {
          for (var j = 0; j < k; j++) {
            var hh = sh * (j + 1);
            sc.box({ m: 'black', x: (sx * (W - 18)) / 2, y: hh / 2, z: D / 2 - sd * (j + 0.5), w: 18, h: hh, d: sd, dx: sx * 420 });
          }
        });
        sc.box({ m: 'dark', x: 0, y: H / 2, z: -D / 2 + 9, w: W - 36, h: H - 18, d: 18, dz: -460 });
        var parts = [
          ['Degrau', k, W, Math.round(sd + 20), 'wood'],
          ['Espelho do degrau', k, W - 36, Math.round(sh - 18), 'preto'],
          ['Lateral escalonada', 2, D, H, 'preto'],
          ['Fundo', 1, W - 36, H - 18, 'preto'],
        ];
        return {
          parts: parts,
          feet: 4,
          led: o.led ? (k * (W - 60)) / 1000 : 0,
          note: k + ' degraus de ' + fmt(sd) + ' mm de fundo',
        };
      },

      balcao: function (o) {
        var W = o.w, H = o.h, D = o.d, glass = o.glass;
        var vh = glass ? 320 : 0;
        var top = o.top === 'inox' ? 'inox' : o.top === 'granito' ? 'granite' : 'wood';
        sc.box({ m: top, x: 0, y: H - 15, z: 0, w: W + 30, h: 30, d: D + 30, dy: 560 });
        sc.box({ m: 'wood', x: 0, y: (H - 30 - vh) / 2 + 40, z: D / 2 - 9, w: W, h: H - 30 - vh - 80, d: 18, dz: 520 });
        [-1, 1].forEach(function (sx) {
          sc.box({ m: 'wood', x: (sx * (W - 18)) / 2, y: (H - 30) / 2, z: 0, w: 18, h: H - 30, d: D, dx: sx * 440 });
        });
        sc.box({ m: 'dark', x: 0, y: (H - 30) / 2, z: -D / 2 + 9, w: W - 36, h: H - 30, d: 18, dz: -460 });
        sc.box({ m: 'dark', x: 0, y: 400, z: 0, w: W - 36, h: 18, d: D - 40, dy: 200 });
        sc.box({ m: 'black', x: 0, y: 40, z: D / 2 - 40, w: W - 36, h: 80, d: 18, dy: -220, dz: 220 });
        if (glass) {
          sc.box({ m: 'glass', x: 0, y: H - 30 - vh / 2, z: D / 2 - 14, w: W - 36, h: vh, d: 8, dz: 640 });
          sc.box({ m: 'dark', x: 0, y: H - 30 - vh, z: 0, w: W - 36, h: 18, d: D - 40, dy: 300 });
        }
        if (o.led) sc.box({ m: 'led', x: 0, y: H - 34, z: D / 2 - 30, w: W - 60, h: 5, d: 5, dy: 520 });
        var topName = o.top === 'inox' ? 'inox' : o.top === 'granito' ? 'granito' : 'wood';
        var parts = [
          ['Tampo', 1, W + 30, D + 30, topName],
          ['Frente', 1, W, Math.round(H - 30 - vh - 80), 'wood'],
          ['Lateral', 2, D, H - 30, 'wood'],
          ['Fundo', 1, W - 36, H - 30, 'preto'],
          ['Prateleira interna', glass ? 2 : 1, W - 36, D - 40, 'preto'],
          ['Rodapé', 1, W - 36, 80, 'preto'],
        ];
        if (glass) parts.push(['Vitrine', 1, W - 36, vh, 'vidro']);
        return {
          parts: parts,
          feet: W > 2000 ? 6 : 4,
          led: o.led ? (W - 60) / 1000 : 0,
          note: glass ? 'com vitrine de vidro na frente' : 'com frente fechada',
        };
      },
    };

    // ---------- Leitura das opções e atualização ----------

    function options() {
      var t = byId(data.types, radio('type'));
      return {
        type: t,
        w: num('w'),
        h: num('h'),
        d: num('d'),
        extra: t.extra.toggle ? 0 : num('extra'),
        glass: form.elements.glass.checked,
        wood: byId(data.woods, radio('wood')),
        frame: byId(data.frames, radio('frame')),
        top: radio('top'),
        led: form.elements.led.checked,
      };
    }

    function setRange(key, r) {
      var input = form.elements[key];
      input.min = r[0];
      input.max = r[1];
      input.step = r[3] || 1;
      input.value = r[2];
    }

    function onType() {
      var t = byId(data.types, radio('type'));
      setRange('w', t.dims.w);
      setRange('h', t.dims.h);
      setRange('d', t.dims.d);
      var rangeBox = $('[data-cfg-extra-range]', root);
      var toggle = $('[data-cfg-extra-toggle]', root);
      if (t.extra.toggle) {
        rangeBox.hidden = true;
        toggle.hidden = false;
      } else {
        rangeBox.hidden = false;
        toggle.hidden = true;
        $('[data-cfg-extra-label]', root).textContent = t.extra.label;
        setRange('extra', [t.extra.range[0], t.extra.range[1], t.extra.range[2], 1]);
      }
    }

    var matLabel = function (key, o) {
      return {
        wood: { t: 'MDF 15 mm ' + o.wood.label, c: o.wood.color },
        preto: { t: 'MDF 15 mm Preto', c: '#2b211c' },
        mdf6: { t: 'MDF 6 mm Preto', c: '#2b211c' },
        inox: { t: 'Chapa de inox polido', c: '#c3c8cc' },
        granito: { t: 'Granito escuro', c: '#2c2f2e' },
        vidro: { t: 'Vidro temperado 8 mm', c: '#cfe7ef' },
        metalon: { t: 'Metalon pintado (' + o.frame.label.toLowerCase() + ')', c: o.frame.color },
      }[key];
    };

    function update() {
      var o = options();
      $$('[data-cfg-out]', root).forEach(function (out) {
        var k = out.getAttribute('data-cfg-out');
        out.textContent = k === 'extra' ? form.elements.extra.value : fmt(form.elements[k].value) + ' mm';
      });
      host.style.setProperty('--wood-c', o.wood.color);
      host.style.setProperty('--frame-c', o.frame.color);
      sc.clear();
      var res = BUILD[o.type.id](o);
      sc.fit();
      sc.explode(exploded ? 1 : 0);
      if (first && !reduced) {
        first = false;
        sc.parts.forEach(function (p) {
          p.el.style.setProperty('--e', '1.2');
        });
        sc.assemble(1.2, 0, 1100);
      }
      $('[data-cfg-name]', root).textContent = o.type.label;
      $('[data-cfg-dims]', root).textContent = fmt(o.w) + ' × ' + fmt(o.h) + ' × ' + fmt(o.d) + ' mm';

      // Lista de peças
      var body = $('[data-cfg-cutlist]', root);
      var area15 = 0;
      var rows = res.parts.map(function (p, i) {
        var m = matLabel(p[4], o);
        var isSheet = p[4] === 'wood' || p[4] === 'preto';
        if (isSheet) area15 += (p[1] * p[2] * p[3]) / 1e6;
        var medida = p[4] === 'metalon' ? fmt1(p[2] / 1000) + ' m' : fmt(p[2]) + ' × ' + fmt(p[3]);
        return '<tr style="--r:' + i + '"><td>' + p[0] + '</td><td>' + p[1] + '</td><td>' + medida + '</td><td><span class="cfg__mat" style="--c:' + m.c + '">' + m.t + '</span></td></tr>';
      });
      body.innerHTML = rows.join('');
      var chapas = Math.max(1, Math.ceil((area15 * PERDA) / CHAPA_M2));
      var totals = [
        ['Chapas de MDF 15 mm', chapas],
        ['Área de MDF', fmt1(area15) + ' m²'],
        ['Fita de LED', res.led ? fmt1(res.led) + ' m' : 'sem LED'],
      ];
      if (res.feet) totals.push(['Bases niveladoras', res.feet]);
      $('[data-cfg-totals]', root).innerHTML = totals
        .map(function (t) {
          return '<div><dt>' + t[0] + '</dt><dd>' + t[1] + '</dd></div>';
        })
        .join('');
      var top = byId(data.tops, o.top);
      var summary =
        o.type.label + ' de ' + fmt(o.w) + ' × ' + fmt(o.h) + ' × ' + fmt(o.d) + ' mm, ' + res.note + '. ' +
        'MDF ' + o.wood.label + ', estrutura ' + o.frame.label.toLowerCase() +
        (o.type.id === 'banca' || o.type.id === 'balcao' ? ', tampo em ' + top.label.toLowerCase() : '') +
        (o.led ? ', com LED 3000K' : ', sem LED') + '.';
      $('[data-cfg-summary-text]', root).textContent = summary;
      var msg = 'Olá! Montei um móvel no configurador 3D do site da Mobile: ' + summary + ' Lista estimada: ' + chapas + ' chapa(s) de MDF 15 mm. Gostaria de um orçamento.';
      $('[data-cfg-wa]', root).href = 'https://wa.me/5511992245737?text=' + encodeURIComponent(msg);
      var servico = o.type.id === 'balcao' ? 'Balcões, guarda-volumes e apoio' : 'Expositores de hortifrúti';
      $('[data-cfg-quote]', root).href = (window.__mobileBase || '') + '/contato/?servico=' + encodeURIComponent(servico) + '&plano=' + encodeURIComponent('Configurador 3D: ' + summary) + '#orcamento';
    }

    // ---------- Eventos ----------

    form.addEventListener('submit', function (e) {
      e.preventDefault();
    });
    form.addEventListener('change', function (e) {
      if (e.target.name === 'type') onType();
      update();
    });
    var raf = 0;
    form.addEventListener('input', function (e) {
      if (e.target.type !== 'range') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    });
    var btn = $('[data-cfg-explode]', root);
    btn.addEventListener('click', function () {
      exploded = !exploded;
      btn.setAttribute('aria-pressed', String(exploded));
      var from = exploded ? 0 : 1;
      M3D.tween(reduced ? 1 : 800, function (t) {
        var k = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        sc.explode(from + ((exploded ? 1 : 0) - from) * k);
      });
    });
    var views = { iso: [-20, 32], front: [0, 0], top: [-80, 0] };
    $$('[data-cfg-view]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = views[b.getAttribute('data-cfg-view')];
        var r0 = sc.rx, y0 = sc.ry;
        var y1 = v[1] + Math.round((y0 - v[1]) / 360) * 360;
        sc.touched = Date.now();
        M3D.tween(reduced ? 1 : 700, function (t) {
          var k = 1 - Math.pow(1 - t, 3);
          sc.rotate(r0 + (v[0] - r0) * k, y0 + (y1 - y0) * k);
        });
      });
    });
    window.addEventListener('resize', function () {
      sc.resize();
    });

    // Base do site (GitHub Pages em subpasta)
    try {
      window.__mobileBase = JSON.parse(document.getElementById('site-config').textContent).base || '';
    } catch (e) {
      window.__mobileBase = '';
    }
    onType();
    update();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
