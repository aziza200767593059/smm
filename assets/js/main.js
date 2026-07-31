document.addEventListener('DOMContentLoaded', () => {

  // ============ Scroll reveal ============
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // ============ Hero typewriter ============
  const codeBody = document.getElementById('codeBody');
  if (codeBody) {
    const lines = [
      { text: 'const aziza = {', cls: '' },
      { text: '  role: ', cls: '', cont: [{ t: '"SMM & контент продюсер"', c: 'str' }, { t: ',', c: 'punc' }] },
      { text: '  focus: ', cls: '', cont: [{ t: '"Reels, сторис, рост с нуля"', c: 'str' }, { t: ',', c: 'punc' }] },
      { text: '  tools: ', cls: '', cont: [{ t: '["CapCut", "Canva", "Figma"]', c: 'str' }, { t: ',', c: 'punc' }] },
      { text: '  alsoBuilds: ', cls: '', cont: [{ t: '"сайты и приложения"', c: 'str' }] },
      { text: '};', cls: '' }
    ];

    async function typeLines() {
      codeBody.innerHTML = '';
      for (const line of lines) {
        const lineEl = document.createElement('div');
        codeBody.appendChild(lineEl);
        let full = line.text;
        if (line.cont) full += line.cont.map(c => c.t).join('');
        for (let i = 1; i <= full.length; i++) {
          lineEl.textContent = full.slice(0, i);
          await new Promise(r => setTimeout(r, 14));
        }
        await new Promise(r => setTimeout(r, 60));
      }
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      codeBody.lastChild.appendChild(cursor);
    }
    typeLines();
  }

  // ============ Lightbox ============
  const groups = {};
  document.querySelectorAll('.lb-trigger').forEach(el => {
    const g = el.dataset.group;
    if (!groups[g]) groups[g] = [];
    groups[g].push(el);
  });

  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg = document.getElementById('lbImg');
    const lbCap = document.getElementById('lbCap');
    let currentGroup = null, currentIndex = 0;

    function render() {
      const items = groups[currentGroup];
      const el = items[currentIndex];
      const img = el.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = el.dataset.cap || img.alt || '';
    }
    function openLightbox(group, index) {
      currentGroup = group; currentIndex = index;
      render();
      lb.classList.add('open');
    }
    function closeLightbox() { lb.classList.remove('open'); }
    function next() { const items = groups[currentGroup]; currentIndex = (currentIndex + 1) % items.length; render(); }
    function prev() { const items = groups[currentGroup]; currentIndex = (currentIndex - 1 + items.length) % items.length; render(); }

    document.querySelectorAll('.lb-trigger').forEach(el => {
      el.addEventListener('click', () => {
        const g = el.dataset.group;
        const idx = groups[g].indexOf(el);
        openLightbox(g, idx);
      });
    });

    document.getElementById('lbClose').addEventListener('click', closeLightbox);
    document.getElementById('lbNext').addEventListener('click', next);
    document.getElementById('lbPrev').addEventListener('click', prev);
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    let touchStartX = 0;
    lb.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; });
    lb.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
    });
  }

  // ============ Carousel arrows ============
  document.querySelectorAll('.carousel').forEach(car => {
    const track = car.querySelector('.carousel-track');
    const prevBtn = car.querySelector('.car-prev');
    const nextBtn = car.querySelector('.car-next');
    const step = () => {
      const item = car.querySelector('.carousel-item');
      return item ? item.offsetWidth + 12 : 140;
    };
    if (prevBtn) prevBtn.addEventListener('click', () => track.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => track.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  });

  // ============ Mobile nav ============
  const burger = document.querySelector('.burger');
  const navlinks = document.querySelector('.navlinks');
  if (burger && navlinks) {
    burger.addEventListener('click', () => navlinks.classList.toggle('mobile-open'));
    navlinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navlinks.classList.remove('mobile-open')));
  }
});
