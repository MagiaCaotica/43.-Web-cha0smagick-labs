/* ========================================================================
   Cha0smagick Labs — Shared Site Functionality
   Language Switcher · Cookie Consent · Visitor Counter · Utilities
   ======================================================================== */

// ========================================================================
// 1. SERVICE WORKER
// ========================================================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        var swPath = 'sw.js';
        // Detect relative path depth for SW registration
        var path = window.location.pathname;
        if (path.indexOf('/blog/') !== -1 || path.indexOf('/apps/') !== -1 || path.indexOf('/tools/') !== -1 || path.indexOf('/pages/') !== -1) {
            swPath = '../sw.js';
        }
        navigator.serviceWorker.register(swPath).catch(function(err) {
            console.log('SW registration skipped:', err);
        });
    });
}

// ========================================================================
// 2. VISITOR COUNTER
// ========================================================================
document.addEventListener('DOMContentLoaded', function() {
    var el = document.getElementById('visitor-count');
    if (el) {
        var count = localStorage.getItem('chaos_visit_count_v2');
        if (!count) count = 1;
        else count = parseInt(count) + 1;
        localStorage.setItem('chaos_visit_count_v2', count);
        el.textContent = count.toString().padStart(6, '0');
    }
});

// ========================================================================
// 3. LANGUAGE SWITCHER (Google Translate) — lazy-loaded on first click
// ========================================================================
var _gtLoaded = false;

function toggleLangSidebar() {
    var el = document.getElementById('lang-flag-list');
    if (!el) return;
    el.style.display = (el.style.display === 'none' || el.style.display === '') ? 'flex' : 'none';
}

function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,es,fr,de,it,pt,ru,ja,zh-CN',
        autoDisplay: false
    }, 'google_translate_element');
}

function switchLang(lang) {
    // Lazy-load the Google Translate script on first interaction
    if (!_gtLoaded) {
        _gtLoaded = true;
        var s = document.createElement('script');
        s.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        document.body.appendChild(s);
    }
    var tries = 0;
    var iv = setInterval(function() {
        var sel = document.querySelector('.goog-te-combo');
        if (sel) {
            sel.value = lang;
            sel.dispatchEvent(new Event('change'));
            clearInterval(iv);
            var fl = document.getElementById('lang-flag-list');
            if (fl) fl.style.display = 'none';
        }
        if (++tries > 30) clearInterval(iv);
    }, 150);
}

// ========================================================================
// 4. MEASUREMENT IDS
// ------------------------------------------------------------------------
//  GA4_ID          -> live Google Analytics 4 measurement ID.
//  GOOGLE_ADS_ID   -> Google Ads conversion ID (format "AW-XXXXXXXXX").
//                     PLACEHOLDER ON PURPOSE. Do NOT fire conversions until a
//                     real ID is pasted here: gtag('config', 'AW-...') with a
//                     fake ID silently poisons the Ads account's conversion data.
//                     Once the real ID exists, replace the string below — the
//                     wiring in cmEnsureGtag() activates automatically.
//  META_PIXEL_ID   -> Meta (Facebook) Pixel ID.
//                     PLACEHOLDER ON PURPOSE. The Meta business account is
//                     restricted until 2026-12-02, so no real ID exists yet.
//                     Replace the string below with the numeric Pixel ID and
//                     the full fbq() bootstrap in cmInitMetaPixel() goes live
//                     with zero further changes.
// ========================================================================
var GA4_ID = 'G-V6LHCPN9TK';
var GOOGLE_ADS_ID = 'PONER_AW_ID_AQUI';
var META_PIXEL_ID = 'PONER_META_PIXEL_ID_AQUI';

// True only when a placeholder has been swapped for a real value.
function cmIdIsReal(id, prefix) {
    if (!id || typeof id !== 'string') return false;
    if (id.indexOf('PONER_') === 0) return false;
    if (prefix && id.indexOf(prefix) !== 0) return false;
    return true;
}

// The analytics bridge owns the only PII allowlist and the only copy of the
// consent rule, so it has to exist on every page, not just the tools. Loading
// it from here gets it everywhere shared.js runs (blog, home, books, apps)
// without touching a single page of markup. The tool pages also carry an
// explicit <script> tag; the bridge guards against double-binding, so the
// second load is a no-op.
(function (self) {
    if (window.Cha0Analytics) return;
    var s = document.createElement('script');
    // Resolve next to shared.js itself, whatever the page depth: on
    // /tools/tarot-journal.html a plain "js/analytics-bridge.js" would ask for
    // /tools/js/... and 404. document.currentScript is valid because this is a
    // classic script executing synchronously.
    s.src = self && self.src
        ? self.src.replace(/[^/]*$/, 'analytics-bridge.js')
        : '/js/analytics-bridge.js';
    s.async = true;
    document.head.appendChild(s);
}(document.currentScript));

// ========================================================================
// 5. GA4 BOOTSTRAP + CONSENT (opt-in, owner decision D1)
// ------------------------------------------------------------------------
// Consent is opt-in site-wide: nothing is granted until the visitor accepts
// (cmApplyConsent below). conversion.js applyConsent() must agree with this.
// ========================================================================
function cmGetCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
}

// Idempotent gtag bootstrap. Several page templates load the gtag library but
// never run the inline dataLayer/config snippet, so GA4 received nothing from
// them. This creates the bootstrap only when it is genuinely missing — it never
// duplicates an existing gtag init.
function cmEnsureGtag() {
    if (window.__cmGtagReady) return;
    window.__cmGtagReady = true;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
        window.gtag = function () { window.dataLayer.push(arguments); };
    }

    // Has this page already issued gtag('config', GA4_ID)?
    var configured = false;
    try {
        for (var i = 0; i < window.dataLayer.length; i++) {
            var row = window.dataLayer[i];
            if (row && row[0] === 'config' && row[1] === GA4_ID) { configured = true; break; }
        }
    } catch (e) {}

    // Consent BEFORE config so the first hit already carries the right state.
    cmApplyConsent();

    if (!configured) {
        window.gtag('js', new Date());
        window.gtag('config', GA4_ID);
    }

    // Google Ads: only wired when a real AW- id has been provided.
    if (cmIdIsReal(GOOGLE_ADS_ID, 'AW-')) {
        window.gtag('config', GOOGLE_ADS_ID);
    }
}

// Opt-in consent (owner decision D1): nothing is granted until the visitor
// accepts. Before this, any cookie that was not literally "declined" counted as
// consent, so a first-time visitor -- who has no cookie at all -- was granted
// storage, and the banner's Decline could not take effect until the next page
// view. Only the explicit "accepted" value grants anything.
function cmApplyConsent() {
    if (typeof window.gtag !== 'function') return;
    var accepted = cmGetCookie('cookie_consent') === 'accepted';
    var state = accepted ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
        'analytics_storage': state,
        'ad_storage': state,
        'ad_user_data': state,
        'ad_personalization': state
    });
}

// ========================================================================
// 6. META PIXEL  (inert until META_PIXEL_ID is real)
// ========================================================================
function cmInitMetaPixel() {
    if (window.__cmPixelReady) return;
    if (!cmIdIsReal(META_PIXEL_ID)) return; // placeholder -> stay inert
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

    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
}

// ========================================================================
// 7. UTM ATTRIBUTION HELPER
// ------------------------------------------------------------------------
// addUTM('https://play.google.com/...', 'psi_gym_card')
//   -> https://play.google.com/...?utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=psi_gym_card
// Preserves existing query strings, never double-tags, keeps the #hash.
// ========================================================================
function addUTM(url, campaign) {
    if (!url || typeof url !== 'string') return url;
    if (url.indexOf('utm_source=') !== -1) return url; // already attributed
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
window.addUTM = addUTM;

// ========================================================================
// 8. COOKIE CONSENT BANNER (opt-in: hidden until the visitor chooses)
// ========================================================================
cmEnsureGtag();
cmInitMetaPixel();

(function () {
    function showBannerIfNeeded() {
        if (cmGetCookie('cookie_consent')) return; // already chose
        // Sin retardo: el banner debe verse para poder elegir. Con el retardo de
        // 1s la tasa de aceptacion caia y GA4 se quedaba sin consentimiento, que
        // es lo que dejaba el tiempo de interaccion en 0s.
        setTimeout(function () {
            var banner = document.getElementById('cookie-consent-banner');
            if (!banner) banner = cmBuildBanner();
            if (banner) {
                banner.classList.add('is-visible');
                banner.style.removeProperty('display');
                if (document.body) document.body.classList.add('cm-cookie-open');
                requestAnimationFrame(function () {
                    document.documentElement.style.setProperty('--cm-cookie-h', banner.offsetHeight + 'px');
                });
            }
        }, 0);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showBannerIfNeeded);
    } else {
        showBannerIfNeeded();
    }
})();

// Some page templates (apps/, books/, landing-pages/, the older generated blog
// series) never carried the static banner markup. Without it the visitor cannot
// accept, and under opt-in consent GA4 stays dark. Build a self-contained
// banner instead of relying on every template shipping its own markup.
function cmBuildBanner() {
    var el = document.createElement('div');
    el.id = 'cookie-consent-banner';
    el.innerHTML =
        '<p>This site uses cookies for analytics and to improve your experience. <a href="/privacy-policy.html">Review our Privacy Policy</a></p>' +
        '<div class="cookie-buttons">' +
        '<button type="button" class="cookie-btn-accept" onclick="acceptCookies()">Accept</button>' +
        '<button type="button" class="cookie-btn-decline" onclick="declineCookies()">Decline</button>' +
        '</div>';
    document.body.appendChild(el);
    return el;
}

function acceptCookies() {
    document.cookie = "cookie_consent=accepted; max-age=31536000; path=/; SameSite=Lax";
    var banner = document.getElementById('cookie-consent-banner');
    if (banner) {
        banner.classList.remove('is-visible');
        banner.style.display = 'none';
    }
    if (document.body) document.body.classList.remove('cm-cookie-open');
    document.documentElement.style.removeProperty('--cm-cookie-h');
    if (typeof gtag === 'function') {
        gtag('consent', 'update', {
            'analytics_storage': 'granted',
            'ad_storage': 'granted',
            'ad_user_data': 'granted',
            'ad_personalization': 'granted'
        });
    }
}

function declineCookies() {
    document.cookie = "cookie_consent=declined; max-age=31536000; path=/; SameSite=Lax";
    var banner = document.getElementById('cookie-consent-banner');
    if (banner) {
        banner.classList.remove('is-visible');
        banner.style.display = 'none';
    }
    if (document.body) document.body.classList.remove('cm-cookie-open');
    document.documentElement.style.removeProperty('--cm-cookie-h');
    if (typeof gtag === 'function') {
        gtag('consent', 'update', {
            'analytics_storage': 'denied',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied'
        });
    }
}

// ========================================================================
// 9. GLOSSARY ACCORDION — auto-open term when linked via URL hash
// ========================================================================
document.addEventListener('DOMContentLoaded', function() {
    // If URL has a hash, try to open the corresponding <details> term
    if (window.location.hash) {
        var target = document.getElementById(window.location.hash.substring(1));
        if (target && target.tagName === 'DETAILS') {
            target.setAttribute('open', '');
            // Scroll to it with offset
            setTimeout(function() {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }
    // Also intercept clicks on internal anchor links to open details
    document.addEventListener('click', function(e) {
        var a = e.target.closest('a[href^="#"]');
        if (a) {
            var id = a.getAttribute('href').substring(1);
            if (id) {
                var details = document.getElementById(id);
                if (details && details.tagName === 'DETAILS') {
                    // Small delay to let the browser navigate the hash first
                    setTimeout(function() {
                        details.setAttribute('open', '');
                    }, 50);
                }
            }
        }
    });

// ========================================================================
// 10. LAZY LOAD LEAFLET MAP (on scroll into viewport)
// ========================================================================
function loadLeaflet(callback) {
    if (typeof L !== 'undefined') {
        callback();
        return;
    }
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
    var script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.crossOrigin = 'anonymous';
    script.onload = callback;
    document.head.appendChild(script);
}

}); // close DOMContentLoaded listener

// ========================================================================
// 11. AFFILIATE ACTIVATION
// ------------------------------------------------------------------------
// js/affiliate.js could only tag links that were already marked
// data-affiliate="true" — and nothing on the site was. This global,
// capture-phase listener does two jobs on every product click:
//   1. persists the current ?ref= affiliate id as a 60-day cookie, and
//   2. rewrites the outbound href to carry ?ref=<id> BEFORE navigation.
// Delegated on document, so it also covers links injected later by
// conversion.js / app-render.js.
// ========================================================================
(function () {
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

    // Capture ?ref= on landing (affiliate.js may not be loaded on this page).
    try {
        var incoming = new URLSearchParams(window.location.search).get('ref');
        if (incoming) writeRef(incoming);
    } catch (e) {}

    document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest && e.target.closest('a[data-affiliate="true"]');
        if (!a) return;

        var ref = readRef();
        if (ref) {
            // Re-affirm the 60-day window on every affiliate interaction.
            writeRef(ref);
            try {
                var u = new URL(a.href, location.origin);
                if (!u.searchParams.get('ref')) {
                    u.searchParams.set('ref', ref);
                    a.href = u.toString();
                }
            } catch (err) {}
        }

        if (typeof gtag === 'function') {
            gtag('event', 'affiliate_click', {
                affiliate_id: ref || '(none)',
                product: a.getAttribute('data-product') || a.href,
                page: location.pathname
            });
        }
    }, true); // capture phase: runs before any stopPropagation() on the anchor
})();

// ========================================================================
// Core Web Vitals (LCP, CLS, INP) -> dataLayer/GA4.
// Por que: GSC mostraba "Sin datos" en Core Web Vitals, asi que no hay
// ninguna medida real de la experiencia de pagina. Con esto, cada visita
// real reporta sus tres metricas y se pueden atacar las que fellan.
// Sin dependencias: PerformanceObserver nativo.
// ========================================================================
(function () {
    if (typeof PerformanceObserver === 'undefined' || typeof window.gtag !== 'function') return;

    function report(name, value, id) {
        try {
            window.gtag('event', name, {
                metric_name: name.replace('web_vital_', ''),
                metric_value: Math.round(value),
                metric_id: id || 0,
                value: Math.round(value),
                page_path: location.pathname
            });
        } catch (e) {}
    }

    // LCP: el elemento mas grande visible. Se reporta en el primer input o al salir.
    try {
        var lcp = 0, lcpId = 0;
        new PerformanceObserver(function (list) {
            var es = list.getEntries();
            var last = es[es.length - 1];
            lcp = last.startTime; lcpId = last.id || 0;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        function sendLCP() { if (lcp > 0) report('web_vital_LCP', lcp, lcpId); }
        addEventListener('keydown', sendLCP, { once: true, capture: true });
        addEventListener('pointerdown', sendLCP, { once: true, capture: true });
        addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'hidden') { sendLCP(); }
        });
    } catch (e) {}

    // CLS: suma de los desplazamientos sin input del usuario.
    try {
        var cls = 0, clsId = 0;
        new PerformanceObserver(function (list) {
            list.getEntries().forEach(function (e) {
                if (!e.hadRecentInput) { cls += e.value; clsId = e.id || 0; }
            });
        }).observe({ type: 'layout-shift', buffered: true });
        addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'hidden' && cls > 0) report('web_vital_CLS', cls, clsId);
        });
    } catch (e) {}

    // INP: la interaccion mas lenta observada.
    try {
        var inp = 0, inpId = 0;
        new PerformanceObserver(function (list) {
            list.getEntries().forEach(function (e) {
                if (e.duration > inp) { inp = e.duration; inpId = e.interactionId || 0; }
            });
            report('web_vital_INP', inp, inpId);
        }).observe({ type: 'event', durationThreshold: 40, buffered: true });
    } catch (e) {}
})();

// Keep the sticky bars clear of the cookie consent card on resize (2026-12-17)
window.addEventListener('resize', function () {
    var b = document.getElementById('cookie-consent-banner');
    if (b && b.classList.contains('is-visible')) {
        document.documentElement.style.setProperty('--cm-cookie-h', b.offsetHeight + 'px');
    }
});
