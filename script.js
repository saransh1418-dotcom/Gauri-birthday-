// ==========================================
// 1. HINGLISH QUESTIONS (12 Cute & Relatable)
// ==========================================
const questions = [
  {
    q: "Aaj ka din sabse zyada special kyun hai?",
    options: [
      "Kyunki aaj weekend vibes hain",
      "Kyunki aaj meri favourite insaan ka birthday hai ✨",
      "Kyunki aaj mausam achha hai",
      "Kyunki aaj party milne wali hai"
    ],
    best: 1,
    reply: "Bilkul sahi! Aaj ka din sirf tumhare naam hai ❤️"
  },
  {
    q: "Hum dono ki baaton mein sabse best part kya hota hai?",
    options: [
      "Jab hum bina topic ke ghanton baat karte hain",
      "Tumhari cute si hassi aur awaaz",
      "Chhoti-chhoti nok-jhok aur phir manana",
      "Upar wale teeno 100% sach hain"
    ],
    best: 3,
    reply: "Teeno hi! Tumse baat karke din ban jaata hai."
  },
  {
    q: "Agar tum kisi baat par thoda gussa ho jao, toh kya sabse jaldi kaam karta hai?",
    options: [
      "Ek pyaara sa sorry aur care",
      "Tumhari favourite cheez khilana",
      "Thoda sa pyar se manana",
      "Yeh sab ek saath!"
    ],
    best: 3,
    reply: "Noted! Aage bhi yahi formula use hoga 😉"
  },
  {
    q: "Mere liye tumhari sabse pyaari aadat kaunsi hai?",
    options: [
      "Sabka itna khayal rakhna",
      "Bina wajah muskurana",
      "Har situation ko samajhdari se handle karna",
      "Sab kuch, tum jaisi ho bilkul perfect ho"
    ],
    best: 3,
    reply: "Sach mein, tumhari simplicity hi tumhe sabse alag banati hai."
  },
  {
    q: "Humari perfect date kaisi honi chahiye?",
    options: [
      "Long drive aur soft music",
      "Sukoon se baith kar coffee aur dher saari baatein",
      "Raat ke aasman ke neeche walk",
      "Jahan tum saath ho, wahi perfect hai"
    ],
    best: 3,
    reply: "Jahan tum ho, wahi jagah khoobsurat ho jaati hai ✨"
  },
  {
    q: "Jab tum busy hoti ho aur humari baat nahi ho paati, toh kya hota hai?",
    options: [
      "Main tumhare free hone ka wait karta hoon",
      "Purani chats padh kar smile karta hoon",
      "Bas yeh dua karta hoon ki tumhara din achha jaaye",
      "All of the above!"
    ],
    best: 3,
    reply: "Tumhari khushi aur sukoon sabse pehle aata hai."
  },
  {
    q: "Is saal tumhare liye meri sabse badi wish kya hai?",
    options: [
      "Tum hamesha healthy aur khush raho",
      "Tumhare saare sapne poore hon",
      "Tumhari smile kabhi kam na ho",
      "Yeh saari duaayein qubool hon"
    ],
    best: 3,
    reply: "Dil se yahi dua hai har pal tumhare liye 🤲✨"
  },
  {
    q: "Agar ek word mein tumhe describe karna ho toh kya hoga?",
    options: [
      "Sukoon",
      "Magic",
      "Pyaari",
      "Meri Duniya"
    ],
    best: 0,
    reply: "Sukoon — kyunki tumse baat karke saari thakan utar jaati hai."
  },
  {
    q: "Birthday cake katne ke baad pehla bite kisko milna chahiye?",
    options: [
      "Sabse pehle tumhe khud ko",
      "Mujhe (obviously!)",
      "Ghar walon ko",
      "Virtual hi sahi, par pehla hissa mera hai 🍰"
    ],
    best: 3,
    reply: "Deal done! Udhaar raha asli cake ka bite 😄"
  },
  {
    q: "Jab tum khush hoti ho toh aas-paas ka mahol kaisa lagta hai?",
    options: [
      "Bilkul Diwali ke patakhon jaisa roshan 🎆",
      "Thandi hawa jaisa fresh",
      "Sab kuch positive lagne lagta hai",
      "Teeno bilkul sahi hain"
    ],
    best: 3,
    reply: "Tumhari hassi sach mein kisi celebration se kam nahi."
  },
  {
    q: "Aane wale saalon mein humara bond kaisa rahega?",
    options: [
      "Har din aur zyada strong",
      "Hamesha ek dusre ka support ban kar",
      "Dosti aur pyar dono se bhara hua",
      "Hamesha aise hi, bilkul khaas ❤️"
    ],
    best: 3,
    reply: "Hamesha saath, har mod par."
  },
  {
    q: "Last question: Kya tumhe yeh chhota sa surprise pasand aaya?",
    options: [
      "Bahut zyada pasand aaya!",
      "Dil khush ho gaya ✨",
      "Best birthday surprise!",
      "Ab jaldi se aakhiri message dikhao ❤️"
    ],
    best: 3,
    reply: "Chalo ab aakhiri surprise dekho..."
  }
];

// ==========================================
// 2. WEB AUDIO API - HAPPY BIRTHDAY MELODY
// ==========================================
class BirthdayMusicPlayer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.noteIndex = 0;

    // Gentle Music Box / Rhodes-like Happy Birthday Melody (frequencies in Hz & beats)
    this.melody = [
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.6 },
      { f: 261.63, d: 0.6 },  { f: 349.23, d: 0.6 },  { f: 329.63, d: 1.1 },

      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.6 },
      { f: 261.63, d: 0.6 },  { f: 392.00, d: 0.6 },  { f: 349.23, d: 1.1 },

      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 523.25, d: 0.6 },
      { f: 440.00, d: 0.6 },  { f: 349.23, d: 0.6 },  { f: 329.63, d: 0.6 },
      { f: 293.66, d: 1.1 },

      { f: 466.16, d: 0.35 }, { f: 466.16, d: 0.25 }, { f: 440.00, d: 0.6 },
      { f: 349.23, d: 0.6 },  { f: 392.00, d: 0.6 },  { f: 349.23, d: 1.3 }
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, duration) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    // Warm sine + soft triangle harmonic for aesthetic music-box feel
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = "sine";
    osc2.type = "triangle";

    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now); // octave shimmer

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.03, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration * 1.35);

    osc1.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration * 1.4);
    osc2.stop(now + duration * 1.4);
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const note = this.melody[this.noteIndex];
    this.playTone(note.f, note.d);

    this.noteIndex = (this.noteIndex + 1) % this.melody.length;
    const pause = this.noteIndex === 0 ? 1100 : note.d * 780;

    this.timer = setTimeout(() => this.scheduleNext(), pause);
  }

  start() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
    this.updateUI();
  }

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) this.stop();
    else this.start();
  }

  updateUI() {
    const bars = document.getElementById("musicBars");
    const label = document.getElementById("musicLabel");
    if (this.isPlaying) {
      bars.classList.add("playing");
      label.textContent = "Birthday Tune On";
    } else {
      bars.classList.remove("playing");
      label.textContent = "Music Off";
    }
  }
}

const musicPlayer = new BirthdayMusicPlayer();

// ==========================================
// 3. REALISTIC DIWALI FIREWORKS PHYSICS ENGINE
// ==========================================
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let cw = (canvas.width = window.innerWidth);
let ch = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  cw = canvas.width = window.innerWidth;
  ch = canvas.height = window.innerHeight;
});

// Warm Diwali-inspired realistic pyrotechnic palettes (gold, amber, copper, crimson, silver)
const fireworkPalettes = [
  ["#ffcf70", "#ff9e2c", "#fff3d1"], // Classic Diwali Golden Sparkler
  ["#ffd27d", "#ff6b4a", "#ffe6b8"], // Warm Amber & Crimson
  ["#f7e2a8", "#ffffff", "#d4af37"], // Champagne Gold & Silver
  ["#ff9a8b", "#ff6a88", "#ffd1dc"], // Rose Gold Bloom
  ["#70d6ff", "#ffd166", "#ffffff"]  // Electric Sky & Gold
];

class Rocket {
  constructor(startX, targetX, targetY, intense = false) {
    this.x = startX;
    this.y = ch;
    this.targetX = targetX;
    this.targetY = targetY;
    this.intense = intense;

    const angle = Math.atan2(targetY - ch, targetX - startX);
    const speed = intense ? random(11, 14) : random(9, 12);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;

    this.trail = [];
    this.palette = fireworkPalettes[Math.floor(Math.random() * fireworkPalettes.length)];
    this.exploded = false;
  }

  update() {
    this.trail.push({ x: this.x, y: this.y, alpha: 1 });
    if (this.trail.length > 10) this.trail.shift();

    this.vy += 0.14; // gravity pulls rocket up-flight
    this.x += this.vx;
    this.y += this.vy;

    // Explode near apex or target height
    if (this.vy >= -1.2 || this.y <= this.targetY) {
      this.exploded = true;
      createExplosion(this.x, this.y, this.palette, this.intense);
    }
  }

  draw() {
    for (let i = 0; i < this.trail.length; i++) {
      const t = this.trail[i];
      const ratio = i / this.trail.length;
      ctx.beginPath();
      ctx.arc(t.x, t.y, ratio * 2.1, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 215, 140, ${ratio * 0.7})`;
      ctx.fill();
    }
  }
}

class Spark {
  constructor(x, y, color, speed, angle, isCrackle = false) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.friction = 0.955; // air drag slows sparks realistically
    this.gravity = 0.065;  // embers droop gracefully like real Diwali shells
    this.alpha = 1;
    this.decay = random(0.011, 0.022);
    this.size = random(1.2, 2.4);
    this.history = [];
    this.isCrackle = isCrackle;
    this.flicker = Math.random() > 0.4;
  }

  update() {
    this.history.push({ x: this.x, y: this.y });
    if (this.history.length > 6) this.history.shift();

    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;

    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }

  draw() {
    if (this.alpha <= 0) return;

    // Twinkling effect at the end of ember life
    const twinkle = this.flicker && this.alpha < 0.45 ? random(0.3, 1) : 1;
    const drawAlpha = Math.max(0, this.alpha * twinkle);

    if (this.history.length > 1) {
      ctx.beginPath();
      ctx.moveTo(this.history[0].x, this.history[0].y);
      ctx.lineTo(this.x, this.y);
      ctx.strokeStyle = hexToRgba(this.color, drawAlpha * 0.85);
      ctx.lineWidth = this.size;
      ctx.lineCap = "round";
      ctx.stroke();
    }

    // Bright hot core
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 0.75, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 250, 235, ${drawAlpha})`;
    ctx.fill();
  }
}

let rockets = [];
let sparks = [];
let flashAlpha = 0;
let autoFireInterval = 1800;
let lastLaunch = 0;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function createExplosion(x, y, palette, intense) {
  // Subtle sky illumination flash on detonation
  flashAlpha = intense ? 0.08 : 0.04;

  const count = intense ? 115 : 75;
  const maxSpeed = intense ? 7.5 : 5.6;

  // Primary spherical chrysanthemum burst
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + random(-0.08, 0.08);
    const speed = random(1.4, maxSpeed);
    const color = palette[Math.floor(Math.random() * palette.length)];
    sparks.push(new Spark(x, y, color, speed, angle));
  }

  // Inner golden core ring (like real aerial shells)
  const innerCount = Math.floor(count * 0.35);
  for (let i = 0; i < innerCount; i++) {
    const angle = random(0, Math.PI * 2);
    const speed = random(0.6, 2.4);
    sparks.push(new Spark(x, y, "#fff4d2", speed, angle, true));
  }
}

function launchRocket(intense = false) {
  const startX = random(cw * 0.2, cw * 0.8);
  const targetX = startX + random(-120, 120);
  const targetY = random(ch * 0.14, ch * 0.42);
  rockets.push(new Rocket(startX, targetX, targetY, intense));
}

function launchGrandSalvo(count = 5) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => launchRocket(true), i * 260);
  }
}

function animateFireworks(timestamp) {
  requestAnimationFrame(animateFireworks);

  // Motion-blur trail fade on pure obsidian sky
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "rgba(7, 7, 9, 0.22)";
  ctx.fillRect(0, 0, cw, ch);

  if (flashAlpha > 0.002) {
    ctx.fillStyle = `rgba(255, 220, 160, ${flashAlpha})`;
    ctx.fillRect(0, 0, cw, ch);
    flashAlpha *= 0.85;
  }

  ctx.globalCompositeOperation = "lighter";

  if (timestamp - lastLaunch > autoFireInterval) {
    launchRocket(false);
    lastLaunch = timestamp;
  }

  for (let i = rockets.length - 1; i >= 0; i--) {
    rockets[i].update();
    rockets[i].draw();
    if (rockets[i].exploded) rockets.splice(i, 1);
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    sparks[i].update();
    sparks[i].draw();
    if (sparks[i].alpha <= 0) sparks.splice(i, 1);
  }
}

requestAnimationFrame(animateFireworks);

// Click anywhere on background to launch a custom firework there
document.addEventListener("click", (e) => {
  if (e.target.closest("button") || e.target.closest(".card")) return;
  rockets.push(new Rocket(e.clientX, e.clientX + random(-30, 30), e.clientY, true));
});

// ==========================================
// 4. QUIZ & SCREEN FLOW CONTROLLER
// ==========================================
const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const finaleScreen = document.getElementById("finaleScreen");

const startBtn = document.getElementById("startBtn");
const musicToggle = document.getElementById("musicToggle");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const reactionText = document.getElementById("reactionText");
const scoreBadge = document.getElementById("scoreBadge");
const celebrateMoreBtn = document.getElementById("celebrateMoreBtn");
const replayBtn = document.getElementById("replayBtn");

let currentQ = 0;
let score = 0;
let isTransitioning = false;

function switchScreen(from, to) {
  from.classList.remove("active");
  from.classList.add("hidden");
  to.classList.remove("hidden");
  to.classList.add("active");
}

function renderQuestion() {
  isTransitioning = false;
  const item = questions[currentQ];
  const num = String(currentQ + 1).padStart(2, "0");
  const total = String(questions.length).padStart(2, "0");

  questionCounter.textContent = `${num} / ${total}`;
  progressBar.style.width = `${((currentQ + 1) / questions.length) * 100}%`;
  questionText.textContent = item.q;
  reactionText.textContent = "";
  optionsContainer.innerHTML = "";

  const letters = ["A", "B", "C", "D"];

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-prefix">${letters[idx]}</span>
      <span>${opt}</span>
    `;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, btnElement) {
  if (isTransitioning) return;
  isTransitioning = true;

  const item = questions[currentQ];
  const allBtns = optionsContainer.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (selectedIndex === item.best) {
    score++;
    btnElement.classList.add("selected-good");
    launchRocket(false);
  } else {
    btnElement.classList.add("selected-cute");
    allBtns[item.best].classList.add("selected-good");
  }

  reactionText.textContent = item.reply;

  setTimeout(() => {
    currentQ++;
    if (currentQ < questions.length) {
      renderQuestion();
    } else {
      showFinale();
    }
  }, 1350);
}

function showFinale() {
  switchScreen(quizScreen, finaleScreen);
  scoreBadge.textContent = `${score}/${questions.length} MATCHED`;
  autoFireInterval = 750; // Intense Diwali sky finale!
  launchGrandSalvo(6);
}

startBtn.addEventListener("click", () => {
  musicPlayer.start();
  launchGrandSalvo(3);
  currentQ = 0;
  score = 0;
  autoFireInterval = 1900;
  switchScreen(welcomeScreen, quizScreen);
  renderQuestion();
});

musicToggle.addEventListener("click", () => {
  musicPlayer.toggle();
});

celebrateMoreBtn.addEventListener("click", () => {
  launchGrandSalvo(5);
});

replayBtn.addEventListener("click", () => {
  currentQ = 0;
  score = 0;
  autoFireInterval = 1800;
  switchScreen(finaleScreen, welcomeScreen);
});
