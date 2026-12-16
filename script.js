/* ==========================================================
   EDIT EVERYTHING HERE ✏️
   Use {her} and {me} anywhere in the text to insert the names.
   Tip: rewrite the apology in your own words. It will mean more.
   ========================================================== */
const CONFIG = {
  herName: "[Tamana]",
  myName: "[Pranav]",
  startDate: "2026-06-01T00:00:00", // the day you became a couple
  musicFile: "assets/music.mp3",     // add your own song here (optional)
  stitchImages: ["stitch.png"], // optional Stitch pictures

  intro: {
    title: "For you, {her}",
    sub: "I made something from my heart. 💌",
    button: "Tap to open 💌",
  },

  sorry: {
    title: "I'm Sorry",
    text:
`My love {her},

I hurt you, and I am so sorry.

I believed your friends were manipulating you, and because of that I was rude to you. I judged you and them without really knowing, and I let my doubts speak louder than my love.

I was wrong. It was not true. You did nothing to deserve the way I treated you, and I take full responsibility for it. No excuses.

I know how much you love me, and I should have trusted that. Instead, I made you feel alone when you needed me to be on your side.

I'm truly sorry. From the bottom of my heart. 💗`,
  },

  realize: {
    title: "What I Realized",
    cards: [
      { front: "No one was manipulating you", back: "You think for yourself, and I should have respected that." },
      { front: "Your love was always real", back: "Every day you showed me, and I should have seen it." },
      { front: "I should have trusted you", back: "Trust is what love is built on. I'll choose it from now on." },
    ],
  },

  journey: {
    title: "Our Journey",
    counterLabel: "Together since 1 June 2026 💞",
    items: [
      { date: "1 June 2026", title: "The day we began", text: "The day my world got a little pinker. 🌸" },
      { date: "26 June 2026", title: "Our first date", text: "Write your favourite memory of it here." },
      { date: "24 August 2026", title: "A memory I treasure", text: "Something small you did that I'll never forget." },
      { date: "8 December 2026", title: "The storm", text: "We were tested, and I hurt you. But we didn't let go." },
      { date: "Today", title: "Still choosing you", text: "Stronger, wiser, and more in love. 💖" },
    ],
  },

  hard: {
    title: "The Hard Part, Together",
    text:
`I won't pretend I know what the future holds. Your family isn't ready to accept us yet, and I know that scares you. It scares me too.

But I also know this: I don't want to leave you, and you don't want to leave me. So we will face it with patience, respect, and love, as a team.`,
    hugText: "Tap Stitch for a hug 💙",
    promises: [
      "I will listen first, before I judge.",
      "I will trust you, always.",
      "I will respect your family and fight for us, patiently.",
      "I will never leave you alone in this.",
      "I will choose you, every single day.",
    ],
  },

  madeIt: {
    title: "We Made It! 🎉",
    from: "Level 1: The hard phase",
    to: "Level 2 💖",
    text: "Congratulations, my love. We passed one of the hardest phases of our relationship, together. I'm so proud of us, and I can't wait for what's next.",
  },

  forgive: {
    title: "Will you forgive me?",
    yes: "Yes 💖",
    no: "Let me think...",
    noTexts: ["Let me think...", "Are you sure? 🥺", "Pretty please? 💙", "Stitch is sad 🐨", "Just press Yes 😘"],
    final:
`Thank you, my love. 💖

I promise to love you better, trust you more, and never make you feel unheard again.

We're going to be okay. Together, forever. 💙`,
  },

  forever: {
    title: "Forever",
    letter: [
      "My dearest {her},",
      "You are my peace, my happiness and my favourite person in the whole world. I'm sorry for the pain I caused, and I'm grateful that you still love me.",
      "No matter what comes, I will stand beside you. I don't want a perfect life. I want a real one with you.",
      "I love you, today and always.",
    ],
    sign: "Yours forever, {me}",
    footer: "Made with love by {me} 💗",
  },
};

/* ==========================================================
   CODE (you don't need to touch anything below)
   ========================================================== */
const $ = (id) => document.getElementById(id);
const fill = (s) => s.replaceAll("{her}", CONFIG.herName).replaceAll("{me}", CONFIG.myName);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Fill content ---------- */
function stitchEl(index) {
  const src = CONFIG.stitchImages[index % CONFIG.stitchImages.length];
  const img = new Image();
  img.src = src;
  img.alt = "Stitch";
  return new Promise((resolve) => {
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null); // graceful fallback to emoji
  });
}

function buildContent() {
  document.title = `For ${CONFIG.herName} 💖`;
  $("introTitle").textContent = fill(CONFIG.intro.title);
  $("introSub").textContent = fill(CONFIG.intro.sub);
  $("openBtn").textContent = CONFIG.intro.button;

  $("sorryTitle").textContent = CONFIG.sorry.title;
  $("realizeTitle").textContent = CONFIG.realize.title;

  const grid = $("realizeGrid");
  CONFIG.realize.cards.forEach((c, i) => {
    const d = document.createElement("div");
    d.className = "flip";
    d.style.transitionDelay = i * 0.15 + "s";
    d.innerHTML = `<div class="flip-inner"><div class="face front">${fill(c.front)}</div><div class="face back">${fill(c.back)}</div></div>`;
    d.addEventListener("click", () => d.classList.toggle("flipped"));
    grid.appendChild(d);
  });

  $("journeyTitle").textContent = CONFIG.journey.title;
  $("counterLabel").textContent = CONFIG.journey.counterLabel;
  const tl = $("timeline");
  CONFIG.journey.items.forEach((it) => {
    const d = document.createElement("div");
    d.className = "t-item";
    d.innerHTML = `<div class="t-date">${it.date}</div><h3>${it.title}</h3><div class="card glass">${fill(it.text)}</div>`;
    tl.appendChild(d);
  });

  $("hardTitle").textContent = CONFIG.hard.title;
  $("hardText").style.whiteSpace = "pre-wrap";
  $("hardText").textContent = fill(CONFIG.hard.text);
  $("hugText").textContent = CONFIG.hard.hugText;
  const ul = $("promises");
  CONFIG.hard.promises.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = fill(p);
    ul.appendChild(li);
  });

  $("madeTitle").textContent = CONFIG.madeIt.title;
  $("lvlFrom").textContent = CONFIG.madeIt.from;
  $("lvlTo").textContent = CONFIG.madeIt.to;
  $("madeText").textContent = fill(CONFIG.madeIt.text);

  $("forgiveTitle").textContent = CONFIG.forgive.title;
  $("yesBtn").textContent = CONFIG.forgive.yes;
  $("noBtn").textContent = CONFIG.forgive.no;
  $("finalText").style.whiteSpace = "pre-wrap";
  $("finalText").textContent = fill(CONFIG.forgive.final);

  $("foreverTitle").textContent = CONFIG.forever.title;
  $("letterText").innerHTML = CONFIG.forever.letter.map((p) => `<p>${fill(p)}</p>`).join("");
  $("letterSign").textContent = fill(CONFIG.forever.sign);
  $("footMade").textContent = fill(CONFIG.forever.footer);

  // Stitch images (optional)
  stitchEl(0).then((img) => { if (img) { $("introStitch").textContent = ""; $("introStitch").appendChild(stitch.png); stitch.png.style.width = "110px"; } });
  stitchEl(1).then((img) => { if (img) { $("hugFace").textContent = ""; $("hugFace").appendChild(stitch.png); } });
}

/* ---------- Intro stars ---------- */
function buildStars() {
  const box = document.querySelector(".stars");
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("i");
    const size = Math.random() * 3 + 1;
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;--d:${2 + Math.random() * 4}s;animation-delay:${Math.random() * 3}s`;
    box.appendChild(s);
  }
}

/* ---------- Background particles (hearts / petals / sparkles) ---------- */
const bg = $("bg"), bctx = bg.getContext("2d");
let particles = [];
const EMOJIS = ["💗", "💖", "🌸", "✨", "💙", "🩷"];
function sizeCanvas(c) { c.width = innerWidth; c.height = innerHeight; }
function initParticles() {
  sizeCanvas(bg);
  const n = Math.min(32, Math.floor(innerWidth / 20));
  particles = Array.from({ length: n }, () => newParticle(true));
}
function newParticle(random) {
  return {
    x: Math.random() * bg.width,
    y: random ? Math.random() * bg.height : bg.height + 30,
    s: 12 + Math.random() * 18,
    v: 0.3 + Math.random() * 0.8,
    sway: Math.random() * Math.PI * 2,
    e: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    a: 0.25 + Math.random() * 0.4,
  };
}
function drawParticles() {
  bctx.clearRect(0, 0, bg.width, bg.height);
  particles.forEach((p, i) => {
    p.y -= p.v; p.sway += 0.02; p.x += Math.sin(p.sway) * 0.5;
    if (p.y < -40) particles[i] = newParticle(false);
    bctx.globalAlpha = p.a;
    bctx.font = p.s + "px serif";
    bctx.fillText(p.e, p.x, p.y);
  });
  requestAnimationFrame(drawParticles);
}

/* ---------- Confetti ---------- */
const cv = $("confetti"), cctx = cv.getContext("2d");
let confetti = [], confettiOn = false;
function fireConfetti(count = 160) {
  if (reduceMotion) count = 40;
  sizeCanvas(cv);
  const colors = ["#ff7aa8", "#ffc6db", "#f6d58a", "#e6d6ff", "#5aa9ff", "#ffffff"];
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: cv.width / 2 + (Math.random() - 0.5) * 120, y: cv.height * 0.55,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 16 - 4,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.3, c: colors[Math.floor(Math.random() * colors.length)],
      heart: Math.random() < 0.25, life: 0,
    });
  }
  if (!confettiOn) { confettiOn = true; stepConfetti(); }
}
function stepConfetti() {
  cctx.clearRect(0, 0, cv.width, cv.height);
  confetti.forEach((p) => {
    p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
    cctx.save(); cctx.translate(p.x, p.y); cctx.rotate(p.r);
    cctx.globalAlpha = Math.max(0, 1 - p.life / 170);
    if (p.heart) { cctx.font = "18px serif"; cctx.fillText("💗", 0, 0); }
    else { cctx.fillStyle = p.c; cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
    cctx.restore();
  });
  confetti = confetti.filter((p) => p.life < 170 && p.y < cv.height + 40);
  if (confetti.length) requestAnimationFrame(stepConfetti);
  else { confettiOn = false; cctx.clearRect(0, 0, cv.width, cv.height); }
}

/* ---------- Heart explosion ---------- */
function heartBurst(x, y, n = 34) {
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "boom";
    h.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 190;
    h.style.left = x + "px"; h.style.top = y + "px";
    h.style.setProperty("--x", Math.cos(ang) * dist + "px");
    h.style.setProperty("--y", Math.sin(ang) * dist + "px");
    h.style.setProperty("--r", (Math.random() - 0.5) * 120 + "deg");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1700);
  }
}

/* ---------- Typewriter ---------- */
let typed = false;
function typeSorry() {
  if (typed) return; typed = true;
  const el = $("sorryText"), text = fill(CONFIG.sorry.text);
  if (reduceMotion) { el.textContent = text; return; }
  let i = 0;
  (function tick() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, /[.,!?]/.test(text[i - 1]) ? 120 : 32);
  })();
}

/* ---------- Live counter ---------- */
function updateCounter() {
  const diff = Math.max(0, Date.now() - new Date(CONFIG.startDate).getTime());
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24,
        m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  $("cDays").textContent = d; $("cHours").textContent = h; $("cMins").textContent = m; $("cSecs").textContent = s;
  $("footCounter").textContent = `Together for ${d} days, ${h} hours, ${m} minutes and ${s} seconds 💞`;
}

/* ---------- Scroll reveal ---------- */
function setupObservers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.id === "sorryText" || e.target.closest("#sorry .card")) typeSorry();
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".reveal, .flip, .t-item").forEach((el) => io.observe(el));

  // promises one by one
  const pio = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    document.querySelectorAll("#promises li").forEach((li, i) => setTimeout(() => li.classList.add("in"), i * 700));
    pio.disconnect();
  }, { threshold: 0.3 });
  pio.observe($("promises"));

  // celebration
  const mio = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    setTimeout(() => fireConfetti(200), 500);
    mio.disconnect();
  }, { threshold: 0.5 });
  mio.observe($("madeit"));
}

/* ---------- Stitch hug ---------- */
function setupHug() {
  const btn = $("hugBtn");
  btn.addEventListener("click", (e) => {
    btn.classList.remove("hugging"); void btn.offsetWidth; btn.classList.add("hugging");
    const r = btn.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 14);
    $("hugText").textContent = "Stitch says: 'Ohana means family. You're loved.' 💙";
  });
}

/* ---------- Forgiveness ---------- */
function setupForgive() {
  const yes = $("yesBtn"), no = $("noBtn");
  let tries = 0, scale = 1;

  const dodge = (e) => {
    if (e) e.preventDefault();
    tries++;
    scale = Math.max(0.45, scale - 0.1);
    no.textContent = CONFIG.forgive.noTexts[tries % CONFIG.forgive.noTexts.length];
    no.classList.add("run");
    const w = no.offsetWidth, h = no.offsetHeight, pad = 12;
    const x = pad + Math.random() * (innerWidth - w - pad * 2);
    const y = 80 + Math.random() * (innerHeight - h - 160);
    no.style.left = x + "px"; no.style.top = y + "px";
    no.style.transform = `scale(${scale})`;
    yes.style.transform = `scale(${Math.min(1.5, 1 + tries * 0.06)})`;
  };
  ["pointerenter", "touchstart", "click"].forEach((ev) => no.addEventListener(ev, dodge, { passive: false }));

  yes.addEventListener("click", () => {
    const r = yes.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 46);
    fireConfetti(260);
    $("finalMsg").hidden = false;
    $("forgiveBox").style.display = "none";
    $("finalMsg").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* ---------- Music ---------- */
let audio = null, playing = false;
function setupMusic() {
  const btn = $("musicBtn");
  audio = new Audio(CONFIG.musicFile);
  audio.loop = true; audio.volume = 0.5;
  audio.addEventListener("canplaythrough", () => { btn.hidden = false; }, { once: true });
  audio.addEventListener("error", () => { btn.hidden = true; });
  btn.addEventListener("click", () => {
    if (playing) { audio.pause(); } else { audio.play().catch(() => {}); }
    playing = !playing; btn.classList.toggle("playing", playing);
  });
}

/* ---------- Ripple + cursor ---------- */
function setupFx() {
  document.addEventListener("pointerdown", (e) => {
    const r = document.createElement("span");
    r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    document.body.appendChild(r); setTimeout(() => r.remove(), 700);
  });
  const cur = $("cursor");
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px";
  });
}

/* ---------- Open button ---------- */
function setupOpen() {
  $("openBtn").addEventListener("click", () => {
    $("intro").classList.add("hide");
    document.body.classList.remove("locked");
    document.body.classList.add("opened");
    if (audio) { audio.play().then(() => { playing = true; $("musicBtn").classList.add("playing"); }).catch(() => {}); }
    heartBurst(innerWidth / 2, innerHeight / 2, 30);
    window.scrollTo(0, 0);
  });
}

/* ---------- Start ---------- */
buildContent();
buildStars();
initParticles();
if (!reduceMotion) drawParticles();
setupObservers();
setupHug();
setupForgive();
setupMusic();
setupFx();
setupOpen();
updateCounter();
setInterval(updateCounter, 1000);
addEventListener("resize", () => { sizeCanvas(bg); sizeCanvas(cv); });