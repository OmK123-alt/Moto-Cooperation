/* animations.js — centralized animation system derived from ANIMATION_SYSTEM.md */
(function () {
  if (window.__mcAnimationsLoaded) return; window.__mcAnimationsLoaded = true;

  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';

  // Run when DOM ready
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(() => {
    initHeroReveal();
    initScrollReveal();
    initCustomCursor();
    initMagnetic();
    initProgressBar();
    initCountUp();
    initNavScrollState();
    initParticleBackground();
  });

  // HERO reveal on load (staggered)
  function initHeroReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    els.forEach((el, i) => {
      const d = Number(el.dataset.delay || i * 80);
      setTimeout(() => el.classList.add('visible'), d);
    });
  }

  // SCROLL reveals
  function initScrollReveal() {
    const toObserve = document.querySelectorAll('.scroll-reveal, .reveal-scroll');
    if (!toObserve.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
      });
    }, { threshold: 0.12 });
    toObserve.forEach(el => obs.observe(el));
  }

  // CUSTOM CURSOR
  function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    const can = cursor && ring && window.matchMedia('(pointer: fine)').matches && window.innerWidth > 900;
    if (!can) return;

    let mx = window.innerWidth/2, my = window.innerHeight/2;
    let rx = mx, ry = my;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    });

    document.addEventListener('mouseover', e => {
      if (e.target.closest('a, button, input, select, textarea, .event-card, .product-card, .gallery-item, .filter-btn, .shop-tab, [onclick]')) {
        ring.classList.add('is-hovering');
      }
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a, button, input, select, textarea, .event-card, .product-card, .gallery-item, .filter-btn, .shop-tab, [onclick]')) {
        ring.classList.remove('is-hovering');
      }
    });

    (function loop(){ rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
  }

  // MAGNETIC buttons (elements with .magnetic)
  function initMagnetic() {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width/2;
        const my = e.clientY - r.top  - r.height/2;
        el.style.transform = `translate(${mx * 0.18}px, ${my * 0.18}px)`;
        el.style.transition = '';
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
        el.style.transition = `transform 0.5s ${ease}`;
      });
    });
  }

  // PROGRESS BAR
  function initProgressBar() {
    if (document.getElementById('progress')) return;
    const bar = document.createElement('div'); bar.id = 'progress'; bar.className = 'progress-bar';
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
      const total = document.body.scrollHeight - window.innerHeight || 1;
      bar.style.width = Math.min(100, (window.scrollY / total * 100)).toFixed(2) + '%';
    }, { passive: true });
  }

  // COUNT UP
  function initCountUp() {
    const els = document.querySelectorAll('.count-num');
    if (!els.length) return;
    function countUp(el) {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      let current = 0; const step = Math.max(1, target / 70);
      const iv = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.round(current) + suffix;
        if (current >= target) clearInterval(iv);
      }, 14);
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target; if (el.dataset.counted) return; el.dataset.counted = '1'; countUp(el);
      });
    }, { threshold: 0.5 });
    els.forEach(el => obs.observe(el));
  }

  // NAVBAR scroll state
  function initNavScrollState() {
    const nav = document.querySelector('nav'); if (!nav) return;
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // PARTICLE BACKGROUND (canvas)
  function initParticleBackground() {
    const canvasId = 'bg-canvas';
    if (document.getElementById(canvasId)) return;
    const canvas = document.createElement('canvas'); canvas.id = canvasId; canvas.style.position = 'fixed'; canvas.style.top = '0'; canvas.style.left = '0'; canvas.style.width = '100%'; canvas.style.height = '100%'; canvas.style.zIndex = '0'; canvas.style.pointerEvents = 'none';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d'); let W = canvas.width = innerWidth; let H = canvas.height = innerHeight;
    const mouse = { x: -999, y: -999 };
    window.addEventListener('resize', () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; });
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

    const COLORS = ['#D42B2B','#FF6584','#43CBFF'];
    class Particle {
      reset(init) { this.x = Math.random()*W; this.y = init?Math.random()*H:H+10; this.r = Math.random()*1.4+0.3; this.vy = -(Math.random()*0.35+0.08); this.vx = (Math.random()-0.5)*0.2; this.alpha = Math.random()*0.45+0.08; this.color = COLORS[Math.floor(Math.random()*COLORS.length)]; }
      constructor(){ this.reset(true); }
      update(){ this.y += this.vy; this.x += this.vx; const dx = this.x - mouse.x, dy = this.y - mouse.y; const d = Math.sqrt(dx*dx+dy*dy); if (d < 100){ this.x += dx/d*0.6; this.y += dy/d*0.6; } if (this.y < -10) this.reset(false); }
      draw(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); const alphaHex = Math.round(this.alpha*255).toString(16).padStart(2,'0'); ctx.fillStyle = this.color + alphaHex; ctx.fill(); }
    }

    const particles = Array.from({ length: Math.min(220, Math.floor((W*H)/30000)) }, () => new Particle());
    function drawConnections(){ for (let i=0;i<particles.length;i++){ for (let j=i+1;j<particles.length;j++){ const dx = particles[i].x - particles[j].x; const dy = particles[i].y - particles[j].y; const d = Math.sqrt(dx*dx+dy*dy); if (d < 85){ ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(212,43,43,${(1-d/85)*0.07})`; ctx.lineWidth = 0.5; ctx.stroke(); } } } }

    function animate(){ ctx.clearRect(0,0,W,H); drawConnections(); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(animate); }
    animate();
  }

})();
