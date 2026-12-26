/* Dalala Pro 2.0 — additive UI upgrade; keep dalala-pro.js. No database operations. */
(() => {
  'use strict';
  function init() {
    const grid = document.getElementById('ads');
    if (!grid || document.getElementById('dalala-pro-v2-style')) return;
    const style = document.createElement('style');
    style.id = 'dalala-pro-v2-style';
    style.textContent = `
      #appDownloadSection{padding:14px 16px;margin:0 0 12px;border-radius:16px}
      #appDownloadSection .app-promo-layout{gap:10px;align-items:center}
      #appDownloadSection h2{font-size:clamp(1.15rem,4.6vw,1.55rem)!important;margin:0 0 5px!important;line-height:1.4}
      #appDownloadSection p{font-size:.86rem!important;line-height:1.55}
      #appDownloadSection .vip-pill{display:none}
      #appDownloadSection .btn-top-add{padding:8px 14px;font-size:.86rem;min-height:44px}
      .search-card{padding:12px;margin-bottom:12px}
      .search-card .search-input{height:48px}
      .filter-chips{margin-bottom:6px;padding-bottom:5px}
      .cat-grid{margin-bottom:12px;gap:8px}
      .cat-card{min-height:72px;padding:7px 4px}
      .dalala-pro-title{margin:12px 0 6px}
      .feed-tools{margin:4px 0 10px;gap:6px}
      .feed-tools button{font-size:.82rem;min-height:44px;padding:6px 12px}
      .feed-tools small{font-size:.76rem;line-height:1.5}
      #ads{gap:12px;margin-bottom:18px}
      #ads .ad-card{border-radius:15px}
      #ads .ad-media{min-height:0}
      #ads .ad-media img{height:clamp(150px,45vw,210px)!important;object-fit:contain!important;background:#f2f1f6!important;display:block}
      #ads .ad-media video{height:clamp(150px,45vw,210px)!important;object-fit:contain!important;display:block}
      #ads .ad-info{padding:12px;gap:5px}
      #ads .ad-info h4{font-size:1.05rem;line-height:1.45}
      #ads .ad-meta{margin:0;gap:5px}
      #ads .ad-info p{margin:0 0 8px;line-height:1.55}
      #ads .ad-price{margin:0 0 5px}
      #ads .ad-actions-grid{gap:6px}
      #ads .btn-contact,#ads .btn-fb-share{min-height:44px;padding:7px 6px;font-size:.82rem}
      .dalala-v2-links{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0 4px}
      .dalala-v2-links>a,.dalala-v2-links>button{position:static!important;inset:auto!important;z-index:auto!important;width:auto!important;height:auto!important;min-height:44px;padding:8px 12px!important;display:inline-flex!important;align-items:center;justify-content:center;gap:5px;border-radius:10px!important;box-shadow:none!important;font-size:.85rem!important;text-decoration:none;max-width:100%;white-space:normal}
      .dalala-v2-links>.floating-cta-btn{background:#147c45!important;color:#fff!important}
      .dalala-v2-links>#openAdminBtn{background:#fff!important;color:#48278b!important;border:1px solid #ded5ed!important}
      .dalala-v2-links>.dalala-v2-facebook-share{background:#1877f2!important;color:#fff!important}
      .dalala-v2-links>.fb-top-strip{width:100%;position:static!important;box-shadow:none!important;border-radius:10px;margin:0}
      #dalalaFlowPublicBanner{font-size:.88rem;margin:10px 0;padding:12px}
      @media(max-width:600px){
        .topbar{padding:8px 12px!important}
        .topbar-actions{gap:7px!important}
        .topbar .brand-text h1{font-size:1.06rem!important}
        .topbar-actions>*{min-height:44px!important}
        #appDownloadSection .app-promo-layout{display:block}
        #appDownloadSection .btn-top-add{margin-top:8px}
        .cat-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
        .cat-card{min-height:72px}
        #ads{grid-template-columns:minmax(0,1fr)}
      }
    `;
    document.head.append(style);
    // Move existing nodes (not clones) so their listeners remain attached.
    const footer = document.querySelector('.contact-card-section');
    if (footer) {
      const links = document.createElement('div');
      links.className = 'dalala-v2-links';
      const admin = document.getElementById('openAdminBtn');
      if (admin) links.append(admin);
      const share = Array.from(document.querySelectorAll('a[href*="facebook.com/sharer/sharer.php"]')).find(a => !a.closest('#ads') && getComputedStyle(a).position === 'fixed');
      if (share) { share.classList.add('dalala-v2-facebook-share'); links.append(share); }
      const wa = document.querySelector('a.floating-cta-btn');
      if (wa) { wa.textContent='💬 تواصل مع دلالة'; links.append(wa); }
      const strip = document.querySelector('.fb-top-strip');
      if (strip) links.append(strip);
      if (links.childElementCount) footer.append(links);
    }
    // Keep the video-assistance banner available below the main ads.
    const banner = document.getElementById('dalalaFlowPublicBanner');
    if (banner && !grid.contains(banner) && banner.parentElement === grid.parentElement) {
      const after = grid.parentElement.querySelector('.dalala-pro-safety') || grid;
      after.after(banner);
    }
    // Shorten the existing introductory copy only when direct publishing is explicitly advertised.
    const intro = document.querySelector('#appDownloadSection .app-promo-layout p');
    if (intro && /دون تسجيل دخول/.test(intro.textContent) && /فور حفظه|فور النشر|مباشرة/.test(intro.textContent)) {
      intro.textContent = 'انشر إعلانك مجاناً دون تسجيل دخول، وتواصل مباشرة مع المعلنين.';
    }
    const pill = document.querySelector('#appDownloadSection .vip-pill');
    if (pill) pill.textContent='إعلانات محلية';
    // Prices are free text; preserve the seller's currency and wording, including zero.
    // Keep original search, filters, posting and database status entirely unchanged.
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
