/* Dalala Pro 1.0 — optional interface upgrade. No database writes. */
(() => {
  'use strict';
  function init() {
    if (document.getElementById('dalala-pro-style')) return;
    const grid = document.getElementById('ads');
    if (!grid) return;
    const style = document.createElement('style');
    style.id = 'dalala-pro-style';
    style.textContent = `
      :root{--primary:#5b32a5;--primary-dark:#42247e;--bg:#f7f7fa;--border-line:#e5e3ec;--ink:#211b30;--ink-muted:#625d70;--radius-lg:18px;--radius-md:12px}
      body{background:var(--bg);padding-bottom:calc(92px + env(safe-area-inset-bottom,0px));}
      .topbar{background:#48278b!important;border-bottom:0;box-shadow:0 3px 16px #24113e26}
      .brand-text h1{font-size:1.3rem;letter-spacing:0}.brand-text h1 span{color:#eee5ff;font-weight:500;font-size:.68em;margin-top:4px}
      .btn-top-add{background:#ffb45c!important;color:#2c173b!important;box-shadow:none!important;border-radius:12px;min-height:44px}
      .app-container{max-width:1180px;padding:16px 18px}
      #appDownloadSection{background:linear-gradient(120deg,#43217e,#6236ad)!important;border:0;box-shadow:none;margin-bottom:16px;padding:24px}
      .search-card,.featured-box,.fb-live-feed-card{border:1px solid var(--border-line);box-shadow:none}
      .search-input{padding:0 16px;background:#faf9fd;min-width:0}
      .cat-grid{gap:10px}.cat-card{min-height:100px;box-shadow:0 2px 8px #29213d06;justify-content:center}
      .cat-card:focus-visible,button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #a687ed;outline-offset:3px}
      .cat-card.active{border-color:#5b32a5;background:#f0e8ff}
      .ads-container{grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:16px}
      .ad-card{min-width:0;box-shadow:0 3px 14px #2616410b;scroll-margin-top:115px}
      .ad-card:hover{transform:none}.ad-card:target{outline:3px solid #8b60d8;outline-offset:3px}
      .ad-info{gap:8px}.ad-info h4{font-size:1.12rem;color:#241b37;margin:0;overflow-wrap:anywhere}
      .ad-info p{overflow-wrap:anywhere}.ad-price{color:#47258c!important;font-weight:900;font-size:1.2rem}
      .ad-media img{object-fit:contain;background:#f2f1f6}.ad-media video{max-width:100%}
      .btn-contact,.btn-fb-share{min-height:44px;font-size:.86rem}.btn-wa{background:#147c45!important;color:white!important}.btn-fb-share{background:#f0edf7!important;color:#47258c!important;border:1px solid #ded5ed!important}
      .dalala-pro-title{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:24px 0 12px}
      .dalala-pro-title h2{margin:0;font-size:1.3rem;color:#241b37}.dalala-pro-count{color:#625d70;font-size:.86rem}
      .dalala-pro-safety{margin:14px 0 24px;padding:13px 16px;border:1px solid #e7e0d4;background:#fffdf8;color:#594a35;border-radius:12px;font-size:.87rem}
      .dalala-pro-safety summary{font-weight:800;cursor:pointer}.dalala-pro-safety p{margin:8px 0 0}
      .vip-whatsapp-banner{box-shadow:none!important;margin:18px 0;background:#43217e!important}
      .bottom-navbar{padding-bottom:calc(6px + env(safe-area-inset-bottom,0px))!important;height:calc(74px + env(safe-area-inset-bottom,0px))}
      @media(max-width:600px){.app-container{padding:12px}.cat-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.cat-card{min-height:86px;padding:8px 4px}.topbar .brand-text h1{font-size:1.1rem}.topbar-actions{flex-wrap:nowrap}.topbar-actions>*{min-width:0}.ads-container{grid-template-columns:1fr}.search-card>div:first-child{flex-wrap:wrap;gap:6px}#appDownloadSection{padding:18px}.app-promo-layout{gap:12px}.modal-box{max-height:85dvh}.form-input,.form-select,.form-textarea,.search-input{font-size:16px}}
      @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
    `;
    document.head.append(style);
    // Keep the original controls, IDs and event handlers intact.
    const name = document.querySelector('.brand-text h1');
    if (name) {
      const sub = document.createElement('span');
      sub.textContent = 'سوق السودان للإعلانات المبوبة';
      name.replaceChildren(document.createTextNode('دلالة السودان'),sub);
    }
    const hero = document.querySelector('#appDownloadSection h2');
    if (hero) hero.textContent = 'بيع واشتري في السودان بسهولة';
    const vip = document.querySelector('.vip-whatsapp-banner');
    if (vip && vip.parentElement === grid.parentElement) grid.after(vip);
    const heading = document.createElement('div');
    heading.className = 'dalala-pro-title';
    const title = document.createElement('h2');
    title.textContent = 'أحدث الإعلانات';
    const count = document.createElement('span');
    count.className = 'dalala-pro-count';
    count.setAttribute('aria-live','polite');
    heading.append(title,count);
    (document.getElementById('siteDataStatus') || grid).before(heading);
    const safety = document.createElement('details');
    safety.className = 'dalala-pro-safety';
    const summary = document.createElement('summary');
    summary.textContent = 'نصائح للبيع والشراء بأمان';
    const tips = document.createElement('p');
    tips.textContent = 'عاين السلعة وتحقق من مستندات الملكية قبل الدفع. لا ترسل عربوناً لشخص غير موثوق، ولا تشارك رمز التحقق أو بيانات حسابك. تواصل مع إدارة دلالة للإبلاغ عن إعلان مشبوه.';
    safety.append(summary,tips); grid.after(safety);
    // Collapse the heavy embedded Facebook view, preserving the feed and links.
    const facebook = document.getElementById('facebookEmbedFallback');
    if (facebook) facebook.open = false;
    let scrolled = '';
    function locate() {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
      if (!id.startsWith('ad-') || scrolled === id) return;
      const card = document.getElementById(id);
      if (card && grid.contains(card)) {
        scrolled = id;
        requestAnimationFrame(() => card.scrollIntoView({block:'start',behavior:'auto'}));
      }
    }
    function refresh() {
      const cards = grid.querySelectorAll('article.ad-card');
      count.textContent = cards.length ? `${cards.length.toLocaleString('ar')} إعلان ظاهر` : '';
      cards.forEach(card => {
        card.querySelectorAll('img').forEach(img => {img.loading='lazy';img.decoding='async';if(!img.hasAttribute('alt'))img.alt=card.dataset.adTitle||'صورة الإعلان';});
      });
      locate();
    }
    new MutationObserver(refresh).observe(grid,{childList:true});
    window.addEventListener('hashchange',() => {scrolled='';locate();});
    refresh();
    // Share stable ad ID instead of a potentially ambiguous title search.
    grid.addEventListener('click',async (event) => {
      const button = event.target.closest('.btn-fb-share');
      const card = button?.closest('article.ad-card[id]');
      if (!card || !card.id.startsWith('ad-')) return;
      event.preventDefault(); event.stopPropagation();
      const url = new URL(location.pathname,location.origin);
      url.hash = card.id;
      const title = card.dataset.adTitle || 'إعلان في دلالة السودان';
      if (navigator.share) {
        try { await navigator.share({title,text:'شاهد الإعلان في دلالة السودان',url:url.href}); return; }
        catch (error) { if (error.name === 'AbortError') return; }
      }
      try {
        await navigator.clipboard.writeText(url.href);
        const old = button.textContent;
        button.textContent = 'تم نسخ رابط الإعلان';
        setTimeout(() => {button.textContent=old;},1800);
      } catch (_) { window.prompt('انسخ رابط الإعلان:',url.href); }
    },true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
