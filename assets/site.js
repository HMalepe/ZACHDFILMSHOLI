// Solupair Media: small progressive enhancements (the site works without this file)
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // sticky header hairline + mobile menu
  const head = document.querySelector('.site-head');
  const onScroll = () => head && head.classList.toggle('scrolled', window.scrollY > 8);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', () => { const open = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', open); });

  // reveal-on-scroll
  const rev = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(el => io.observe(el));
  } else rev.forEach(el => el.classList.add('in'));

  // preview videos: muted, only play while on screen, never with reduced motion; nothing preloads
  function wirePreview(v) {
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
    }), { threshold: .5 });
    io.observe(v);
    // once the viewer interacts, hand control to them
    v.addEventListener('volumechange', () => { if (!v.muted) io.disconnect(); }, { once: true });
  }
  document.querySelectorAll('video[data-preview]').forEach(wirePreview);

  // episodes (work): read the published list, newest first
  const box = document.querySelector('[data-episodes]');
  if (box) {
    const limit = +box.dataset.limit || 0, light = box.hasAttribute('data-light');
    fetch('/reels/episodes.json').then(r => r.json()).then(list => {
      const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      box.innerHTML = '';
      (limit ? list.slice(0, limit) : list).forEach(e => {
        const el = document.createElement('article'); el.className = 'ep reveal in' + (light ? ' light-ep' : '');
        el.innerHTML = `<video controls playsinline muted loop preload="none" poster="${esc(e.poster)}" data-preview aria-label="${esc(e.title)}"><source src="${esc(e.video)}" type="video/mp4"></video>
          <div class="series">${esc(e.series)} · ${esc(e.seconds)} s</div><b>${esc(e.title)}</b><div class="hook">“${esc(e.hook)}”</div>
          <a href="${esc(e.notes)}">Script and sources ↗</a>`;
        box.appendChild(el); wirePreview(el.querySelector('video'));
      });
    }).catch(() => { box.innerHTML = '<p class="muted">The episode list could not load. Please refresh the page.</p>'; });
  }
})();
