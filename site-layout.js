const headerSlot = document.querySelector('[data-site-header]');
const footerSlot = document.querySelector('[data-site-footer]');

headerSlot.outerHTML = `
<header style="background:#F2F5F2">
  <div style="max-width:var(--site-max-width, 1280px);margin:0 auto;padding:0 var(--site-gutter, 32px) 6px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 28px">
    <img src="images/bernoulli-society-logo.jpg" alt="Bernoulli Society for Mathematical Statistics and Probability" style="width:var(--header-society-logo, 230px);height:auto;display:block;flex:none;margin:6px 0;mix-blend-mode:multiply">
    <nav aria-label="Main" style="display:flex;flex-wrap:wrap;gap:var(--header-nav-gap, 6px 28px);justify-content:center;flex:1 1 var(--header-nav-width, 380px);order:var(--header-nav-order, 0)">
      ${[
        ['index.html', 'Home'],
        ['About.html', 'About'],
        ['Program.html', 'Program'],
        ['Speakers.html', 'Plenary speakers'],
        ['Committees.html', 'Committees'],
        ['Venue.html', 'Venue'],
        ['Contact.html', 'Contact'],
      ].map(([url, label]) => `<a href="${url}" style="color:#16391C;text-decoration:none;font-family:var(--site-font);font-weight:600;font-size:1.1rem;padding:12px 2px 9px;border-bottom:3px solid transparent">${label}</a>`).join('\n')}
    </nav>
    <div style="width:var(--header-ems-logo, 175px);height:var(--header-ems-crop, 145px);flex:none;position:relative;overflow:hidden">
      <img src="images/ems2027-logo.png" alt="EMS 2027 Coventry logo" style="width:var(--header-ems-logo, 175px);height:var(--header-ems-logo, 175px);display:block;position:absolute;top:var(--header-ems-offset, -15px);left:0">
    </div>
  </div>
</header>
`;

footerSlot.outerHTML = `
<footer style="background:#F2F5F2;border-top:1px solid #D3DAD4">
  <div style="max-width:var(--site-max-width, 1280px);margin:0 auto;padding:8px var(--site-gutter, 32px) 4px;display:flex;flex-wrap:wrap;gap:16px 32px;justify-content:space-between">
    <div style="flex:1 1 320px;min-width:0;display:flex;align-items:center;gap:24px">
      <img src="images/ems2027-logo.png" alt="EMS 2027, Coventry, University of Warwick" style="display:block;flex:none;width:var(--footer-ems-logo, 135px);height:auto">
      <div>
        <div style="font-family:var(--site-font);font-weight:700;font-size:1.70625rem;color:#16391C">EMS 2027</div>
        <div style="font-family:var(--site-font);font-size:var(--footer-detail-size);line-height:1.6;color:#3C4B40;margin-top:8px">European Meeting of Statisticians<br>23&ndash;27 August 2027 &middot; Coventry, UK</div>
      </div>
    </div>
    <div style="flex:2 1 480px;min-width:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px">
      <div style="font-family:var(--site-font);font-size:var(--footer-detail-size);line-height:1.7;color:#3C4B40;flex:1 1 360px;min-width:0">Sponsored by the European Regional Committee of the Bernoulli Society.<br>Organised and hosted by the University of Warwick.<br>Contact: <a href="mailto:ems27@warwick.ac.uk" style="color:#B34A00;font-weight:600">ems27@warwick.ac.uk</a></div>
      <div style="display:flex;align-items:center;gap:16px;flex:none">
        <img src="images/warwick-wordmark.png" alt="University of Warwick" style="display:block;height:36px;width:auto">
        <img src="images/warwick-crest.png" alt="University of Warwick crest" style="display:block;height:54px;width:auto">
      </div>
    </div>
  </div>
</footer>
`;

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const currentLink = document.querySelector('header nav a[href="' + CSS.escape(currentPage) + '"]');
if (currentLink) {
  currentLink.setAttribute('aria-current', 'page');
  currentLink.style.fontWeight = '700';
  currentLink.style.borderBottomColor = '#B34A00';
}
