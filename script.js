/* =====================================================
   たいよう整骨院 — script.js
   ===================================================== */

/* ---------- Hero Slider + Ken Burns ---------- */
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let cur = 0;
  slides[0].classList.add('active');

  setInterval(() => {
    slides[cur].classList.remove('active');
    cur = (cur + 1) % slides.length;
    slides[cur].classList.add('active');
  }, 5500);
})();

/* ---------- Intersection Observer — fade-in ---------- */
(function () {
  const els = document.querySelectorAll('.fi');
  if (!els.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => obs.observe(el));
})();

/* ---------- Header scroll shadow ---------- */
(function () {
  const hdr = document.getElementById('header');
  if (!hdr) return;
  window.addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
})();

/* ---------- Hamburger menu ---------- */
(function () {
  const btn = document.getElementById('hamburger');
  const drawer = document.getElementById('drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // ドロワー内リンククリックで閉じる
  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ---------- FAB: ヒーロー中は非表示 ---------- */
(function () {
  const fab = document.querySelector('.fab');
  const hero = document.getElementById('hero');
  if (!fab || !hero) return;

  const obs = new IntersectionObserver(
    ([e]) => {
      fab.style.opacity = e.isIntersecting ? '0' : '1';
      fab.style.pointerEvents = e.isIntersecting ? 'none' : 'auto';
    },
    { threshold: 0.05 }
  );
  obs.observe(hero);
})();

/* ---------- Smooth scroll ---------- */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', function (e) {
    const tgt = document.querySelector(this.getAttribute('href'));
    if (!tgt) return;
    e.preventDefault();
    const hh = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--hh'), 10
    ) || 70;
    window.scrollTo({ top: tgt.getBoundingClientRect().top + scrollY - hh, behavior: 'smooth' });
  });
});
