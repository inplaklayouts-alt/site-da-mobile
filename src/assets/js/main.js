/* Mobile Expositores — interações do site (sem dependências). */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  // Proteção contra "clickjacking": o site não pode ser exibido dentro de outro site.
  // Faz o papel do cabeçalho X-Frame-Options, que o GitHub Pages não permite configurar.
  if (window.top !== window.self) {
    var framedBySelf = false;
    try {
      framedBySelf = window.top.location.origin === window.location.origin;
    } catch (e) {
      framedBySelf = false;
    }
    if (!framedBySelf) {
      root.style.display = 'none';
      try {
        window.top.location.replace(window.location.href);
      } catch (e) {
        /* navegação bloqueada pelo site de fora: a página continua oculta */
      }
      return;
    }
  }

  root.classList.remove('no-js');
  root.classList.add('js');

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var config = {};
  try {
    config = JSON.parse((doc.getElementById('site-config') || {}).textContent || '{}');
  } catch (e) {
    config = {};
  }

  function $(sel, ctx) {
    return (ctx || doc).querySelector(sel);
  }
  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* armazenamento indisponível: segue sem lembrar a escolha */
    }
  }

  /* ---------- Medição (só envia algo se GA4/GTM estiverem configurados e aceitos) ---------- */

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  function track(name, params) {
    params = params || {};
    params.page_path = location.pathname;
    window.dataLayer.push(Object.assign({ event: name }, params));
    if (config.ga4 && window.__mobileGaLoaded) gtag('event', name, params);
  }

  doc.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    track(el.getAttribute('data-track'), { label: el.getAttribute('data-track-label') || '', link_url: el.href || '' });
  });

  function loadAnalytics() {
    if (window.__mobileGaLoaded) return;
    window.__mobileGaLoaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (config.ga4) {
      var s = doc.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(config.ga4);
      doc.head.appendChild(s);
      gtag('js', new Date());
      gtag('config', config.ga4, { anonymize_ip: true });
    }
    if (config.gtm) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      var g = doc.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(config.gtm);
      doc.head.appendChild(g);
    }
  }

  function initConsent() {
    if (!config.ga4 && !config.gtm) return;
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    var banner = $('[data-cookie-banner]');
    var choice = storageGet('mobile-consent');
    if (choice === 'granted') loadAnalytics();
    else if (!choice && banner) banner.hidden = false;

    if (!banner) return;
    $('[data-cookie-accept]', banner).addEventListener('click', function () {
      storageSet('mobile-consent', 'granted');
      banner.hidden = true;
      loadAnalytics();
    });
    $('[data-cookie-reject]', banner).addEventListener('click', function () {
      storageSet('mobile-consent', 'denied');
      banner.hidden = true;
      if (window.__mobileGaLoaded) gtag('consent', 'update', { analytics_storage: 'denied' });
    });
    $$('[data-cookie-settings]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        banner.hidden = false;
        $('[data-cookie-accept]', banner).focus();
      });
    });
  }

  /* ---------- Cabeçalho ---------- */

  function initHeader() {
    var header = $('[data-header]');
    if (!header) return;
    var ticking = false;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );
    update();
  }

  function initDropdowns() {
    $$('[data-dropdown]').forEach(function (item) {
      var toggle = $('[data-dropdown-toggle]', item);
      var timer;
      var hoverOpenedAt = 0;
      function set(open) {
        item.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
      }
      toggle.addEventListener('click', function () {
        // Se o mouse acabou de abrir o menu ao passar por cima, o clique não deve fechá-lo.
        if (item.classList.contains('is-open') && Date.now() - hoverOpenedAt < 700) return;
        set(!item.classList.contains('is-open'));
      });
      item.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(timer);
        if (!item.classList.contains('is-open')) hoverOpenedAt = Date.now();
        set(true);
      });
      item.addEventListener('pointerleave', function (e) {
        if (e.pointerType !== 'mouse') return;
        timer = setTimeout(function () {
          set(false);
        }, 160);
      });
      item.addEventListener('focusout', function (e) {
        if (!item.contains(e.relatedTarget)) set(false);
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && item.classList.contains('is-open')) {
          set(false);
          toggle.focus();
        }
      });
      doc.addEventListener('click', function (e) {
        if (!item.contains(e.target)) set(false);
      });
    });
  }

  function initMobileMenu() {
    var menu = $('[data-mobile-menu]');
    var openBtn = $('[data-mobile-open]');
    if (!menu || !openBtn) return;
    var panel = $('.mobile-menu__panel', menu);

    function focusables() {
      return $$('a[href], button:not([disabled])', panel);
    }
    function open() {
      menu.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      root.style.overflow = 'hidden';
      var f = focusables();
      if (f.length) f[0].focus();
    }
    function close() {
      menu.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      root.style.overflow = '';
      openBtn.focus();
    }
    openBtn.addEventListener('click', open);
    $$('[data-mobile-close]', menu).forEach(function (b) {
      b.addEventListener('click', close);
    });
    menu.addEventListener('click', function (e) {
      if (e.target === menu) close();
      var link = e.target.closest('a[href^="#"], a[href*="#orcamento"]');
      if (link) close();
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      var f = focusables();
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- Animações de entrada e contadores ---------- */

  function initReveal() {
    var items = $$('.reveal');
    if (!('IntersectionObserver' in window) || reducedMotion) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }
    var vh = window.innerHeight;
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('is-visible');
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [];
          var i = siblings.indexOf(el);
          el.style.transitionDelay = (i > 0 ? (i % 4) * 90 : 0) + 'ms';
          el.classList.add('is-visible');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 },
    );
    items.forEach(function (el) {
      if (!el.classList.contains('is-visible')) io.observe(el);
    });
  }

  /* ---------- Filtros do portfólio ---------- */

  function initFilters() {
    var bar = $('[data-filters]');
    var grid = $('[data-filter-grid]');
    if (!bar || !grid) return;
    var buttons = $$('[data-filter]', bar);
    var items = $$('.project-card', grid);
    var status = $('[data-filter-status]');

    function apply(cat, updateUrl) {
      var valid = buttons.some(function (b) {
        return b.getAttribute('data-filter') === cat;
      });
      if (!valid) cat = 'todos';
      var count = 0;
      buttons.forEach(function (b) {
        var on = b.getAttribute('data-filter') === cat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      items.forEach(function (it) {
        var show = cat === 'todos' || it.getAttribute('data-category') === cat;
        it.classList.toggle('is-hidden', !show);
        if (show) {
          count++;
          it.classList.add('is-visible');
        }
      });
      if (status) status.textContent = count + (count === 1 ? ' projeto exibido' : ' projetos exibidos');
      if (updateUrl && window.history.replaceState) {
        var url = new URL(location.href);
        if (cat === 'todos') url.searchParams.delete('categoria');
        else url.searchParams.set('categoria', cat);
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        apply(b.getAttribute('data-filter'), true);
        track('portfolio_filter', { label: b.getAttribute('data-filter') });
      });
    });
    var initial = new URLSearchParams(location.search).get('categoria');
    if (initial) apply(initial, false);
  }

  /* ---------- Visualizador de fotos ---------- */

  function initLightbox() {
    var box = $('[data-lightbox]');
    if (!box || typeof box.showModal !== 'function') {
      // Navegadores sem <dialog>: abre a foto em nova aba.
      doc.addEventListener('click', function (e) {
        var item = e.target.closest('[data-lightbox-item]');
        if (item) window.open(item.getAttribute('data-full'), '_blank', 'noopener');
      });
      return;
    }
    var img = $('[data-lightbox-img]', box);
    var title = $('[data-lightbox-title]', box);
    var text = $('[data-lightbox-text]', box);
    var count = $('[data-lightbox-count]', box);
    var caseLink = $('[data-lightbox-case]', box);
    var list = [];
    var index = 0;
    var opener = null;

    function visibleItems(group) {
      return $$('[data-lightbox-item]', group).filter(function (it) {
        return !it.closest('.is-hidden');
      });
    }
    function preload(i) {
      var it = list[(i + list.length) % list.length];
      if (it) {
        var p = new Image();
        p.src = it.getAttribute('data-full');
      }
    }
    function render() {
      var it = list[index];
      img.src = it.getAttribute('data-full');
      img.alt = it.getAttribute('data-alt') || '';
      img.width = Number(it.getAttribute('data-width')) || 1200;
      img.height = Number(it.getAttribute('data-height')) || 900;
      title.textContent = it.getAttribute('data-title');
      text.textContent = it.getAttribute('data-caption') ? '· ' + it.getAttribute('data-caption') : '';
      count.textContent = index + 1 + ' / ' + list.length;
      var c = it.getAttribute('data-case');
      caseLink.hidden = !c;
      if (c) caseLink.href = c;
      preload(index + 1);
      preload(index - 1);
    }
    function go(step) {
      index = (index + step + list.length) % list.length;
      render();
    }

    doc.addEventListener('click', function (e) {
      var item = e.target.closest('[data-lightbox-item]');
      if (!item) return;
      var group = item.closest('[data-lightbox-group]') || doc;
      list = visibleItems(group);
      index = Math.max(0, list.indexOf(item));
      opener = item;
      render();
      box.showModal();
      root.style.overflow = 'hidden';
      track('gallery_open', { label: item.getAttribute('data-title') });
    });
    $('[data-lightbox-close]', box).addEventListener('click', function () {
      box.close();
    });
    $('[data-lightbox-prev]', box).addEventListener('click', function () {
      go(-1);
    });
    $('[data-lightbox-next]', box).addEventListener('click', function () {
      go(1);
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lightbox__inner') || e.target.classList.contains('lightbox__figure')) box.close();
    });
    box.addEventListener('close', function () {
      root.style.overflow = '';
      img.removeAttribute('src');
      if (opener) opener.focus();
    });

    var startX = null;
    img.addEventListener('pointerdown', function (e) {
      startX = e.clientX;
    });
    img.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      startX = null;
    });
  }

  /* ---------- Mapa sob demanda ---------- */

  function initMaps() {
    $$('[data-map]').forEach(function (map) {
      var btn = $('[data-map-load]', map);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var iframe = doc.createElement('iframe');
        iframe.src = map.getAttribute('data-map-src');
        iframe.title = 'Mapa com a localização da Mobile';
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.allowFullscreen = true;
        map.appendChild(iframe);
        map.classList.add('is-loaded');
        iframe.focus();
        track('map_load');
      });
    });
  }

  /* ---------- Formulário de orçamento ---------- */

  var MAX_FILES = 5;
  var MAX_FILE = 10 * 1024 * 1024;
  var MAX_TOTAL = 20 * 1024 * 1024;
  var EXT = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'heic', 'dwg', 'dxf'];

  function formatBytes(n) {
    if (n < 1024 * 1024) return Math.max(1, Math.round(n / 1024)) + ' KB';
    return (n / 1024 / 1024).toFixed(1).replace('.', ',') + ' MB';
  }

  function maskPhone(value) {
    var d = value.replace(/\D/g, '');
    if (d.indexOf('55') === 0 && d.length > 11) d = d.slice(2);
    d = d.slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  function initForms() {
    var startedAt = String(Date.now());
    $$('[data-contact-form]').forEach(function (form) {
      form.noValidate = true;
      var started = $('[data-started]', form);
      if (started) started.value = startedAt;
      var status = $('[data-form-status]', form);
      var submit = $('[data-submit]', form);
      var fileInput = $('[data-files]', form);
      var dropzone = $('[data-dropzone]', form);
      var fileList = $('[data-file-list]', form);
      var files = [];
      var touched = false;
      var canSyncFiles = typeof DataTransfer === 'function';

      // Serviço vindo da URL (?servico=...)
      var preset = new URLSearchParams(location.search).get('servico');
      var select = $('[data-service-select]', form);
      if (preset && select) {
        $$('option', select).forEach(function (o) {
          if (o.value === preset) select.value = preset;
        });
      }

      // Plano vindo do configurador 3D (?plano=...): preenche a mensagem.
      var plan = new URLSearchParams(location.search).get('plano');
      var planBox = $('[data-plan-message]', form);
      if (plan && planBox && !planBox.value) planBox.value = plan.slice(0, 3800);

      // Lembra qual botão de envio foi usado (para navegadores sem "event.submitter").
      form.addEventListener('click', function (ev) {
        var b = ev.target.closest('button[type="submit"]');
        if (b) form.__lastSubmitter = b;
      });

      form.addEventListener('input', function () {
        if (!touched) {
          touched = true;
          track('form_start', { label: form.id });
        }
        // Some com o aviso geral de erro assim que a pessoa começa a corrigir.
        if (status.classList.contains('is-error')) {
          status.className = 'form__status';
          status.textContent = '';
        }
      });

      var phone = $('[data-phone]', form);
      if (phone) {
        phone.addEventListener('input', function () {
          var pos = phone.value.length;
          phone.value = maskPhone(phone.value);
          if (doc.activeElement === phone && pos === phone.value.length) phone.setSelectionRange(pos, pos);
        });
      }

      function errorEl(name) {
        return $('[data-error-for="' + name + '"]', form);
      }
      function setError(name, message) {
        var el = errorEl(name);
        var input = form.elements[name] || (name === 'anexos' ? fileInput : null);
        var field = input && input.closest ? input.closest('.field') : null;
        if (el) el.textContent = message || '';
        if (field) field.classList.toggle('is-invalid', Boolean(message));
        if (name === 'anexos' && dropzone) dropzone.classList.toggle('is-invalid', Boolean(message));
        if (input && input.setAttribute) {
          if (message) input.setAttribute('aria-invalid', 'true');
          else input.removeAttribute('aria-invalid');
        }
      }

      function validateField(name) {
        var el = form.elements[name];
        var v = el ? String(el.value || '').trim() : '';
        var msg = '';
        if (name === 'nome' && v.length < 2) msg = 'Informe seu nome.';
        if (name === 'email') {
          if (!v) msg = 'Informe seu e-mail.';
          else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Confira o e-mail: parece haver um erro de digitação.';
        }
        if (name === 'telefone') {
          var digits = v.replace(/\D/g, '');
          if (!digits) msg = 'Informe um telefone ou WhatsApp com DDD.';
          else if (digits.length < 10 || digits.length > 13) msg = 'Confira o telefone: use DDD + número.';
        }
        if (name === 'consentimento' && !el.checked) msg = 'Para enviarmos a resposta, precisamos do seu consentimento.';
        setError(name, msg);
        return !msg;
      }

      ['nome', 'email', 'telefone'].forEach(function (name) {
        var el = form.elements[name];
        if (!el) return;
        el.addEventListener('blur', function () {
          if (el.value) validateField(name);
        });
        el.addEventListener('input', function () {
          if (el.getAttribute('aria-invalid')) validateField(name);
        });
      });
      if (form.elements.consentimento) {
        form.elements.consentimento.addEventListener('change', function () {
          validateField('consentimento');
        });
      }

      // ----- Anexos -----
      function syncInput() {
        if (!canSyncFiles) return;
        var dt = new DataTransfer();
        files.forEach(function (f) {
          dt.items.add(f);
        });
        fileInput.files = dt.files;
      }

      function renderFiles() {
        fileList.innerHTML = '';
        files.forEach(function (f, i) {
          var li = doc.createElement('li');
          var name = doc.createElement('span');
          name.className = 'file-name';
          name.textContent = f.name;
          var size = doc.createElement('span');
          size.className = 'file-size';
          size.textContent = formatBytes(f.size);
          li.appendChild(name);
          li.appendChild(size);
          if (canSyncFiles) {
            var rm = doc.createElement('button');
            rm.type = 'button';
            rm.setAttribute('aria-label', 'Remover ' + f.name);
            rm.innerHTML =
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
            rm.addEventListener('click', function () {
              files.splice(i, 1);
              syncInput();
              renderFiles();
              setError('anexos', '');
            });
            li.appendChild(rm);
          }
          fileList.appendChild(li);
        });
      }

      function addFiles(incoming) {
        var problems = [];
        Array.prototype.forEach.call(incoming, function (f) {
          var ext = (f.name.split('.').pop() || '').toLowerCase();
          var total = files.reduce(function (s, x) {
            return s + x.size;
          }, 0);
          if (EXT.indexOf(ext) === -1) problems.push(f.name + ': formato não aceito.');
          else if (f.size > MAX_FILE) problems.push(f.name + ': maior que 10 MB.');
          else if (files.length >= MAX_FILES) problems.push('Limite de ' + MAX_FILES + ' arquivos atingido.');
          else if (total + f.size > MAX_TOTAL) problems.push(f.name + ': ultrapassa 20 MB no total.');
          else if (
            files.some(function (x) {
              return x.name === f.name && x.size === f.size;
            })
          ) {
            /* arquivo repetido: ignora */
          } else files.push(f);
        });
        syncInput();
        renderFiles();
        setError('anexos', problems.join(' '));
        if (files.length) track('file_attach', { label: String(files.length) });
      }

      if (fileInput) {
        fileInput.addEventListener('change', function () {
          if (!canSyncFiles) {
            files = Array.prototype.slice.call(fileInput.files);
            renderFiles();
            return;
          }
          var picked = Array.prototype.slice.call(fileInput.files);
          addFiles(picked);
        });
      }
      if (dropzone && canSyncFiles) {
        ['dragenter', 'dragover'].forEach(function (t) {
          dropzone.addEventListener(t, function (e) {
            e.preventDefault();
            dropzone.classList.add('is-dragover');
          });
        });
        ['dragleave', 'drop'].forEach(function (t) {
          dropzone.addEventListener(t, function (e) {
            e.preventDefault();
            dropzone.classList.remove('is-dragover');
          });
        });
        dropzone.addEventListener('drop', function (e) {
          if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
        });
      }

      function showStatus(message, kind, html) {
        status.className = 'form__status' + (kind ? ' is-' + kind : '');
        if (html) status.innerHTML = message;
        else status.textContent = message;
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = ['nome', 'email', 'telefone', 'consentimento'].map(validateField).every(Boolean);
        if (!ok) {
          var first = $('[aria-invalid="true"]', form);
          if (first) first.focus();
          showStatus('Confira os campos destacados.', 'error');
          return;
        }
        var mode = form.getAttribute('data-form-mode') || 'php';

        // Sem servidor configurado: o pedido sai pronto pelo e-mail do cliente ou pelo WhatsApp da Mobile.
        if (mode === 'whatsapp') {
          var clicked = e.submitter || form.__lastSubmitter;
          var channel = clicked && clicked.value === 'email' ? 'email' : 'whatsapp';
          var label = form.elements.servico ? form.elements.servico.value : '';
          if (channel === 'email') {
            var mail = emailLink(form);
            track('generate_lead', { label: label, form_id: form.id, method: 'email' });
            showStatus(
              'Abrimos o seu e-mail com o pedido já escrito para ' + escapeHtml(config.email || '') + '. Anexe plantas, fotos do local ou o projeto e clique em enviar. ' +
                'Se nada abriu (comum em quem usa e-mail pelo navegador), <button type="button" class="link-btn" data-copy-request>copie o pedido</button> e cole numa mensagem para ' +
                '<a href="mailto:' + escapeHtml(config.email || '') + '">' + escapeHtml(config.email || '') + '</a>.',
              'success',
              true,
            );
            var copyBtn = $('[data-copy-request]', status);
            copyBtn.addEventListener('click', function () {
              var text = requestText(form);
              var done = function () {
                copyBtn.textContent = 'pedido copiado!';
              };
              if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
              else window.prompt('Copie o pedido:', text);
            });
            window.location.href = mail;
            return;
          }
          var url = 'https://wa.me/' + (config.whatsapp || '') + '?text=' + encodeURIComponent(whatsappMessage(form));
          var win = window.open(url, '_blank', 'noopener');
          track('generate_lead', { label: label, form_id: form.id, method: 'whatsapp' });
          showStatus(
            'Abrimos o WhatsApp com o seu pedido. É só tocar em enviar na conversa. Se a janela não abriu, <a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">clique aqui</a>.',
            'success',
            true,
          );
          if (!win) window.location.href = url;
          return;
        }

        if (!window.fetch || !window.FormData) {
          form.submit();
          return;
        }
        submit.classList.add('is-loading');
        submit.disabled = true;
        showStatus('Enviando…', '');

        var request;
        if (mode === 'apps-script') {
          // O Apps Script não lê arquivos enviados como formulário: os anexos vão em base64 dentro de um JSON.
          // "text/plain" evita a checagem prévia de CORS, que o Apps Script não responde.
          request = buildJsonPayload(form, files).then(function (payload) {
            return fetch(form.action, { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow' });
          });
        } else {
          var data = new FormData(form);
          // Com DataTransfer, a lista acumulada (arrastar + escolher) substitui o conteúdo do campo.
          if (canSyncFiles) {
            data.delete('anexos[]');
            files.forEach(function (f) {
              data.append('anexos[]', f, f.name);
            });
          }
          var sameOrigin = new URL(form.action, location.href).origin === location.origin;
          request = fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, credentials: sameOrigin ? 'same-origin' : 'omit' });
        }

        request
          .then(function (res) {
            return res
              .json()
              .catch(function () {
                return { ok: false, message: 'Resposta inesperada do servidor (' + res.status + ').' };
              });
          })
          .then(function (json) {
            if (json && json.ok) {
              track('generate_lead', { label: form.elements.servico ? form.elements.servico.value : '', form_id: form.id, method: mode });
              showStatus('Pedido enviado! Redirecionando…', 'success');
              window.location.href = withBase(json.redirect || '/obrigado/');
              return;
            }
            if (json && json.errors) {
              Object.keys(json.errors).forEach(function (k) {
                setError(k, json.errors[k]);
              });
            }
            throw new Error((json && json.message) || 'Não foi possível enviar.');
          })
          .catch(function (err) {
            submit.classList.remove('is-loading');
            submit.disabled = false;
            var wa = $('.form__alt a', form);
            showStatus(
              (err && err.message ? escapeHtml(err.message) + ' ' : '') +
                'Tente novamente ou fale conosco pelo <a href="' + (wa ? wa.href : '#') + '" target="_blank" rel="noopener">WhatsApp</a>.',
              'error',
              true,
            );
            track('form_error', { label: err && err.message ? err.message.slice(0, 80) : '' });
          });
      });
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Caminhos internos ganham o prefixo do site quando ele está numa subpasta (GitHub Pages).
  function withBase(path) {
    if (!path || path.charAt(0) !== '/' || path.charAt(1) === '/') return path;
    var base = config.base || '';
    return path.indexOf(base + '/') === 0 ? path : base + path;
  }

  var FIELDS = ['nome', 'empresa', 'email', 'telefone', 'cidade', 'servico', 'area', 'prazo', 'mensagem', 'origem', 'iniciado', 'website', 'consentimento'];

  function fieldValue(form, name) {
    var el = form.elements[name];
    if (!el) return '';
    if (el.type === 'checkbox') return el.checked ? el.value : '';
    return String(el.value || '').trim();
  }

  // Texto do pedido para e-mail (sem a formatação *negrito* do WhatsApp).
  function requestText(form) {
    var labels = [
      ['nome', 'Nome'],
      ['empresa', 'Empresa'],
      ['email', 'E-mail'],
      ['telefone', 'Telefone/WhatsApp'],
      ['cidade', 'Cidade da loja'],
      ['servico', 'O que precisa'],
      ['area', 'Quantidade'],
      ['prazo', 'Prazo'],
    ];
    var lines = ['Olá! Vim pelo site da Mobile e gostaria de um orçamento.', ''];
    labels.forEach(function (pair) {
      var v = fieldValue(form, pair[0]);
      if (v) lines.push(pair[1] + ': ' + v);
    });
    var msg = fieldValue(form, 'mensagem');
    if (msg) lines.push('', 'Sobre o projeto:', msg);
    lines.push('', 'Autorizo o uso destes dados para a resposta a este pedido (LGPD).');
    return lines.join('\n');
  }

  function emailLink(form) {
    var subject = 'Pedido de orçamento: ' + fieldValue(form, 'nome') + (fieldValue(form, 'servico') ? ' (' + fieldValue(form, 'servico') + ')' : '');
    var body = requestText(form);
    // Programas de e-mail limitam o tamanho do link: mensagens longas são resumidas (o texto completo pode ser copiado).
    if (body.length > 1700) body = body.slice(0, 1700) + '…';
    return 'mailto:' + (config.email || '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
  }

  function whatsappMessage(form) {
    var labels = [
      ['nome', 'Nome'],
      ['empresa', 'Empresa'],
      ['email', 'E-mail'],
      ['telefone', 'Telefone'],
      ['cidade', 'Cidade da loja'],
      ['servico', 'O que precisa'],
      ['area', 'Quantidade'],
      ['prazo', 'Prazo'],
    ];
    var lines = ['Olá! Vim pelo site da Mobile e gostaria de um orçamento.', ''];
    labels.forEach(function (pair) {
      var v = fieldValue(form, pair[0]);
      if (v) lines.push('*' + pair[1] + ':* ' + v);
    });
    var msg = fieldValue(form, 'mensagem');
    if (msg) lines.push('', '*Sobre o projeto:*', msg);
    lines.push('', '(Pedido enviado pelo formulário do site. Vou mandar a planta e fotos do local aqui na conversa, se tiver.)');
    return lines.join('\n');
  }

  function readAsBase64(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var s = String(reader.result || '');
        resolve(s.slice(s.indexOf(',') + 1));
      };
      reader.onerror = function () {
        reject(new Error('Não foi possível ler o arquivo ' + file.name + '.'));
      };
      reader.readAsDataURL(file);
    });
  }

  function buildJsonPayload(form, files) {
    var payload = { site: location.origin + (config.base || '') };
    FIELDS.forEach(function (name) {
      payload[name] = fieldValue(form, name);
    });
    return Promise.all(
      files.map(function (f) {
        return readAsBase64(f).then(function (data) {
          return { name: f.name, type: f.type || 'application/octet-stream', size: f.size, data: data };
        });
      }),
    ).then(function (list) {
      payload.anexos = list;
      return payload;
    });
  }

  /* ---------- Barra fixa do celular ---------- */

  function initMobileBar() {
    var bar = $('[data-mobile-bar]');
    if (!bar || !('IntersectionObserver' in window)) return;
    var targets = $$('[data-contact-form], .site-footer, [data-config3d]');
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) visible.add(en.target);
        else visible.delete(en.target);
      });
      bar.classList.toggle('is-hidden', visible.size > 0);
    });
    targets.forEach(function (t) {
      io.observe(t);
    });
  }

  /* ---------- Copiar link ---------- */

  function initCopy() {
    $$('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var label = $('[data-copy-label]', btn);
        var url = btn.getAttribute('data-copy');
        var done = function () {
          if (label) label.textContent = 'Link copiado!';
          setTimeout(function () {
            if (label) label.textContent = 'Copiar link';
          }, 2200);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () {});
        else {
          window.prompt('Copie o link:', url);
        }
      });
    });
  }

  /* ---------- Cache de longo prazo e acesso sem internet (service worker) ---------- */

  function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    var base = config.base || '';
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + '/sw.js', { scope: base + '/' }).catch(function () {
        /* sem service worker o site funciona normalmente, só sem o cache extra */
      });
    });
  }

  /* =========================================================
     Movimento
     ========================================================= */

  var base = config.base || '';

  // Link interno para outra página do site (não abre em nova aba, não é arquivo, não é âncora local).
  function internalPage(a) {
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null;
    var url;
    try {
      url = new URL(a.href, location.href);
    } catch (e) {
      return null;
    }
    if (url.origin !== location.origin || url.pathname.indexOf(base + '/') !== 0) return null;
    if (/\.[a-z0-9]{2,5}$/i.test(url.pathname) && !/\.html$/i.test(url.pathname)) return null;
    if (url.pathname === location.pathname && url.search === location.search) return null;
    return url;
  }

  // Baixa a página de destino e a foto principal dela (a mesma que a página pede com
  // <link rel="preload">). Quando a cortina sobe, a foto já está no cache e não "pisca".
  var warmed = {};
  var saveData = (function () {
    var conn = navigator.connection;
    return Boolean(conn && (conn.saveData || /2g/.test(conn.effectiveType || '')));
  })();

  function warmPage(url) {
    var key = url.pathname + url.search;
    if (warmed[key] || saveData) return;
    warmed[key] = true;
    if (!window.fetch) {
      var link = doc.createElement('link');
      link.rel = 'prefetch';
      link.href = key;
      doc.head.appendChild(link);
      return;
    }
    // A resposta fica no cache do navegador (o GitHub Pages permite guardar por 10 min)
    // e é reaproveitada quando a página abre.
    fetch(key, { credentials: 'same-origin' })
      .then(function (res) {
        return res.ok ? res.text() : '';
      })
      .then(function (html) {
        var tag = (html.match(/<link rel="preload" as="image"[^>]*>/) || [])[0];
        if (!tag) return;
        var srcset = (tag.match(/imagesrcset="([^"]+)"/) || [])[1];
        if (!srcset) return;
        var img = new Image();
        img.decoding = 'async';
        img.sizes = (tag.match(/imagesizes="([^"]+)"/) || [])[1] || '100vw';
        img.srcset = srcset.replace(/&amp;/g, '&');
      })
      .catch(function () {
        /* sem pré-carregamento: a página abre normalmente */
      });
  }

  // Começa quando o mouse passa, o dedo encosta ou o teclado chega no link.
  function initPrefetch() {
    if (saveData) return;
    function go(e) {
      var url = internalPage(e.target.closest ? e.target.closest('a[href]') : null);
      if (url) warmPage(url);
    }
    doc.addEventListener('mouseover', go, { passive: true });
    doc.addEventListener('touchstart', go, { passive: true });
    doc.addEventListener('focusin', go);
  }


  /* ---------- Transição entre páginas: portas de armário se fecham e abrem na página nova ---------- */

  function initPageTransitions() {
    if (reducedMotion || !$('[data-doors]')) return;
    window.addEventListener('pageshow', function (e) {
      // Voltar pelo navegador pode restaurar a página como estava (com as portas fechadas).
      if (e.persisted) root.classList.remove('vt-out', 'vt-in', 'pl-on');
    });
    if (root.classList.contains('vt-in')) {
      setTimeout(function () {
        root.classList.remove('vt-in');
      }, 1000);
    }
    doc.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.hasAttribute('data-no-transition')) return;
      var url = internalPage(a);
      if (!url) return;
      e.preventDefault();
      warmPage(url);
      try {
        window.sessionStorage.setItem('mobile-vt', String(Date.now()));
      } catch (err) {
        /* sem sessionStorage: a página nova só não mostra as portas abrindo */
      }
      var label = $('.doors__label');
      if (label) label.textContent = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) || label.textContent;
      root.classList.remove('vt-in', 'pl-on');
      root.classList.add('vt-out');
      setTimeout(function () {
        location.href = url.href;
      }, 600);
    });
  }

  /* =========================================================
     Movimento próprio da Mobile (tema: projeto 3D → fábrica → loja)
     ========================================================= */

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }
  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function tween(ms, step, done) {
    var start = null;
    function frame(now) {
      if (start === null) start = now;
      var t = Math.min(1, (now - start) / ms);
      step(t);
      if (t < 1) requestAnimationFrame(frame);
      else if (done) done();
    }
    requestAnimationFrame(frame);
  }

  var introDone = !root.classList.contains('pl-on');
  var introWaiters = [];
  function afterIntro(fn) {
    if (introDone) fn();
    else introWaiters.push(fn);
  }
  function finishIntro() {
    if (introDone) return;
    introDone = true;
    root.classList.remove('pl-on');
    introWaiters.splice(0).forEach(function (fn) {
      fn();
    });
  }

  /* ---------- Motor 3D em CSS ----------
     Cada peça é uma caixa (6 faces) com medidas em milímetros. O CSS multiplica tudo pela
     escala --s, gira o mundo por --rx/--ry e afasta as peças por --ex (vista explodida). */

  var M3D = (function () {
    var FACES = ['fr', 'bk', 'rt', 'lt', 'tp', 'bt'];

    function Scene(host, opts) {
      opts = opts || {};
      this.host = host;
      this.world = doc.createElement('div');
      this.world.className = 'm3d__world';
      host.appendChild(this.world);
      this.parts = [];
      this.rx = opts.rx != null ? opts.rx : -20;
      this.ry = opts.ry != null ? opts.ry : 32;
      this.fill = opts.fill || 0.8;
      this.fitExploded = opts.fitExploded;
      this.apply();
    }

    Scene.prototype.box = function (o) {
      var el = doc.createElement('div');
      el.className = 'm3d__box m3d__box--' + (o.m || 'wood');
      var st = el.style;
      ['x', 'y', 'z', 'w', 'h', 'd'].forEach(function (k) {
        st.setProperty('--' + k, String(Math.round(o[k] * 10) / 10));
      });
      if (o.dx) st.setProperty('--dx', String(o.dx));
      if (o.dy) st.setProperty('--dy', String(o.dy));
      if (o.dz) st.setProperty('--dz', String(o.dz));
      for (var i = 0; i < 6; i++) {
        var f = doc.createElement('div');
        f.className = 'm3d__f m3d__f--' + FACES[i];
        el.appendChild(f);
      }
      if (o.pin) {
        var pin = doc.createElement('span');
        pin.className = 'm3d__pin';
        pin.textContent = o.pin;
        el.appendChild(pin);
      }
      this.world.appendChild(el);
      this.parts.push({ el: el, o: o });
      return el;
    };

    Scene.prototype.clear = function () {
      this.world.textContent = '';
      this.parts = [];
    };

    // Centraliza o modelo e calcula a escala para caber no espaço.
    Scene.prototype.fit = function () {
      var b = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
      // Caixa do móvel montado (centro) e caixa que também cabe a vista explodida (escala).
      var e = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
      var grow = function (box, o, k) {
        var x = o.x + (o.dx || 0) * k, y = o.y + (o.dy || 0) * k, z = o.z + (o.dz || 0) * k;
        box.x0 = Math.min(box.x0, x - o.w / 2);
        box.x1 = Math.max(box.x1, x + o.w / 2);
        box.y0 = Math.min(box.y0, y - o.h / 2);
        box.y1 = Math.max(box.y1, y + o.h / 2);
        box.z0 = Math.min(box.z0, z - o.d / 2);
        box.z1 = Math.max(box.z1, z + o.d / 2);
      };
      var fitExploded = this.fitExploded !== false;
      this.parts.forEach(function (p) {
        grow(b, p.o, 0);
        grow(e, p.o, 0);
        if (fitExploded) grow(e, p.o, 1);
      });
      var c = { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, z: (b.z0 + b.z1) / 2 };
      // Distância do centro até a borda mais longe, em cada eixo (para caber nos dois estados).
      this.span = {
        w: 2 * Math.max(c.x - e.x0, e.x1 - c.x),
        h: 2 * Math.max(c.y - e.y0, e.y1 - c.y),
        d: 2 * Math.max(c.z - e.z0, e.z1 - c.z),
      };
      this.parts.forEach(function (p) {
        var st = p.el.style;
        st.setProperty('--x', String(Math.round((p.o.x - c.x) * 10) / 10));
        st.setProperty('--y', String(Math.round((p.o.y - c.y) * 10) / 10));
        st.setProperty('--z', String(Math.round((p.o.z - c.z) * 10) / 10));
      });
      this.resize();
    };

    Scene.prototype.resize = function () {
      var sp = this.span;
      if (!sp) return;
      var r = this.host.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var horiz = Math.sqrt(sp.w * sp.w + sp.d * sp.d);
      var vert = sp.h + 0.45 * Math.max(sp.w, sp.d);
      var s = Math.min((r.width * this.fill) / horiz, (r.height * this.fill) / vert);
      this.world.style.setProperty('--s', s.toFixed(4));
    };

    Scene.prototype.apply = function () {
      this.world.style.setProperty('--rx', this.rx.toFixed(2) + 'deg');
      this.world.style.setProperty('--ry', this.ry.toFixed(2) + 'deg');
    };

    Scene.prototype.rotate = function (rx, ry) {
      this.rx = clamp(rx, -80, 12);
      this.ry = ry;
      this.apply();
    };

    Scene.prototype.explode = function (v) {
      this.world.style.setProperty('--ex', v.toFixed(3));
      this.world.style.setProperty('--pin', v > 0.5 ? '1' : '0');
    };

    // Monta (ou desmonta) peça por peça, com um pequeno atraso entre elas.
    Scene.prototype.assemble = function (from, to, ms, done) {
      var parts = this.parts;
      var n = parts.length;
      var spread = 0.55;
      tween(
        ms,
        function (t) {
          for (var i = 0; i < n; i++) {
            var delay = (i / Math.max(1, n - 1)) * spread;
            var k = easeOut(clamp((t - delay) / (1 - spread), 0, 1));
            parts[i].el.style.setProperty('--e', (from + (to - from) * k).toFixed(3));
          }
        },
        function () {
          parts.forEach(function (p) {
            p.el.style.removeProperty('--e');
          });
          if (done) done();
        },
      );
    };

    // Arrastar para girar (mouse, toque e teclado).
    Scene.prototype.drag = function () {
      var self = this;
      var host = this.host;
      var down = null;
      host.addEventListener('pointerdown', function (e) {
        down = { x: e.clientX, y: e.clientY, rx: self.rx, ry: self.ry };
        self.touched = Date.now();
        try {
          host.setPointerCapture(e.pointerId);
        } catch (err) {
          /* sem captura: o arraste continua enquanto o ponteiro estiver em cima */
        }
      });
      host.addEventListener('pointermove', function (e) {
        if (!down) return;
        self.touched = Date.now();
        self.rotate(down.rx - (e.clientY - down.y) * 0.28, down.ry + (e.clientX - down.x) * 0.42);
      });
      function up() {
        down = null;
      }
      host.addEventListener('pointerup', up);
      host.addEventListener('pointercancel', up);
      host.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') {
          e.preventDefault();
          self.touched = Date.now();
          self.rotate(self.rx + (k === 'ArrowUp' ? 6 : k === 'ArrowDown' ? -6 : 0), self.ry + (k === 'ArrowLeft' ? -12 : k === 'ArrowRight' ? 12 : 0));
        }
      });
    };

    // Balanço suave enquanto ninguém mexe (só quando está na tela).
    Scene.prototype.sway = function (opts) {
      opts = opts || {};
      var self = this;
      var running = false;
      var base = { rx: this.rx, ry: this.ry };
      var t0 = null;
      function frame(now) {
        if (!running) return;
        if (t0 === null) t0 = now;
        if (!self.touched || Date.now() - self.touched > 3500) {
          var t = (now - t0) / 1000;
          if (opts.spin) self.rotate(base.rx + Math.sin(t * 0.5) * 3, self.ry + 0.12);
          else self.rotate(base.rx + Math.sin(t * 0.6) * 3, base.ry + Math.sin(t * 0.35) * 16);
        } else {
          base.ry = self.ry;
          base.rx = self.rx;
        }
        requestAnimationFrame(frame);
      }
      if (reducedMotion || !('IntersectionObserver' in window)) return;
      new IntersectionObserver(function (entries) {
        var on = entries[0].isIntersecting;
        if (on && !running) {
          running = true;
          requestAnimationFrame(frame);
        } else if (!on) running = false;
      }).observe(this.host);
    };

    return { Scene: Scene, tween: tween };
  })();
  window.MobileM3D = M3D;

  /* ---------- Modelos: módulo central de hortifrúti e gôndola de parede ---------- */

  var MODELS = {
    // Módulo do sistema modular de hortifrúti (Rede Market): metalon preto, MDF amadeirado, tampo em inox.
    modulo: function (sc) {
      var W = 1500, H = 860, D = 900, T = 40;
      var xs = [-(W / 2 - T / 2), W / 2 - T / 2];
      var zs = [-(D / 2 - T / 2), D / 2 - T / 2];
      // pés niveladores
      xs.forEach(function (x, i) {
        zs.forEach(function (z, j) {
          sc.box({ m: 'nylon', x: x, y: 25, z: z, w: 34, h: 50, d: 34, dy: -260, pin: i === 1 && j === 1 ? '5' : '' });
        });
      });
      // pernas
      xs.forEach(function (x, i) {
        zs.forEach(function (z, j) {
          sc.box({ m: 'black', x: x, y: 50 + (H - 90) / 2, z: z, w: T, h: H - 90, d: T, dx: x > 0 ? 260 : -260, dz: z > 0 ? 260 : -260, pin: i === 0 && j === 1 ? '3' : '' });
        });
      });
      // anéis de metalon (base, meio e topo)
      [80, 400, H - 60].forEach(function (y, k) {
        zs.forEach(function (z) {
          sc.box({ m: 'black', x: 0, y: y, z: z, w: W - 2 * T, h: T, d: T, dz: z > 0 ? 200 + k * 40 : -200 - k * 40 });
        });
        xs.forEach(function (x) {
          sc.box({ m: 'black', x: x, y: y, z: 0, w: T, h: T, d: D - 2 * T, dx: x > 0 ? 200 + k * 40 : -200 - k * 40 });
        });
      });
      // laterais em MDF (em cima e embaixo do anel do meio)
      xs.forEach(function (x, i) {
        var px = x > 0 ? x - T / 2 - 9 : x + T / 2 + 9;
        sc.box({ m: 'wood', x: px, y: 420 + (H - 80 - 420) / 2, z: 0, w: 15, h: H - 80 - 420, d: D - 2 * T, dx: x > 0 ? 560 : -560, pin: i === 1 ? '2' : '' });
        sc.box({ m: 'wood', x: px, y: 100 + 280 / 2, z: 0, w: 15, h: 280, d: D - 2 * T, dx: x > 0 ? 560 : -560 });
      });
      // fundo
      sc.box({ m: 'wood', x: 0, y: 100 + (H - 180) / 2, z: -(D / 2 - T - 9), w: W - 2 * T - 30, h: H - 180, d: 15, dz: -560 });
      // prateleira do compartimento aberto
      sc.box({ m: 'wood', x: 0, y: 410, z: 0, w: W - 2 * T - 30, h: 18, d: D - 2 * T - 30, dy: 160, dz: 380 });
      // gavetões frontais
      [-1, 1].forEach(function (sx, i) {
        sc.box({ m: 'wood', x: sx * (W / 4 - T / 4), y: 100 + 280 / 2, z: D / 2 - T / 2 + 2, w: W / 2 - T - 16, h: 270, d: 18, dz: 560, pin: i === 0 ? '4' : '' });
        sc.box({ m: 'black', x: sx * (W / 4 - T / 4), y: 330, z: D / 2 + 14, w: 220, h: 12, d: 14, dz: 640 });
      });
      // bandeja de inox com borda de contenção
      sc.box({ m: 'inox', x: 0, y: H - 22, z: 0, w: W - 10, h: 12, d: D - 10, dy: 520, pin: '1' });
      sc.box({ m: 'inox', x: 0, y: H + 8, z: D / 2 - 6, w: W, h: 48, d: 12, dy: 560, dz: 120 });
      sc.box({ m: 'inox', x: 0, y: H + 8, z: -(D / 2 - 6), w: W, h: 48, d: 12, dy: 560, dz: -120 });
      sc.box({ m: 'inox', x: W / 2 - 6, y: H + 8, z: 0, w: 12, h: 48, d: D - 24, dy: 560, dx: 120 });
      sc.box({ m: 'inox', x: -(W / 2 - 6), y: H + 8, z: 0, w: 12, h: 48, d: D - 24, dy: 560, dx: -120 });
      // frutas e verduras
      sc.box({ m: 'produce', x: 0, y: H + 30, z: 0, w: W - 90, h: 70, d: D - 90, dy: 900 });
    },

    // Gôndola de parede com rodateto iluminado (2 módulos).
    gondola: function (sc, o) {
      o = o || {};
      var W = o.w || 2500, H = o.h || 2100, D = o.d || 550, n = o.modules || Math.max(1, Math.ceil(W / 1250)), shelves = o.shelves || 4;
      var mw = W / n;
      for (var i = 0; i <= n; i++) {
        var x = -W / 2 + i * mw;
        sc.box({ m: 'wood', x: x, y: 100 + (H - 100) / 2, z: 0, w: 18, h: H - 100, d: D, dx: (i - n / 2) * 260 });
      }
      for (var m = 0; m < n; m++) {
        var cx = -W / 2 + mw * (m + 0.5);
        sc.box({ m: 'dark', x: cx, y: 100 + (H - 100) / 2, z: -D / 2 + 4, w: mw - 18, h: H - 100, d: 6, dz: -420 });
        sc.box({ m: 'black', x: cx, y: 115, z: 0, w: mw - 18, h: 18, d: D - 10, dy: -200 });
        for (var k = 1; k <= shelves; k++) {
          var y = 115 + (k * (H - 420)) / (shelves + 0.3);
          sc.box({ m: 'black', x: cx, y: y, z: -30, w: mw - 24, h: 18, d: D - 70, dz: 420 + k * 60 });
          sc.box({ m: 'produce', x: cx, y: y + 70, z: -40, w: mw - 70, h: 110, d: D - 140, dz: 520 + k * 60, dy: 60 });
        }
        sc.box({ m: 'produce', x: cx, y: 190, z: -10, w: mw - 70, h: 130, d: D - 100, dz: 480 });
      }
      sc.box({ m: 'black', x: 0, y: 50, z: D / 2 - 20, w: W + 18, h: 100, d: 18, dy: -220, dz: 200 });
      sc.box({ m: 'wood', x: 0, y: H + 50, z: 10, w: W + 40, h: 110, d: D + 30, dy: 520 });
      sc.box({ m: 'led', x: 0, y: H - 10, z: D / 2 + 20, w: W, h: 8, d: 8, dy: 470 });
    },
  };

  function buildModel(host, name, opts) {
    var sc = new M3D.Scene(host, opts);
    (MODELS[name] || MODELS.modulo)(sc);
    sc.fit();
    window.addEventListener('resize', function () {
      sc.resize();
    });
    return sc;
  }

  /* ---------- Abertura: o módulo é modelado na tela (arestas → peças → acabamento) ---------- */

  function initIntro() {
    if (introDone) return;
    var intro = $('[data-intro]');
    var host = intro && $('[data-intro-model]', intro);
    if (!intro || !host) return finishIntro();
    host.classList.add('is-wire');
    var sc = buildModel(host, 'modulo', { rx: -18, ry: -40, fill: 0.9, fitExploded: false });
    sc.parts.forEach(function (p) {
      p.el.style.setProperty('--e', '1.7');
    });
    var hud = $$('[data-hud]', intro);
    function hudOn(i) {
      hud.forEach(function (li, k) {
        li.classList.toggle('is-on', k <= i);
      });
    }
    var ended = false;
    var timers = [];
    hudOn(0);
    // giro contínuo durante a abertura
    tween(3300, function (t) {
      sc.rotate(-18 - 6 * easeInOut(t), -40 + 95 * easeInOut(t));
    });
    timers.push(
      setTimeout(function () {
        hudOn(1);
        sc.assemble(1.7, 0, 1300);
      }, 320),
    );
    timers.push(
      setTimeout(function () {
        hudOn(2);
        host.classList.remove('is-wire');
      }, 1650),
    );
    function end() {
      if (ended) return;
      ended = true;
      timers.forEach(clearTimeout);
      intro.classList.add('is-leaving');
      setTimeout(finishIntro, 650);
    }
    timers.push(setTimeout(end, 3300));
    intro.addEventListener('click', end);
    doc.addEventListener('keydown', function onKey() {
      doc.removeEventListener('keydown', onKey);
      end();
    });
  }

  /* ---------- Modelos 3D da página (herói, chamada do configurador) ---------- */

  function initModels() {
    $$('[data-m3d]').forEach(function (host) {
      var hero = host.closest('[data-hero3d]');
      var spin = host.hasAttribute('data-m3d-spin');
      var sc = buildModel(host, host.getAttribute('data-m3d'), { rx: -18, ry: spin ? -28 : 34, fill: hero ? 0.95 : 0.86, fitExploded: Boolean(hero) });
      if (host.hasAttribute('data-m3d-drag')) sc.drag();
      var exploded = false;
      // Entra montando, peça por peça, quando aparece na tela.
      if (!reducedMotion && 'IntersectionObserver' in window) {
        sc.parts.forEach(function (p) {
          p.el.style.setProperty('--e', '1');
        });
        var io = new IntersectionObserver(function (entries) {
          if (!entries[0].isIntersecting) return;
          io.disconnect();
          afterIntro(function () {
            sc.assemble(1, 0, 1400);
          });
        });
        io.observe(host);
      }
      sc.sway({ spin: spin });
      var btn = hero && $('[data-m3d-explode]', hero);
      if (btn) {
        $$('[data-pin-legend]', hero).forEach(function (li, i) {
          li.style.setProperty('--i', i);
        });
        btn.addEventListener('click', function () {
          exploded = !exploded;
          btn.setAttribute('aria-pressed', String(exploded));
          hero.classList.toggle('is-exploded', exploded);
          var from = exploded ? 0 : 1;
          tween(reducedMotion ? 1 : 900, function (t) {
            sc.explode(from + ((exploded ? 1 : 0) - from) * easeInOut(t));
          });
          track('model_explode', { label: exploded ? 'aberto' : 'fechado' });
        });
      }
    });
  }

  /* ---------- Títulos: as palavras se levantam como tábuas ---------- */

  function initRise() {
    var els = $$('[data-rise]');
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    els.forEach(function (el) {
      var n = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var parts = child.textContent.split(/(\s+)/);
            var frag = doc.createDocumentFragment();
            parts.forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) frag.appendChild(doc.createTextNode(part));
              else {
                var w = doc.createElement('span');
                w.className = 'rise-w';
                w.style.setProperty('--w', n++);
                w.textContent = part;
                frag.appendChild(w);
              }
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1) walk(child);
        });
      })(el);
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          afterIntro(function () {
            el.classList.add('is-risen');
          });
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Imagens que "renderizam" em blocos, como um render em andamento ---------- */

  function initRenderTiles() {
    var els = $$('[data-render]');
    if (reducedMotion || !('IntersectionObserver' in window) || !els.length) return;
    var COLS = 6;
    var ROWS = 4;
    function order() {
      // espiral a partir do centro, como os "buckets" de um renderizador
      var cells = [];
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) cells.push({ r: r, c: c, d: Math.abs(c - (COLS - 1) / 2) + Math.abs(r - (ROWS - 1) / 2) + Math.random() * 0.6 });
      cells.sort(function (a, b) {
        return a.d - b.d;
      });
      return cells.map(function (cell) {
        return cell.r * COLS + cell.c;
      });
    }
    function run(el) {
      var overlay = doc.createElement('span');
      overlay.className = 'render-tiles';
      overlay.style.setProperty('--cols', COLS);
      overlay.style.setProperty('--rows', ROWS);
      overlay.setAttribute('aria-hidden', 'true');
      var tiles = [];
      for (var i = 0; i < COLS * ROWS; i++) {
        var t = doc.createElement('i');
        overlay.appendChild(t);
        tiles.push(t);
      }
      var label = doc.createElement('span');
      label.className = 'render-tiles__label';
      label.textContent = 'Render 0%';
      el.appendChild(overlay);
      el.appendChild(label);
      var seq = order();
      var k = 0;
      var timer = setInterval(function () {
        if (k > 0) {
          tiles[seq[k - 1]].classList.remove('is-bucket');
          tiles[seq[k - 1]].classList.add('is-done');
        }
        if (k < seq.length) {
          tiles[seq[k]].classList.add('is-bucket');
          label.textContent = 'Render ' + Math.round(((k + 1) / seq.length) * 100) + '%';
          k++;
        } else {
          clearInterval(timer);
          label.style.opacity = '0';
          setTimeout(function () {
            overlay.remove();
            label.remove();
          }, 450);
        }
      }, 42);
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el);
          var img = $('img', el);
          var go = function () {
            afterIntro(function () {
              run(el);
            });
          };
          if (img && !img.complete) img.addEventListener('load', go, { once: true });
          else go();
        });
      },
      { threshold: 0.35 },
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Inclinação 3D de cartões e pranchas ao passar o mouse ---------- */

  function initTilt() {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('[data-tilt]').forEach(function (el) {
      var sheet = el.classList.contains('page-hero__sheet') ? $('.page-hero__sheet-inner', el) : null;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        if (sheet) {
          sheet.style.setProperty('--ty', (-14 + px * 16).toFixed(2) + 'deg');
          sheet.style.setProperty('--tx', (6 - py * 12).toFixed(2) + 'deg');
        } else {
          el.style.transform = 'perspective(900px) rotateX(' + (-py * 7).toFixed(2) + 'deg) rotateY(' + (px * 9).toFixed(2) + 'deg) translateZ(0)';
        }
      });
      el.addEventListener('pointerleave', function () {
        if (sheet) {
          sheet.style.removeProperty('--ty');
          sheet.style.removeProperty('--tx');
        } else el.style.transform = '';
      });
    });
  }

  /* ---------- Caderno: pranchas que viram (por clique ou pela rolagem da página) ---------- */

  function initCaderno() {
    $$('[data-caderno]').forEach(function (box) {
      var mode = box.getAttribute('data-caderno');
      var stack = $('.caderno__stack', box);
      var sheets = $$('.caderno__sheet', box);
      var steps = $$('.caderno__step', box);
      var count = $('[data-count]', box);
      var n = sheets.length;
      var cur = -1;
      function show(i) {
        i = clamp(i, 0, n - 1);
        if (i === cur) return;
        cur = i;
        stack.style.setProperty('--cur', i);
        sheets.forEach(function (s, k) {
          s.classList.toggle('is-past', k < i);
          s.classList.toggle('is-current', k === i);
          s.setAttribute('aria-hidden', String(k !== i));
        });
        steps.forEach(function (s, k) {
          s.classList.toggle('is-active', k === i);
        });
        if (count) count.textContent = i + 1 + ' / ' + n;
      }
      show(0);
      var track = box.closest('[data-caderno-track]');
      var scrollMode = mode === 'scroll' && track;
      function trackActive() {
        return scrollMode && getComputedStyle(box).position === 'sticky';
      }
      $$('[data-goto]', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = Number(b.getAttribute('data-goto'));
          if (trackActive()) {
            var r = track.getBoundingClientRect();
            var total = track.offsetHeight - window.innerHeight * 0.7;
            window.scrollTo({ top: window.scrollY + r.top + (total * (i + 0.5)) / n, behavior: reducedMotion ? 'auto' : 'smooth' });
          } else show(i);
        });
      });
      var prev = $('[data-prev]', box);
      var next = $('[data-next]', box);
      if (prev)
        prev.addEventListener('click', function () {
          show(cur - 1 < 0 ? n - 1 : cur - 1);
        });
      if (next)
        next.addEventListener('click', function () {
          show(cur + 1 >= n ? 0 : cur + 1);
        });
      box.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') show(cur + 1);
        if (e.key === 'ArrowLeft') show(cur - 1);
      });
      if (scrollMode) {
        var ticking = false;
        var update = function () {
          ticking = false;
          if (!trackActive()) return;
          var r = track.getBoundingClientRect();
          var total = track.offsetHeight - window.innerHeight * 0.7;
          var p = clamp(-r.top / Math.max(1, total), 0, 0.999);
          show(Math.floor(p * n));
        };
        window.addEventListener(
          'scroll',
          function () {
            if (!ticking) {
              ticking = true;
              requestAnimationFrame(update);
            }
          },
          { passive: true },
        );
        update();
      }
    });
  }

  /* ---------- Plano de corte: a fresa CNC recorta as peças da chapa ---------- */

  function initCutPlan() {
    $$('[data-cutplan]').forEach(function (box) {
      var parts = $$('.cutplan__part', box);
      var bit = $('[data-bit]', box);
      var label = $('[data-cut-label]', box);
      var use = $('[data-cut-use]', box);
      var steps = $$('.cutplan__step', box);
      var rects = parts.map(function (g) {
        var r = $('.cutplan__fill', g);
        return { x: +r.getAttribute('x'), y: +r.getAttribute('y'), w: +r.getAttribute('width'), h: +r.getAttribute('height') };
      });
      var total = rects.reduce(function (s, r) {
        return s + r.w * r.h;
      }, 0);
      var sheetArea = 2750 * 1840;
      var visible = false;
      var running = false;
      function stepOn(i) {
        steps.forEach(function (s, k) {
          s.classList.toggle('is-active', k === i);
        });
      }
      function reset() {
        parts.forEach(function (g) {
          g.classList.remove('is-cutting', 'is-cut', 'is-lifted');
          g.style.removeProperty('--cut');
        });
        label.textContent = 'Peça 0 de ' + parts.length;
        use.textContent = 'Aproveitamento da chapa: 0%';
      }
      function pointAt(r, L) {
        var P = 2 * (r.w + r.h);
        L = L % P;
        if (L < r.w) return [r.x + L, r.y];
        L -= r.w;
        if (L < r.h) return [r.x + r.w, r.y + L];
        L -= r.h;
        if (L < r.w) return [r.x + r.w - L, r.y + r.h];
        L -= r.w;
        return [r.x, r.y + r.h - L];
      }
      function cut(i, done) {
        if (!visible) {
          running = false;
          return;
        }
        var g = parts[i];
        var r = rects[i];
        var used = 0;
        for (var k = 0; k <= i; k++) used += rects[k].w * rects[k].h;
        g.classList.add('is-cutting');
        stepOn(Math.min(5, 2 + Math.floor((i / parts.length) * 3)));
        label.textContent = 'Cortando: peça ' + (i + 1) + ' de ' + parts.length;
        tween(reducedMotion ? 1 : 900, function (t) {
          var p = pointAt(r, 2 * (r.w + r.h) * t);
          bit.setAttribute('cx', p[0]);
          bit.setAttribute('cy', p[1]);
          g.style.setProperty('--cut', (1 - t).toFixed(3));
        }, function () {
          g.classList.remove('is-cutting');
          g.classList.add('is-cut');
          use.textContent = 'Aproveitamento da chapa: ' + ((used / sheetArea) * 100).toFixed(1).replace('.', ',') + '%';
          setTimeout(done, 120);
        });
      }
      function loop() {
        if (!visible) {
          running = false;
          return;
        }
        running = true;
        reset();
        stepOn(0);
        setTimeout(function () {
          stepOn(1);
        }, 700);
        var i = 0;
        setTimeout(function next() {
          if (i < parts.length) {
            cut(i++, next);
            return;
          }
          stepOn(4);
          label.textContent = parts.length + ' peças cortadas';
          parts.forEach(function (g, k) {
            setTimeout(function () {
              g.classList.add('is-lifted');
            }, k * 90);
          });
          setTimeout(function () {
            stepOn(5);
          }, 1300);
          setTimeout(loop, 4200);
        }, 1400);
      }
      box.classList.add('is-running');
      reset();
      if (reducedMotion || !('IntersectionObserver' in window)) {
        parts.forEach(function (g) {
          g.classList.add('is-cut');
        });
        use.textContent = 'Aproveitamento da chapa: ' + ((total / sheetArea) * 100).toFixed(1).replace('.', ',') + '%';
        return;
      }
      new IntersectionObserver(
        function (entries) {
          visible = entries[0].isIntersecting;
          if (visible && !running) loop();
        },
        { threshold: 0.3 },
      ).observe(box);
    });
  }

  /* ---------- Fita de borda no cabeçalho: avança com a rolagem ---------- */

  function initEdge() {
    var edge = $('[data-edge]');
    if (!edge) return;
    var ticking = false;
    function update() {
      ticking = false;
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      edge.style.setProperty('--p', max > 0 ? clamp(window.scrollY / max, 0, 1).toFixed(4) : '0');
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    update();
  }

  /* ---------- Inicialização ---------- */

  initServiceWorker();
  initConsent();
  initHeader();
  initDropdowns();
  initMobileMenu();
  initIntro();
  initReveal();
  initFilters();
  initLightbox();
  initMaps();
  initForms();
  initMobileBar();
  initCopy();
  initPageTransitions();
  initPrefetch();
  initRise();
  initModels();
  initRenderTiles();
  initTilt();
  initCaderno();
  initCutPlan();
  initEdge();
})();
