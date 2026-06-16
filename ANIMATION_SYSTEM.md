# ANIMATION SYSTEM — Immersive Demo Quality
> Hand this file to any AI. Tell it your elements. It will apply this exact animation system.

---

## WHAT THIS FILE IS

This is a complete animation instruction set based on a high-quality immersive web demo.
Every animation here is **production-grade**, **GPU-accelerated**, and **copy-paste ready**.

When you use this file with another AI, tell it:
1. Your project elements (what's on the page)
2. Your colors / fonts
3. Which animations from this file to apply to which element

---

## CORE PHILOSOPHY

| Rule | Why |
|------|-----|
| Never use `setTimeout` for visual animation | Janky, unreliable |
| Always use `requestAnimationFrame` for canvas/3D | Smooth 60fps |
| Use `cubic-bezier(0.16, 1, 0.3, 1)` for reveals | Snappy ease-out feel |
| Use `IntersectionObserver` for scroll triggers | No scroll listener needed |
| Use `transform` + `opacity` only for CSS animation | Triggers GPU composite layer |
| Never animate `width`, `height`, `top`, `left` | Causes layout reflow = jank |
| Velocity + damping for drag interactions | Feels physical and alive |

---

## ANIMATION 1 — HERO TEXT REVEAL

**What it does:** Text fades up from below on page load. Each line staggers.

**Source:** CSS keyframe + animation-delay

```css
.reveal {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.delay-1 { animation-delay: 0.2s; }
.delay-2 { animation-delay: 0.4s; }
.delay-3 { animation-delay: 0.6s; }
.delay-4 { animation-delay: 0.8s; }

@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0); }
}
```

**How to apply:** Add class `reveal` + `delay-N` to any element you want to animate in on load.

**Customise:**
- Change `translateY(30px)` → `translateY(60px)` for more dramatic entry
- Change `1s` → `0.6s` for faster feel
- Use `translateX(-30px)` for slide-in from left

---

## ANIMATION 2 — SCROLL REVEAL (IntersectionObserver)

**What it does:** Elements animate in as they enter the viewport while scrolling.

**Source:** JavaScript IntersectionObserver

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = parseInt(entry.target.dataset.delay || 0);
    setTimeout(() => entry.target.classList.add('visible'), delay);
  });
}, { threshold: 0.1 });

document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
```

```css
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.scroll-reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

**HTML usage:**
```html
<div class="scroll-reveal" data-delay="0">First card</div>
<div class="scroll-reveal" data-delay="100">Second card</div>
<div class="scroll-reveal" data-delay="200">Third card</div>
```

**Variants:**
```css
/* Slide from left */
.reveal-left { opacity: 0; transform: translateX(-40px); transition: ... }
.reveal-left.visible { opacity: 1; transform: translateX(0); }

/* Slide from right */
.reveal-right { opacity: 0; transform: translateX(40px); transition: ... }
.reveal-right.visible { opacity: 1; transform: translateX(0); }

/* Scale up */
.reveal-scale { opacity: 0; transform: scale(0.85); transition: ... }
.reveal-scale.visible { opacity: 1; transform: scale(1); }
```

---

## ANIMATION 3 — CUSTOM CURSOR

**What it does:** Large ring follows mouse with lag. Small dot follows exactly. Ring grows on hover.

**Source:** JavaScript RAF loop

```html
<div class="cursor" id="cursor"></div>
<div class="cursor-dot" id="cursor-dot"></div>
```

```css
body { cursor: none; }

.cursor {
  width: 36px; height: 36px;
  border: 1px solid rgba(108,99,255,0.6);
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s, background 0.3s, border-color 0.3s;
}
.cursor-dot {
  width: 5px; height: 5px;
  background: #6C63FF;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
}
.cursor.hover {
  width: 60px; height: 60px;
  background: rgba(108,99,255,0.08);
  border-color: #6C63FF;
}
```

```js
const cursor = document.getElementById('cursor');
const dot    = document.getElementById('cursor-dot');
let cx = 0, cy = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  tx = e.clientX; ty = e.clientY;
  dot.style.left = tx + 'px';
  dot.style.top  = ty + 'px';
});

(function moveCursor() {
  cx += (tx - cx) * 0.12; // 0.12 = lag amount (lower = more lag)
  cy += (ty - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top  = cy + 'px';
  requestAnimationFrame(moveCursor);
})();

// Add hover state to interactive elements
document.querySelectorAll('button, a, .card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});
```

**Customise lag:** Change `0.12` → `0.06` for more dramatic lag, `0.25` for tighter follow.

---

## ANIMATION 4 — MAGNETIC BUTTONS

**What it does:** Button physically moves toward cursor when hovered. Snaps back on leave.

**Source:** JavaScript mousemove on element

```js
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r  = el.getBoundingClientRect();
    const mx = e.clientX - r.left  - r.width  / 2;
    const my = e.clientY - r.top   - r.height / 2;
    el.style.transform = `translate(${mx * 0.18}px, ${my * 0.18}px)`;
    // 0.18 = pull strength. Higher = more pull.
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
    el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
  });
});
```

**HTML usage:** Add class `magnetic` to any button.

---

## ANIMATION 5 — SCROLL PROGRESS BAR

**What it does:** Thin gradient line at top of page grows as user scrolls.

```html
<div class="progress-bar" id="progress"></div>
```

```css
.progress-bar {
  position: fixed;
  top: 0; left: 0;
  height: 2px;
  width: 0%;
  background: linear-gradient(to right, #6C63FF, #FF6584, #43CBFF);
  z-index: 1000;
  transition: width 0.1s linear;
}
```

```js
window.addEventListener('scroll', () => {
  const total = document.body.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width =
    (window.scrollY / total * 100) + '%';
});
```

---

## ANIMATION 6 — COUNT UP NUMBERS

**What it does:** Numbers animate from 0 to target when they enter viewport.

```js
function countUp(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  let current  = 0;
  const step   = target / 70;
  const iv = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current) + suffix;
    if (current >= target) clearInterval(iv);
  }, 14);
}

const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    if (!el.dataset.counted) {
      el.dataset.counted = '1';
      countUp(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.count-num').forEach(el => obs.observe(el));
```

**HTML usage:**
```html
<span class="count-num" data-target="2500" data-suffix="+">0</span>
<span class="count-num" data-target="98"   data-suffix="%">0</span>
<span class="count-num" data-target="60"   data-suffix="fps">0</span>
```

---

## ANIMATION 7 — NAVBAR SCROLL STATE

**What it does:** Navbar becomes frosted glass with border after scrolling 60px.

```js
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});
```

```css
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  padding: 1.5rem 3rem;
  transition: background 0.4s, padding 0.4s, border 0.4s;
}
.nav.scrolled {
  background: rgba(5, 5, 8, 0.85);
  backdrop-filter: blur(12px);
  padding: 1rem 3rem;
  border-bottom: 1px solid #111;
}
```

---

## ANIMATION 8 — BACKGROUND PARTICLE CANVAS (Canvas 2D)

**What it does:** Floating colored particles rise upward. Lines connect nearby particles. Mouse repels them.

**Source:** Canvas 2D API + RAF loop

```js
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let W, H;
const mouse  = { x: -999, y: -999 };

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

const COLORS = ['#6C63FF', '#FF6584', '#43CBFF']; // ← CHANGE to your brand colors

class Particle {
  reset(init) {
    this.x = Math.random() * W;
    this.y = init ? Math.random() * H : H + 10;
    this.r  = Math.random() * 1.4 + 0.3;
    this.vy = -(Math.random() * 0.35 + 0.08);
    this.vx = (Math.random() - 0.5) * 0.2;
    this.alpha = Math.random() * 0.45 + 0.08;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
  }
  constructor() { this.reset(true); }
  update() {
    this.y += this.vy; this.x += this.vx;
    // Mouse repel
    const dx = this.x - mouse.x, dy = this.y - mouse.y;
    const d  = Math.sqrt(dx*dx + dy*dy);
    if (d < 100) { this.x += dx/d * 0.6; this.y += dy/d * 0.6; }
    if (this.y < -10) this.reset(false);
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.fillStyle = this.color + Math.round(this.alpha * 255).toString(16).padStart(2,'0');
    ctx.fill();
  }
}

const particles = Array.from({ length: 200 }, () => new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i+1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx*dx + dy*dy);
      if (d < 85) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(108,99,255,${(1 - d/85) * 0.07})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, W, H);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();
```

**CSS for canvas:**
```css
#bg-canvas {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  z-index: 0;
  pointer-events: none;
}
/* All content above canvas */
.content { position: relative; z-index: 1; }
```

**Customise:**
- `length: 200` → more/fewer particles
- `COLORS` → your brand colors
- `d < 85` → connection distance
- `0.07` → connection line opacity

---

## ANIMATION 9 — THREE.JS 3D OBJECT

**What it does:** 3D mesh rotates in scene. Multiple colored point lights orbit it. Drag to rotate. Mouse parallax.

**Requires:** Three.js CDN
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
```

**Minimal setup:**
```js
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(W, H);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const scene  = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, W/H, 0.1, 100);
camera.position.z = 4;

// Lights (3-point colored lighting)
scene.add(new THREE.AmbientLight(0xffffff, 0.15));
const l1 = new THREE.PointLight(0x6C63FF, 4, 12); l1.position.set(4,4,4); scene.add(l1);
const l2 = new THREE.PointLight(0xFF6584, 4, 12); l2.position.set(-4,-2,2); scene.add(l2);
const l3 = new THREE.PointLight(0x43CBFF, 2.5, 10); l3.position.set(0,4,-2); scene.add(l3);

// Mesh
const geo  = new THREE.TorusKnotGeometry(1.1, 0.35, 200, 32);
const mat  = new THREE.MeshStandardMaterial({ color: 0x9988ff, metalness: 0.75, roughness: 0.15 });
const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

// Drag rotation
let isDrag=false, pX=0, pY=0, vX=0, vY=0;
canvas.addEventListener('mousedown', e=>{isDrag=true; pX=e.clientX; pY=e.clientY;});
window.addEventListener('mouseup', ()=>isDrag=false);
window.addEventListener('mousemove', e=>{
  if(!isDrag) return;
  vX=(e.clientX-pX)*0.012; vY=(e.clientY-pY)*0.012;
  pX=e.clientX; pY=e.clientY;
});

// Mouse parallax
let mx=0, my=0;
window.addEventListener('mousemove', e=>{
  mx=(e.clientX/innerWidth-0.5)*2;
  my=(e.clientY/innerHeight-0.5)*2;
});

let t=0;
function animate() {
  requestAnimationFrame(animate);
  t += 0.005;
  vX*=0.94; vY*=0.94;
  mesh.rotation.y += 0.005 + vX;
  mesh.rotation.x += 0.003 + vY;
  // Light orbit
  l1.position.x = Math.sin(t*0.8)*5; l1.position.y = Math.cos(t*0.6)*5;
  l2.position.x = Math.cos(t*0.5)*5; l2.position.z = Math.sin(t*0.7)*5;
  // Parallax
  camera.position.x += (mx*0.5 - camera.position.x)*0.05;
  camera.position.y += (-my*0.5 - camera.position.y)*0.05;
  camera.lookAt(scene.position);
  renderer.render(scene, camera);
}
animate();
```

**Available geometries (swap into `geo`):**
```js
new THREE.TorusKnotGeometry(1.1, 0.35, 200, 32)   // twisted knot
new THREE.IcosahedronGeometry(1.5, 1)               // low-poly sphere
new THREE.TorusGeometry(1.2, 0.45, 80, 160)         // donut
new THREE.OctahedronGeometry(1.6, 0)                // diamond
new THREE.SphereGeometry(1.4, 64, 64)               // sphere
new THREE.BoxGeometry(1.5, 1.5, 1.5)                // cube
```

---

## ANIMATION 10 — MARQUEE TICKER

**What it does:** Infinite scrolling text band across screen.

```html
<div class="marquee-wrap">
  <div class="marquee">
    <span>Item One</span><span>•</span>
    <span>Item Two</span><span>•</span>
    <!-- repeat items twice for seamless loop -->
    <span>Item One</span><span>•</span>
    <span>Item Two</span><span>•</span>
  </div>
</div>
```

```css
.marquee-wrap { overflow: hidden; border-top: 1px solid #111; border-bottom: 1px solid #111; }
.marquee {
  display: flex;
  gap: 2rem;
  white-space: nowrap;
  width: max-content;
  animation: marquee 20s linear infinite;
}
.marquee span { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #333; }

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); } /* -50% because content doubled */
}
```

**Reverse direction:** `translateX(0)` ↔ `translateX(50%)` and start from `-50%`.

---

## ANIMATION 11 — PARALLAX HERO

**What it does:** Hero content moves slower than scroll speed — creates depth.

```js
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  document.querySelector('.hero-content').style.transform =
    `translateY(${sy * 0.12}px)`; // 0.12 = parallax factor
});
```

**Multiple layers at different speeds:**
```js
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  document.querySelector('.layer-front').style.transform = `translateY(${sy * 0.05}px)`;
  document.querySelector('.layer-mid').style.transform   = `translateY(${sy * 0.12}px)`;
  document.querySelector('.layer-back').style.transform  = `translateY(${sy * 0.25}px)`;
});
```

---

## ANIMATION 12 — GRADIENT TEXT

**What it does:** Text fills with animated gradient.

```css
.gradient-text {
  background: linear-gradient(135deg, #6C63FF, #FF6584, #43CBFF);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Animated version */
.gradient-text-animated {
  background: linear-gradient(135deg, #6C63FF, #FF6584, #43CBFF, #6C63FF);
  background-size: 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 4s ease infinite;
}

@keyframes gradientShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

---

## HOW TO USE THIS FILE WITH ANOTHER AI

Paste this entire file into the AI and say:

```
I have the following elements on my page:
- [list your elements here]

My brand colors are: [your colors]
My font is: [your font]

Apply the following animations:
- [element] → Animation 1 (hero reveal), delay-2
- [element] → Animation 2 (scroll reveal), slide from left
- [element] → Animation 6 (count up), target="500", suffix="+"
- [element] → Animation 4 (magnetic button)
- Background → Animation 8 (particles), color #yourcolor
- [etc.]

Generate the complete HTML + CSS + JS for my page using this animation system.
```

---

## QUICK REFERENCE

| Animation | Trigger | Tech |
|-----------|---------|------|
| Hero text reveal | Page load | CSS keyframe |
| Scroll reveal | Enter viewport | IntersectionObserver |
| Custom cursor | Mouse move | RAF loop |
| Magnetic button | Mouse hover | mousemove transform |
| Scroll progress | Scroll | scroll event |
| Count up | Enter viewport | IntersectionObserver + setInterval |
| Navbar glass | Scroll > 60px | scroll + classList |
| Particle canvas | Always | Canvas 2D + RAF |
| 3D object | Always | Three.js + RAF |
| Marquee | Always | CSS animation |
| Parallax | Scroll | scroll + transform |
| Gradient text | Always / hover | CSS gradient |

---

*Generated from Immersive Demo — Three.js r128 + Vanilla JS + Canvas 2D*
