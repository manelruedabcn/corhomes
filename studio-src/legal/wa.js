/* Menú de WhatsApp de COR HOMES y COR STUDIO.
   Generado por studio-src/legal_build.py a partir de studio-src/legal/wa.js.
   El botón flotante #waf abre un menú para elegir el interés; cada opción abre WhatsApp
   con un mensaje que empieza por "MARCA · Interés", para filtrar los chats de un vistazo.
   En COR STUDIO, al elegir el tipo de reforma se ofrecen dos caminos: escribir por WhatsApp
   o rellenar el formulario de presupuesto con ese tipo ya marcado (?tipo=N, N = posición
   de la casilla "tipo" en el formulario: 1 Cocina, 2 Baño, 3 Interiorismo, 4 Reforma integral,
   5 Suelos y carpintería, 6 Otro).
   Sin JavaScript, el botón sigue siendo un enlace directo a WhatsApp.
   Para que un botón no use el menú (p. ej. la calculadora), añade data-direct. */
(function () {
  var PHONE = '34671410508';
  var me = document.currentScript;
  var brand = (me && me.getAttribute('data-brand')) || (/studio\./.test(location.hostname) ? 'studio' : 'homes');
  var lang = (document.documentElement.lang || 'es').slice(0, 2);

  var T = {
    homes: {
      name: 'COR HOMES',
      es: { title: '¿En qué te podemos ayudar?', hi: 'Hola, me interesa', from: 'Escribo desde', opts: [
        ['Comprar', 'comprar una vivienda'], ['Vender', 'vender mi propiedad'], ['Construir', 'construir mi casa'],
        ['Invertir', 'invertir en suelo o en un proyecto'], ['Otra consulta', 'hacer otra consulta']] },
      ca: { title: 'En què et podem ajudar?', hi: 'Hola, m’interessa', from: 'Escric des de', opts: [
        ['Comprar', 'comprar un habitatge'], ['Vendre', 'vendre la meva propietat'], ['Construir', 'construir la meva casa'],
        ['Invertir', 'invertir en sòl o en un projecte'], ['Una altra consulta', 'fer una altra consulta']] },
      en: { title: 'How can we help you?', hi: 'Hello, I am interested in', from: 'Writing from', opts: [
        ['Buy', 'buying a home'], ['Sell', 'selling my property'], ['Build', 'building my home'],
        ['Invest', 'investing in land or a project'], ['Other', 'something else']] }
    },
    studio: {
      name: 'COR STUDIO',
      // [etiqueta, texto del mensaje, nº de casilla en el formulario]
      es: { title: '¿Qué quieres reformar?', hi: 'Hola, me interesa', from: 'Escribo desde',
        form: '/presupuesto', wa: 'Escribir por WhatsApp', fm: 'Pedir presupuesto (formulario, 2 min)', back: '‹ Volver', opts: [
        ['Reforma integral', 'una reforma integral', 4], ['Cocina', 'reformar la cocina', 1], ['Baño', 'reformar el baño', 2],
        ['Interiorismo', 'decoración e interiorismo', 3], ['Suelos y carpintería', 'suelos y carpintería', 5], ['Otra consulta', 'hacer otra consulta', 6]] },
      ca: { title: 'Què vols reformar?', hi: 'Hola, m’interessa', from: 'Escric des de',
        form: '/ca/pressupost', wa: 'Escriure per WhatsApp', fm: 'Demanar pressupost (formulari, 2 min)', back: '‹ Tornar', opts: [
        ['Reforma integral', 'una reforma integral', 4], ['Cuina', 'reformar la cuina', 1], ['Bany', 'reformar el bany', 2],
        ['Interiorisme', 'decoració i interiorisme', 3], ['Terres i fusteria', 'terres i fusteria', 5], ['Una altra consulta', 'fer una altra consulta', 6]] },
      en: { title: 'What would you like to renovate?', hi: 'Hello, I am interested in', from: 'Writing from',
        form: '/en/quote', wa: 'Message us on WhatsApp', fm: 'Request a quote (form, 2 min)', back: '‹ Back', opts: [
        ['Full renovation', 'a full renovation', 4], ['Kitchen', 'a kitchen renovation', 1], ['Bathroom', 'a bathroom renovation', 2],
        ['Interior design', 'decoration and interior design', 3], ['Flooring & carpentry', 'flooring and carpentry', 5], ['Other', 'something else', 6]] },
      ru: { title: 'Что вы хотите отремонтировать?', hi: 'Здравствуйте, меня интересует', from: 'Пишу со страницы',
        form: '/ru/quote', wa: 'Написать в WhatsApp', fm: 'Запросить смету (форма, 2 мин)', back: '‹ Назад', opts: [
        ['Ремонт под ключ', 'ремонт под ключ', 4], ['Кухня', 'ремонт кухни', 1], ['Ванная', 'ремонт ванной', 2],
        ['Дизайн интерьера', 'дизайн интерьера', 3], ['Полы и столярка', 'полы и столярные работы', 5], ['Другое', 'другой вопрос', 6]] }
    }
  };
  var B = T[brand] || T.homes;
  var L = B[lang] || B.es;

  function link(opt) {
    var page = location.hostname + (location.pathname === '/' ? '' : location.pathname);
    var text = B.name + ' · ' + opt[0] + '\n' + L.hi + ' ' + opt[1] + '.\n(' + L.from + ' ' + page + ')';
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
  }

  /* En la página del formulario: marca la casilla que llega en ?tipo=N. */
  function markType(n) {
    var boxes = document.querySelectorAll('input[name="tipo"]');
    var box = boxes[n - 1];
    if (!box) return false;
    box.checked = true;
    box.dispatchEvent(new Event('change', { bubbles: true }));
    var form = box.form || box;
    if (form.scrollIntoView) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  var onFormPage = !!L.form && location.pathname.replace(/\.html$/, '').replace(/\/$/, '') === L.form;

  function init() {
    if (onFormPage) {
      var m = /[?&]tipo=(\d)/.exec(location.search);
      if (m) markType(+m[1]);
    }
    var btn = document.getElementById('waf');
    if (!btn || btn.hasAttribute('data-direct')) return;

    var css = document.createElement('style');
    css.textContent =
      '#wamenu{position:fixed;z-index:60;width:290px;max-width:calc(100vw - 28px);background:#fff;color:#1E2A2C;border:1px solid #B9B3A8;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.2);padding:14px;font:14px/1.4 Inter,system-ui,sans-serif}' +
      '#wamenu[hidden]{display:none}' +
      '#wamenu p{margin:0 0 10px;font-weight:600}' +
      '#wamenu a,#wamenu button{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;margin:0 0 6px;padding:10px 12px;border:1px solid #E2DDD3;border-radius:8px;background:#fff;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer}' +
      '#wamenu > :last-child{margin-bottom:0}' +
      '#wamenu a:hover,#wamenu a:focus,#wamenu button:hover,#wamenu button:focus{background:#F5F0E6;border-color:#25D366;outline:none}' +
      '#wamenu .opt::before,#wamenu .wa::before{content:"";width:8px;height:8px;border-radius:50%;background:#25D366;flex:none}' +
      '#wamenu .fm::before{content:"";width:8px;height:8px;border-radius:2px;background:#3F5F4A;flex:none}' +
      '#wamenu .back{border:0;padding:6px 2px;color:#5E625C;background:none}';
    document.head.appendChild(css);

    var menu = document.createElement('div');
    menu.id = 'wamenu';
    menu.hidden = true;
    menu.setAttribute('role', 'menu');
    document.body.appendChild(menu);
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');

    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text) e.textContent = text;
      e.setAttribute('role', 'menuitem');
      return e;
    }
    function waLink(opt, label, cls) {
      var a = el('a', cls, label);
      a.href = link(opt);
      a.target = '_blank';
      a.rel = 'noopener';
      a.addEventListener('click', function () { close(); });
      return a;
    }
    function focusFirst() { var f = menu.querySelector('a,button'); if (f) f.focus(); }

    function showList() {
      menu.innerHTML = '';
      var h = document.createElement('p');
      h.textContent = L.title;
      menu.appendChild(h);
      L.opts.forEach(function (opt) {
        if (!L.form) { menu.appendChild(waLink(opt, opt[0], 'opt')); return; }
        var b = el('button', 'opt', opt[0]);
        b.type = 'button';
        b.addEventListener('click', function () { showChoice(opt); });
        menu.appendChild(b);
      });
    }
    function showChoice(opt) {
      menu.innerHTML = '';
      var h = document.createElement('p');
      h.textContent = opt[0];
      menu.appendChild(h);
      menu.appendChild(waLink(opt, L.wa, 'wa'));
      if (onFormPage) {
        var b = el('button', 'fm', L.fm);
        b.type = 'button';
        b.addEventListener('click', function () { close(); markType(opt[2]); });
        menu.appendChild(b);
      } else {
        var f = el('a', 'fm', L.fm);
        f.href = L.form + '?tipo=' + opt[2];
        menu.appendChild(f);
      }
      var back = el('button', 'back', L.back);
      back.type = 'button';
      back.addEventListener('click', function () { showList(); focusFirst(); });
      menu.appendChild(back);
      place();
      focusFirst();
    }

    function place() {
      var r = btn.getBoundingClientRect();
      menu.style.right = Math.max(14, window.innerWidth - r.right) + 'px';
      menu.style.bottom = (window.innerHeight - r.top + 10) + 'px';
    }
    function open() { showList(); place(); menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); focusFirst(); }
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (menu.hidden) open(); else close();
    });
    document.addEventListener('click', function (e) {
      if (!e.target.isConnected) return; // botón del menú que se acaba de sustituir
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); }
    });
    window.addEventListener('resize', function () { if (!menu.hidden) place(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
