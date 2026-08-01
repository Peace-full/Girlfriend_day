"use strict";

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1532457637831114892/ycw-zk6lUPx0A4pq9I8YR-mbQkC6S8d7zOLl7644hy3l7tE3A8CvBlx91Jc_3InL2Qn5";

const START_DATE = new Date("2024-04-09T00:00:00");

const PLAYLIST = [
  // 📝 Put your song filenames here (one per line)
  // Supported: .mp3, .ogg, .wav, .m4a
  //"music/Aasan Nahin Yahan - Arijit Singh.mp3",
  "music/Kesariya.mp3",
  "music/Raataan Lambiyan.mp3",
  "music/I Wanna Be Yours.mp3",
];

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let currentTrack = 0;
let musicStarted = false;
let musicStarting = false;

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1500);
});

function initFloatingHearts() {
  if (REDUCED_MOTION) return;
  const container = document.getElementById("floatingHearts");
  const emojis = ["💕", "💖", "💗", "💌", "✨", "🌸", "🌷"];
  for (let i = 0; i < 16; i++) {
    const h = document.createElement("div");
    h.className = "floating-heart";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = (Math.random() * 12 + 11) + "px";
    h.style.animationDuration = (Math.random() * 20 + 15) + "s";
    h.style.animationDelay = Math.random() * 20 + "s";
    container.appendChild(h);
  }
}

function initParticles() {
  if (REDUCED_MOTION) return;
  const container = document.getElementById("particles");
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.width = p.style.height = (Math.random() * 4 + 2) + "px";
    p.style.animationDuration = (Math.random() * 15 + 10) + "s";
    p.style.animationDelay = Math.random() * 15 + "s";
    container.appendChild(p);
  }
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = Array.prototype.indexOf.call(reveals, entry.target);
        entry.target.style.transitionDelay = Math.min(index * 45, 400) + "ms";
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => observer.observe(el));
}

function calculateDays() {
  const today = new Date();
  const diffTime = Math.abs(today - START_DATE);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const el = document.getElementById("daysCount");
  let current = 0;
  const increment = Math.ceil(diffDays / 60);
  const timer = setInterval(() => {
    current += increment;
    if (current >= diffDays) { current = diffDays; clearInterval(timer); }
    el.textContent = current.toLocaleString();
  }, 30);
}

function updateDetailedTime() {
  const startMs = START_DATE.getTime();
  const now = Date.now();
  const diff = now - startMs;

  const secondsPerMinute = 60;
  const secondsPerHour = secondsPerMinute * 60;
  const secondsPerDay = secondsPerHour * 24;

  const totalSeconds = Math.floor(diff / 1000);
  const todaySeconds = totalSeconds % secondsPerDay;
  const days = Math.floor(totalSeconds / secondsPerDay);
  const hours = Math.floor(todaySeconds / secondsPerHour);
  const minutes = Math.floor((todaySeconds % secondsPerHour) / secondsPerMinute);
  const seconds = todaySeconds % secondsPerMinute;

  document.getElementById("tDays").textContent = String(days);
  document.getElementById("tHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("tMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("tSeconds").textContent = String(seconds).padStart(2, "0");
}

function charDelay(char, base) {
  if ("…".includes(char)) return base * 12;
  if ("。！？.!?".includes(char)) return base * 10;
  if ("，、；：,;:".includes(char)) return base * 5;
  return base + Math.random() * base * 0.5;
}

/*)
async function typewriter(el, speed = 70) {
  el.style.display = "block";
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  cursor.textContent = "_";

  const lines = [];
  const paragraphs = el.querySelectorAll("p");
  for (const p of paragraphs) {
    lines.push({ p, html: p.innerHTML, text: p.textContent });
    p.innerHTML = "";
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const wrapper = document.createElement("span");
    line.p.appendChild(wrapper);
    line.p.appendChild(cursor);

    for (const char of line.text) {
      wrapper.textContent += char;
      await new Promise(r => setTimeout(r, charDelay(char, speed)));
    }

    wrapper.innerHTML = line.html;
    if (i < lines.length - 1) {
      await new Promise(r => setTimeout(r, speed * 8));
    }
  }

  cursor.classList.add("typewriter-cursor--done");
  await new Promise(r => setTimeout(r, 3600));
  cursor.remove();
}
*/

let isLetterVisible = false;
let typewriterFinished = false;

async function typewriter(el, speed = 70) {
  el.style.display = "block";
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  cursor.textContent = "_";

  const lines = [];
  const paragraphs = el.querySelectorAll("p");
  for (const p of paragraphs) {
    lines.push({ p, html: p.innerHTML, text: p.textContent });
    p.innerHTML = "";
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const wrapper = document.createElement("span");
    line.p.appendChild(wrapper);
    line.p.appendChild(cursor);

    for (const char of line.text) {
      while (!isLetterVisible) {
        await new Promise(r => setTimeout(r, 200));
      }

      wrapper.textContent += char;
      await new Promise(r => setTimeout(r, charDelay(char, speed)));
    }

    wrapper.innerHTML = line.html;
    if (i < lines.length - 1) {
      await new Promise(r => setTimeout(r, speed * 8));
    }
  }

  cursor.classList.add("typewriter-cursor--done");
  await new Promise(r => setTimeout(r, 3600));
  cursor.remove();

  typewriterFinished = true;
}

let typewriterRunning = false;
async function runTypewriter() {
  if (typewriterRunning) return;
  typewriterRunning = true;
  const letter = document.getElementById("loveLetter");
  try {
    // the letter text lives in the HTML now — one place to edit, not two
    await typewriter(letter, 70);
  } finally {
    typewriterRunning = false;
  }
}

function replayTypewriter() {
  if (typewriterRunning) return;
  typewriterFinished = false;
  runTypewriter();
}

function showLove() {
  const msg = document.getElementById("loveMessage");
  msg.style.display = "block";
  createHeartBurst();
  fireConfetti();
}

function showHug() {
  const msg = document.getElementById("hugMessage");
  msg.style.display = "block";
  setTimeout(() => { msg.style.display = "none"; }, 3000);
  fireConfetti();
}

function initMusicSystem() {
  const audio = document.getElementById("bgMusic");
  const disc = document.getElementById("musicDisc");
  const info = document.getElementById("discInfo");

  if (disc) {
    disc.addEventListener("click", toggleMusic);
    disc.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleMusic(); }
    });
  }

  if (!audio || PLAYLIST.length === 0) return;

  function getTrackName(path) {
    return path.replace("music/", "").replace(".mp3", "").replace(/_/g, " ");
  }

  function loadTrack(index) {
    currentTrack = index % PLAYLIST.length;
    audio.src = PLAYLIST[currentTrack];
    audio.load();
    if (info) {
      info.textContent = `♪ ${getTrackName(PLAYLIST[currentTrack])}`;
    }
  }

  function startMusic() {
    if (musicStarted || musicStarting) return;
    musicStarting = true;
    loadTrack(0);
    audio.play().then(() => {
      musicStarted = true;
      musicStarting = false;
      disc.classList.add("spinning");
      if (info) info.textContent = `♪ ${getTrackName(PLAYLIST[currentTrack])}`;
    }).catch(() => {
      if (!musicStarted) {
        musicStarting = false;
        if (info) info.textContent = "tap anywhere to play 💕";
      }
    });
  }

  function toggleMusic() {
    if (!musicStarted) {
      startMusic();
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => {});
      disc.classList.add("spinning");
      if (info) info.textContent = `♪ ${getTrackName(PLAYLIST[currentTrack])}`;
    } else {
      audio.pause();
      disc.classList.remove("spinning");
      if (info) info.textContent = "paused 💕";
    }
  }

  audio.onended = () => {
    loadTrack(currentTrack + 1);
    if (musicStarted) {
      audio.play().catch(() => {});
    }
  };

  audio.onerror = () => {
    if (info) info.textContent = "no music files found 🎵";
    disc.style.opacity = "0.5";
  };

  function pauseForBackground() {
    if (!musicStarted || audio.paused) return;
    audio.pause();
    disc.classList.remove("spinning");
    if (info) info.textContent = "paused 💕";
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseForBackground();
  });

  window.addEventListener("pagehide", pauseForBackground);

  document.addEventListener("pointerdown", () => {
    if (musicStarted) return;
    musicStarting = false;
    startMusic();
  }, { once: true, passive: true });

  startMusic();
}

function sendTagToDiscord(tagText) {
  fetch(DISCORD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: `💝 **She tapped a reason she adores you:**\n\n"${tagText}"\n\n*${new Date().toLocaleString()}*`
    })
  }).catch(console.error);
}

function popTag(el) {
  el.classList.remove("tag-pop");
  void el.offsetWidth; // restart the animation
  el.classList.add("tag-pop");
  createMiniHeart(el);
  sendTagToDiscord(el.textContent.trim());
}

function triggerDaddyEasterEgg() {
  const egg = document.getElementById("daddyEgg");
  if (egg && !egg.classList.contains("show")) {
    egg.classList.add("show");
    fireConfetti();
    createHeartBurst();
    setTimeout(() => {
      egg.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 300);
  }
}

function initTags() {
  const tagsBox = document.getElementById("tagsBox");
  if (!tagsBox) return;
  tagsBox.addEventListener("click", (e) => {
    const tag = e.target.closest(".tag");
    if (!tag) return;
    popTag(tag);
    if (tag.dataset.easter === "daddy") triggerDaddyEasterEgg();
  });
  tagsBox.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const tag = e.target.closest(".tag");
    if (!tag) return;
    e.preventDefault();
    tag.click();
  });
}

let footerTapCount = 0;
let footerTimer = null;
function initFooterEasterEgg() {
  const footer = document.getElementById("footerHearts");
  if (!footer) return;
  footer.addEventListener("click", () => {
    footerTapCount++;
    if (footerTimer) clearTimeout(footerTimer);
    footerTimer = setTimeout(() => { footerTapCount = 0; }, 3000);
    if (footerTapCount === 5) {
      footerTapCount = 0;
      const egg = document.createElement("div");
      egg.style.cssText = "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(255,253,248,0.97);padding:30px;border-radius:18px;z-index:10000;text-align:center;box-shadow:0 20px 60px rgba(60,40,25,0.25);border:2px solid rgba(150,64,79,0.25);max-width:320px;animation:eggReveal 0.6s cubic-bezier(0.34,1.56,0.64,1);";
      egg.innerHTML = `
        <div style="font-size:40px;margin-bottom:12px;">💕🎀💕</div>
        <div style="font-family:'Caveat',cursive;font-size:24px;color:#96404f;line-height:1.5;">
          You found my secret message, my good girl...<br>
          I love you more than all the stars in the sky. 🌙💗
        </div>
        <div style="font-size:30px;margin-top:12px;">💝 💖 💗</div>
        <button onclick="this.parentElement.remove()" style="margin-top:16px;padding:10px 24px;border:none;border-radius:12px;background:#c15b6b;color:white;font-family:'Caveat',cursive;font-weight:700;font-size:18px;cursor:pointer;">close 💕</button>
      `;
      document.body.appendChild(egg);
      fireConfetti();
      createHeartBurst();
    }
  });
}

function createMiniHeart(el) {
  if (REDUCED_MOTION) return;
  const rect = el.getBoundingClientRect();
  const h = document.createElement("div");
  h.textContent = "💕";
  h.style.cssText = "position:fixed;left:" + (rect.left + rect.width/2) + "px;top:" + rect.top + "px;font-size:18px;pointer-events:none;z-index:9998;transition:all 0.8s ease-out;";
  document.body.appendChild(h);
  requestAnimationFrame(() => { h.style.transform = "translateY(-60px) scale(0)"; h.style.opacity = "0"; });
  setTimeout(() => h.remove(), 800);
}

function createHeartBurst() {
  if (REDUCED_MOTION) return;
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("div");
    h.className = "heart-burst";
    h.textContent = ["💕","💖","💗","💝","💘","🎀"][Math.floor(Math.random()*6)];
    h.style.left = "50%";
    h.style.top = "50%";
    document.body.appendChild(h);
    requestAnimationFrame(() => {
      const angle = (Math.PI * 2 * i) / 14;
      const dist = 90 + Math.random() * 110;
      h.style.transform = "translate(" + Math.cos(angle)*dist + "px, " + Math.sin(angle)*dist + "px) scale(0)";
      h.style.opacity = "0";
    });
    setTimeout(() => h.remove(), 1000);
  }
}

function fireConfetti() {
  if (REDUCED_MOTION) return;
  const colors = ["#c15b6b","#ecc3ca","#e9b98c","#d3a04e","#a99ac4","#9fb093","#8ea7c2","#96404f"];
  for (let i = 0; i < 45; i++) {
    const c = document.createElement("div");
    c.className = "confetti-piece";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.width = (Math.random() * 7 + 4) + "px";
    c.style.height = (Math.random() * 7 + 4) + "px";
    c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    c.style.animation = "confettiFall " + (Math.random() * 2 + 2) + "s linear forwards";
    c.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}

/* gentle drifting orbs + scroll parallax, driven in one rAF loop */
function initOrbMotion() {
  if (REDUCED_MOTION) return;
  const orbs = [...document.querySelectorAll(".orb")];
  if (!orbs.length) return;
  const start = Date.now();
  let lastY = 0;
  function tick() {
    const t = (Date.now() - start) / 1000;
    const y = window.scrollY;
    orbs.forEach((orb, i) => {
      const amp = 16 + i * 9;
      const speed = 0.16 + i * 0.05;
      const phase = i * 1.8;
      const dx = Math.sin(t * speed + phase) * amp;
      const dy = Math.cos(t * speed * 0.75 + phase) * amp * 0.6 + y * (0.05 + i * 0.035);
      orb.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0)";
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* little hearts that follow the cursor on desktop */
function initHeartTrail() {
  if (REDUCED_MOTION) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const emojis = ["💕", "💗", "🌷", "✨"];
  let last = 0;
  document.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - last < 90) return;
    last = now;
    const h = document.createElement("span");
    h.className = "trail-heart";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = e.clientX + "px";
    h.style.top = e.clientY + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 950);
  }, { passive: true });
}

function checkSecretKeywords(msg) {
  const lower = msg.toLowerCase();
  const keywords = ["daddy", "good girl", "love you daddy", "i love you daddy", "your good girl", "my daddy"];
  const match = keywords.find(k => lower.includes(k));
  if (match) {
    setTimeout(() => {
      fireConfetti();
      createHeartBurst();
      const flashMsg = document.createElement("div");
      flashMsg.style.cssText = "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px;z-index:10001;pointer-events:none;animation:eggReveal 1.5s ease-out forwards;text-align:center;font-family:'Caveat',cursive;color:#96404f;";
      flashMsg.innerHTML = "💕 That's my good girl! 💕";
      document.body.appendChild(flashMsg);
      setTimeout(() => flashMsg.remove(), 2000);
    }, 500);
  }
}

async function sendMessage() {
  const textarea = document.getElementById("secretMsg");
  const status = document.getElementById("msgStatus");
  const msg = textarea.value.trim();

  if (!msg) {
    status.textContent = "💭 type something first, silly!";
    status.className = "msg-status error";
    return;
  }

  checkSecretKeywords(msg);

  status.textContent = "📡 sending...";
  status.className = "msg-status sending";

  try {
    const response = await fetch(DISCORD_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `💌 **New message from your girlfriend!**\n\n${msg}\n\n*${new Date().toLocaleString()}*`
      })
    });

    if (response.ok) {
      status.textContent = "✅ message delivered!";
      status.className = "msg-status success";
      textarea.value = "";
      fireConfetti();
      createHeartBurst();
    } else {
      throw new Error("Failed");
    }
  } catch (err) {
    status.textContent = "❌ failed to send. try again!";
    status.className = "msg-status error";
    console.error(err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initFloatingHearts();
  initParticles();
  initScrollReveal();
  calculateDays();
  updateDetailedTime();
  setInterval(updateDetailedTime, 1000);

  const letterEl = document.getElementById("loveLetter");
  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isLetterVisible = entry.isIntersecting;
      if (isLetterVisible && !typewriterRunning && !typewriterFinished) {
        runTypewriter();
      }
    });
  }, { threshold: 0.2 });

  if (letterEl) letterObserver.observe(letterEl);

  const replayBtn = document.getElementById("replayBtn");
  if (replayBtn) replayBtn.addEventListener("click", replayTypewriter);

  const treeBtn = document.getElementById("treeTriggerBtn");
  if (treeBtn) treeBtn.addEventListener("click", triggerTreeGrowth);

  const loveBtn = document.getElementById("loveBtn");
  if (loveBtn) loveBtn.addEventListener("click", showLove);

  const hugBtn = document.getElementById("hugBtn");
  if (hugBtn) hugBtn.addEventListener("click", showHug);

  const sendBtn = document.getElementById("sendBtn");
  if (sendBtn) sendBtn.addEventListener("click", sendMessage);

  const msgBox = document.getElementById("secretMsg");
  if (msgBox) {
    msgBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
  }

  initTags();
  initFooterEasterEgg();
  initMusicSystem();
  initOrbMotion();
  initHeartTrail();
});
