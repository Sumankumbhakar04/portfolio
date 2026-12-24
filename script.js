/* =========================================================
   1. LOADER & MOBILE NAVIGATION
========================================================= */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => loader.classList.add("hidden"), 450);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
});

/* =========================================================
   2. WHITE (LIGHT) / DARK THEME SWITCHER
========================================================= */
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("suman-portfolio-theme", theme);

    const icon = themeToggle.querySelector("i");
    const label = themeToggle.querySelector(".btn-label");

    if (theme === "light") {
        icon.className = "fa-solid fa-moon";
        label.textContent = "Dark";
    } else {
        icon.className = "fa-solid fa-sun";
        label.textContent = "White";
    }
}

const savedTheme = localStorage.getItem("suman-portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
});

/* =========================================================
   3. TYPING HEADLINE ANIMATION
========================================================= */
const roles = [
    "BS Electronic Systems @ IIT Madras",
    "B.Sc (Hons) Zoology @ SKBU",
    "Web Developer & Python Programmer",
    "Science, Electronics & Tech Enthusiast"
];

const typedEl = document.getElementById("typedText");
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function runTyping() {
    const current = roles[roleIdx];
    typedEl.textContent = deleting
        ? current.substring(0, charIdx - 1)
        : current.substring(0, charIdx + 1);

    charIdx += deleting ? -1 : 1;

    let speed = deleting ? 36 : 72;

    if (!deleting && charIdx === current.length) {
        speed = 1700;
        deleting = true;
    } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        speed = 350;
    }

    setTimeout(runTyping, speed);
}

runTyping();

/* =========================================================
   4. SCROLL REVEAL, SKILL BARS & PROJECT FILTERS
========================================================= */
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const skillsSection = document.getElementById("skills");
const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll(".progress-fill").forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.25 });

if (skillsSection) skillObserver.observe(skillsSection);

// Project Filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;

        projectCards.forEach(card => {
            const match = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hidden-card", !match);
        });
    });
});

/* =========================================================
   5. REALISTIC WEB AUDIO ENGINE (RAIN + THUNDER + OCEAN)
      Zero external audio files required — works offline & on GitHub Pages
========================================================= */
class NatureSoundEngine {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.rainGain = null;
        this.oceanGain = null;
        this.isMuted = true;
        this.mode = "both"; // "both" | "rain" | "ocean"
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0;
        this.masterGain.connect(this.ctx.destination);

        // --- Continuous Pink/Brown Noise Buffers ---
        const sampleRate = this.ctx.sampleRate;
        const bufferLen = sampleRate * 4;

        // Rain buffer (pink-ish noise)
        const rainBuffer = this.ctx.createBuffer(1, bufferLen, sampleRate);
        const rainData = rainBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferLen; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            rainData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
            b6 = white * 0.115926;
        }

        // Ocean buffer (deep brown noise)
        const oceanBuffer = this.ctx.createBuffer(1, bufferLen, sampleRate);
        const oceanData = oceanBuffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferLen; i++) {
            const white = Math.random() * 2 - 1;
            oceanData[i] = (lastOut + 0.02 * white) / 1.02;
            lastOut = oceanData[i];
            oceanData[i] *= 2.4;
        }

        // --- Rain Graph ---
        const rainSrc = this.ctx.createBufferSource();
        rainSrc.buffer = rainBuffer;
        rainSrc.loop = true;

        const rainBand = this.ctx.createBiquadFilter();
        rainBand.type = "bandpass";
        rainBand.frequency.value = 1150;
        rainBand.Q.value = 0.55;

        const rainHigh = this.ctx.createBiquadFilter();
        rainHigh.type = "highshelf";
        rainHigh.frequency.value = 3200;
        rainHigh.gain.value = 4;

        this.rainGain = this.ctx.createGain();
        this.rainGain.gain.value = 0.42;

        rainSrc.connect(rainBand);
        rainBand.connect(rainHigh);
        rainHigh.connect(this.rainGain);
        this.rainGain.connect(this.masterGain);
        rainSrc.start();

        // --- Ocean Waves Graph (Slow Swell + Crash LFO) ---
        const oceanSrc = this.ctx.createBufferSource();
        oceanSrc.buffer = oceanBuffer;
        oceanSrc.loop = true;

        const oceanFilter = this.ctx.createBiquadFilter();
        oceanFilter.type = "lowpass";
        oceanFilter.frequency.value = 360;

        // LFO modulates ocean filter frequency & volume like rolling waves
        const waveLfo = this.ctx.createOscillator();
        waveLfo.type = "sine";
        waveLfo.frequency.value = 0.13; // ~7.7 sec per wave cycle

        const filterLfoGain = this.ctx.createGain();
        filterLfoGain.gain.value = 240;
        waveLfo.connect(filterLfoGain);
        filterLfoGain.connect(oceanFilter.frequency);

        const waveAmpMod = this.ctx.createGain();
        waveAmpMod.gain.value = 0.55;

        const ampLfoGain = this.ctx.createGain();
        ampLfoGain.gain.value = 0.35;
        waveLfo.connect(ampLfoGain);
        ampLfoGain.connect(waveAmpMod.gain);

        this.oceanGain = this.ctx.createGain();
        this.oceanGain.gain.value = 0.52;

        oceanSrc.connect(oceanFilter);
        oceanFilter.connect(waveAmpMod);
        waveAmpMod.connect(this.oceanGain);
        this.oceanGain.connect(this.masterGain);

        oceanSrc.start();
        waveLfo.start();

        this.initialized = true;
        this.updateMix();
    }

    setMode(mode) {
        this.mode = mode;
        if (this.initialized) this.updateMix();
    }

    updateMix() {
        const now = this.ctx.currentTime;
        const rainTarget = (this.mode === "both" || this.mode === "rain") ? 0.42 : 0.0;
        const oceanTarget = (this.mode === "both" || this.mode === "ocean") ? 0.52 : 0.0;

        this.rainGain.gain.setTargetAtTime(rainTarget, now, 0.35);
        this.oceanGain.gain.setTargetAtTime(oceanTarget, now, 0.35);
    }

    toggleMute() {
        if (!this.initialized) this.init();
        if (this.ctx.state === "suspended") this.ctx.resume();

        this.isMuted = !this.isMuted;
        const now = this.ctx.currentTime;
        this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.85, now, 0.25);
        return !this.isMuted;
    }

    // Realistic rolling thunder synced to lightning bolts
    triggerThunder() {
        if (!this.initialized || this.isMuted) return;
        if (this.mode === "ocean") return;

        const delayMs = 250 + Math.random() * 550; // Realistic speed-of-sound delay
        setTimeout(() => {
            if (this.isMuted || !this.ctx) return;

            const now = this.ctx.currentTime;
            const duration = 2.8 + Math.random() * 1.4;
            const len = Math.floor(this.ctx.sampleRate * duration);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const data = buf.getChannelData(0);

            let last = 0;
            for (let i = 0; i < len; i++) {
                const w = Math.random() * 2 - 1;
                data[i] = (last + 0.03 * w) / 1.03;
                last = data[i];
                data[i] *= 3.2;
            }

            const src = this.ctx.createBufferSource();
            src.buffer = buf;

            const lp = this.ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.setValueAtTime(190, now);
            lp.frequency.exponentialRampToValueAtTime(55, now + duration);

            const env = this.ctx.createGain();
            env.gain.setValueAtTime(0.001, now);
            env.gain.linearRampToValueAtTime(0.45, now + 0.14);
            env.gain.exponentialRampToValueAtTime(0.18, now + 0.7);
            env.gain.linearRampToValueAtTime(0.32, now + 1.15); // secondary rumble roll
            env.gain.exponentialRampToValueAtTime(0.001, now + duration);

            src.connect(lp);
            lp.connect(env);
            env.connect(this.masterGain);
            src.start(now);
            src.stop(now + duration);
        }, delayMs);
    }
}

const soundEngine = new NatureSoundEngine();

// Audio UI Controls
const audioToggle = document.getElementById("audioToggle");
const soundModeBtn = document.getElementById("soundModeBtn");
const atmosphereModes = [
    { key: "both", label: "Rain + Sea", icon: "fa-solid fa-cloud-showers-water" },
    { key: "rain", label: "Thunderstorm", icon: "fa-solid fa-cloud-bolt" },
    { key: "ocean", label: "Ocean Waves", icon: "fa-solid fa-water" }
];
let currentModeIndex = 0;

audioToggle.addEventListener("click", () => {
    const isPlaying = soundEngine.toggleMute();
    const icon = audioToggle.querySelector("i");
    const label = audioToggle.querySelector(".btn-label");

    audioToggle.classList.toggle("active-sound", isPlaying);
    audioToggle.classList.toggle("audio-muted", !isPlaying);
    icon.className = isPlaying ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
    label.textContent = isPlaying ? "Sound ON" : "Muted";
});

soundModeBtn.addEventListener("click", () => {
    currentModeIndex = (currentModeIndex + 1) % atmosphereModes.length;
    const modeObj = atmosphereModes[currentModeIndex];
    soundEngine.setMode(modeObj.key);
    soundModeBtn.querySelector("i").className = modeObj.icon;
    soundModeBtn.querySelector(".btn-label").textContent = modeObj.label;
});

/* =========================================================
   6. REALISTIC LIVE ATMOSPHERE CANVAS
      Multi-Depth Rain + Splashes + Clouds + Forked Lightning + Ocean Waves
========================================================= */
const canvas = document.getElementById("atmosphereCanvas");
const ctx = canvas.getContext("2d");
const fxToggle = document.getElementById("fxToggle");

let fxEnabled = true;
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

// 3-Depth-Layer Raindrops
const raindrops = [];
const totalDrops = 190;

for (let i = 0; i < totalDrops; i++) {
    const depth = Math.random(); // 0 = far, 1 = foreground
    raindrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        length: 10 + depth * 20,
        speed: 8 + depth * 12,
        wind: 1.4 + depth * 2.1,
        alpha: 0.12 + depth * 0.32
    });
}

// Rain Splash Ripples
const splashes = [];

function spawnSplash(x, y) {
    for (let i = 0; i < 3; i++) {
        splashes.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 2.8,
            vy: -(Math.random() * 2.2 + 1),
            alpha: 0.55
        });
    }
}

// Drifting Atmospheric Mist Clouds
const clouds = Array.from({ length: 5 }, (_, i) => ({
    x: (width / 4) * i,
    y: 70 + Math.random() * 140,
    radius: 180 + Math.random() * 160,
    speed: 0.15 + Math.random() * 0.25
}));

// Recursive Forked Lightning
const bolts = [];
let skyFlash = 0;

function generateBranch(x, y, maxY, widthLine, depth, segments) {
    let cx = x;
    let cy = y;
    while (cy < maxY) {
        const nx = cx + (Math.random() - 0.5) * (54 / (depth + 1));
        const ny = cy + 16 + Math.random() * 28;
        segments.push({ x1: cx, y1: cy, x2: nx, y2: ny, w: widthLine });

        if (depth < 2 && Math.random() < 0.22) {
            generateBranch(nx, ny, Math.min(maxY, ny + 120), widthLine * 0.55, depth + 1, segments);
        }
        cx = nx;
        cy = ny;
    }
}

function triggerLightning() {
    const startX = width * (0.12 + Math.random() * 0.76);
    const segments = [];
    generateBranch(startX, 0, height * (0.55 + Math.random() * 0.2), 2.5, 0, segments);
    bolts.push({ segments, alpha: 1 });
    skyFlash = 0.2;
    soundEngine.triggerThunder();
}

function scheduleLightning() {
    const nextMs = 3200 + Math.random() * 5200;
    setTimeout(() => {
        const modeKey = atmosphereModes[currentModeIndex].key;
        if (fxEnabled && (modeKey === "both" || modeKey === "rain")) {
            triggerLightning();
            if (Math.random() > 0.62) {
                setTimeout(() => {
                    if (fxEnabled) triggerLightning();
                }, 170);
            }
        }
        scheduleLightning();
    }, nextMs);
}

scheduleLightning();

// Animated Horizon Ocean Waves
let waveTime = 0;

function drawOceanWaves(isLight) {
    const layers = [
        { amp: 14, freq: 0.0055, speed: 0.018, baseY: height - 58, color: isLight ? "rgba(16, 185, 129, 0.11)" : "rgba(16, 185, 129, 0.12)" },
        { amp: 10, freq: 0.0085, speed: 0.026, baseY: height - 38, color: isLight ? "rgba(249, 115, 22, 0.09)" : "rgba(6, 78, 59, 0.26)" },
        { amp: 7,  freq: 0.012,  speed: 0.034, baseY: height - 20, color: isLight ? "rgba(5, 150, 105, 0.14)" : "rgba(16, 185, 129, 0.2)" }
    ];

    for (const layer of layers) {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 18) {
            const y = layer.baseY +
                Math.sin(x * layer.freq + waveTime * layer.speed) * layer.amp +
                Math.cos(x * layer.freq * 0.5 - waveTime * layer.speed * 0.7) * (layer.amp * 0.45);
            ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
    }
    waveTime += 1;
}

// Main Render Loop
function renderAtmosphere() {
    ctx.clearRect(0, 0, width, height);

    if (fxEnabled) {
        const isLight = htmlEl.getAttribute("data-theme") === "light";
        const modeKey = atmosphereModes[currentModeIndex].key;
        const showRain = modeKey === "both" || modeKey === "rain";
        const showOcean = modeKey === "both" || modeKey === "ocean";

        // 1. Drifting Soft Clouds
        for (const c of clouds) {
            const grad = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.radius);
            if (isLight) {
                grad.addColorStop(0, "rgba(16, 185, 129, 0.07)");
                grad.addColorStop(1, "rgba(16, 185, 129, 0)");
            } else {
                grad.addColorStop(0, "rgba(16, 185, 129, 0.09)");
                grad.addColorStop(1, "rgba(4, 19, 13, 0)");
            }
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
            ctx.fill();

            c.x += c.speed;
            if (c.x - c.radius > width) c.x = -c.radius;
        }

        // 2. Subtle Sky Flash on Lightning
        if (skyFlash > 0.004 && showRain) {
            ctx.fillStyle = isLight
                ? `rgba(249, 115, 22, ${skyFlash * 0.45})`
                : `rgba(209, 250, 229, ${skyFlash})`;
            ctx.fillRect(0, 0, width, height);
            skyFlash *= 0.85;
        }

        // 3. Multi-Depth Rain + Splashes
        if (showRain) {
            ctx.lineCap = "round";
            for (const d of raindrops) {
                ctx.strokeStyle = isLight
                    ? `rgba(5, 150, 105, ${d.alpha * 0.72})`
                    : `rgba(209, 250, 229, ${d.alpha})`;
                ctx.lineWidth = 0.7 + d.depth * 0.9;
                ctx.beginPath();
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x + d.wind, d.y + d.length);
                ctx.stroke();

                d.x += d.wind;
                d.y += d.speed;

                if (d.y > height - 10) {
                    if (d.depth > 0.72 && Math.random() < 0.35) {
                        spawnSplash(d.x, height - 12);
                    }
                    d.y = -d.length;
                    d.x = Math.random() * width;
                }
                if (d.x > width) d.x = 0;
            }

            // Draw Splashes
            for (let i = splashes.length - 1; i >= 0; i--) {
                const s = splashes[i];
                ctx.fillStyle = isLight
                    ? `rgba(5, 150, 105, ${s.alpha * 0.6})`
                    : `rgba(167, 243, 208, ${s.alpha})`;
                ctx.beginPath();
                ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
                ctx.fill();

                s.x += s.vx;
                s.y += s.vy;
                s.vy += 0.14;
                s.alpha -= 0.03;
                if (s.alpha <= 0) splashes.splice(i, 1);
            }

            // 4. Forked Lightning Bolts
            for (let i = bolts.length - 1; i >= 0; i--) {
                const bolt = bolts[i];
                ctx.save();
                ctx.shadowBlur = 18;
                ctx.shadowColor = isLight ? "rgba(249, 115, 22, 0.85)" : "rgba(16, 185, 129, 0.95)";
                for (const seg of bolt.segments) {
                    ctx.strokeStyle = isLight
                        ? `rgba(234, 88, 12, ${bolt.alpha})`
                        : `rgba(255, 255, 255, ${bolt.alpha})`;
                    ctx.lineWidth = seg.w;
                    ctx.beginPath();
                    ctx.moveTo(seg.x1, seg.y1);
                    ctx.lineTo(seg.x2, seg.y2);
                    ctx.stroke();
                }
                ctx.restore();

                bolt.alpha -= 0.055;
                if (bolt.alpha <= 0) bolts.splice(i, 1);
            }
        }

        // 5. Rolling Ocean Waves
        if (showOcean) {
            drawOceanWaves(isLight);
        }
    }

    requestAnimationFrame(renderAtmosphere);
}

renderAtmosphere();

// Toggle Live Visual FX
fxToggle.addEventListener("click", () => {
    fxEnabled = !fxEnabled;
    fxToggle.classList.toggle("off", !fxEnabled);
    fxToggle.querySelector("span").textContent = fxEnabled ? "Live FX: ON" : "Live FX: OFF";
});
