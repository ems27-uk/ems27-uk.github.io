const headerSlot = document.querySelector('[data-site-header]');
const footerSlot = document.querySelector('[data-site-footer]');

headerSlot.outerHTML = `
<header class="site-header">
  <div class="site-container header-layout">
    <img class="society-logo" src="images/bernoulli-society-logo.jpg" alt="Bernoulli Society for Mathematical Statistics and Probability">
    <nav class="site-nav" aria-label="Main">
      ${[
        ['index.html', 'Home'],
        ['About.html', 'About'],
        ['Program.html', 'Program'],
        ['Speakers.html', 'Plenary speakers'],
        ['Committees.html', 'Committees'],
        ['Venue.html', 'Venue'],
        ['Registration.html', 'Registration'],
        ['Contact.html', 'Contact'],
      ].map(([url, label]) => `<a href="${url}">${label}</a>`).join('\n')}
    </nav>
    <div class="header-logo-crop">
      <img src="images/ems2027-logo.png" alt="EMS 2027 Coventry logo">
    </div>
  </div>
</header>
`;

footerSlot.outerHTML = `
<footer class="site-footer">
  <div class="site-container footer-layout">
    <div class="partner-group">
      <h2>Supported by</h2>
      <div class="partner-marks">
        <a href="https://www.probai.uk/"><img src="partner-logos/prob-ai.svg" alt="Prob_AI"></a>
        <a href="https://rss.org.uk/"><img src="partner-logos/rss.svg" alt="Royal Statistical Society"></a>
      </div>
    </div>
    <div class="partner-group">
      <h2>Endorsed by</h2>
      <div class="partner-marks">
        <a href="https://bayesian.org/"><img src="partner-logos/isba.png" alt="International Society for Bayesian Analysis"></a>
        <a href="https://imstat.org/"><img src="partner-logos/ims.png" alt="Institute of Mathematical Statistics"></a>
      </div>
    </div>
    <p class="footer-copy">Sponsored by the European Regional Committee of the Bernoulli Society. Organised and hosted by the University of Warwick. Contact: <a href="mailto:ems27@warwick.ac.uk">ems27@warwick.ac.uk</a></p>
    <div class="footer-partners">
      <img src="images/warwick-wordmark.png" alt="University of Warwick">
      <img class="warwick-crest" src="images/warwick-crest.png" alt="University of Warwick crest">
    </div>
  </div>
</footer>
`;

const navLinks = [...document.querySelectorAll('.site-nav a')];
const pagePath = url => url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
const pagePaths = new Set(navLinks.map(link => new URL(link.href).pathname));
let displayedPath = pagePath(location);
let pendingNavigation;

function markCurrentPage() {
  for (const link of navLinks) {
    if (new URL(link.href).pathname === displayedPath) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
markCurrentPage();

async function showPage(url, fromHistory) {
  pendingNavigation?.abort();
  const request = new AbortController();
  pendingNavigation = request;
  try {
    const response = await fetch(url.href, { signal: request.signal });
    if (!response.ok) throw new Error('Page unavailable');
    const next = new DOMParser().parseFromString(await response.text(), 'text/html');
    const main = next.querySelector('main.site-main');
    if (!main || !next.title) throw new Error('Unexpected page');
    if (request.signal.aborted) return;

    if (!fromHistory) {
      history.replaceState({ ...history.state, scrollY: window.scrollY }, '');
      history.pushState({ scrollY: 0 }, '', url.href);
    }
    document.querySelector('[data-page-style]')?.remove();
    const pageStyle = next.querySelector('[data-page-style]');
    if (pageStyle) document.head.append(pageStyle);
    document.body.className = next.body.className;
    document.title = next.title;
    document.querySelector('main.site-main').replaceWith(main);
    displayedPath = pagePath(url);
    markCurrentPage();

    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    const anchor = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, fromHistory ? history.state?.scrollY || 0 : 0);
  } catch (error) {
    if (!request.signal.aborted) location.assign(url.href);
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || link.target || link.hasAttribute('download') || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || !pagePaths.has(pagePath(url))) return;
  if (url.hash && pagePath(url) === displayedPath) return;
  event.preventDefault();
  if (pagePath(url) === displayedPath && url.search === location.search && !location.hash) {
    pendingNavigation?.abort();
    window.scrollTo(0, 0);
    return;
  }
  showPage(url, false);
});

window.addEventListener('popstate', () => {
  pendingNavigation?.abort();
  if (pagePath(location) !== displayedPath) showPage(new URL(location.href), true);
});
