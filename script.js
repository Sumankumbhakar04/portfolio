// ------------------------
// 1. Loading Screen
// ------------------------
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 500);
});

// ------------------------
// 2. Mobile Navigation
// ------------------------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ------------------------
// 3. Skills Progress Animation (IntersectionObserver)
// ------------------------
const skillsSection = document.getElementById("skills");
const progressBars = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            progressBars.forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.25 });

if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// ------------------------
// 4. Realistic Rain & Thunderstorm Canvas
// ------------------------
const canvas = document.getElementById("stormCanvas");
const ctx = canvas.getContext("2d");
const stormToggle = document.getElementById("stormToggle");

let stormActive = true;
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

// Raindrops
const dropCount = 160;
const raindrops = [];

for (let i = 0; i < dropCount; i++) {
    raindrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 18 + 10,
        speed: Math.random() * 9 + 10,
        wind: 2.2,
        opacity: Math.random() * 0.35 + 0.12
    });
}

// Procedural Forked Lightning
let lightningBolts = [];
let skyFlashOpacity = 0;

function createLightningBolt() {
    const startX = Math.random() * (width * 0.8) + width * 0.1;
    const segments = [];
    let currentX = startX;
    let currentY = 0;

    while (currentY < height * 0.72) {
        const nextX = currentX + (Math.random() - 0.5) * 55;
        const nextY = currentY + Math.random() * 35 + 15;
        segments.push({ x1: currentX, y1: currentY, x2: nextX, y2: nextY, width: 2.4 });

        // Occasional fork branch
        if (Math.random() < 0.25) {
            const branchX = nextX + (Math.random() - 0.5) * 90;
            const branchY = nextY + Math.random() * 50 + 25;
            segments.push({ x1: nextX, y1: nextY, x2: branchX, y2: branchY, width: 1.1 });
        }

        currentX = nextX;
        currentY = nextY;
    }

    lightningBolts.push({ segments, alpha: 1 });
    skyFlashOpacity = 0.22; // Subtle realistic atmospheric glow
}

function scheduleNextThunder() {
    const delay = Math.random() * 4500 + 2500;
    setTimeout(() => {
        if (stormActive) {
            createLightningBolt();
            // Occasional double-strike
            if (Math.random() > 0.65) {
                setTimeout(() => {
                    if (stormActive) createLightningBolt();
                }, 160);
            }
        }
        scheduleNextThunder();
    }, delay);
}

scheduleNextThunder();

// Main Animation Loop
function animateStorm() {
    ctx.clearRect(0, 0, width, height);

    if (stormActive) {
        // Subtle sky flash
        if (skyFlashOpacity > 0.005) {
            ctx.fillStyle = `rgba(220, 255, 240, ${skyFlashOpacity})`;
            ctx.fillRect(0, 0, width, height);
            skyFlashOpacity *= 0.84;
        }

        // Draw Rain
        ctx.lineCap = "round";
        for (const drop of raindrops) {
            ctx.strokeStyle = `rgba(209, 250, 229, ${drop.opacity})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x + drop.wind, drop.y + drop.length);
            ctx.stroke();

            drop.x += drop.wind;
            drop.y += drop.speed;

            if (drop.y > height) {
                drop.y = -drop.length;
                drop.x = Math.random() * width;
            }
            if (drop.x > width) {
                drop.x = 0;
            }
        }

        // Draw Forked Lightning Bolts
        for (let i = lightningBolts.length - 1; i >= 0; i--) {
            const bolt = lightningBolts[i];
            ctx.save();
            ctx.shadowBlur = 18;
            ctx.shadowColor = "rgba(16, 185, 129, 0.9)";

            for (const seg of bolt.segments) {
                ctx.strokeStyle = `rgba(255, 255, 255, ${bolt.alpha})`;
                ctx.lineWidth = seg.width;
                ctx.beginPath();
                ctx.moveTo(seg.x1, seg.y1);
                ctx.lineTo(seg.x2, seg.y2);
                ctx.stroke();
            }
            ctx.restore();

            bolt.alpha -= 0.06;
            if (bolt.alpha <= 0) {
                lightningBolts.splice(i, 1);
            }
        }
    }

    requestAnimationFrame(animateStorm);
}

animateStorm();

// Storm Toggle Button
stormToggle.addEventListener("click", () => {
    stormActive = !stormActive;
    stormToggle.classList.toggle("off", !stormActive);
    stormToggle.querySelector("span").textContent = stormActive ? "Storm: ON" : "Storm: OFF";
});
