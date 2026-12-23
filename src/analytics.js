// Conversion events, without any third-party script. Each event is pushed to window.dataLayer (the queue
// Google Tag Manager and GA4 read) and sent to gtag() if a GA4 tag is ever added. Nothing leaves the page
// until such a tool is installed; see docs/product-strategy.md for the funnel and what each event means.

/** Record one event, e.g. track('whatsapp_click', { placement: 'hero' }). Safe during pre-rendering. */
export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  const data = { event, page: window.location.pathname, ...params };
  (window.dataLayer = window.dataLayer || []).push(data);
  if (typeof window.gtag === 'function') window.gtag('event', event, params);
  if (import.meta.env.DEV) console.debug('[track]', data);
}

/** Where on the page an action happened: the nearest data-track="…" around the element, else "page". */
const placementOf = (el) => el.closest('[data-track]')?.getAttribute('data-track') || 'page';

/**
 * One listener classifies every contact action on the site, so new buttons are measured without extra
 * code: WhatsApp, call and email links, and every link that opens the booking page.
 */
export function trackContactClicks() {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target instanceof Element && e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      const placement = placementOf(a);
      if (href.startsWith('https://wa.me/')) track('whatsapp_click', { placement });
      else if (href.startsWith('tel:')) track('call_click', { placement, line: href.slice(4) });
      else if (href.startsWith('mailto:')) track('email_click', { placement });
      else if (/\/book\/?(\?|$)/.test(new URL(a.href, window.location.href).pathname + '?')) {
        track('book_cta_click', { placement, text: a.textContent.trim().slice(0, 60) });
      }
    },
    { capture: true },
  );
}
