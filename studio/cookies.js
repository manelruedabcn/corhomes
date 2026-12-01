/* Consentimiento de cookies de COR HOMES y COR STUDIO (TOT ILLUSION SL).
 * Fuente: studio-src/legal/cookies.js. legal_build.py lo copia a studio/cookies.js y app/js/cookies.js.
 *
 * Para activar Google Ads o Google Analytics, añade sus IDs en TAGS (por dominio):
 *   'AW-123456789'  -> Google Ads (categoría "ads")
 *   'G-XXXXXXXXXX'  -> Google Analytics 4 (categoría "analytics")
 * Mientras TAGS esté vacío para un dominio, no se carga nada y no se muestra el banner,
 * porque la web solo usa cookies técnicas, que no necesitan consentimiento.
 * Las etiquetas solo se cargan DESPUÉS de que la persona acepte su categoría.
 */
(function () {
  var TAGS = {
    'studio.cor.homes': [],
    'cor.homes': []
  };
  var VERSION = 1;
  var KEY = 'cor_consent';

  var host = location.hostname.replace(/^www\./, '');
  var ids = TAGS[host] || [];
  var needs = { analytics: ids.some(function (i) { return /^G-/.test(i); }), ads: ids.some(function (i) { return /^AW-/.test(i); }) };

  var lang = (document.documentElement.lang || 'es').slice(0, 2);
  var ALL = {
    es: { title: 'Cookies', text: 'Usamos cookies propias técnicas y, si lo aceptas, cookies de Google para medir visitas y la eficacia de nuestros anuncios.', accept: 'Aceptar todo', reject: 'Rechazar', config: 'Configurar', save: 'Guardar selección', tech: 'Técnicas (siempre activas)', analytics: 'Analítica: medir visitas (Google Analytics)', ads: 'Publicidad: medir nuestros anuncios (Google Ads)', more: 'Política de cookies' },
    ca: { title: 'Galetes', text: 'Fem servir galetes tècniques pròpies i, si ho acceptes, galetes de Google per mesurar les visites i l’eficàcia dels nostres anuncis.', accept: 'Acceptar-ho tot', reject: 'Rebutjar', config: 'Configurar', save: 'Desar la selecció', tech: 'Tècniques (sempre actives)', analytics: 'Analítica: mesurar visites (Google Analytics)', ads: 'Publicitat: mesurar els nostres anuncis (Google Ads)', more: 'Política de galetes' },
    en: { title: 'Cookies', text: 'We use our own technical cookies and, if you accept, Google cookies to measure visits and how well our ads work.', accept: 'Accept all', reject: 'Reject', config: 'Settings', save: 'Save choices', tech: 'Technical (always on)', analytics: 'Analytics: measure visits (Google Analytics)', ads: 'Advertising: measure our ads (Google Ads)', more: 'Cookie policy' },
    ru: { title: 'Cookies', text: 'Мы используем собственные технические cookies, а с вашего согласия — cookies Google для подсчёта посещений и оценки нашей рекламы.', accept: 'Принять все', reject: 'Отклонить', config: 'Настроить', save: 'Сохранить выбор', tech: 'Технические (всегда включены)', analytics: 'Аналитика: подсчёт посещений (Google Analytics)', ads: 'Реклама: оценка нашей рекламы (Google Ads)', more: 'Политика cookies' }
  };
  var T = ALL[lang] || ALL.es;


  function read() {
    try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && c.v === VERSION ? c : null; } catch (e) { return null; }
  }
  function write(c) {
    c.v = VERSION; c.ts = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  var loaded = false;
  function apply(c) {
    if (!c || !ids.length) return;
    var want = ids.filter(function (i) { return (/^G-/.test(i) && c.analytics) || (/^AW-/.test(i) && c.ads); });
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    var state = {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.ads ? 'granted' : 'denied',
      ad_user_data: c.ads ? 'granted' : 'denied',
      ad_personalization: c.ads ? 'granted' : 'denied'
    };
    if (loaded) { window.gtag('consent', 'update', state); return; }
    if (!want.length) return;
    window.gtag('consent', 'default', state);
    window.gtag('js', new Date());
    want.forEach(function (i) { window.gtag('config', i); });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(want[0]);
    document.head.appendChild(s);
    loaded = true;
  }

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  var box;
  function show(withPanel) {
    if (box) box.remove();
    var cur = read() || { analytics: false, ads: false };
    var css = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1E2A2C;border:1px solid #B9B3A8;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.18);padding:20px;font:14px/1.55 Inter,system-ui,sans-serif';
    var btn = 'padding:10px 16px;border-radius:999px;border:1px solid #1E2A2C;background:#fff;color:#1E2A2C;cursor:pointer;font:inherit;font-weight:500';
    var dark = btn + ';background:#1E2A2C;color:#fff';
    box = el('div', { role: 'dialog', 'aria-live': 'polite', 'aria-label': T.title, style: css });
    var rows = '<label style="display:flex;gap:8px;margin:6px 0;opacity:.7"><input type="checkbox" checked disabled> ' + T.tech + '</label>';
    if (needs.analytics || !ids.length) rows += '<label style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" data-k="analytics"' + (cur.analytics ? ' checked' : '') + '> ' + T.analytics + '</label>';
    if (needs.ads || !ids.length) rows += '<label style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" data-k="ads"' + (cur.ads ? ' checked' : '') + '> ' + T.ads + '</label>';
    box.innerHTML =
      '<strong style="display:block;font-size:16px;margin-bottom:6px">' + T.title + '</strong>' +
      '<p style="margin:0 0 12px">' + T.text + ' <a href="/cookies" style="color:inherit">' + T.more + '</a>.</p>' +
      '<div data-panel style="display:' + (withPanel ? 'block' : 'none') + ';margin:0 0 12px">' + rows + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<button type="button" data-a="reject" style="' + btn + '">' + T.reject + '</button>' +
      '<button type="button" data-a="config" style="' + btn + (withPanel ? ';display:none' : '') + '">' + T.config + '</button>' +
      '<button type="button" data-a="save" style="' + btn + (withPanel ? '' : ';display:none') + '">' + T.save + '</button>' +
      '<button type="button" data-a="accept" style="' + dark + '">' + T.accept + '</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (!a) return;
      if (a === 'config') {
        box.querySelector('[data-panel]').style.display = 'block';
        e.target.style.display = 'none';
        box.querySelector('[data-a=save]').style.display = '';
        return;
      }
      var c = { analytics: false, ads: false };
      if (a === 'accept') c = { analytics: true, ads: true };
      if (a === 'save') box.querySelectorAll('input[data-k]').forEach(function (i) { c[i.getAttribute('data-k')] = i.checked; });
      var before = read();
      write(c);
      box.remove(); box = null;
      // Si se retira un consentimiento ya dado, recargamos para que las etiquetas dejen de ejecutarse.
      if (loaded && before && ((before.analytics && !c.analytics) || (before.ads && !c.ads))) location.reload();
      else apply(c);
    });
    document.body.appendChild(box);
  }

  window.CORCookies = { open: function () { show(true); }, consent: read };
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); show(true); }
  });

  var c = read();
  if (c) apply(c);
  else if (ids.length) show(false);
})();
