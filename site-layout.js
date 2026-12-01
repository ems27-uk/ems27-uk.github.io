const headerSlot = document.querySelector('[data-site-header]');
const footerSlot = document.querySelector('[data-site-footer]');

headerSlot.parentElement.classList.add('site-shell');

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
    <div class="footer-brand">
      <img class="footer-logo" src="images/ems2027-logo.png" alt="EMS 2027, Coventry, University of Warwick">
      <div>
        <div class="footer-title">EMS 2027</div>
        <p class="footer-copy">European Meeting of Statisticians<br>23&ndash;27 August 2027 &middot; Coventry, UK</p>
      </div>
    </div>
    <p class="footer-copy">Sponsored by the European Regional Committee of the Bernoulli Society.<br>Organised and hosted by the University of Warwick.<br>Contact: <a href="mailto:ems27@warwick.ac.uk">ems27@warwick.ac.uk</a></p>
    <div class="footer-partners">
      <img src="images/warwick-wordmark.png" alt="University of Warwick">
      <img class="warwick-crest" src="images/warwick-crest.png" alt="University of Warwick crest">
    </div>
  </div>
</footer>
`;

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const currentLink = document.querySelector('header nav a[href="' + CSS.escape(currentPage) + '"]');
if (currentLink) {
  currentLink.setAttribute('aria-current', 'page');
}
