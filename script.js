// ======================================================
// Photo setup
// Add more filenames here after placing images in /images/.
// The gallery, memory cards, polaroids, and hero use this list automatically.
// ======================================================
const photos = [
  "new1.jpeg",
  "WhatsApp Image 2026-07-09 at 6.19.24 PM (2).jpeg",
  "WhatsApp Image 2026-07-09 at 6.19.24 PM.jpeg",
  "WhatsApp Image 2026-07-09 at 6.19.25 PM (1).jpeg",
  "new2.jpeg",
  "WhatsApp Image 2026-07-09 at 6.21.12 PM.jpeg",
  "WhatsApp Image 2026-07-09 at 6.26.49 PM.jpeg",
  "WhatsApp Image 2026-07-09 at 6.27.27 PM.jpeg",
  "WhatsApp Image 2026-07-09 at 7.24.56 PM.jpeg"
];

const captions = [
  "A kundipenn wrapped in gold",
  "The laugh we still remember",
  "Best friend energy forever",
  "One more piece of our story",
  "A day worth keeping",
  "Beautiful chaos, beautiful us",
  "Since school, still close",
  "The kind of moment that stays",
  "Forever favorite"
];

const memoryCopies = [
  {
    title: "The Stongest Women I Know!",
    text: "She is the proof that strength and kindness can exist togather."
  },
  {
    title: "The School Adventures",
    text: "From 5th standard to now, those days still shine."
  },
  {
    title: "Our Endless Gossips",
    text: "The talks that made everything explode."
  },
  {
    title: "Our Crazy Appi Talks",
    text: "Proof that We Both Are Appis."
  }
];

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const body = document.body;
const introModal = $("#introModal");
const continueBtn = $("#continueBtn");
const music = $("#birthdayMusic");
const musicToggle = $("#musicToggle");
const particles = $("#particles");
const heroBg = $("#heroBg");
const galleryGrid = $("#galleryGrid");
const memoryRow = $("#memoryRow");
const polaroidWall = $("#polaroidWall");
const cursorGlow = $("#cursorGlow");
const surpriseBtn = $("#surpriseBtn");

function resetToTop() {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
}

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
resetToTop();
window.addEventListener("DOMContentLoaded", resetToTop);
window.addEventListener("pageshow", resetToTop);
window.addEventListener("load", () => {
  resetToTop();
  setTimeout(resetToTop, 80);
  setTimeout(resetToTop, 300);
});
body.classList.add("modal-open");

// ======================================================
// Asset-driven sections
// ======================================================
function imagePath(file) {
  return `images/${encodeURIComponent(file)}`;
}

function buildPhotoSections() {
  if (!photos.length) return;

  heroBg.style.backgroundImage = `url("${imagePath(photos[0])}")`;

  galleryGrid.innerHTML = photos.map((photo, index) => `
    <figure class="gallery-item reveal" style="--delay:${index * 55}ms">
      <img src="${imagePath(photo)}" alt="Memory with Jackiee ${index + 1}" loading="lazy">
      <figcaption class="gallery-caption">${captions[index % captions.length]}</figcaption>
    </figure>
  `).join("");

  memoryRow.innerHTML = memoryCopies.map((item, index) => `
    <article class="memory-card reveal" style="--delay:${index * 90}ms">
      <img src="${imagePath(photos[index % photos.length])}" alt="${item.title}" loading="lazy">
      <div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </article>
  `).join("");

  const positions = [
    ["2%", "3%", "-8deg"], ["28%", "10%", "7deg"], ["57%", "2%", "-5deg"],
    ["73%", "23%", "9deg"], ["8%", "43%", "6deg"], ["37%", "39%", "-9deg"],
    ["61%", "48%", "5deg"], ["19%", "69%", "-4deg"], ["48%", "68%", "8deg"]
  ];

  polaroidWall.innerHTML = photos.map((photo, index) => {
    const [x, y, r] = positions[index % positions.length];
    return `
      <figure class="polaroid reveal" style="--x:${x}; --y:${y}; --r:${r}; --delay:${index * 70}ms">
        <img src="${imagePath(photo)}" alt="Polaroid memory ${index + 1}" loading="lazy">
        <span>${captions[index % captions.length]}</span>
      </figure>
    `;
  }).join("");
}

buildPhotoSections();

// ======================================================
// Intro, music, and smooth journey start
// ======================================================
continueBtn.addEventListener("click", async () => {
  resetToTop();
  introModal.classList.add("hidden");
  body.classList.remove("modal-open");
  body.classList.add("story-active");
  revealVisibleElements();
  launchSoftBurst(window.innerWidth / 2, window.innerHeight / 2);

  try {
    await music.play();
    musicToggle.classList.add("playing");
  } catch {
    musicToggle.classList.remove("playing");
  }
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add("playing");
    } catch {
      musicToggle.classList.remove("playing");
    }
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
  }
});

$$("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = $(button.dataset.scrollTo);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ======================================================
// Scroll reveal animations and counters
// ======================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || !body.classList.contains("story-active")) return;
    entry.target.classList.add("visible");
    if (entry.target.classList.contains("stat-card")) {
      const counter = $(".counter", entry.target);
      if (counter && !counter.dataset.done) animateCounter(counter);
    }
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.18 });

function observeReveals() {
  $$(".reveal").forEach((element) => revealObserver.observe(element));
}

function revealVisibleElements() {
  $$(".reveal").forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) element.classList.add("visible");
  });
}

function animateCounter(counter) {
  counter.dataset.done = "true";
  const target = Number(counter.dataset.target);
  const suffix = counter.dataset.suffix || "";
  const start = performance.now();
  const duration = 1700;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.floor(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

observeReveals();

const letterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || !body.classList.contains("story-active")) return;
    $$(".letter-line", entry.target).forEach((line, index) => {
      setTimeout(() => line.classList.add("visible"), index * 220);
    });
    letterObserver.unobserve(entry.target);
  });
}, { threshold: 0.35 });

letterObserver.observe($("#letter"));

// ======================================================
// Ambient motion, parallax, and timeline line
// ======================================================
function createParticles() {
  const count = Math.min(58, Math.floor(window.innerWidth / 18));
  particles.innerHTML = "";
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.setProperty("--x", `${Math.random() * 100}vw`);
    particle.style.setProperty("--drift", `${(Math.random() - 0.5) * 18}vw`);
    particle.style.setProperty("--duration", `${9 + Math.random() * 11}s`);
    particle.style.animationDelay = `${Math.random() * -12}s`;
    particles.appendChild(particle);
  }
}

createParticles();

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  requestAnimationFrame(() => {
    const scrollY = window.scrollY;
    heroBg.style.transform = `scale(1.07) translateY(${scrollY * 0.08}px)`;

    const timeline = $("#timeline");
    const rect = timeline.getBoundingClientRect();
    const progress = Math.min(Math.max((window.innerHeight * 0.55 - rect.top) / rect.height, 0), 1);
    timeline.style.setProperty("--line-progress", progress.toFixed(3));

    document.documentElement.style.setProperty("--x", `${20 + Math.sin(scrollY / 420) * 10}%`);
    document.documentElement.style.setProperty("--y", `${18 + Math.cos(scrollY / 500) * 12}%`);
    ticking = false;
  });
  ticking = true;
}, { passive: true });

window.addEventListener("resize", createParticles);

window.addEventListener("pointermove", (event) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

// ======================================================
// Random floating hearts in gallery
// ======================================================
setInterval(() => {
  if (!body.classList.contains("story-active")) return;
  const gallery = $("#gallery");
  const rect = gallery.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;

  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "❤";
  heart.style.left = `${20 + Math.random() * 60}vw`;
  heart.style.top = `${window.innerHeight - 20}px`;
  heart.style.setProperty("--size", `${0.9 + Math.random() * 1.3}rem`);
  heart.style.setProperty("--duration", `${4.5 + Math.random() * 2.5}s`);
  document.body.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}, 1100);

// ======================================================
// Final surprise effects
// ======================================================
surpriseBtn.addEventListener("click", () => {
  const rect = surpriseBtn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  launchConfetti();
  launchSoftBurst(x, y);
  launchFireworks();
});

function getBurstLayer() {
  let layer = $(".burst-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.className = "burst-layer";
    document.body.appendChild(layer);
  }
  return layer;
}

function launchSoftBurst(x, y) {
  const layer = getBurstLayer();

  for (let index = 0; index < 28; index += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--tx", `${(Math.random() - 0.5) * 260}px`);
    spark.style.setProperty("--ty", `${(Math.random() - 0.5) * 220}px`);
    layer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove());
  }

  for (let index = 0; index < 18; index += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "❤";
    heart.style.left = `${x + (Math.random() - 0.5) * 180}px`;
    heart.style.top = `${y + (Math.random() - 0.5) * 80}px`;
    heart.style.setProperty("--size", `${1 + Math.random() * 1.4}rem`);
    heart.style.setProperty("--duration", `${3 + Math.random() * 1.5}s`);
    layer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

function launchConfetti() {
  const layer = getBurstLayer();
  const colors = ["#f8a9c4", "#c6a5ff", "#d7a94f", "#ffffff", "#ff7aa9"];
  for (let index = 0; index < 120; index += 1) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.setProperty("--c", colors[index % colors.length]);
    confetti.style.setProperty("--duration", `${2.1 + Math.random() * 2.5}s`);
    confetti.style.animationDelay = `${Math.random() * 0.45}s`;
    layer.appendChild(confetti);
    confetti.addEventListener("animationend", () => confetti.remove());
  }
}

function launchFireworks() {
  const layer = getBurstLayer();
  const colors = ["#fff1a6", "#ff8fbe", "#c6a5ff", "#ffffff"];
  for (let burst = 0; burst < 4; burst += 1) {
    const originX = window.innerWidth * (0.18 + Math.random() * 0.64);
    const originY = window.innerHeight * (0.18 + Math.random() * 0.32);
    setTimeout(() => {
      for (let index = 0; index < 34; index += 1) {
        const angle = (Math.PI * 2 * index) / 34;
        const distance = 70 + Math.random() * 95;
        const firework = document.createElement("span");
        firework.className = "firework";
        firework.style.left = `${originX}px`;
        firework.style.top = `${originY}px`;
        firework.style.setProperty("--c", colors[index % colors.length]);
        firework.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
        firework.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
        layer.appendChild(firework);
        firework.addEventListener("animationend", () => firework.remove());
      }
    }, burst * 260);
  }
}

// ======================================================
// Star field for the final cinematic section
// ======================================================
const canvas = $("#starCanvas");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeStars() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(150, Math.floor(window.innerWidth / 7)) }, () => ({
    x: Math.random() * canvas.clientWidth,
    y: Math.random() * canvas.clientHeight,
    r: Math.random() * 1.6 + 0.25,
    s: Math.random() * 0.22 + 0.05
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
  stars.forEach((star) => {
    star.y += star.s;
    if (star.y > canvas.clientHeight) star.y = -2;
    ctx.globalAlpha = 0.35 + Math.sin((performance.now() * 0.001) + star.x) * 0.25;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}

resizeStars();
drawStars();
window.addEventListener("resize", resizeStars);
