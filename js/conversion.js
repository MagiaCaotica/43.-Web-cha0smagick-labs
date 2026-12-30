/**
 * Cha0smagick Labs - Conversion Engine
 * Injects email capture, lead magnets, and sales CTAs into every page.
 * Goal: 1 visit → 1 sale. No dead ends.
 * Loads on blog articles, tools, app-details, and homepage.
 */
(function() {
  'use strict';

  /* ============================================================
   * CONFIG
   * ============================================================ */
  var CONFIG = {
    // MailerLite Lead Magnet
    mlAccount: '2539880',
    mlFormEN: 'UOlyYH',   // EN lead magnet form
    mlFormES: 'I95d94',   // ES lead magnet form
    // Public MailerLite form POST endpoints (from the embedded form config).
    // Used by the native form so dynamically injected popups/lead boxes submit
    // without waiting for universal.js to mount them.
    mlActionEN: 'https://assets.mailerlite.com/jsonp/2539880/forms/194257832689796115/subscribe',
    mlActionES: 'https://assets.mailerlite.com/jsonp/2539880/forms/194257833015903279/subscribe',

    // Lead Magnet PDFs (direct download links for noscript)
    leadMagnetEN: 'https://drive.google.com/file/d/1grjtsbR9plJoQPtkoVhnsAgytCiXuPQb/view?usp=sharing',
    leadMagnetES: 'https://drive.google.com/file/d/1VH15ZHker5zfnWYoj-j1XZ9SWDzuLBlg/view?usp=sharing',

    // Play Store developer page — unified to the ID used in manifest.json and
    // 46 HTML pages (shortcut: neither ID verifiable from the repo; confirm the
    // real one in Play Console and update here if it differs, see docs/ASO-play-titles.md)
    playStoreURL: 'https://play.google.com/store/apps/dev?id=5224914033326414083',

    // App categories for related suggestions
    appCategories: {
      divination: ['norse-rune-oracle', 'iching-oracle', 'unofficial-rider-waite-tarot', 'astral-lab'],
      sigils: ['chaos-sigil-generator', 'arcana-goetia'],
      psychic: ['psi-gym', 'dream-machine', 'lucid-dream'],
      astrology: ['astral-lab', 'lunar-phase-calculator'],
      goetia: ['arcana-goetia']
    },

    /* --- Measurement IDs -------------------------------------------------
     * ga4Id         : live GA4 measurement ID.
     * googleAdsId   : PLACEHOLDER. Conversions stay OFF until a real
     *                 "AW-XXXXXXXXX" is pasted here (see shared.js).
     * metaPixelId   : PLACEHOLDER. Meta business account is restricted until
     *                 2026-12-02, so no real Pixel ID exists yet. Paste the
     *                 numeric ID here and fbq() activates automatically.
     * -------------------------------------------------------------------- */
    ga4Id: 'G-V6LHCPN9TK',
    googleAdsId: 'PONER_AW_ID_AQUI',
    metaPixelId: 'PONER_META_PIXEL_ID_AQUI',

    // Email popup behaviour
    popupDelayMs: 30000,      // (a) 30s dwell: let the reader reach the CTA first
    popupScrollPct: 60,       // (a) or 60% scroll depth
    popupCooldownDays: 7,     // don't show again to the same browser for a week
    popupPages: ['homepage', 'blog', 'apps', 'books', 'es-page', 'tools']
  };

  /* ============================================================
   * MEASUREMENT CORE
   * ------------------------------------------------------------
   * conversion.js is the ONLY script present on ~227 of the 281 pages
   * (blog articles load nothing else but the gtag library), so the
   * measurement bootstrap has to live here as well as in shared.js.
   * Every block below is idempotent via a window.__cm* flag, so pages
   * that load both files still initialise exactly once.
   * ============================================================ */

  function idIsReal(id, prefix) {
    if (!id || typeof id !== 'string') return false;
    if (id.indexOf('PONER_') === 0) return false;
    if (prefix && id.indexOf(prefix) !== 0) return false;
    return true;
  }

  function getCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  }

  // Safe GA4 dispatch.
  /* Single choke point for every conversion event on the site.
   *
   * The gtag call is the GA4 path and stays exactly as it was. The bridge call
   * is a second, PII-filtered copy: analytics-bridge.js owns the only allowlist,
   * it honours the same cookie_consent rule as the rest of the site, and it
   * writes objects to dataLayer instead of gtag's arguments array. Before this,
   * funnel events reached GA4 with whatever the call site passed and nothing
   * recorded a filtered copy anywhere.
   *
   * Both calls are wrapped: analytics must never break the page, and the bridge
   * is absent on pages that do not load it. */
    function track(eventName, params) {
    // Con el bridge presente, el bridge es el unico que envia: el aplica la
    // allowlist y el consentimiento. Antes se enviaba tambien por gtag, con
    // los parametros sin filtrar, y cada evento se contaba dos veces.
    try {
      if (window.Cha0Analytics && typeof window.Cha0Analytics.track === 'function') {
        window.Cha0Analytics.track(eventName, params);
        return;
      }
    } catch (e) { /* el bridge no debe romper la pagina */ }
    try {
      if (typeof window.gtag === 'function') window.gtag('event', eventName, params || {});
    } catch (e) { /* la analitica no debe romper la pagina */ }
  }

  /* --- GA4 bootstrap + consent -------------------------------------------
   * Two separate defects made most traffic invisible in GA4:
   *   1. Blog templates load gtag/js but never call gtag('js')/gtag('config'),
   *      so those ~190 article pages reported nothing at all.
   *   2. Pages that DO have the inline snippet declared consent 'default'
   *      as 'denied', which withholds hits until the user clicks Accept.
   * This function repairs both: it only creates the config when one is
   * genuinely missing (never duplicating an existing init), and it pushes a
   * consent update to 'granted' unless the visitor explicitly declined.
   * ---------------------------------------------------------------------- */
  function ensureGtag() {
    if (window.__cmGtagReady) return;
    window.__cmGtagReady = true;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }

    var configured = false;
    try {
      for (var i = 0; i < window.dataLayer.length; i++) {
        var row = window.dataLayer[i];
        if (row && row[0] === 'config' && row[1] === CONFIG.ga4Id) { configured = true; break; }
      }
    } catch (e) {}

    applyConsent(); // consent first, so the very first hit is already correct

    if (!configured) {
      window.gtag('js', new Date());
      window.gtag('config', CONFIG.ga4Id);
    }

    if (idIsReal(CONFIG.googleAdsId, 'AW-')) {
      window.gtag('config', CONFIG.googleAdsId);
    }
  }

  // Opt-in (owner decision D1). Must agree with cmApplyConsent in shared.js and
  // consentGranted in analytics-bridge.js: only "accepted" grants anything, so a
  // first-time visitor with no cookie is denied rather than granted.
  function applyConsent() {
    if (typeof window.gtag !== 'function') return;
    var state = getCookie('cookie_consent') === 'accepted' ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
      'analytics_storage': state,
      'ad_storage': state,
      'ad_user_data': state,
      'ad_personalization': state
    });
  }

  /* --- Meta Pixel (inert until a real ID is supplied) --------------------- */
  function initMetaPixel() {
    if (window.__cmPixelReady) return;
    if (!idIsReal(CONFIG.metaPixelId)) return;
    window.__cmPixelReady = true;

    /* Standard Meta Pixel base code */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    fbq('init', CONFIG.metaPixelId);
    fbq('track', 'PageView');
  }

  /* --- UTM helper --------------------------------------------------------
   * Canonical implementation lives in shared.js; this guarded copy keeps
   * conversion.js self-sufficient on the pages that omit shared.js.
   * ---------------------------------------------------------------------- */
  function addUTM(url, campaign) {
    if (typeof window.addUTM === 'function' && window.addUTM !== addUTM) {
      return window.addUTM(url, campaign);
    }
    if (!url || typeof url !== 'string') return url;
    if (url.indexOf('utm_source=') !== -1) return url;
    if (/^(mailto:|tel:|javascript:|#)/i.test(url)) return url;
    var hash = '';
    var hashAt = url.indexOf('#');
    if (hashAt !== -1) { hash = url.slice(hashAt); url = url.slice(0, hashAt); }
    var camp = String(campaign || 'site_cta').replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 64);
    var sep = url.indexOf('?') !== -1 ? '&' : '?';
    return url + sep +
      'utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=' +
      encodeURIComponent(camp) + hash;
  }
  if (typeof window.addUTM !== 'function') window.addUTM = addUTM;

  function priceNum(price) {
    if (!price) return 0;
    var m = String(price).match(/[\d.]+/);
    return m ? parseFloat(m[0]) : 0;
  }

  // Short page slug used to build readable utm_campaign values.
  function pageSlug() {
    var p = window.location.pathname.replace(/\.html?$/i, '').replace(/^\/+|\/+$/g, '');
    if (!p) return 'home';
    return p.split('/').pop().replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 40) || 'home';
  }

  /* --- Inbound UTM propagation ------------------------------------------
   * External posts land with utm_source/medium/campaign/content. Those are
   * stored for the session and written onto outbound Hotmart / Play links,
   * replacing the site's generic attribution so the actual channel survives
   * through checkout. Also adds Hotmart's `src` parameter.
   * ---------------------------------------------------------------------- */
  var ATTR_KEY = 'cm_inbound_attr';
  function captureInboundAttr() {
    try {
      var q = new URLSearchParams(window.location.search || '');
      var source = q.get('utm_source');
      if (!source) return;
      var obj = {
        source: source.slice(0, 60),
        medium: (q.get('utm_medium') || '').slice(0, 60),
        campaign: (q.get('utm_campaign') || '').slice(0, 80),
        content: (q.get('utm_content') || '').slice(0, 80),
        ts: Date.now()
      };
      sessionStorage.setItem(ATTR_KEY, JSON.stringify(obj));
    } catch (e) { /* storage or URL unavailable */ }
  }
  function readInboundAttr() {
    try {
      var raw = sessionStorage.getItem(ATTR_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || !obj.source) return null;
      if (obj.ts && Date.now() - obj.ts > 30 * 86400000) return null;
      return obj;
    } catch (e) { return null; }
  }
  function applyInboundAttr(href, attr, slug) {
    if (!attr || !attr.source || !href) return href;
    try {
      var u = new URL(href, window.location.href);
      if (!/hotmart\.com$|hotmart\.com\.br$|play\.google\.com$/i.test(u.hostname)) return href;
      var isHotmart = /hotmart\./i.test(u.hostname);
      u.searchParams.set('utm_source', attr.source);
      if (attr.medium) u.searchParams.set('utm_medium', attr.medium);
      if (attr.campaign) u.searchParams.set('utm_campaign', attr.campaign);
      u.searchParams.set('utm_content', (attr.content ? attr.content + '__' : '') + slug);
      if (isHotmart) u.searchParams.set('src', attr.source + (attr.campaign ? '_' + attr.campaign : ''));
      return u.toString();
    } catch (e) { return href; }
  }

  /* --- Attribute every outbound Play Store / Hotmart link ----------------
   * Covers links hard-coded in the HTML as well as anything injected later
   * (MutationObserver), so no CTA can ship without attribution.
   * ---------------------------------------------------------------------- */
  function tagOutboundLinks(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var links;
    try {
      links = scope.querySelectorAll('a[href*="play.google.com"], a[href*="hotmart.com"]');
    } catch (e) { return; }

    Array.prototype.forEach.call(links, function (a) {
      if (a.getAttribute('data-cm-tagged') === '1') return;
      a.setAttribute('data-cm-tagged', '1');

      var origHref = a.getAttribute('href') || '';
      if (!origHref || origHref.charAt(0) === '#') return;

      var campaign = pageSlug() + '_cta';
      var slug = pageSlug();
      var href = applyInboundAttr(origHref, readInboundAttr(), slug);
      var tagged = addUTM(href, campaign);
      if (tagged !== origHref) a.setAttribute('href', tagged);

      // Opt the link into the affiliate ?ref= system (shared.js listener).
      if (!a.hasAttribute('data-affiliate')) a.setAttribute('data-affiliate', 'true');
      if (!a.hasAttribute('data-product')) {
        var pid = (href.match(/[?&]id=([\w.]+)/) || [])[1] ||
                  (href.match(/hotmart\.com\/([A-Z0-9]+)/i) || [])[1] || '';
        if (pid) a.setAttribute('data-product', pid);
      }
    });
  }

  function watchForNewLinks() {
    if (window.__cmLinkObserver || typeof MutationObserver === 'undefined') return;
    var pending = null;
    window.__cmLinkObserver = new MutationObserver(function () {
      if (pending) return;                       // coalesce bursts
      pending = setTimeout(function () {
        pending = null;
        tagOutboundLinks(document);
      }, 250);
    });
    try {
      window.__cmLinkObserver.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  /* --- Affiliate activation ----------------------------------------------
   * Mirrors shared.js so pages without shared.js still persist ?ref=.
   * ---------------------------------------------------------------------- */
  function bindAffiliate() {
    if (window.__cmAffiliateBound) return;
    window.__cmAffiliateBound = true;

    var REF_DAYS = 60;

    function readRef() {
      var m = document.cookie.match(/(?:^|;\s*)cm_ref=([^;]+)/);
      if (m) return decodeURIComponent(m[1]);
      try {
        var s = JSON.parse(localStorage.getItem('cm_ref') || 'null');
        if (s && Date.now() - s.ts < REF_DAYS * 864e5) return s.id;
      } catch (e) {}
      return null;
    }

    function writeRef(id) {
      var clean = String(id).replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 32);
      if (!clean) return null;
      var exp = new Date();
      exp.setDate(exp.getDate() + REF_DAYS);
      document.cookie = 'cm_ref=' + encodeURIComponent(clean) +
        '; expires=' + exp.toUTCString() + '; path=/; SameSite=Lax';
      try {
        localStorage.setItem('cm_ref', JSON.stringify({
          id: clean, ts: Date.now(), landing: location.pathname
        }));
      } catch (e) {}
      return clean;
    }

    try {
      var incoming = new URLSearchParams(window.location.search).get('ref');
      if (incoming) writeRef(incoming);
    } catch (e) {}

    // Capture phase so the cookie is written even when the anchor calls
    // stopPropagation() (several product cards do).
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[data-affiliate="true"]');
      if (!a) return;
      var ref = readRef();
      if (ref) {
        writeRef(ref); // refresh the 60-day window
        try {
          var u = new URL(a.href, location.origin);
          if (!u.searchParams.get('ref')) {
            u.searchParams.set('ref', ref);
            a.href = u.toString();
          }
        } catch (err) {}
      }
      track('affiliate_click', {
        affiliate_id: ref || '(none)',
        product: a.getAttribute('data-product') || a.href,
        page: location.pathname
      });
    }, true);
  }

  /* --- purchase_click ----------------------------------------------------
   * Guard is shared with app-render.js so the event fires exactly once even
   * when both scripts are on the page.
   * ---------------------------------------------------------------------- */
  function bindPurchaseTracking() {
    if (window.__cmPurchaseClickBound) return;
    window.__cmPurchaseClickBound = true;

    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var isPlay = href.indexOf('play.google.com') !== -1;
      var isHotmart = href.indexOf('hotmart.com') !== -1;
      if (!isPlay && !isHotmart) return;

      var productId = a.getAttribute('data-product') ||
        (href.match(/[?&]id=([\w.]+)/) || [])[1] ||
        (href.match(/hotmart\.com\/([A-Z0-9]+)/i) || [])[1] || 'unknown';

      var name = productId, price = 0, category = isHotmart ? 'book' : 'app';
      try {
        var pool = [].concat(getAppsData() || []).concat(getBooksData() || []);
        var found = pool.filter(function (p) {
          return p.id === productId ||
            (p.url && p.url.indexOf(productId) !== -1) ||
            (p.hotmartLink && p.hotmartLink.indexOf(productId) !== -1);
        })[0];
        if (found) {
          name = found.name;
          price = priceNum(found.price);
          category = found.type === 'book' ? 'book' : 'app';
        }
      } catch (err) {}

      var items = [{
        item_id: productId,
        item_name: name,
        item_category: category,
        item_brand: 'Cha0smagick Labs',
        price: price,
        currency: 'USD',
        quantity: 1
      }];

      track('purchase_click', {
        currency: 'USD',
        value: price,
        destination: isPlay ? 'google_play' : 'hotmart',
        link_url: href,
        page: location.pathname,
        items: items
      });
      track('begin_checkout', { currency: 'USD', value: price, items: items });
      if (isPlay) {
        track('app_download', { app_id: productId, app_name: name, page: location.pathname });
      }

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout', {
          content_ids: [productId], content_name: name,
          content_type: 'product', value: price, currency: 'USD'
        });
      }
    }, true);
  }

  /* --- form_submit (Google Forms lead capture) ------------------------------ */
  function bindFormTracking() {
    if (window.__cmFormBound) return;
    window.__cmFormBound = true;

    // Track when lead magnet section enters viewport (interest signal)
    var leadSection = document.getElementById('cm-cta-lead-magnet');
    if (leadSection && 'IntersectionObserver' in window) {
      var observed = false;
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting && !observed) {
            observed = true;
            track('lead_magnet_view', {
              form_name: 'google_forms_lead_magnet',
              form_destination: 'google_forms',
              page: location.pathname,
              page_type: getPageType()
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.5 });
      observer.observe(leadSection);
    }
  }

  /* ============================================================
   * HELPERS
   * ============================================================ */

  // Detect page type
  function getPageType() {
    var path = window.location.pathname;

    // Check for language in path
    if (path.indexOf('/es/') === 0) return 'es-page';

    if (path.indexOf('/blog/') !== -1) return 'blog';
    if (path.indexOf('/tools/') !== -1) return 'tools';
    if (path.indexOf('/pages/app-details.html') !== -1) return 'app-details';
    if (path === '/' || path === '/index.html') return 'homepage';
    if (path.indexOf('/apps/') !== -1) return 'apps';
    if (path.indexOf('/books/') !== -1) return 'books';

    return 'other';
  }

  // Detect if Spanish (checks html lang attr)
  function isSpanish() {
    return document.documentElement.lang &&
           document.documentElement.lang.indexOf('es') === 0;
  }

  // Get article main heading text for context
  function getArticleHeading() {
    var h1 = document.querySelector('article h1, .article h1, .blog-post h1');
    return h1 ? h1.textContent.trim() : '';
  }

  // Get apps data if available (from apps-data.js)
  function getAppsData() {
    return (typeof appsData !== 'undefined') ? appsData : null;
  }

  function getBooksData() {
    return (typeof booksData !== 'undefined') ? booksData : null;
  }

  // Insert HTML after an element
  function insertAfter(referenceNode, html) {
    var temp = document.createElement('div');
    temp.innerHTML = html;
    var fragment = document.createDocumentFragment();
    while (temp.firstChild) {
      fragment.appendChild(temp.firstChild);
    }
    referenceNode.parentNode.insertBefore(fragment, referenceNode.nextSibling);
  }

  // Insert HTML before an element
  function insertBefore(referenceNode, html) {
    var temp = document.createElement('div');
    temp.innerHTML = html;
    var fragment = document.createDocumentFragment();
    while (temp.firstChild) {
      fragment.appendChild(temp.firstChild);
    }
    referenceNode.parentNode.insertBefore(fragment, referenceNode);
  }

  // Append HTML to element
  function appendHtml(element, html) {
    var temp = document.createElement('div');
    temp.innerHTML = html;
    while (temp.firstChild) {
      element.appendChild(temp.firstChild);
    }
  }

  // Check if element exists
  function exists(selector) {
    return document.querySelector(selector) !== null;
  }

  // Get random items from array
  function getRandomItems(arr, n) {
    var shuffled = arr.slice();
    var i = arr.length;
    var temp, index;
    while (i--) {
      index = Math.floor(Math.random() * i);
      temp = shuffled[i];
      shuffled[i] = shuffled[index];
      shuffled[index] = temp;
    }
    return shuffled.slice(0, n);
  }

  // Build MailerLite Universal JS once
  function loadMailerLite() {
    if (window._mlLoaded) return;
    window._mlLoaded = true;

    // Check if ml function already exists
    if (typeof window.ml === 'function') return;

    /* BUGFIX: the previous snippet was called with only 4 arguments, so the
     * queue-stub name parameter was undefined and the stub was attached to
     * window["https://static.mailerlite.com/js/universal.js"] instead of
     * window.ml. The following `window.ml(...)` call therefore threw a
     * TypeError on every page, aborting run() — which silently killed the
     * lead-magnet form, the collection CTA and everything scheduled after it.
     * Passing 'ml' as the name argument (per MailerLite's official snippet)
     * restores the intended behaviour. */
    (function (w, d, e, u, f, l, n) {
      w[f] = w[f] || function () { (w[f].q = w[f].q || []).push(arguments); };
      l = d.createElement(e); l.async = 1;
      l.src = u + '?v=' + ~~(new Date().getTime() / 3600000);
      n = d.getElementsByTagName(e)[0];
      if (n && n.parentNode) n.parentNode.insertBefore(l, n);
      else d.head.appendChild(l);
    })(window, document, 'script', 'https://assets.mailerlite.com/js/universal.js', 'ml');

    try { window.ml('account', CONFIG.mlAccount); } catch (e) { /* non-fatal */ }
  }

  /* ============================================================
   * INJECTORS
   * ============================================================ */

  // --- Lead Magnet Email Form (native MailerLite POST) ---
  // universal.js only auto-mounts .ml-embedded that exists when it loads; forms
  // injected later (popup, article footer) rendered empty. This native form
  // posts straight to the same MailerLite endpoint in a hidden iframe.
  function ensureMlSink() {
    if (document.querySelector('iframe[name="cm-ml-sink"]')) return;
    var f = document.createElement('iframe');
    f.name = 'cm-ml-sink';
    f.style.display = 'none';
    f.tabIndex = -1;
    f.setAttribute('aria-hidden', 'true');
    document.body.appendChild(f);
  }

  function nativeLeadFormHtml(lang, placement) {
    var action = lang ? CONFIG.mlActionES : CONFIG.mlActionEN;
    var btn = lang ? 'Quiero el PDF gratis' : 'Get the free PDF';
    var ph = lang ? 'tu@email.com' : 'you@email.com';
    var pdf = lang ? '/lead-magnet/Guia-Rapida-Magia-Caos.pdf' : '/lead-magnet/Quickstart-Guide-Chaos-Magick.pdf';
    var thanks = lang
      ? 'Listo. Te llega al correo; puedes abrir la guía ahora: '
      : 'Done. It is on its way; open the guide now: ';
    var dltxt = lang ? 'Descargar el PDF →' : 'Download the PDF →';
    return '<form class="cm-native-form" method="post" action="' + action + '" target="cm-ml-sink" data-placement="' + placement + '"' +
      ' onsubmit="var f=this;setTimeout(function(){f.style.display=\'none\';var o=f.parentNode.querySelector(\'.cm-native-ok\');if(o)o.style.display=\'block\';},120);">' +
      '<input class="cm-native-input" type="email" name="fields[email]" required placeholder="' + ph + '" aria-label="Email">' +
      '<input type="hidden" name="ml-submit" value="1"><input type="hidden" name="anticsrf" value="true">' +
      '<button type="submit" class="cm-native-btn">' + btn + '</button></form>' +
      '<div class="cm-native-ok" style="display:none">' + thanks +
      '<a href="' + pdf + '" target="_blank" rel="noopener"><strong>' + dltxt + '</strong></a></div>';
  }

  function injectLeadMagnet(targetSelector, position) {
    position = position || 'after';
    var target = document.querySelector(targetSelector);
    if (!target) return;

    // El script tiene que cargarse aunque la pagina ya traiga su propio
    // formulario escrito a mano: si no, el hueco se queda vacio para siempre.
    loadMailerLite();

    var lang = isSpanish();
    var headline = lang
      ? '📩 ¡Obtén Tu Guía Rápida de Magia del Caos GRATIS!'
      : '📩 Get Your FREE Chaos Magick Quickstart Guide!';
    var subtext = lang
      ? 'Aprende técnicas de sigilos, gnosis y servidores en este PDF de 10 páginas. Ingresa tu email y te lo envío al instante.'
      : 'Learn sigil techniques, gnosis states & servitor creation in this 10-page PDF. Enter your email and I\'ll send it instantly.';
    var formSlug = lang ? CONFIG.mlFormES : CONFIG.mlFormEN;
    var privacyText = lang
      ? 'Sin spam. Puedes darte de baja cuando quieras.'
      : 'No spam. Unsubscribe anytime.';

    // Una sola captura por pagina: si ya hay un formulario incrustado, no se
    // anade otro. Antes solo se comparaba el slug, asi que una pagina con el
    // formulario EN escrito a mano recibia ademas el ES inyectado al pie.
    // El formulario del popup no cuenta: vive en un overlay y no sustituye a
    // la captura de la pagina.
    var existingForm = document.querySelector('.ml-embedded');
    if (existingForm && !existingForm.closest('#cm-email-popup')) return;
    if (document.getElementById('cm-cta-lead-magnet')) return;

    var html = '\
<section id="cm-cta-lead-magnet" class="cm-section cm-lead-section">\
  <div class="cm-lead-inner">\
    <div class="cm-lead-content">\
      <h3 class="cm-lead-headline">' + headline + '</h3>\
      <p class="cm-lead-subtext">' + subtext + '</p>\
      ' + nativeLeadFormHtml(lang, 'article') + '\
      <p class="cm-lead-privacy">' + privacyText + '</p>\
    </div>\
  </div>\
</section>';

    if (position === 'after') {
      insertAfter(target, html);
    } else {
      insertBefore(target, html);
    }

    // Load MailerLite universal JS (already loaded globally, but ensure account is set)
    loadMailerLite();
  }

  // --- Complete Collection CTA ---
  function injectCollectionCTA(targetSelector, position) {
    position = position || 'after';
    var target = document.querySelector(targetSelector);
    if (!target) return;
    if (document.getElementById('cm-cta-collection')) return;

    var lang = isSpanish();
    var slug = (typeof pageSlug === 'function' ? pageSlug() : 'page').replace(/[^a-z0-9-]/gi, '') || 'page';
    // Website checkout (Hotmart), not Play: this is the offer every article
    // ends on, so it has to sell the product the site can actually own.
    var href = lang
      ? 'https://pay.hotmart.com/W108855590U?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=collection_cta_es&utm_content=&src=web' + slug
      : 'https://pay.hotmart.com/N108147778I?utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=collection_cta&utm_content=&src=web' + slug;
    var headline = lang
      ? 'La biblioteca en español — US$19.99'
      : 'The 9-book English PDF shelf — US$19.99';
    var text = lang
      ? 'Diez títulos, once archivos PDF: todo el catálogo en español, descarga inmediata y acceso vitalicio. US$19.99 en pago único (antes US$88.90 por separado).'
      : 'Nine complete books in PDF: chaos magick, servitors, tarot, technomancy and more. US$19.99 instead of US$78.91, one payment, instant download.';
    var cta = lang
      ? 'Ver la biblioteca — US$19.99 →'
      : 'Get the 9 books — US$19.99 →';
    var stat1 = lang ? '10' : '9';
    var stat2 = lang ? '11 PDF' : '75%';
    var stat3 = lang ? 'US$19.99' : 'US$19.99';
    var lab1 = lang ? 'títulos' : 'PDF books';
    var lab2 = lang ? 'archivos' : 'off';
    var lab3 = lang ? 'pago único' : 'paid once';

    var html = '\
<section id="cm-cta-collection" class="cm-section cm-collection-section">\
  <div class="cm-collection-inner">\
    <h3 class="cm-collection-headline">' + headline + '</h3>\
    <p class="cm-collection-text">' + text + '</p>\
    <div class="cm-collection-stats">\
      <div class="cm-stat">\
        <span class="cm-stat-num">' + stat1 + '</span>\
        <span class="cm-stat-label">' + lab1 + '</span>\
      </div>\
      <div class="cm-stat">\
        <span class="cm-stat-num">' + stat2 + '</span>\
        <span class="cm-stat-label">' + lab2 + '</span>\
      </div>\
      <div class="cm-stat">\
        <span class="cm-stat-num">' + stat3 + '</span>\
        <span class="cm-stat-label">' + lab3 + '</span>\
      </div>\
    </div>\
    <a href="' + href + '" class="cm-collection-btn" target="_blank" rel="noopener nofollow">' + cta + '</a>\
  </div>\
</section>';

    if (position === 'after') {
      insertAfter(target, html);
    } else {
      insertBefore(target, html);
    }
  }

  // --- Tool sales funnel -------------------------------------------------
  // The per-tool offer map lives in data/tool-funnels.json, NOT in this file,
  // so a funnel can be re-pointed at a different app or book by editing JSON.
  // Regenerate it with: node scripts/build-tool-funnels.mjs
  // Las paginas de herramientas viven en /tools/, asi que el catalogo esta un nivel arriba.
  var TOOL_FUNNELS_URL = '../data/tool-funnels.json';
  var funnelState = { loaded: false, data: null, pending: [] };

  // .../<root>/tools/<slug>.html -> <slug>
  function toolSlugFromPath() {
    var pathname = window.location.pathname || '';
    var file = pathname.split('/').pop() || '';
    if (!/\.html?$/i.test(file)) return '';
    return decodeURIComponent(file.replace(/\.html?$/i, ''));
  }

  // Resolves relative to the current page so it works from /tools/*.html and
  // from any other depth the funnel might later be reused at.
  function funnelUrl() {
    return new URL(TOOL_FUNNELS_URL, window.location.href).href;
  }

  function loadFunnelCatalogue() {
    if (funnelState.loaded) {
      if (funnelState.data) return Promise.resolve(funnelState.data);
      return Promise.reject(new Error('funnel fetch failed'));
    }
    return fetch(funnelUrl(), { credentials: 'omit' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        funnelState.data = data;
        funnelState.loaded = true;
        return data;
      })
      .catch(function (error) {
        console.error('[cm-funnel] no se pudo cargar ' + TOOL_FUNNELS_URL, error);
        throw error;
      });
  }

  // Returns the entry synchronously when the catalogue already arrived,
  // otherwise registers a callback. getFunnelCatalogue() is the sync reader
  // for callers that only need it if it happens to be cached.
  function whenFunnelReady(callback) {
    if (funnelState.data) { callback(funnelState.data); return; }
    loadFunnelCatalogue().then(callback, function () { /* already logged */ });
  }

  function getFunnelCatalogue() {
    return funnelState.data;
  }

  function getFunnel(slug) {
    var data = funnelState.data;
    if (!data || !slug) return null;
    return (data.tools || {})[slug] || null;
  }

  // Resolves ids in `field` against the products block.
  function resolveProducts(field, catalogue) {
    var ids = Array.isArray(field) ? field : (field ? [field] : []);
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      if (out.some(function (p) { return p.id === id; })) continue;
      var app = (catalogue.products.apps || []).filter(function (p) { return p.id === id; })[0];
      var book = (catalogue.products.books || []).filter(function (p) { return p.id === id; })[0];
      if (app) out.push(app);
      else if (book) out.push(book);
    }
    return out;
  }

  function fillTokens(text, tokens) {
    return String(text || '').replace(/\{\{(\w+)\}\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(tokens, key) ? tokens[key] : match;
    });
  }

  // The category angle, in the page's language, with product names substituted.
  function funnelAngle(funnel, catalogue, lang, tokens) {
    var angles = catalogue.angles || {};
    var angle = (angles[funnel.category] || {})[lang] || null;
    if (!angle) return null;
    return { head: fillTokens(angle.head, tokens), sub: fillTokens(angle.sub, tokens) };
  }

  function toolDisplayName(slug, catalogue) {
    var atomic = (catalogue.atomic || {})[slug];
    if (atomic && atomic.name) return atomic.name;
    // Fall back to prettifying the slug: "rune-drawer" -> "Rune Drawer"
    return String(slug || '').replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  // --- App-Specific Promotion (for tools pages) ---
  function injectToolUpgradeCTA(toolName, appUrl, appPrice) {
    appPrice = appPrice || '$4.99';
    if (document.getElementById('cm-cta-tool-upgrade')) return;

    var target = document.querySelector('.tool-container, #results, main > div:last-child, .features, main');
    if (!target) {
      target = document.querySelector('.blog-post, article') || document.body;
    }

    // Find the last child that's a div or main content
    var insertPoint = target;
    if (target === document.body) {
      insertPoint = document.querySelector('footer');
      if (!insertPoint) insertPoint = document.body;
    }

    var html = '\
<section id="cm-cta-tool-upgrade" class="cm-section cm-tool-cta">\
  <div class="cm-tool-cta-inner">\
    <h3>' + (isSpanish() ? '¿Te gusta esta herramienta?' : 'Love this tool?') + '</h3>\
    <p>' + (isSpanish()
      ? 'Obtén la app premium de ' + toolName + ' en Google Play. Sin anuncios, sin rastreo, 100% offline.'
      : 'Get the premium ' + toolName + ' app on Google Play. No ads, no tracking, 100% offline.') + '</p>\
    <div class="cm-tool-cta-btns">\
      <a href="' + appUrl + '" class="cm-btn cm-btn-primary" target="_blank">\
        <svg class="cm-play-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>\
        ' + (isSpanish() ? 'COMPRAR EN PLAY STORE' : 'GET IT ON PLAY STORE') + '\
      </a>\
    </div>\
    <p class="cm-tool-price">' + (isSpanish() ? 'Solo ' : 'Just ') + appPrice + ' — ' + (isSpanish() ? 'pago único' : 'one-time payment') + '</p>\
    <p style="margin:.55rem 0 0;font-size:.88rem"><a href="' + (isSpanish()
      ? 'https://pay.hotmart.com/W108855590U?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=tool_bundle_es&utm_content=&src=web' + encodeURIComponent(location.pathname)
      : 'https://pay.hotmart.com/N108147778I?utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=tool_bundle&utm_content=&src=web' + encodeURIComponent(location.pathname)) + '" target="_blank" rel="noopener nofollow" style="color:#ffd700;text-decoration:underline">' +
      (isSpanish() ? '¿Prefieres el método escrito? Biblioteca PDF — US$19.99 →' : 'Prefer the written method? 9-book PDF shelf — US$19.99 →') + '</a></p>\
  </div>\
</section>';

    if (insertPoint === target) {
      appendHtml(target, html);
    } else {
      insertBefore(insertPoint, html);
    }
  }

  var PLAY_SVG = '<svg class="cm-play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>';

  // Appends the funnel step directly after `node`, so the step can be
  // positioned relative to the tool UI (before or after the result) rather
  // than always landing above the footer.
  function insertAfterNode(node, html) {
    if (node && node.parentNode) node.parentNode.insertAdjacentHTML('afterend', html);
    else appendHtml(document.body, html);
  }

  function bookCtaHtml(book, lang) {
    var es = lang === 'es';
    var title = es ? 'El libro que va más allá de la herramienta' : 'The book that goes deeper than the tool';
    var sub = es
      ? book.description
      : (book.descriptionEn || book.description);
    var cta = es ? 'VER EL LIBRO' : 'SEE THE BOOK';
    var buy = es ? 'Comprar en Hotmart' : 'Buy on Hotmart';
    return '\
<section class="cm-funnel-step cm-book-cta" data-funnel-step="book" data-product-id="' + book.id + '">\
  <div class="cm-funnel-inner">\
    <p class="cm-funnel-kicker">' + (es ? 'Libro · Magia del Caos' : 'Book · Chaos Magick') + '</p>\
    <h3>' + title + '</h3>\
    <h3>' + book.name + '</h3>\
    <p>' + (sub || '') + '</p>\
    <div class="cm-funnel-btns">\
      <a class="cm-btn cm-btn-book" href="' + book.page + '">' + cta + '</a>\
      <a class="cm-btn cm-btn-book-alt" href="' + book.checkout + '" target="_blank" rel="noopener">' + buy + '</a>\
    </div>\
    <p class="cm-funnel-price">' + book.price + ' — ' + (es ? 'pago único' : 'one-time payment') + '</p>\
  </div>\
</section>';
  }

  function prePitchHtml(tool, apps, angle, lang) {
    if (!apps.length) return '';
    var es = lang === 'es';
    var head = angle ? angle.head
      : (es ? '¿Quieres esto en tu bolsillo?' : 'Want this in your pocket?');
    var sub = angle ? angle.sub
      : (es ? 'Todo el cálculo, sin conexión y sin anuncios.'
            : 'All of the calculation, offline and ad-free.');
    var buttons = '';
    var prices = [];
    for (var i = 0; i < apps.length; i++) {
      var app = apps[i];
      buttons += '\
      <a class="cm-btn cm-btn-primary cm-funnel-app" href="' + app.url + '" target="_blank" rel="noopener" data-product-id="' + app.id + '">\
        ' + PLAY_SVG + (es ? ' ' + app.name.toUpperCase() : ' ' + app.name) + '\
        <span class="cm-funnel-app-price">' + (app.price || '') + '</span>\
      </a>';
      if (app.price && prices.indexOf(app.price) === -1) prices.push(app.price);
    }
    return '\
<section class="cm-funnel-step cm-funnel-pitch" data-funnel-step="pitch">\
  <div class="cm-funnel-inner">\
    <p class="cm-funnel-kicker">' + (es ? 'Continúa en el móvil' : 'Take it further on mobile') + '</p>\
    <h3>' + head + '</h3>\
    <p>' + sub + '</p>\
    <div class="cm-funnel-btns">' + buttons + '</div>\
    <p class="cm-funnel-note">' + (es ? 'Pago único · Sin anuncios · Funciona sin internet' : 'One-time payment · No ads · Works offline') + (prices.length ? ' · ' + prices.join(' / ') : '') + '</p>\
  </div>\
</section>';
  }

  function relatedHtml(slug, related, catalogue, lang) {
    if (!related.length) return '';
    var es = lang === 'es';
    var cards = '';
    for (var i = 0; i < related.length; i++) {
      var entry = (catalogue.tools || {})[related[i]];
      if (!entry) continue;
      var name = toolDisplayName(related[i], catalogue);
      var angle = funnelAngle(entry, catalogue, lang, { tool: name });
      cards += '\
      <li class="cm-funnel-related-card">\
        <a href="' + related[i] + '.html">' + name + '</a>\
        <span>' + (angle ? angle.sub : (es ? 'Herramienta gratuita' : 'Free tool')) + '</span>\
      </li>';
    }
    if (!cards) return '';
    return '\
<section class="cm-funnel-step cm-funnel-related" data-funnel-step="related">\
  <div class="cm-funnel-inner">\
    <h3>' + (es ? 'Sigue mapando tu práctica' : 'Keep mapping your practice') + '</h3>\
    <p>' + (es ? 'Estas herramientas gratuitas van con el mismo sistema que las apps y los libros.'
                  : 'These free tools share the same system as the apps and books.') + '</p>\
    <ul class="cm-funnel-related-list">' + cards + '</ul>\
  </div>\
</section>';
  }

  function bindFunnelClicks(root) {
    var nodes = (root || document).querySelectorAll('[data-product-id]');
    for (var i = 0; i < nodes.length; i++) {
      (function (node) {
        node.addEventListener('click', function () {
          track('tool_funnel_click', {
            tool_id: toolSlugFromPath(),
            product_type: /book/i.test(node.getAttribute('data-funnel-step') || '') ? 'book' : 'app',
            product_id: node.getAttribute('data-product-id') || '',
            source: 'tool_funnel'
          });
        });
      })(nodes[i]);
    }
  }

  // First real app offered by any OTHER tool in the catalogue. Used only when
  // the current slug has no entry, so a page is never left with zero offers.
  function firstAvailableApp(catalogue, excludeSlug) {
    var tools = (catalogue && catalogue.tools) || {};
    var keys = Object.keys(tools);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] === excludeSlug) continue;
      var entry = tools[keys[i]];
      if (entry.category === 'Seguimiento') continue; // tracking tools have no app by design
      var apps = resolveProducts(entry.apps, catalogue);
      if (apps.length) return apps[0];
    }
    return null;
  }

  // --- Tools index: catalogo completo de apps y libros -------------------
  function indexFunnelHtml(catalogue, lang) {
    var es = lang === 'es';
    var apps = (catalogue.products && catalogue.products.apps) || [];
    var books = (catalogue.products && catalogue.products.books) || [];
    if (!apps.length && !books.length) return '';

    var appCards = '';
    for (var i = 0; i < apps.length; i++) {
      var a = apps[i];
      appCards += '\
      <li class="cm-funnel-related-card cm-funnel-app-card">\
        <a href="' + a.url + '" target="_blank" rel="noopener" data-product-id="' + a.id + '">' + PLAY_SVG + (es ? ' ' + a.name : ' ' + a.name) + '</a>\
        <span>' + (a.price || '') + ' · ' + (es ? 'pago único, sin anuncios' : 'one-time, no ads') + '</span>\
      </li>';
    }

    var bookCards = '';
    for (var j = 0; j < books.length; j++) {
      var b = books[j];
      bookCards += '\
      <li class="cm-funnel-related-card cm-funnel-book-card" data-product-id="' + b.id + '">\
        <a href="' + b.page + '">' + b.name + '</a>\
        <span>' + (b.price || '') + ' · ' + (es ? 'PDF descargable' : 'downloadable PDF') + '</span>\
        <a class="cm-funnel-mini-buy" href="' + b.checkout + '" target="_blank" rel="noopener">' + (es ? 'Comprar' : 'Buy') + '</a>\
      </li>';
    }

    return '\
<section id="cm-funnel-catalog" class="cm-section cm-funnel-step cm-funnel-catalog" data-funnel-step="catalog">\
  <div class="cm-funnel-inner">\
    <p class="cm-funnel-kicker">' + (es ? 'De la pantalla a tu dispositivo' : 'From the screen to your device') + '</p>\
    <h3>' + (es ? 'Estas herramientas gratuitas tienen versión app y libro' : 'These free tools have app and book versions') + '</h3>\
    <p>' + (es ? 'Las ' + apps.length + ' apps funcionan sin conexión, sin anuncios y sin rastreo. Los ' + books.length + ' libros son PDF para leer cuando quieras.'
                  : 'All ' + apps.length + ' apps work offline, ad-free and without tracking. The ' + books.length + ' books are PDFs you can read anywhere.') + '</p>\
    <h3 class="cm-funnel-subhead">' + (es ? 'Apps para Android' : 'Android apps') + '</h4>\
    <ul class="cm-funnel-related-list">' + appCards + '</ul>\
    <h3 class="cm-funnel-subhead">' + (es ? 'Libros en PDF' : 'PDF books') + '</h4>\
    <ul class="cm-funnel-related-list">' + bookCards + '</ul>\
  </div>\
</section>';
  }

  function injectToolsIndexFunnel(catalogue, lang) {
    if (document.getElementById('cm-funnel-catalog')) return;
    var html = indexFunnelHtml(catalogue, lang);
    if (!html) return;
    var host = document.getElementById('atomic-app') ||
               document.querySelector('main') ||
               document.querySelector('.container');
    if (host) {
      host.parentNode.insertAdjacentHTML('afterend', html);
    } else {
      var footer = document.querySelector('footer');
      if (footer) insertBefore(footer, html);
      else appendHtml(document.body, html);
    }
    var section = document.getElementById('cm-funnel-catalog');
    if (section) bindFunnelClicks(section);
    track('tool_funnel_view', {
      source: 'tool_funnel',
      surface: 'tools_index',
      apps: (catalogue.products.apps || []).length,
      books: (catalogue.products.books || []).length
    });
  }

  // Assembles and injects the full funnel once the catalogue is available.
  function initToolFunnel(funnel, catalogue) {
    var slug = toolSlugFromPath();
    if (!funnel || !catalogue) return;
    if (document.getElementById('cm-funnel-root')) return; // already injected

    var lang = funnel.lang === 'en' ? 'en' : 'es';
    // The page's own lang wins when it disagrees, so a mistagged entry in
    // tool-funnels.json cannot put Spanish copy on an English page.
    if (isSpanish()) lang = 'es';
    else if (document.documentElement.lang && /^en/i.test(document.documentElement.lang)) lang = 'en';

    var toolName = toolDisplayName(slug, catalogue);
    var apps = resolveProducts(funnel.apps, catalogue);
    var book = funnel.book ? resolveProducts([funnel.book], catalogue)[0] : null;
    var related = Array.isArray(funnel.related) ? funnel.related.filter(function (r) { return r !== slug; }) : [];
    var angle = funnelAngle(funnel, catalogue, lang, { tool: toolName, book: book ? book.name : '' });

    // Steps are inserted in reverse order after a single host node, so the
    // final DOM order is pitch -> book -> related regardless of insert order.
    // The chain must cover all three generations of tool markup:
    //   Gen1 atomic  -> #atomic-app
    //   Gen2 english -> .container (these pages ship no <main> at all)
    //   fallback     -> body, inserted just above the footer
    var host = document.getElementById('atomic-app') ||
               document.querySelector('.tool-container, #results, .features') ||
               document.querySelector('main') ||
               document.querySelector('.container');
    var useBody = !host;
    if (!host) host = document.body;
    if (!host) return;

    var pitch = prePitchHtml(toolName, apps, angle, lang);
    var bookBlock = book ? bookCtaHtml(book, lang) : '';
    var relatedBlock = relatedHtml(slug, related, catalogue, lang);
    if (!pitch && !bookBlock && !relatedBlock) return;

    // 1. Pre-pitch: "the web tool worked, now go deeper" — placed after the
    //    tool UI (atomic-app / .tool-container) but before the user's result.
    // 2. Book CTA: the second offer, below the pitch.
    // 3. Related tools: pure cross-sell, last so it never outranks the two
    //    paid offers.
    var emit = useBody
      ? function (html) { insertBefore(document.querySelector('footer') || document.body, html); }
      : function (html) { insertAfterNode(host, html); };

    if (relatedBlock) emit(relatedBlock);
    if (bookBlock) emit(bookBlock);
    if (pitch) emit(pitch);

    var steps = document.querySelectorAll('[data-funnel-step]');
    if (steps.length) steps[0].setAttribute('id', 'cm-funnel-root');

    bindFunnelClicks();

    track('tool_funnel_view', {
      tool_id: slug,
      category: funnel.category || '',
      apps: apps.length,
      has_book: !!book,
      related: related.length,
      source: 'tool_funnel'
    });
  }

  // --- Social Share Buttons (X · Pinterest · WhatsApp · Facebook) ---
  // Prefers an existing .share-buttons container (97 blog templates already
  // ship an empty one); otherwise a row is created at the TOP of the article,
  // where share intent is highest. Guarded by window.__cmShareInjected, the
  // same flag app-render.js uses, so only one row can ever exist.
  // El primer <article> de una pagina de catalogo es una ficha de libro, no un
  // articulo: inyectar ahi metia el bloque social dentro de la tarjeta (426px)
  // y desbordaba el ancho en movil. Se exige cuerpo real de articulo.
  function findArticleBody() {
    var named = document.querySelector('article.article, .blog-post');
    if (named) return named;
    var all = document.querySelectorAll('main article');
    for (var i = 0; i < all.length; i++) {
      if (all[i].querySelector('h2') && (all[i].textContent || '').length > 1200) return all[i];
    }
    return null;
  }

  function injectShareButtons() {
    if (window.__cmShareInjected) return;
    if (document.getElementById('cm-social-share')) return;

    var article = findArticleBody();
    if (!article) return;

    var rawUrl = window.location.href;
    var rawTitle = document.title;
    var url = encodeURIComponent(rawUrl);
    var title = encodeURIComponent(rawTitle);
    var description = encodeURIComponent(
      (document.querySelector('meta[name="description"]') || {}).content || rawTitle
    );

    var ICONS = {
      x: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
      pinterest: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M12 0a12 12 0 0 0-4.36 23.17c-.1-.79-.2-2.02.04-2.89.22-.79 1.4-5.69 1.4-5.69s-.36-.72-.36-1.78c0-1.67.97-2.92 2.18-2.92 1.03 0 1.53.77 1.53 1.7 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.18 1.78 2.18 2.14 0 3.78-2.25 3.78-5.5 0-2.88-2.07-4.89-5.02-4.89-3.42 0-5.43 2.56-5.43 5.22 0 1.03.4 2.14.89 2.74a.36.36 0 0 1 .08.34l-.33 1.35c-.05.22-.17.27-.4.16-1.5-.7-2.44-2.88-2.44-4.64 0-3.78 2.74-7.25 7.92-7.25 4.15 0 7.38 2.96 7.38 6.92 0 4.13-2.6 7.45-6.22 7.45-1.21 0-2.35-.63-2.74-1.38l-.75 2.85c-.27 1.04-1 2.35-1.49 3.14A12 12 0 1 0 12 0z"/></svg>',
      whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.99 2.896 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.887 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.335-1.652a12.02 12.02 0 0 0 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411"/></svg>',
      facebook: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 3.925 23.094 9.101 24v-8.437H6.627v-3.49h2.474V9.9c0-3.476 2.06-5.398 5.22-5.398 1.512 0 3.093.271 3.093.271v3.42h-1.743c-1.717 0-2.252 1.072-2.252 2.171v2.607h3.833l-.612 3.49h-3.22V24C20.075 23.094 24 18.1 24 12.073"/></svg>',
      reddit: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.633 4.906 1.544.604-.48 1.354-.76 2.174-.76 1.863 0 3.374 1.51 3.374 3.373a3.36 3.36 0 0 1-1.352 2.695c.064.27.1.558.1.846 0 3.22-3.604 5.834-8.05 5.834-4.444 0-8.05-2.614-8.05-5.834 0-.285.034-.57.094-.838A3.36 3.36 0 0 1 3.754 12c0-1.863 1.51-3.373 3.373-3.373.813 0 1.554.275 2.154.736 1.406-.89 3.033-1.44 4.823-1.516l.949-4.437a.3.3 0 0 1 .186-.222l3.664-1.039a.3.3 0 0 1 .237.028zm-3.609 7.48a.44.44 0 0 0-.462.442c0 .245.2.442.462.442s.462-.197.462-.442a.44.44 0 0 0-.462-.442zm5.022.008a.44.44 0 0 0-.462.443c0 .244.2.441.462.441s.462-.197.462-.441a.44.44 0 0 0-.462-.443zm-5.022 1.537c-.521 0-.867.604-.867 1.359 0 .754.346 1.358.867 1.358s.867-.604.867-1.358c0-.755-.346-1.359-.867-1.359zm5.022.008c-.521 0-.867.604-.867 1.359 0 .754.346 1.358.867 1.358s.867-.604.867-1.358c0-.755-.346-1.359-.867-1.359zm-3.552 3.047a2.12 2.12 0 0 0-.604.096c-.558.2-1.008.667-1.216 1.254a3.1 3.1 0 0 0 3.623-.003 2.17 2.17 0 0 0-1.803-1.347z"/></svg>',
      telegram: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
      tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M16.5 3c.4 2.1 1.8 3.6 3.9 3.9v3.1c-1.5 0-2.9-.5-3.9-1.3v6.1c0 3.4-2.8 6.2-6.2 6.2S4.1 18.2 4.1 14.8s2.8-6.2 6.2-6.2c.4 0 .8 0 1.2.1v3.2c-.4-.1-.8-.2-1.2-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V3h3.2z"/></svg>',
      linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.12 1.43-2.12 2.9V21H9z"/></svg>',
      email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
      link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
    };

    // Share targets. Instagram and TikTok have no public web share intent;
    // they copy the link and open the platform so the visitor can paste it.
    var NETS = [
      { key: 'x', label: 'X', cls: 'cm-social-x', href: 'https://twitter.com/intent/tweet?text=' + title + '&url=' + url },
      { key: 'facebook', label: 'Facebook', cls: 'cm-social-fb', href: 'https://www.facebook.com/sharer/sharer.php?u=' + url },
      { key: 'telegram', label: 'Telegram', cls: 'cm-social-tg', href: 'https://t.me/share/url?url=' + url + '&text=' + title },
      { key: 'whatsapp', label: 'WhatsApp', cls: 'cm-social-wa', href: 'https://wa.me/?text=' + encodeURIComponent(rawTitle + ' ' + rawUrl) },
      { key: 'instagram', label: 'Instagram', cls: 'cm-social-ig', action: 'instagram' },
      { key: 'tiktok', label: 'TikTok', cls: 'cm-social-tt', action: 'tiktok' },
      { key: 'reddit', label: 'Reddit', cls: 'cm-social-rd', href: 'https://www.reddit.com/submit?url=' + url + '&title=' + title },
      { key: 'pinterest', label: 'Pinterest', cls: 'cm-social-pin', href: 'https://pinterest.com/pin/create/button/?url=' + url + '&description=' + description },
      { key: 'linkedin', label: 'LinkedIn', cls: 'cm-social-li', href: 'https://www.linkedin.com/sharing/share-offsite/?url=' + url },
      { key: 'email', label: 'Email', cls: 'cm-social-mail', href: 'mailto:?subject=' + title + '&body=' + encodeURIComponent(rawTitle + ' — ' + rawUrl) },
      { key: 'copy', label: isSpanish() ? 'Copiar enlace' : 'Copy link', cls: 'cm-social-copy', action: 'copy' }
    ];
    function netHtml(n) {
      var label = (n.action === 'instagram' || n.action === 'tiktok') ? 'Share on ' + n.label + ' (copies link & opens ' + n.label + ')' : n.label;
      if (n.action) {
        return '<button type="button" data-cm-share="' + n.key + '" class="cm-social-btn ' + n.cls + '" aria-label="' + label + '" title="' + label + '">' + ICONS[n.key] + '<span>' + n.label + '</span></button>';
      }
      return '<a href="' + n.href + '" target="_blank" rel="noopener" data-cm-share="' + n.key + '" class="cm-social-btn ' + n.cls + '" aria-label="' + label + '" title="' + label + '">' + ICONS[n.key] + '<span>' + n.label + '</span></a>';
    }
    var buttons = NETS.map(netHtml).join('');

    var label = isSpanish() ? 'Comparte este art\u00EDculo:' : 'Share this article:';

    /* Reuse the container the blog templates already render.
     * 85 of the 225 article templates ship a .share-buttons div that is
     * ALREADY populated with plain <a> links (Twitter/Facebook/Reddit/
     * Pinterest). Appending a second row there would duplicate the widget,
     * so instead we upgrade what is there — wire the existing anchors to the
     * 600x500 popup + GA4 tracking — and only add the networks that are
     * genuinely missing. */
    var host = document.querySelector('.share-buttons');
    if (host) {
      window.__cmShareInjected = true;
      host.id = host.id || 'cm-social-share';

      var existing = host.querySelectorAll('a[href]');
      if (existing.length) {
        // Upgrade in place.
        Array.prototype.forEach.call(existing, function (a) {
          if (a.hasAttribute('data-cm-share')) return;
          var h = a.getAttribute('href') || '';
          var key = /twitter\.com|\/\/x\.com/.test(h) ? 'x'
                  : /pinterest\./.test(h) ? 'pinterest'
                  : /wa\.me|whatsapp/.test(h) ? 'whatsapp'
                  : /facebook\.com/.test(h) ? 'facebook'
                  : /reddit\.com/.test(h) ? 'reddit'
                  : /t\.me|telegram/.test(h) ? 'telegram'
                  : /instagram\.com/.test(h) ? 'instagram'
                  : /tiktok\.com/.test(h) ? 'tiktok'
                  : /linkedin\.com/.test(h) ? 'linkedin'
                  : /^mailto:/.test(h) ? 'email'
                  : 'link';
          a.setAttribute('data-cm-share', key);
          a.classList.add('share-btn');
          if (!a.querySelector('svg')) a.insertAdjacentHTML('afterbegin', ICONS[key] || ICONS.link);
          if (!a.getAttribute('aria-label')) a.setAttribute('aria-label', a.getAttribute('title') || ('Share on ' + key));
          if (!a.getAttribute('title')) a.setAttribute('title', a.getAttribute('aria-label'));
        });

        // Add any missing network, including Instagram, TikTok, LinkedIn, email and copy link.
        var present = {};
        Array.prototype.forEach.call(host.querySelectorAll('[data-cm-share]'), function (a) {
          present[a.getAttribute('data-cm-share')] = true;
        });
        var missing = NETS.filter(function (n) { return !present[n.key]; });
        if (missing.length) {
          host.insertAdjacentHTML('beforeend', missing.map(netHtml).join(''));
        }
      } else {
        // Empty container — fill it.
        host.insertAdjacentHTML('beforeend',
          '<span class="cm-social-label">' + label + '</span>' +
          '<div class="cm-social-buttons">' + buttons + '</div>');
      }

      bindShareClicks(host);
      return;
    }

    window.__cmShareInjected = true;
    var html = '\
<section id="cm-social-share" class="cm-section cm-social-section">\
  <div class="cm-social-inner">\
    <span class="cm-social-label">' + label + '</span>\
    <div class="cm-social-buttons">' + buttons + '</div>\
  </div>\
</section>';

    // Top of the article — highest share intent.
    var heading = article.querySelector('h1');
    if (heading) {
      insertAfter(heading, html);
    } else {
      article.insertAdjacentHTML('afterbegin', html);
    }
    bindShareClicks(document.getElementById('cm-social-share'));
  }

  // Opens the network in a 600x500 popup instead of a new tab, and reports
  // a GA4 `share` event.
  function bindShareClicks(scope) {
    if (!scope) return;
    scope.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-cm-share]');
      if (!a) return;
      var key = a.getAttribute('data-cm-share');
      var shareUrl = window.location.href;
      if (key === 'copy' || key === 'instagram' || key === 'tiktok') {
        e.preventDefault();
        var done = function () {};
        try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(done, done); } catch (err) {}
        if (key === 'instagram' || key === 'tiktok') {
          window.open(key === 'instagram' ? 'https://www.instagram.com/' : 'https://www.tiktok.com/', 'cm_share_win', 'width=600,height=500,noopener,scrollbars=yes,resizable=yes');
        } else {
          a.setAttribute('title', 'Link copied'); a.setAttribute('aria-label', 'Link copied');
        }
        track('share', { method: key, content_type: getPageType(), item_id: location.pathname });
        return;
      }
      if (key === 'email') {
        track('share', { method: key, content_type: getPageType(), item_id: location.pathname });
        return; // let mailto proceed
      }
      e.preventDefault();
      window.open(a.href, 'cm_share_win', 'width=600,height=500,noopener,scrollbars=yes,resizable=yes');
      track('share', {
        method: key,
        content_type: getPageType(),
        item_id: location.pathname
      });
    });
  }

  function injectTestimonials() {
    if (document.getElementById('cm-testimonials')) return;

    var article = findArticleBody();
    if (!article) return;

    // Aggregate stats from our Play Store presence
    var html = '\
<section id="cm-testimonials" class="cm-section cm-testimonials-section">\
  <h3 class="cm-testimonials-heading">' + (isSpanish() ? 'Lo Que Dicen Nuestros Usuarios' : 'What Our Users Say') + '</h3>\
  <div class="cm-testimonials-stats">\
    <div class="cm-tstat">\
      <span class="cm-tstat-num">5.0</span>\
      <span class="cm-tstat-label">' + (isSpanish() ? 'Estrellas' : 'Stars') + '</span>\
      <div class="cm-tstat-stars">\
        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>\
      </div>\
    </div>\
    <div class="cm-tstat-sep"></div>\
    <div class="cm-tstat">\
      <span class="cm-tstat-num">24</span>\
      <span class="cm-tstat-label">' + (isSpanish() ? 'Rese\u00F1as' : 'Reviews') + '</span>\
      <span class="cm-tstat-sub">' + (isSpanish() ? 'Valoraciones en Sigil Maker' : 'Ratings on Sigil Maker') + '</span>\
    </div>\
    <div class="cm-tstat-sep"></div>\
    <div class="cm-tstat">\
      <span class="cm-tstat-num">12</span>\
      <span class="cm-tstat-label">' + (isSpanish() ? 'Apps' : 'Apps') + '</span>\
      <span class="cm-tstat-sub">' + (isSpanish() ? 'Premium sin publicidad' : 'Premium Ad-Free') + '</span>\
    </div>\
  </div>\
  <div class="cm-guarantee-badge" style="background:#151515;border:1px solid #c9a84c;border-radius:8px;padding:16px 20px;text-align:center;margin-top:16px">\
    <span style="color:#c9a84c;font-weight:600;font-size:1.05em">🛡️ ' + (isSpanish() ? 'Garant\u00EDa de Reembolso de 7 D\u00EDas' : '7-Day Money-Back Guarantee') + '</span>\
    <p style="color:#bbb;margin:6px 0 0;font-size:0.9em">' + (isSpanish() ? 'Si no quedas satisfecho, te devolvemos tu dinero. Sin preguntas. Compra con confianza.' : 'Not satisfied? Get a full refund. No questions asked. Buy with confidence.') + '</p>\
  </div>\
  <div class="cm-testimonials-cta" style="margin-top:12px">\
    <a href="https://play.google.com/store/apps/dev?id=5224914033326414083" class="cm-collection-btn" target="_blank" rel="noopener">' + (isSpanish() ? 'Ver las 12 apps en Google Play' : 'See all 12 apps on Google Play') + '</a>\
  </div>\
</section>';

    insertBefore(document.querySelector('footer'), html);
  }

  // --- Community CTA (Discord + Telegram) ---
  function injectCommunityCTA() {
    if (document.getElementById('cm-community-cta')) return;

    var html = '\
<section id="cm-community-cta" class="cm-section cm-community-section">\
  <div class="cm-community-inner">\
    <h3 class="cm-community-heading">' + (isSpanish() ? '\u00DAnete a la Comunidad' : 'Join the Community') + '</h3>\
    <p class="cm-community-desc">' + (isSpanish() ? 'Conecta con otros practicantes de magia del caos, comparte experiencias y recibe contenido exclusivo.' : 'Connect with fellow chaos magick practitioners, share experiences, and get exclusive content.') + '</p>\
    <div class="cm-community-buttons">\
      <a href="https://t.me/cha0smagicklabs" target="_blank" rel="noopener" class="cm-community-btn cm-community-telegram" aria-label="Join Telegram">\
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>\
        <span>Telegram</span>\
      </a>\
      <a href="https://t.me/+krfQJgro4hBkNTE5" target="_blank" rel="noopener" class="cm-community-btn cm-community-telegram-group" aria-label="Join Telegram Group">\
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>\
        <span>' + (isSpanish() ? 'Grupo' : 'Group') + '</span>\
      </a>\
      <a href="https://discord.gg/PSfn26xqgD" target="_blank" rel="noopener" class="cm-community-btn cm-community-discord" aria-label="Join Discord">\
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.1776-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg>\
        <span>Discord</span>\
      </a>\
      <a href="https://www.linkedin.com/company/147137987/" target="_blank" rel="noopener" class="cm-community-btn cm-community-linkedin" aria-label="Follow Cha0smagick Labs on LinkedIn">\
        <span>LinkedIn</span>\
      </a>\
      <a href="https://www.facebook.com/profile.php?id=61597691367903" target="_blank" rel="noopener" class="cm-community-btn cm-community-facebook" aria-label="Follow Cha0smagick Labs on Facebook">\
        <span>Facebook</span>\
      </a>\
    </div>\
  </div>\
</section>';

    insertBefore(document.querySelector('footer'), html);
  }

  function injectRelatedApps() {
    if (document.getElementById('cm-related-apps')) return;

    var target = document.querySelector('footer');
    if (!target) {
      target = document.querySelector('.blog-post, article');
    }
    if (!target) return;

    var apps = getAppsData();
    if (!apps) return;

    var related = [];
    appsList.forEach(function(id) {
      var app = apps.find(function(a) { return a.id === id; });
      if (app) related.push(app);
    });

    if (related.length === 0) {
      // Fallback: show 3 random apps
      related = getRandomItems(apps, 3);
    }

    if (related.length === 0) return;

    var itemsHtml = related.map(function(app) {
      var price = app.price ? app.price.replace(/\sUSD.*$/, '').replace(/\(.*?\)/, '').trim() : '$4.99';
      var imgSrc = app.image ? app.image.replace(/\.webp$/i, '.png') : '';
      return '\
<div class="cm-app-card">\
  <a href="/apps/' + app.id + '.html" class="cm-app-card-link">\
    <div class="cm-app-card-img-wrap">\
      <img src="' + imgSrc + '" alt="' + app.name + '" loading="lazy" width="80" height="80">\
    </div>\
    <div class="cm-app-card-body">\
      <h3>' + app.name + '</h3>\
      <p>' + app.shortDescription + '</p>\
      <span class="cm-app-price">' + price + '</span>\
    </div>\
  </a>\
</div>';
    }).join('');

    var heading = isSpanish() ? 'Apps Relacionadas' : 'You Might Also Like';

    var html = '\
<section id="cm-related-apps" class="cm-section cm-related-section">\
  <h3 class="cm-related-heading">' + heading + '</h3>\
  <div class="cm-related-grid">' + itemsHtml + '</div>\
</section>';

    insertBefore(target, html);
  }

  /* ============================================================
   * EMAIL CAPTURE POPUP + EXIT INTENT
   * ------------------------------------------------------------
   * Triggers (whichever fires first):
   *   (a) 30s dwell  OR  50% scroll depth
   *   (b) exit-intent — pointer leaves through the top of the viewport
   *       (desktop only; mobile has no equivalent gesture)
   * Shown at most once per session (sessionStorage) and never again once
   * the visitor subscribes or dismisses it.
   * ============================================================ */

  var SESSION_KEY = 'cm_popup_shown_v1';
  var COOLDOWN_KEY = 'cm_popup_last_v1';

  function popupAlreadySeen() {
    try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) { return false; }
  }

  function markPopupSeen() {
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}
  }

  function popupInCooldown() {
    try {
      var last = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0', 10);
      if (!last) return false;
      return (Date.now() - last) < (CONFIG.popupCooldownDays || 7) * 86400000;
    } catch (e) { return false; }
  }

  function markPopupShownAt() {
    try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch (e) {}
  }

  function isDesktop() {
    return window.matchMedia ? window.matchMedia('(min-width: 1024px)').matches
                             : window.innerWidth >= 1024;
  }

  function buildPopup() {
    // index.html ships an empty #exit-intent-popup placeholder; reuse it when
    // present, otherwise create our own host element.
    var host = document.getElementById('exit-intent-popup');
    if (!host) {
      host = document.createElement('div');
      host.id = 'exit-intent-popup';
      document.body.appendChild(host);
    }

    var lang = isSpanish();
    var formSlug = lang ? CONFIG.mlFormES : CONFIG.mlFormEN;
    var pdfUrl = lang ? CONFIG.leadMagnetES : CONFIG.leadMagnetEN;

    host.setAttribute('aria-hidden', 'true');
    host.innerHTML = '\
<div id="cm-email-popup" class="cm-popup-overlay" role="dialog" aria-modal="true" aria-labelledby="cm-popup-title">\
  <div class="cm-popup-box">\
    <button type="button" class="cm-popup-close" aria-label="' + (lang ? 'Cerrar' : 'Close') + '">&times;</button>\
    <h3 id="cm-popup-title" class="cm-popup-title">' +
      (lang ? '\u00A1Espera! Ll\u00E9vate la Gu\u00EDa Gratis' : 'Wait — Grab the Free Guide') + '</h3>\
    <p class="cm-popup-text">' +
      (lang
        ? 'Gu\u00EDa R\u00E1pida de Magia del Caos: 10 p\u00E1ginas sobre sigilos, gnosis y servidores. Deja tu email y te la env\u00EDo al instante.'
        : 'Chaos Magick Quickstart: a 10-page PDF on sigils, gnosis states & servitors. Drop your email and I\'ll send it right away.') + '</p>\
    ' + nativeLeadFormHtml(lang, 'popup') + '\
    <p class="cm-popup-privacy">' +
      (lang ? 'Te llega al correo al instante. Sin spam, cancela cuando quieras.'
            : 'It lands in your inbox instantly. No spam, unsubscribe anytime.') + '</p>\
  </div>\
</div>';

    var overlay = host.querySelector('#cm-email-popup');
    var closeBtn = host.querySelector('.cm-popup-close');

    function close(reason) {
      host.style.display = 'none';
      host.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      track('popup_close', { reason: reason || 'button', page: location.pathname });
    }

    closeBtn.addEventListener('click', function () { close('button'); });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close('overlay');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && host.style.display === 'block') close('escape');
    });

    return host;
  }

  // ¿La seccion de comentarios esta dentro de la ventana?
  // Un modal encima de la caja de comentarios tapa justo lo que el lector
  // venia a ver: su feedback y el de otros lectores.
  function commentsInView() {
    var el = document.getElementById('comments');
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (!r || !r.height) return false;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return r.top < vh * 0.9 && r.bottom > 0;
  }

  function showPopup(trigger) {
    if (popupAlreadySeen()) return;

    // No interrumpir la lectura de comentarios. Se comprueba ANTES de
    // markPopupSeen() a proposito: si el lector esta en la seccion de
    // feedback ahora, el popup se difiere (puede dispararse al seguir
    // leyendo) en vez de gastarse la unica oportunidad de la sesion.
    if (commentsInView()) return;

    markPopupSeen();
    markPopupShownAt();

    // Build on first show; reuse the same host on any later call.
    var host = document.getElementById('cm-email-popup')
      ? document.getElementById('exit-intent-popup')
      : buildPopup();
    if (!host) return;

    host.style.display = 'block';
    host.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    track('popup_view', { trigger: trigger, page: location.pathname, page_type: getPageType() });
  }

  function initEmailPopup() {
    if (window.__cmPopupBound) return;
    var pageType = getPageType();
    if (CONFIG.popupPages.indexOf(pageType) === -1) return; // home/blog/tools only
    if (popupAlreadySeen() || popupInCooldown()) return;
    window.__cmPopupBound = true;

    // Sales surfaces (/apps/): the page is the offer. Only a real exit intent
    // (desktop pointer leaving through the top) opens the popup; dwell and
    // scroll never interrupt someone reading a price or the Buy button.
    var isSalesSurface = (pageType === 'apps');

    var fired = false;
    function fire(trigger) {
      if (fired) return;
      fired = true;
      showPopup(trigger);
    }

    // (a1) dwell timer — never on the homepage (the hero *is* the offer) nor
    // on sales surfaces.
    var timer = null;
    if (pageType !== 'homepage' && !isSalesSurface) {
      timer = setTimeout(function () { fire('timer_30s'); }, CONFIG.popupDelayMs);
    }

    // (a2) scroll depth
    function onScroll() {
      var doc = document.documentElement;
      var scrollable = (doc.scrollHeight - window.innerHeight);
      if (scrollable <= 0) return;
      var pct = (window.scrollY / scrollable) * 100;
      if (pct >= CONFIG.popupScrollPct) {
        window.removeEventListener('scroll', onScroll);
        fire('scroll_60pct');
      }
    }
    if (!isSalesSurface) window.addEventListener('scroll', onScroll, { passive: true });

    // (b) exit intent — desktop only
    if (isDesktop()) {
      document.addEventListener('mouseout', function (e) {
        if (fired) return;
        if (e.relatedTarget || e.toElement) return;   // still inside the page
        if (e.clientY > 10) return;                   // must exit via the top
        fire('exit_intent');
      });
    }

    // Stop the timer once the popup has been shown by another trigger.
    var stopper = setInterval(function () {
      if (fired) { clearTimeout(timer); clearInterval(stopper); }
    }, 1000);
  }

  /* ============================================================
   * ROUTER - Run appropriate injections per page type
   * ============================================================ */

  function run() {
    var pageType = getPageType();

    // /apps/ product pages fall through to 'other' (getPageType has no case
    // for them), but they are sales surfaces: give them the cross-sell
    // funnel and stop before the admin/payment guard.
    if (/\/apps\//.test(window.location.pathname)) {
      initProductFunnel('app');
      return;
    }

    // Never run on admin/payment pages
    if (pageType === 'other') return;

    switch (pageType) {

      case 'blog': {
        // 1. Social share buttons at top of article
        injectShareButtons();

        // 2. Testimonials section
        injectTestimonials();

        // 3. Community CTA (Telegram + Discord)
        injectCommunityCTA();

        // 3. Lead magnet email form at article bottom (before footer)
        var articleEl = document.querySelector('article.article');
        if (!articleEl) {
          articleEl = document.querySelector('.blog-post');
        }
        if (articleEl) {
          injectLeadMagnet('article.article, .blog-post');
        }

        // 4. Collection CTA after lead magnet
        // (will be injected after the lead section loads)
        // We schedule this after a short delay to ensure lead section is in DOM
        setTimeout(function() {
          var leadSection = document.getElementById('cm-cta-lead-magnet');
          if (leadSection) {
            injectCollectionCTA('#cm-cta-lead-magnet');
          } else {
            // fallback: inject before footer
            var footer = document.querySelector('footer');
            if (footer) injectCollectionCTA('footer', 'before');
          }
        }, 100);

        break;
      }

      case 'tools': {
        // Check if it's tool index or a specific tool page
        var isToolPage = !window.location.pathname.endsWith('/tools/') &&
                         !window.location.pathname.endsWith('/tools/index.html');

        if (isToolPage) {
          var slug = toolSlugFromPath();
          var started = false;

          // The catalogue is a runtime fetch, so the router cannot resolve the
          // funnel synchronously. whenFunnelReady() collapses both cases: it
          // calls back immediately if the catalogue is already cached (a second
          // conversion.js consumer) and otherwise once the JSON lands.
          whenFunnelReady(function (catalogue) {
            // Guard against a second init for the same page — a late-arriving
            // catalogue plus a cached call would otherwise inject twice.
            if (started) return;
            started = true;

            var funnel = getFunnel(slug);
            if (funnel) {
              initToolFunnel(funnel, catalogue);
              return;
            }

            // Slug missing from tool-funnels.json (new tool, typo, or an
            // orphan page). Rather than showing nothing, surface one real app
            // from the catalogue and log so the entry gets added.
            if (window.console && console.warn) {
              console.warn('[cm-funnel] slug sin entrada en tool-funnels.json:', slug);
            }
            var fallback = firstAvailableApp(catalogue, slug);
            if (fallback) {
              injectToolUpgradeCTA(fallback.name, fallback.url, fallback.price);
            }
          });
        } else {
          // Tools index page - catalogo de apps/libros + lead magnet al final
          whenFunnelReady(function (catalogue) {
            injectToolsIndexFunnel(catalogue, isSpanish() ? 'es' : 'en');
          });
          var toolsFooter = document.querySelector('footer');
          if (toolsFooter) {
            injectLeadMagnet('footer', 'before');
          }
        }
        // Also inject lead magnet on tool pages
        if (isToolPage) {
          var toolContent = document.querySelector('.tool-container, .blog-post, article, main');
          if (toolContent) {
            injectLeadMagnet('footer', 'before');
          }
        }
        break;
      }

      case 'app-details': {
        // Share row on product pages too (guarded — app-render.js may own it)
        injectShareButtons();

        // Wait for app-render to finish rendering
        var checkRender = setInterval(function() {
          var detailInfo = document.getElementById('app-detailed-info');
          var alsoLike = document.querySelector('.also-like-grid');
          if (detailInfo || alsoLike) {
            clearInterval(checkRender);

            // Inject lead magnet after app details but before "You May Also Like"
            if (detailInfo) {
              injectLeadMagnet('#app-detailed-info');
            }

            // Inject collection CTA after lead magnet
            setTimeout(function() {
              var leadSection = document.getElementById('cm-cta-lead-magnet');
              if (leadSection) {
                injectCollectionCTA('#cm-cta-lead-magnet');
              } else if (detailInfo) {
                injectCollectionCTA('#app-detailed-info');
              }
            }, 200);
          }
        }, 300);

        // Timeout after 10 seconds
        setTimeout(function() { clearInterval(checkRender); }, 10000);

        // Also fix noindex tag on app-details (should be indexable)
        var metaRobots = document.querySelector('meta[name="robots"]');
        if (metaRobots && metaRobots.getAttribute('content') === 'noindex, follow') {
          metaRobots.setAttribute('content', 'index, follow');
        }
        break;
      }

      case 'books': {
        // Share row on book sales pages
        injectShareButtons();

        // Cross-sell funnel: related apps + rest of the collection + bundle
        initProductFunnel('book');

        // Book pages - inject lead magnet + collection CTA
        var bookFooter = document.querySelector('footer');
        var bookContent = document.querySelector('.blog-post, article, main');
        if (bookContent) {
          injectLeadMagnet('footer', 'before');
          setTimeout(function() {
            var leadSection = document.getElementById('cm-cta-lead-magnet');
            if (leadSection) {
              injectCollectionCTA('#cm-cta-lead-magnet');
            } else if (bookContent) {
              injectCollectionCTA('footer', 'before');
            }
          }, 100);
        }
        break;
      }

      case 'homepage': {
        // Homepage already has email form in hero
        // Add collection value section below apps (if not already there)
        break;
      }

      default: {
        // Generic: inject on any unrecognized page with article-like content
        var genericArticle = document.querySelector('.blog-post, article');
        if (genericArticle) {
          injectLeadMagnet('footer', 'before');
        }
        break;
      }
    }
  }

  /* ============================================================
   * CSS STYLES (injected once)
   * ============================================================ */

  function injectStyles() {
    if (document.getElementById('cm-styles')) return;

    var css = '\
<style id="cm-styles">\
.cm-section {\
  max-width: 800px;\
  margin: 2rem auto;\
  padding: 0 1rem;\
}\
\
/* Lead Magnet Section */\
.cm-lead-section {\
  background: linear-gradient(135deg, #0a0a0a 0%, #111 100%);\
  border: 1px solid #c0a060;\
  border-radius: 12px;\
  padding: 2rem;\
  margin: 2.5rem auto;\
  text-align: center;\
}\
.cm-lead-headline {\
  color: #ffd700;\
  font-size: 1.4rem;\
  font-weight: 200;\
  letter-spacing: 2px;\
  text-transform: uppercase;\
  margin-bottom: 0.8rem;\
}\
.cm-lead-subtext {\
  color: #ccc;\
  font-size: 0.95rem;\
  line-height: 1.6;\
  margin-bottom: 1.2rem;\
}\
.cm-lead-privacy {\
  color: #666;\
  font-size: 0.75rem;\
  margin-top: 0.8rem;\
}\
.cm-native-form {\
  display: flex;\
  flex-wrap: wrap;\
  gap: 8px;\
  justify-content: center;\
  align-items: center;\
  margin: 0.2rem auto 0.4rem;\
  max-width: 460px;\
}\
.cm-native-input {\
  flex: 1 1 200px;\
  min-width: 0;\
  padding: 0.75rem 0.9rem;\
  border-radius: 6px;\
  border: 1px solid #5a4b2a;\
  background: #0a0a0a;\
  color: #f2ecdd;\
  font-size: 0.95rem;\
}\
.cm-native-btn {\
  flex: 0 0 auto;\
  padding: 0.75rem 1.1rem;\
  border: 0;\
  border-radius: 6px;\
  background: linear-gradient(135deg, #c0a060 0%, #a8843c 100%);\
  color: #0a0a0a;\
  font-weight: 700;\
  cursor: pointer;\
}\
.cm-native-ok {\
  color: #e7d9b0;\
  font-size: 0.92rem;\
  line-height: 1.5;\
  margin: 0.4rem 0;\
}\
.cm-native-ok a { color: #ffd700; }\
\
/* Tool sales funnel: pitch -> book -> related */\
.cm-funnel-step {\
  border: 1px solid #2a2a2a;\
  border-radius: 14px;\
  margin: 2rem auto;\
  max-width: 920px;\
  padding: clamp(1.1rem, 3vw, 2rem);\
}\
.cm-funnel-inner {\
  text-align: center;\
}\
.cm-funnel-kicker {\
  color: #d6ad55;\
  font-size: 0.72rem;\
  font-weight: 700;\
  letter-spacing: 2px;\
  margin: 0 0 0.6rem;\
  text-transform: uppercase;\
}\
.cm-funnel-step h3 {\
  color: #f5f1e8;\
  font-size: 1.35rem;\
  line-height: 1.25;\
  margin: 0 0 0.6rem;\
}\
.cm-funnel-step p {\
  color: #b4aa98;\
  font-size: 0.95rem;\
  line-height: 1.6;\
  margin: 0 auto 1.1rem;\
  max-width: 56ch;\
}\
.cm-funnel-btns {\
  display: flex;\
  flex-wrap: wrap;\
  gap: 0.7rem;\
  justify-content: center;\
}\
.cm-funnel-note, .cm-funnel-price {\
  color: #8a8272 !important;\
  font-size: 0.8rem !important;\
  margin: 0.9rem 0 0 !important;\
}\
.cm-play-icon {\
  height: 1.1em;\
  margin-right: 0.45em;\
  vertical-align: -0.18em;\
  width: 1.1em;\
}\
.cm-funnel-pitch {\
  background: linear-gradient(180deg, #14120c 0%, #0e0e0e 100%);\
  border-color: #3b2d18;\
}\
.cm-funnel-app {\
  align-items: center;\
  display: inline-flex;\
}\
.cm-funnel-app-price {\
  border-left: 1px solid currentColor;\
  font-size: .82em;\
  font-weight: 700;\
  margin-left: .55rem;\
  opacity: .85;\
  padding-left: .55rem;\
}\
.cm-funnel-catalog {\
  background: linear-gradient(160deg, #14120c 0%, #0e0e0e 70%);\
  border-color: #4a3a1c;\
}\
.cm-funnel-subhead {\
  color: #d6ad55;\
  font-size: .8rem;\
  letter-spacing: 2px;\
  margin: 1.8rem 0 .7rem;\
  text-transform: uppercase;\
}\
.cm-funnel-app-card a {\
  align-items: center;\
  display: flex;\
}\
.cm-funnel-book-card {\
  background: #100f0c;\
  border: 1px solid #33290f;\
  border-radius: 10px;\
  padding: .8rem;\
}\
.cm-funnel-mini-buy {\
  color: #c0a060;\
  display: inline-block;\
  font-size: .78rem;\
  font-weight: 700;\
  margin-top: .45rem;\
  text-transform: uppercase;\
}\
.cm-funnel-mini-buy:hover {\
  color: #ffd700;\
}\
.cm-book-cta {\
  background: #100f0c;\
  border-color: #4a3a1c;\
}\
.cm-book-cta h4 {\
  color: #ffd700;\
  font-size: 1.1rem;\
  margin: 0 0 0.7rem;\
}\
.cm-btn-book {\
  background: #ffd700;\
  border: 2px solid #ffd700;\
  border-radius: 8px;\
  color: #17120a;\
  font-weight: 800;\
  padding: 0.7rem 1.1rem;\
}\
.cm-btn-book-alt {\
  background: transparent;\
  border: 2px solid #c0a060;\
  border-radius: 8px;\
  color: #c0a060;\
  font-weight: 700;\
  padding: 0.7rem 1.1rem;\
}\
.cm-funnel-related {\
  background: #0d0d0d;\
}\
.cm-funnel-related-list {\
  display: grid;\
  gap: 0.7rem;\
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\
  list-style: none;\
  margin: 0;\
  padding: 0;\
}\
.cm-funnel-related-card a {\
  color: #d6ad55;\
  display: block;\
  font-weight: 700;\
  margin-bottom: 0.25rem;\
  text-decoration: none;\
}\
.cm-funnel-related-card a:hover {\
  text-decoration: underline;\
}\
.cm-funnel-related-card span {\
  color: #8a8272;\
  display: block;\
  font-size: 0.82rem;\
  line-height: 1.5;\
}\
\
/* Collection Section */\
.cm-collection-section {\
  background: #0a0a0a;\
  border: 1px solid #333;\
  border-radius: 12px;\
  padding: 2rem;\
  text-align: center;\
}\
.cm-collection-headline {\
  color: #c0a060;\
  font-size: 1.3rem;\
  font-weight: 200;\
  letter-spacing: 2px;\
  text-transform: uppercase;\
  margin-bottom: 0.8rem;\
}\
.cm-collection-text {\
  color: #a0a0a0;\
  font-size: 0.95rem;\
  line-height: 1.6;\
  max-width: 600px;\
  margin: 0 auto 1.5rem;\
}\
.cm-collection-stats {\
  display: flex;\
  justify-content: center;\
  gap: 2rem;\
  margin-bottom: 1.5rem;\
  flex-wrap: wrap;\
}\
.cm-stat {\
  text-align: center;\
}\
.cm-stat-num {\
  display: block;\
  font-size: 1.8rem;\
  font-weight: 700;\
  color: #c0a060;\
  font-family: "JetBrains Mono", Consolas, monospace;\
}\
.cm-stat-label {\
  display: block;\
  font-size: 0.75rem;\
  color: #888;\
  text-transform: uppercase;\
  letter-spacing: 1px;\
}\
.cm-collection-btn {\
  display: inline-block;\
  padding: 0.8rem 2rem;\
  background: #c0a060;\
  color: #000 !important;\
  text-decoration: none;\
  border-radius: 6px;\
  font-weight: 700;\
  font-size: 0.9rem;\
  transition: background 0.3s;\
}\
.cm-collection-btn:hover {\
  background: #ffd700;\
}\
\
/* Tool Upgrade CTA */\
.cm-tool-cta {\
  background: linear-gradient(135deg, #0a0a0a 0%, #111 100%);\
  border: 1px solid #c0a060;\
  border-radius: 12px;\
  padding: 2rem;\
  margin: 2rem auto;\
  text-align: center;\
}\
.cm-tool-cta h3 {\
  color: #ffd700;\
  font-size: 1.3rem;\
  font-weight: 200;\
  letter-spacing: 2px;\
  text-transform: uppercase;\
  margin-bottom: 0.8rem;\
}\
.cm-tool-cta p {\
  color: #ccc;\
  font-size: 0.95rem;\
  margin-bottom: 1.2rem;\
}\
.cm-tool-cta-btns {\
  margin-bottom: 0.5rem;\
}\
.cm-btn {\
  display: inline-flex;\
  align-items: center;\
  gap: 0.5rem;\
  padding: 0.8rem 1.8rem;\
  border-radius: 6px;\
  text-decoration: none;\
  font-weight: 700;\
  font-size: 0.85rem;\
  transition: all 0.3s;\
}\
.cm-btn-primary {\
  background: #c0a060;\
  color: #000 !important;\
}\
.cm-btn-primary:hover {\
  background: #ffd700;\
}\
.cm-play-icon {\
  width: 20px;\
  height: 20px;\
}\
.cm-tool-price {\
  color: #888;\
  font-size: 0.85rem;\
  font-style: italic;\
}\
\
/* Related Apps */\
.cm-related-section {\
  margin: 3rem auto;\
}\
.cm-related-heading {\
  color: #c0a060;\
  font-size: 1.2rem;\
  font-weight: 200;\
  letter-spacing: 2px;\
  text-transform: uppercase;\
  text-align: center;\
  margin-bottom: 1.5rem;\
}\
.cm-related-grid {\
  display: grid;\
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\
  gap: 1rem;\
}\
.cm-app-card {\
  background: #0a0a0a;\
  border: 1px solid #1a1a1a;\
  border-radius: 8px;\
  overflow: hidden;\
  transition: border-color 0.3s;\
}\
.cm-app-card:hover {\
  border-color: #c0a060;\
}\
.cm-app-card-link {\
  display: flex;\
  gap: 1rem;\
  padding: 1rem;\
  text-decoration: none;\
  color: inherit;\
}\
.cm-app-card-img-wrap {\
  flex-shrink: 0;\
}\
.cm-app-card-img-wrap img {\
  width: 80px;\
  height: 80px;\
  border-radius: 8px;\
}\
.cm-app-card-body h4 {\
  color: #ffd700;\
  font-size: 0.95rem;\
  font-weight: 500;\
  margin-bottom: 0.3rem;\
}\
.cm-app-card-body p {\
  color: #999;\
  font-size: 0.8rem;\
  line-height: 1.4;\
  margin-bottom: 0.3rem;\
}\
.cm-app-price {\
  color: #c0a060;\
  font-size: 0.85rem;\
  font-weight: 700;\
}\
\
/* Social Share */\
.cm-social-section {\
  margin: 2rem auto;\
  padding: 1rem 0;\
}\
.cm-social-inner {\
  display: flex;\
  align-items: center;\
  justify-content: center;\
  gap: 1rem;\
  flex-wrap: wrap;\
}\
.cm-social-label {\
  color: #888;\
  font-size: 0.85rem;\
  text-transform: uppercase;\
  letter-spacing: 1px;\
}\
.cm-social-buttons {\
  display: flex;\
  flex-wrap: wrap;\
  justify-content: center;\
  align-items: center;\
  gap: 0.5rem;\
}\
.cm-social-btn {\
  display: inline-flex;\
  align-items: center;\
  gap: 0.4rem;\
  padding: 0.5rem 1rem;\
  border-radius: 6px;\
  text-decoration: none;\
  font-size: 0.8rem;\
  font-weight: 600;\
  transition: all 0.3s;\
}\
.cm-social-x {\
  background: #1a1a1a;\
  color: #fff !important;\
  border: 1px solid #333;\
}\
.cm-social-x:hover {\
  background: #333;\
  border-color: #555;\
}\
.cm-social-pin {\
  background: #bd081c;\
  color: #fff !important;\
}\
.cm-social-pin:hover {\
  background: #9a0715;\
}\
.cm-social-wa {\
  background: #25D366;\
  color: #062512 !important;\
}\
.cm-social-wa:hover {\
  background: #1da851;\
}\
.cm-social-fb {\
  background: #1877F2;\
  color: #fff !important;\
}\
.cm-social-fb:hover {\
  background: #0f5fc4;\
}\
\
/* Email Capture Popup (timer / scroll / exit-intent) */\
#exit-intent-popup {\
  display: none;\
}\
.cm-popup-overlay {\
  position: fixed;\
  inset: 0;\
  z-index: 99999;\
  background: rgba(0, 0, 0, 0.82);\
  display: flex;\
  align-items: center;\
  justify-content: center;\
  padding: 1rem;\
  animation: cmPopupFade 0.25s ease-out;\
}\
@keyframes cmPopupFade {\
  from { opacity: 0; }\
  to   { opacity: 1; }\
}\
.cm-popup-box {\
  position: relative;\
  width: 100%;\
  max-width: 460px;\
  background: linear-gradient(135deg, #0a0a0a 0%, #141414 100%);\
  border: 1px solid #c0a060;\
  border-radius: 12px;\
  padding: 2rem 1.75rem 1.5rem;\
  text-align: center;\
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);\
  max-height: 90vh;\
  overflow-y: auto;\
  animation: cmPopupRise 0.28s ease-out;\
}\
@keyframes cmPopupRise {\
  from { transform: translateY(18px); opacity: 0; }\
  to   { transform: translateY(0); opacity: 1; }\
}\
.cm-popup-close {\
  position: absolute;\
  top: 8px;\
  right: 12px;\
  width: 34px;\
  height: 34px;\
  background: transparent;\
  border: 0;\
  color: #888;\
  font-size: 1.9rem;\
  line-height: 1;\
  cursor: pointer;\
  border-radius: 50%;\
  transition: color 0.2s, background 0.2s;\
}\
.cm-popup-close:hover {\
  color: #ffd700;\
  background: rgba(255, 215, 0, 0.08);\
}\
.cm-popup-title {\
  color: #ffd700;\
  font-size: 1.25rem;\
  font-weight: 200;\
  letter-spacing: 1.5px;\
  text-transform: uppercase;\
  margin: 0 0 0.7rem;\
}\
.cm-popup-text {\
  color: #ccc;\
  font-size: 0.92rem;\
  line-height: 1.55;\
  margin: 0 0 1.1rem;\
}\
.cm-popup-download {\
  display: inline-block;\
  margin: 0.4rem auto 0.2rem;\
  padding: 0.7rem 1.6rem;\
  background: linear-gradient(135deg, #c0a060 0%, #a8843c 100%);\
  color: #0a0a0a !important;\
  font-size: 0.9rem;\
  font-weight: 600;\
  letter-spacing: 1px;\
  text-transform: uppercase;\
  text-decoration: none;\
  border-radius: 6px;\
  box-shadow: 0 4px 14px rgba(192, 160, 96, 0.35);\
  transition: transform 0.15s, box-shadow 0.2s;\
}\
.cm-popup-download:hover {\
  transform: translateY(-1px);\
  box-shadow: 0 6px 20px rgba(192, 160, 96, 0.5);\
  color: #000 !important;\
}\
.cm-popup-privacy {\
  color: #666;\
  font-size: 0.72rem;\
  margin: 0.8rem 0 0;\
}\
@media (max-width: 600px) {\
  .cm-popup-box { padding: 1.6rem 1.1rem 1.2rem; }\
  .cm-popup-title { font-size: 1.05rem; }\
  .cm-funnel-btns { flex-direction: column; }\
  .cm-funnel-btns .cm-btn { display: block; text-align: center; }\
  .cm-funnel-related-list { grid-template-columns: 1fr; }\
}\
\
/* Testimonials */\
.cm-testimonials-section {\
  background: #0a0a0a;\
  border: 1px solid #1a1a1a;\
  border-radius: 12px;\
  padding: 2rem;\
  margin: 2rem auto;\
  text-align: center;\
}\
.cm-testimonials-heading {\
  color: #c0a060;\
  font-size: 1.2rem;\
  font-weight: 200;\
  letter-spacing: 2px;\
  text-transform: uppercase;\
  margin-bottom: 1.5rem;\
}\
.cm-testimonials-stats {\
  display: flex;\
  justify-content: center;\
  align-items: center;\
  gap: 2rem;\
  flex-wrap: wrap;\
  margin-bottom: 1.5rem;\
}\
.cm-tstat {\
  text-align: center;\
}\
.cm-tstat-num {\
  display: block;\
  font-size: 2rem;\
  font-weight: 700;\
  color: #ffd700;\
  font-family: "JetBrains Mono", Consolas, monospace;\
}\
.cm-tstat-label {\
  display: block;\
  font-size: 0.85rem;\
  color: #ccc;\
  text-transform: uppercase;\
  letter-spacing: 1px;\
  margin-bottom: 0.3rem;\
}\
.cm-tstat-sub {\
  display: block;\
  font-size: 0.75rem;\
  color: #666;\
}\
.cm-tstat-stars {\
  font-size: 1.3rem;\
  color: #ffd700;\
  letter-spacing: 3px;\
}\
.cm-tstat-sep {\
  width: 1px;\
  height: 60px;\
  background: #333;\
}\
.cm-testimonials-cta {\
  margin-top: 0.5rem;\
}\
\
/* Responsive */\
@media (max-width: 600px) {\
  .cm-lead-section,\
  .cm-collection-section,\
  .cm-tool-cta {\
    padding: 1.5rem;\
  }\
  .cm-lead-headline {\
    font-size: 1.1rem;\
  }\
  .cm-collection-stats {\
    gap: 1rem;\
  }\
  .cm-stat-num {\
    font-size: 1.4rem;\
  }\
  .cm-related-grid {\
    grid-template-columns: 1fr;\
  }\
}\
\
/* Community CTA */\
.cm-community-section {\
  margin: 3rem auto;\
  text-align: center;\
}\
.cm-community-inner {\
  background: linear-gradient(135deg, #0a0a0a 0%, #111 100%);\
  border: 1px solid #5865F2;\
  border-radius: 12px;\
  padding: 2.5rem 2rem;\
}\
.cm-community-heading {\
  font-size: 1.5rem;\
  color: #5865F2;\
  margin: 0 0 0.8rem 0;\
}\
.cm-community-desc {\
  color: #ccc;\
  max-width: 500px;\
  margin: 0 auto 1.5rem auto;\
  line-height: 1.5;\
}\
.cm-community-buttons {\
  display: flex;\
  gap: 1rem;\
  justify-content: center;\
  flex-wrap: wrap;\
}\
.cm-community-btn {\
  display: inline-flex;\
  align-items: center;\
  gap: 0.5rem;\
  padding: 0.75rem 1.5rem;\
  border-radius: 8px;\
  text-decoration: none;\
  font-weight: 600;\
  font-size: 0.95rem;\
  transition: all 0.3s;\
  color: #fff;\
}\
.cm-community-telegram {\
  background: #0369a1;\
}\
.cm-community-telegram:hover {\
  background: #0077b5;\
}\
.cm-community-telegram-group {\
  background: #0b6fa4;\
}\
.cm-community-telegram-group:hover {\
  background: #1489c9;\
}\
.cm-community-discord {\
  background: #5865F2;\
}\
.cm-community-discord:hover {\
  background: #4752c4;\
}\
</style>';

    document.head.insertAdjacentHTML('beforeend', css);
  }

  /* ============================================================
   * VIRAL GROWTH LAYER (plan 2026-10-12)
   * 1. Share bar on every tool page: copy / WhatsApp / X / PNG card.
   *    The PNG renders the visitor's own result as a branded card
   *    (watermark + ref code + utm link), so every visitor can
   *    become a distributor.
   * 2. Social proof strip on /books/ + /apps/ pages: inline trust
   *    badges (no network needed) + real testimonials pulled from
   *    data/social-proof.json when present. Never fabricates copy.
   * 3. Meta ViewContent on product pages so retargeting audiences
   *    are built from real product-page traffic.
   * ============================================================ */

  function viralEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&' + 'amp;')
      .replace(/</g, '&' + 'lt;')
      .replace(/>/g, '&' + 'gt;')
      .replace(/"/g, '&' + 'quot;')
      .replace(/'/g, '&' + '#39;');
  }

  function viralToolSlug() {
    var m = location.pathname.match(/\/tools\/([^/]+?)(?:\.html?)?\/?$/);
    return m && m[1] !== 'index' ? m[1] : '';
  }

  function viralHost() {
    return document.getElementById('atomic-app') ||
      document.querySelector('.tool-container, #results, .features') ||
      document.querySelector('main') ||
      document.querySelector('.container') ||
      document.body;
  }

  function viralShareUrl(slug) {
    return location.origin + '/tools/' + slug + '.html' +
      '?utm_source=tool&utm_medium=share&utm_campaign=' + encodeURIComponent(slug);
  }

  function viralEnsureStyles() {
    if (document.getElementById('cm-viral-styles')) return;
    var css = '' +
      '.cm-share-bar{margin:28px 0;padding:18px 20px;border:1px solid rgba(214,173,85,.22);' +
      'border-radius:14px;background:linear-gradient(180deg,#12100c,#0b0a08);color:#f6f2e9;text-align:center;}' +
      '.cm-share-title{font:700 13px/1.3 Helvetica,Arial,sans-serif;color:#d6ad55;text-align:center;' +
      'text-transform:uppercase;letter-spacing:.12em;margin:0 0 12px;}' +
      '.cm-share-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;}' +
      '.cm-share-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 14px;border-radius:999px;' +
      'border:1px solid rgba(214,173,85,.28);background:rgba(214,173,85,.06);color:#e8cf8a !important;' +
      'font:600 13px Helvetica,Arial,sans-serif;cursor:pointer;text-decoration:none;min-height:42px;transition:background .16s ease,color .16s ease,border-color .16s ease;}' +
      '.cm-share-btn svg{width:17px;height:17px;flex-shrink:0;}' +
      '.cm-share-btn:hover,.cm-share-btn:focus-visible{background:#d6ad55 !important;border-color:#f0d28a;color:#14100a !important;}' +
      '.cm-share-note{margin:10px 0 0;font:400 12px/1.5 Helvetica,Arial,sans-serif;color:#9b9386;text-align:center;}' +
      '.cm-proof{margin:26px 0;padding:18px 20px;border:1px solid rgba(53,196,217,.3);' +
      'border-radius:14px;background:rgba(19,26,58,.7);color:#F5F7FF;}' +
      '.cm-proof-title{font:700 14px Helvetica,Arial,sans-serif;color:#35C4D9;' +
      'letter-spacing:.06em;text-transform:uppercase;margin:0 0 10px;}' +
      '.cm-proof-badges{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none;}' +
      '.cm-proof-badges li{padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.06);' +
      'font:500 12.5px Helvetica,Arial,sans-serif;}' +
      '.cm-proof-quote{margin:12px 0 0;padding:12px 14px;border-left:3px solid #FFB03A;' +
      'background:rgba(255,255,255,.04);font:400 14px/1.6 Helvetica,Arial,sans-serif;}' +
      '.cm-proof-quote footer{margin-top:6px;color:#8A93B8;font-size:12.5px;}';
    var style = document.createElement('style');
    style.id = 'cm-viral-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function viralShareBarHtml(slug, lang) {
    var es = lang !== 'en';
    var t = es
      ? { title: 'Comparte tu resultado', copy: 'Copiar enlace', wa: 'WhatsApp', x: 'X', png: 'Descargar imagen', note: 'Tu resultado se convierte en una imagen con el enlace: compártela y alguien más descubre la herramienta.' }
      : { title: 'Share your result', copy: 'Copy link', wa: 'WhatsApp', x: 'X', png: 'Download image', note: 'Your result becomes a branded image with the link: share it and someone else discovers the tool.' };
    var url = encodeURIComponent(viralShareUrl(slug));
    var text = encodeURIComponent(es ? 'Mi resultado en Cha0smagick Labs' : 'My result on Cha0smagick Labs');
    var IC = {
      copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
      wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
      fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 3.925 23.094 9.101 24v-8.437H6.627v-3.49h2.474V9.9c0-3.476 2.06-5.398 5.22-5.398 1.512 0 3.093.271 3.093.271v3.42h-1.743c-1.717 0-2.252 1.072-2.252 2.171v2.607h3.833l-.612 3.49h-3.22V24C20.075 23.094 24 18.1 24 12.073"/></svg>',
      tg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
      rd: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.633 4.906 1.544.604-.48 1.354-.76 2.174-.76 1.863 0 3.374 1.51 3.374 3.373a3.36 3.36 0 0 1-1.352 2.695c.064.27.1.558.1.846 0 3.22-3.604 5.834-8.05 5.834-4.444 0-8.05-2.614-8.05-5.834 0-.285.034-.57.094-.838A3.36 3.36 0 0 1 3.754 12c0-1.863 1.51-3.373 3.373-3.373.813 0 1.554.275 2.154.736 1.406-.89 3.033-1.44 4.823-1.516l.949-4.437a.3.3 0 0 1 .186-.222l3.664-1.039a.3.3 0 0 1 .237.028z"/></svg>',
      ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
      tt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.4 2.1 1.8 3.6 3.9 3.9v3.1c-1.5 0-2.9-.5-3.9-1.3v6.1c0 3.4-2.8 6.2-6.2 6.2S4.1 18.2 4.1 14.8s2.8-6.2 6.2-6.2c.4 0 .8 0 1.2.1v3.2c-.4-.1-.8-.2-1.2-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V3h3.2z"/></svg>',
      png: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>'
    };
    var sharePage = encodeURIComponent(location.href), shareTitle = encodeURIComponent(document.title || 'Cha0smagick Labs');
    function barLink(key, label, href, icon) {
      return '<a class="cm-share-btn" data-share="' + key + '" target="_blank" rel="noopener" href="' + href + '">' + icon + '<span>' + label + '</span></a>';
    }
    function barButton(key, label, icon) {
      return '<button type="button" class="cm-share-btn" data-share="' + key + '">' + icon + '<span>' + label + '</span></button>';
    }
    return '<div class="cm-share-bar" data-cm-share="' + viralEsc(slug) + '">' +
      '<p class="cm-share-title">' + t.title + '</p>' +
      '<div class="cm-share-row">' +
      barButton('copy', t.copy, IC.copy) +
      barLink('wa', t.wa, 'https://wa.me/?text=' + text + '%20' + url, IC.wa) +
      barLink('tg', 'Telegram', 'https://t.me/share/url?url=' + sharePage + '&text=' + shareTitle, IC.tg) +
      barLink('fb', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + sharePage, IC.fb) +
      barLink('x', t.x, 'https://twitter.com/intent/tweet?text=' + text + '&url=' + url, IC.x) +
      barButton('instagram', 'Instagram', IC.ig) +
      barButton('tiktok', 'TikTok', IC.tt) +
      barLink('reddit', 'Reddit', 'https://www.reddit.com/submit?url=' + sharePage + '&title=' + shareTitle, IC.rd) +
      barButton('png', t.png, IC.png) +
      '</div><p class="cm-share-note">' + t.note + '</p></div>';
  }

  function viralResultText(host) {
    var sels = ['[data-share-result]', '#result', '.result', '.result-box', '.output', '#output'];
    for (var i = 0; i < sels.length; i++) {
      var el = host.querySelector(sels[i]);
      if (el) {
        var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length > 3) return txt.slice(0, 600);
      }
    }
    return '';
  }

  function viralRefCode(slug) {
    var h = 5381, s = slug + '|' + location.host;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36).slice(0, 6).toUpperCase();
  }

  function viralWrap(ctx, text, x, y, maxW, lineH, maxLines) {
    var words = String(text || '').split(' ');
    var line = '', lines = 0;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, y); y += lineH; line = words[i];
        if (++lines >= maxLines - 1) { line += '…'; break; }
      } else { line = test; }
    }
    if (line) ctx.fillText(line, x, y);
    return y + lineH;
  }

  function dataURLtoBlob(dataUrl) {
    var parts = dataUrl.split(',');
    var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'image/png';
    var bin = atob(parts[1]);
    var u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([u8], { type: mime });
  }

  function viralDownloadCard(slug, resultText) {
    var c = document.createElement('canvas');
    c.width = 1080; c.height = 1080;
    var ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#0B1026'; ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    for (var gx = 0; gx <= 1080; gx += 60) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 1080); ctx.stroke(); }
    for (var gy = 0; gy <= 1080; gy += 60) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(1080, gy); ctx.stroke(); }
    ctx.fillStyle = '#FFB03A'; ctx.fillRect(80, 96, 180, 8);
    ctx.fillStyle = '#35C4D9'; ctx.font = '600 26px Helvetica, Arial, sans-serif';
    ctx.fillText('CHA0SMAGICK LABS', 80, 160);
    ctx.fillStyle = '#F5F7FF'; ctx.font = '800 54px Helvetica, Arial, sans-serif';
    viralWrap(ctx, slug.replace(/-/g, ' '), 80, 250, 920, 62, 2);
    ctx.fillStyle = '#F5F7FF'; ctx.font = '400 34px Helvetica, Arial, sans-serif';
    var y = 420;
    if (resultText) y = viralWrap(ctx, resultText, 80, y, 920, 46, 10);
    ctx.fillStyle = '#8A93B8'; ctx.font = '500 28px Helvetica, Arial, sans-serif';
    ctx.fillText('cha0smagick.com/tools/' + slug, 80, 952);
    ctx.fillStyle = '#FFB03A'; ctx.font = '700 26px Helvetica, Arial, sans-serif';
    ctx.fillText('REF ' + viralRefCode(slug), 80, 1000);
    return c.toDataURL('image/png');
  }

  function initShareArtifact() {
    var slug = viralToolSlug();
    if (!slug || document.querySelector('.cm-share-bar')) return;
    viralEnsureStyles();
    var host = viralHost();
    var lang = isSpanish() ? 'es' : 'en';
    host.insertAdjacentHTML('afterend', viralShareBarHtml(slug, lang));
    var bar = document.querySelector('.cm-share-bar');
    if (!bar) return;
    bar.addEventListener('click', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('[data-share]') : null;
      if (!el) return;
      var method = el.getAttribute('data-share');
      var url = viralShareUrl(slug);
      track('share_artifact', { method: method, tool_id: slug });
      if (method === 'instagram' || method === 'tiktok') {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url);
        window.open(method === 'instagram' ? 'https://www.instagram.com/' : 'https://www.tiktok.com/', '_blank', 'noopener');
        return;
      }
      if (method === 'copy') {
        var done = function () {
          var span = el.querySelector('span');
          var original = lang === 'en' ? 'Copy link' : 'Copiar enlace';
          if (span) {
            span.textContent = lang === 'en' ? 'Copied!' : '¡Copiado!';
            setTimeout(function () { span.textContent = original; }, 1600);
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var ta = document.createElement('textarea');
          ta.value = url; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (e) { /* best effort */ }
          document.body.removeChild(ta); done();
        }
      } else if (method === 'png') {
        var dataUrl = viralDownloadCard(slug, viralResultText(host));
        if (!dataUrl) return;
        var file = null;
        try { file = dataURLtoBlob(dataUrl); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], title: 'Cha0smagick Labs', text: url })
            .then(function () { track('share_artifact', { method: 'native', tool_id: slug }); })
            .catch(function () { /* user cancelled */ });
        } else {
          var a = document.createElement('a');
          a.href = dataUrl;
          a.download = 'cha0smagick-' + slug + '-' + viralRefCode(slug).toLowerCase() + '.png';
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
        }
      }
    });
  }

  function viralProductSlug() {
    var m = location.pathname.match(/\/(books|apps)\/([^/]+?)(?:\.html?)?\/?$/);
    return m ? m[2] : '';
  }

  function initSocialProof() {
    if (!/\/(books|apps)\//.test(location.pathname) || document.querySelector('.cm-proof')) return;
    viralEnsureStyles();
    var es = isSpanish();
    var isApp = /\/apps\//.test(location.pathname);
    var badges = isApp
      ? (es
        ? ['Pago único vía Google Play', 'Funciona 100% offline', 'Sin anuncios ni rastreo', 'Soporte directo del autor']
        : ['One-time payment via Google Play', 'Works 100% offline', 'No ads, no tracking', 'Direct author support'])
      : (es
        ? ['Pago seguro vía Hotmart', 'Descarga inmediata', 'Actualizaciones incluidas', 'Soporte directo del autor']
        : ['Secure checkout via Hotmart', 'Instant download', 'Updates included', 'Direct author support']);
    var html = '<section class="cm-proof" aria-label="' + (es ? 'Confianza' : 'Trust') + '">' +
      '<p class="cm-proof-title">' + (es ? (isApp ? 'Por qué los usuarios confían' : 'Por qué los lectores confían') : (isApp ? 'Why users trust it' : 'Why readers trust it')) + '</p>' +
      '<ul class="cm-proof-badges">';
    for (var i = 0; i < badges.length; i++) html += '<li>' + viralEsc(badges[i]) + '</li>';
    html += '</ul><div class="cm-proof-quotes" hidden></div></section>';
    var footer = document.querySelector('footer');
    if (footer && footer.insertAdjacentHTML) footer.insertAdjacentHTML('beforebegin', html);
    else {
      var host = document.querySelector('main') || document.querySelector('.container') || document.body;
      host.insertAdjacentHTML('beforeend', html);
    }
    /* Real testimonials only: rendered from data/social-proof.json, which
     * ships empty. The owner fills it with genuine quotes; this code never
     * invents copy. */
    var xhr = new XMLHttpRequest();
    xhr.open('GET', '../data/social-proof.json', true);
    xhr.onload = function () {
      if (xhr.status < 200 || xhr.status >= 300) return;
      var data;
      try { data = JSON.parse(xhr.responseText); } catch (e) { return; }
      var quotes = (data && data.testimonials) || [];
      if (!quotes.length || /\/apps\//.test(location.pathname)) return;
      var box = document.querySelector('.cm-proof-quotes');
      if (!box) return;
      var inner = '';
      for (var j = 0; j < quotes.length && j < 3; j++) {
        var q = quotes[j] || {};
        if (!q.text) continue;
        inner += '<blockquote class="cm-proof-quote">' + viralEsc(q.text) +
          (q.author ? '<footer>' + viralEsc(q.author) + '</footer>' : '') + '</blockquote>';
      }
      if (inner) { box.removeAttribute('hidden'); box.innerHTML = inner; }
    };
    xhr.send();
  }

  function initProductPixel() {
    try {
      if (!/\/(books|apps)\//.test(location.pathname) || typeof window.fbq !== 'function') return;
      var slug = viralProductSlug();
      if (!slug || window.__cmViewContent === slug) return;
      window.__cmViewContent = slug;
      window.fbq('track', 'ViewContent', { content_name: slug, content_type: 'product' });
    } catch (e) { /* pixel is optional */ }
  }

  /* --- Product cross-sell funnel (books + apps pages) --------------------
   * Product pages were dead ends: a book page sold only that book. This
   * injects, from the tool-funnels reverse map:
   *   book page -> related apps pitch + rest of the collection + bundle CTA
   *   app page  -> related book CTA + other apps + bundle CTA
   * Plus a sticky mobile buy bar on book pages (Hotmart checkout recovery).
   * ---------------------------------------------------------------------- */

  function cmProductStyles() {
    if (document.getElementById('cm-product-styles')) return;
    var css = '' +
      '.cm-xlist{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px;}' +
      '.cm-xlist a{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;' +
      'border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#F5F7FF;' +
      'text-decoration:none;font:500 14px Helvetica,Arial,sans-serif;}' +
      '.cm-xlist a:hover{border-color:#FFB03A;}' +
      '.cm-xlist .cm-xprice{color:#FFB03A;font-weight:700;white-space:nowrap;}' +
      '.cm-sticky-buy{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:none;' +
      'padding:10px 14px calc(10px + env(safe-area-inset-bottom));' +
      'background:rgba(11,16,38,.97);border-top:1px solid rgba(255,176,58,.4);}' +
      '.cm-sticky-buy a{display:block;text-align:center;padding:12px;border-radius:999px;' +
      'background:#FFB03A;color:#0B1026;font:800 15px Helvetica,Arial,sans-serif;text-decoration:none;}' +
      '@media (max-width:760px){.cm-sticky-buy{display:block;}}';
    var st = document.createElement('style');
    st.id = 'cm-product-styles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function cmProductSlug() {
    return (location.pathname.replace(/\/+$/, '').split('/').pop() || '')
      .replace(/\.html?$/i, '');
  }

  function productFunnelHtml(kind, catalogue, lang) {
    var es = lang === 'es';
    var data = catalogue || {};
    var tools = data.tools || {};
    var slug = cmProductSlug();
    var inner = '';

    if (kind === 'book') {
      /* Apps related to THIS book: reverse map over tools[].book === slug */
      var appIds = [];
      for (var ts in tools) {
        var f = tools[ts] || {};
        var bid = f.book ? (f.book.id || f.book) : '';
        if (bid && bid === slug) {
          var fa = Array.isArray(f.apps) ? f.apps : [];
          for (var k = 0; k < fa.length; k++) {
            if (appIds.indexOf(fa[k]) === -1) appIds.push(fa[k]);
          }
        }
      }
      var apps = [];
      for (var k2 = 0; k2 < appIds.length && apps.length < 3; k2++) {
        var hit = (data.products.apps || []).filter(function (p) { return p.id === appIds[k2]; })[0];
        if (hit) apps.push(hit);
      }
      if (apps.length) inner += prePitchHtml(slug, apps, null, lang);

      /* The rest of the grimoire collection */
      var others = (data.products.books || []).filter(function (b) { return b.id !== slug; }).slice(0, 6);
      if (others.length) {
        var rows = '';
        for (var k3 = 0; k3 < others.length; k3++) {
          rows += '<li><a href="' + viralEsc(others[k3].page) + '" data-funnel-step="book" data-product-id="' + viralEsc(others[k3].id) + '">' +
            '<span>' + viralEsc(others[k3].name) + '</span><span class="cm-xprice">' + viralEsc(others[k3].price) + '</span></a></li>';
        }
        inner += '<div class="cm-product-sub">' +
          '<p class="cm-funnel-kicker">' + (es ? 'La colección completa' : 'The full collection') + '</p>' +
          '<h3>' + (es ? 'Otros grimorios del mismo sistema' : 'More grimoires from the same system') + '</h3>' +
          '<ul class="cm-xlist">' + rows + '</ul>' +
          '<div class="cm-funnel-btns" style="margin-top:14px;">' +
          '<a class="cm-btn cm-btn-book" href="../landing-pages/' + (es ? 'books-bundle.html' : 'books-bundle-en.html') + '" data-funnel-step="book" data-product-id="books-bundle">' +
          (es ? 'VER EL BUNDLE COMPLETO' : 'SEE THE FULL BUNDLE') + '</a></div></div>';
      }
    } else {
      /* App page: the book that pairs with it (reverse map), else first book */
      var book = null;
      for (var ts2 in tools) {
        var f2 = tools[ts2] || {};
        var fa2 = Array.isArray(f2.apps) ? f2.apps : [];
        if (fa2.indexOf(slug) !== -1 && f2.book) {
          var bid2 = f2.book.id || f2.book;
          var cand = (data.products.books || []).filter(function (b) { return b.id === bid2; })[0];
          if (cand) { book = cand; break; }
        }
      }
      if (!book) book = (data.products.books || [])[0] || null;
      if (book) inner += bookCtaHtml(book, lang);

      /* Other apps of the lab */
      var otherApps = (data.products.apps || []).filter(function (p) { return p.id !== slug; }).slice(0, 3);
      if (otherApps.length) {
        var rows2 = '';
        for (var k4 = 0; k4 < otherApps.length; k4++) {
          rows2 += '<li><a href="' + viralEsc(otherApps[k4].url) + '" target="_blank" rel="noopener" data-funnel-step="pitch" data-product-id="' + viralEsc(otherApps[k4].id) + '">' +
            '<span>' + viralEsc(otherApps[k4].name) + '</span><span class="cm-xprice">' + viralEsc(otherApps[k4].price) + '</span></a></li>';
        }
        inner += '<div class="cm-product-sub">' +
          '<p class="cm-funnel-kicker">' + (es ? 'Completan el ritual' : 'Complete the ritual') + '</p>' +
          '<h3>' + (es ? 'Otras apps del laboratorio' : 'More apps from the lab') + '</h3>' +
          '<ul class="cm-xlist">' + rows2 + '</ul>' +
          '<div class="cm-funnel-btns" style="margin-top:14px;">' +
          '<a class="cm-btn cm-btn-primary" href="../landing-pages/apps-bundle.html" data-funnel-step="pitch" data-product-id="apps-bundle">' +
          (es ? 'VER TODAS LAS APPS' : 'SEE ALL APPS') + '</a></div></div>';
      }
    }

    if (!inner) return '';
    return '<section class="cm-funnel-step cm-product-funnel" id="cm-product-funnel">' +
      '<div class="cm-funnel-inner">' + inner + '</div></section>';
  }

  function initStickyBuy() {
    if (document.querySelector('.cm-sticky-buy')) return;
    if (!/\/books\//.test(location.pathname)) return;
    /* Book pages link both pay.hotmart.com checkouts and hotmart.com
     * marketplace product pages; both are buy intent. */
    var pay = document.querySelector('a[href*="hotmart.com"]');
    if (!pay) return;
    var bar = document.createElement('div');
    bar.className = 'cm-sticky-buy';
    var a = document.createElement('a');
    a.href = pay.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = isSpanish() ? 'COMPRAR AHORA' : 'BUY NOW';
    a.setAttribute('data-funnel-step', 'book');
    a.setAttribute('data-product-id', cmProductSlug());
    bar.appendChild(a);
    document.body.appendChild(bar);
    bindFunnelClicks(bar);
  }

  function initProductFunnel(kind) {
    if (document.getElementById('cm-product-funnel')) return;
    cmProductStyles();
    whenFunnelReady(function (catalogue) {
      initStickyBuy();
      if (document.getElementById('cm-product-funnel')) return;
      var html = productFunnelHtml(kind, catalogue, isSpanish() ? 'es' : 'en');
      if (!html) return;
      var footer = document.querySelector('footer');
      if (footer && footer.insertAdjacentHTML) footer.insertAdjacentHTML('beforebegin', html);
      else {
        var host = document.querySelector('main') || document.body;
        host.insertAdjacentHTML('beforeend', html);
      }
      bindFunnelClicks(document.getElementById('cm-product-funnel'));
      track('product_funnel_view', { kind: kind, product_id: cmProductSlug() });
    });
  }

  /* --- Product view (view_item) for app / book pages ----------------------
   * Fires once per page load on /apps/*.html and /books/*.html so GA4 sees
   * which product was viewed. Safe no-op when the product data isn't loaded.
   * ---------------------------------------------------------------------- */
  function initProductView() {
    if (window.__cmProductViewFired) return;
    var type = getPageType();
    if (type !== 'apps' && type !== 'books') return;
    var pathname = window.location.pathname;
    var pool = [];
    try { pool = pool.concat(getAppsData() || []); } catch (e) {}
    try { pool = pool.concat(getBooksData() || []); } catch (e) {}
    var found = null;
    for (var i = 0; i < pool.length; i++) {
      var p = pool[i];
      if (!p) continue;
      var pPage = p.page || p.url || '';
      // Normalise: strip leading ./, ../ and trailing /index.html
      var norm = pPage.replace(/^\.\//, '').replace(/^\.\.\//, '').replace(/\/index\.html$/, '');
      if (norm === pathname || norm === '/' + pathname || pPage === pathname) {
        found = p;
        break;
      }
    }
    if (!found) return;
    window.__cmProductViewFired = true;
    track('view_item', {
      currency: 'USD',
      value: priceNum(found.price),
      items: [{
        item_id: found.id,
        item_name: found.name,
        item_category: found.type || type === 'books' ? 'book' : 'app',
        item_brand: 'Cha0smagick Labs',
        price: priceNum(found.price),
        currency: 'USD',
        quantity: 1
      }]
    });
  }

  /* ============================================================
   * INIT
   * ============================================================ */

  function init() {
    /* --- Measurement first -------------------------------------------
     * These run synchronously, before any DOM work, so a rendering error
     * further down can never cost us the pageview. All are idempotent.
     * ------------------------------------------------------------------ */
    ensureGtag();          // GA4 bootstrap + consent 'granted' by default
    initMetaPixel();       // inert until META_PIXEL_ID is real
    bindAffiliate();       // ?ref= capture + 60-day cookie on product clicks
    bindPurchaseTracking();// purchase_click / begin_checkout
    bindFormTracking();    // form_submit / generate_lead

    // Inject styles
    injectStyles();

    // Run after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', onReady);
    } else {
      onReady();
    }
  }

  function onReady() {
    captureInboundAttr();       // keep external channel UTM through checkout
    ensureMlSink();             // hidden target for native MailerLite forms
    document.addEventListener('submit', function (e) {
      var f = e.target;
      if (f && f.classList && f.classList.contains('cm-native-form')) {
        track('email_signup', { source: 'lead_magnet', placement: f.getAttribute('data-placement') || 'page' });
      }
    }, true);
    tagOutboundLinks(document); // UTM + affiliate on hard-coded HTML CTAs
    watchForNewLinks();         // ...and on anything injected later
    initShareArtifact();        // viral share bar on every tool page
    initSocialProof();          // trust strip + testimonials on product pages
    initProductPixel();         // Meta ViewContent for retargeting audiences
    run();                      // page-type specific CTA injection
    initEmailPopup();           // 30s / 50% scroll / exit-intent capture
    initProductView();          // GA4 view_item on app / book pages
    initStickyCtaGuard();       // never cover an inline buy button with the fixed bar
    injectCircleStrip();        // four rooms + the entry rite, on pages that lack them
  }

  /* Belonging belongs on every page, not only in the footer list. Pages that
   * already carry the four Telegram links are left alone; the rest get a
   * compact strip before the footer: the circle, the studio, the entry rite. */
  function injectCircleStrip() {
    if (document.getElementById('cm-circle')) return;
    if (document.querySelector('a[href*="t.me/cha0smagicklabs"]')) return;

    var es = isSpanish();
    var html = '<section id="cm-circle" aria-label="' + (es ? 'El c\u00edrculo' : 'The circle') + '" style="max-width:760px;margin:2.5rem auto;padding:1.3rem 1.4rem;background:#0b0b0b;border:1px solid #232323;border-radius:12px;text-align:center">' +
      '<p style="margin:0 0 .4rem;color:#c9a84c;letter-spacing:.6rem;opacity:.6;font-size:.8rem">&#10022; &#10022; &#10022;</p>' +
      '<h2 style="margin:0 0 .5rem;font-size:1.15rem;color:#eee;font-weight:500">' + (es ? 'No practicas solo' : 'You are not practicing alone') + '</h2>' +
      '<p style="margin:0 auto 1rem;max-width:560px;color:#a8a8a8;font-size:.92rem">' + (es ? 'Un estudio de tecnomancia y un c\u00edrculo de practicantes. Las herramientas corren en tu tel\u00e9fono; la pr\u00e1ctica no tiene por qu\u00e9 correr sola.' : 'A technomancy studio and a circle of practitioners. The tools run on your phone; the practice does not have to run alone.') + '</p>' +
      '<p style="margin:0 0 .8rem;font-size:.88rem;line-height:2">' +
        '<a href="https://t.me/magiacaotica" style="color:#c9a84c;margin:0 .5rem">' + (es ? 'Magia del Caos (canal)' : 'Magia del Caos (channel)') + '</a>' +
        '<a href="https://t.me/magiacaoticacoven" style="color:#c9a84c;margin:0 .5rem">' + (es ? 'Magia del Caos (coven)' : 'Magia del Caos (coven)') + '</a>' +
        '<a href="https://t.me/cha0smagicklabs" style="color:#a8a8a8;margin:0 .5rem">' + (es ? 'Cha0smagick Labs (canal)' : 'Cha0smagick Labs (channel)') + '</a>' +
        '<a href="https://t.me/+krfQJgro4hBkNTE5" style="color:#a8a8a8;margin:0 .5rem">' + (es ? 'Cha0smagick Labs (grupo)' : 'Cha0smagick Labs (group)') + '</a>' +
      '</p>' +
      '<p style="margin:0;font-size:.85rem;color:#8a8a8a">' + (es ? 'Si empiezas: el <a href="/lead-magnet/protocolo-7-dias-goetia-es.html" style="color:#c9a84c">protocolo de siete d\u00edas</a> o las <a href="/es/comunidad.html" style="color:#c9a84c">reglas del c\u00edrculo</a>.' : 'New? Start with the <a href="/lead-magnet/goetia-7-day-protocol.html" style="color:#c9a84c">seven-day protocol</a> or read <a href="/community.html" style="color:#c9a84c">the rules of the circle</a>.') + '</p>' +
      '</section>';

    var footer = document.querySelector('footer');
    if (footer) {
      footer.insertAdjacentHTML('beforebegin', html);
    } else if (document.querySelector('main')) {
      document.querySelector('main').insertAdjacentHTML('afterend', html);
    }
  }

  /* A fixed buy bar that sits on top of the inline buy button is two CTAs
   * fighting for one tap, and on a 844px phone it clips the button itself.
   * While an inline CTA is on screen, the bar steps out; it returns as soon as
   * the visitor scrolls past the offer. Mobile only, no CSS dependency. */
  function initStickyCtaGuard() {
    if (!window.matchMedia || !window.matchMedia('(max-width: 760px)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    var bars = document.querySelectorAll('.sticky-conversion-bar, .cm-sticky-buy');
    if (!bars.length) {
      // The bar can still be further down the document when this runs.
      window.addEventListener('load', initStickyCtaGuard, { once: true });
      return;
    }

    var targets = document.querySelectorAll('.cta-centered-wrapper, .hero-cta-row, .cm-btns, .cta-box, .play-store-btn');
    if (!targets.length) return;

    var onScreen = [];
    var setState = function (hidden) {
      for (var i = 0; i < bars.length; i++) {
        var bar = bars[i];
        bar.style.transition = 'transform .2s ease, opacity .2s ease';
        bar.style.transform = hidden ? 'translateY(120%)' : '';
        bar.style.opacity = hidden ? '0' : '';
        bar.style.pointerEvents = hidden ? 'none' : '';
        bar.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      }
    };

    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var target = entries[i].target;
        var at = onScreen.indexOf(target);
        if (entries[i].isIntersecting) {
          if (at === -1) onScreen.push(target);
        } else if (at !== -1) {
          onScreen.splice(at, 1);
        }
      }
      setState(onScreen.length > 0);
    }, { rootMargin: '0px 0px -56px 0px' });

    for (var j = 0; j < targets.length; j++) io.observe(targets[j]);
  }

  init();
})();
