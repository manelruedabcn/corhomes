/* Menú de WhatsApp de COR HOMES y COR STUDIO.
   Generado por studio-src/legal_build.py a partir de studio-src/legal/wa.js.
   El botón flotante #waf abre un menú para elegir el interés; cada opción abre WhatsApp
   con un mensaje que empieza por "MARCA · Interés", para filtrar los chats de un vistazo.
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
        ['Invertir', 'invertir en suelo o en un proyecto'], ['Reforma', 'hacer una reforma (COR STUDIO)'], ['Otra consulta', 'hacer otra consulta']] },
      ca: { title: 'En què et podem ajudar?', hi: 'Hola, m’interessa', from: 'Escric des de', opts: [
        ['Comprar', 'comprar un habitatge'], ['Vendre', 'vendre la meva propietat'], ['Construir', 'construir la meva casa'],
        ['Invertir', 'invertir en sòl o en un projecte'], ['Reforma', 'fer una reforma (COR STUDIO)'], ['Una altra consulta', 'fer una altra consulta']] },
      en: { title: 'How can we help you?', hi: 'Hello, I am interested in', from: 'Writing from', opts: [
        ['Buy', 'buying a home'], ['Sell', 'selling my property'], ['Build', 'building my home'],
        ['Invest', 'investing in land or a project'], ['Renovation', 'a renovation (COR STUDIO)'], ['Other', 'something else']] }
    },
    studio: {
      name: 'COR STUDIO',
      es: { title: '¿Qué quieres reformar?', hi: 'Hola, me interesa', from: 'Escribo desde', opts: [
        ['Reforma integral', 'una reforma integral'], ['Cocina', 'reformar la cocina'], ['Baño', 'reformar el baño'],
        ['Interiorismo', 'decoración e interiorismo'], ['Visita y presupuesto', 'que visitéis la obra para darme presupuesto'], ['Otra consulta', 'hacer otra consulta']] },
      ca: { title: 'Què vols reformar?', hi: 'Hola, m’interessa', from: 'Escric des de', opts: [
        ['Reforma integral', 'una reforma integral'], ['Cuina', 'reformar la cuina'], ['Bany', 'reformar el bany'],
        ['Interiorisme', 'decoració i interiorisme'], ['Visita i pressupost', 'que visiteu l’obra per donar-me pressupost'], ['Una altra consulta', 'fer una altra consulta']] },
      en: { title: 'What would you like to renovate?', hi: 'Hello, I am interested in', from: 'Writing from', opts: [
        ['Full renovation', 'a full renovation'], ['Kitchen', 'a kitchen renovation'], ['Bathroom', 'a bathroom renovation'],
        ['Interior design', 'decoration and interior design'], ['Visit & quote', 'a site visit and a quote'], ['Other', 'something else']] },
      ru: { title: 'Что вы хотите отремонтировать?', hi: 'Здравствуйте, меня интересует', from: 'Пишу со страницы', opts: [
        ['Ремонт под ключ', 'ремонт под ключ'], ['Кухня', 'ремонт кухни'], ['Ванная', 'ремонт ванной'],
        ['Дизайн интерьера', 'дизайн интерьера'], ['Визит и смета', 'выезд на объект и смета'], ['Другое', 'другой вопрос']] }
    }
  };
  var B = T[brand] || T.homes;
  var L = B[lang] || B.es;

  function link(opt) {
    var page = location.hostname + (location.pathname === '/' ? '' : location.pathname);
    var text = B.name + ' · ' + opt[0] + '\n' + L.hi + ' ' + opt[1] + '.\n(' + L.from + ' ' + page + ')';
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
  }

  function init() {
    var btn = document.getElementById('waf');
    if (!btn || btn.hasAttribute('data-direct')) return;

    var css = document.createElement('style');
    css.textContent =
      '#wamenu{position:fixed;z-index:60;width:270px;max-width:calc(100vw - 28px);background:#fff;color:#1E2A2C;border:1px solid #B9B3A8;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.2);padding:14px;font:14px/1.4 Inter,system-ui,sans-serif}' +
      '#wamenu[hidden]{display:none}' +
      '#wamenu p{margin:0 0 10px;font-weight:600}' +
      '#wamenu a{display:flex;align-items:center;gap:8px;margin:0 0 6px;padding:10px 12px;border:1px solid #E2DDD3;border-radius:8px;color:inherit;text-decoration:none}' +
      '#wamenu a:last-child{margin:0}' +
      '#wamenu a:hover,#wamenu a:focus{background:#F5F0E6;border-color:#25D366;outline:none}' +
      '#wamenu a::before{content:"";width:8px;height:8px;border-radius:50%;background:#25D366;flex:none}';
    document.head.appendChild(css);

    var menu = document.createElement('div');
    menu.id = 'wamenu';
    menu.hidden = true;
    menu.setAttribute('role', 'menu');
    var h = document.createElement('p');
    h.textContent = L.title;
    menu.appendChild(h);
    L.opts.forEach(function (opt) {
      var a = document.createElement('a');
      a.href = link(opt);
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('role', 'menuitem');
      a.textContent = opt[0];
      a.addEventListener('click', function () { close(); });
      menu.appendChild(a);
    });
    document.body.appendChild(menu);
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');

    function place() {
      var r = btn.getBoundingClientRect();
      menu.style.right = Math.max(14, window.innerWidth - r.right) + 'px';
      menu.style.bottom = (window.innerHeight - r.top + 10) + 'px';
    }
    function open() { place(); menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); var f = menu.querySelector('a'); if (f) f.focus(); }
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (menu.hidden) open(); else close();
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); }
    });
    window.addEventListener('resize', function () { if (!menu.hidden) place(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
