# portfolio

Built using HTML, CSS and JavaScript.

Author:
Suman Kumbhakar


<div align="center">

# ⚡ Suman Kumbhakar — Personal Portfolio

**An interactive, responsive personal portfolio built with vanilla HTML, CSS, and JavaScript — featuring a real-time Canvas weather & ocean engine, synthesized Web Audio soundscapes, and White/Dark theming.**

[🌐 Live Demo](https://sumankumbhakar04.github.io/potfolio/) · [📄 View Resume](assets/resume.pdf) · [✉️ Contact Me](mailto:sumankumbhakar04@gmail.com)

</div>

---

## ✨ Key Features

- **🎨 White & Dark Theme Switcher:** Instant toggle between a deep emerald storm Dark Mode and a clean White Mode, unified by a green, orange, and white palette (preference saved in `localStorage`).
- **⛈️ Live Atmosphere Engine (HTML5 Canvas):** Multi-depth wind-angled rainfall with splash ripples, drifting mist clouds, recursive forked lightning bolts, and animated rolling ocean waves along the horizon — with a one-click **Live FX ON/OFF** toggle.
- **🌊 Procedural Rain, Thunder & Ocean Audio (Web Audio API):** Real-time synthesized rainfall, thunder rumbles synced to lightning strikes, and swelling sea waves generated directly in the browser with zero external audio files. Includes **Mute / Unmute** and three modes: `Rain + Sea`, `Thunderstorm`, and `Ocean Waves`.
- **💻 Filterable Projects Showcase:** Filter work by category (`All Work`, `Web Dev`, `Python`, `Electronics & DSA`) with direct links to live demos and GitHub repositories.
- **📄 Built-In Resume Access:** One-click buttons to preview `resume.pdf` in a new tab or download it directly.
- **📊 Scroll-Triggered Animations:** Typing headline effect, smooth section reveals, and animated skill progress bars powered by `IntersectionObserver`.
- **📬 Direct Email Contact Form:** Working contact form powered by [FormSubmit](https://formsubmit.co/) (no backend required), paired with a direct `mailto:` banner and branded social links.
- **📱 Fully Responsive:** Adapts cleanly across desktop, tablet, and mobile screens with a collapsible navigation menu.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core** | HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES6+) |
| **Graphics & Audio** | HTML5 Canvas API, Web Audio API |
| **Icons & Fonts** | Font Awesome 6.7, Google Fonts (`Poppins`, `JetBrains Mono`) |
| **Form Handling** | FormSubmit.co |
| **Deployment** | GitHub Pages |

---

## 📂 Project Structure

```text
.
├── assets/
│   └── resume.pdf          # Viewable & downloadable resume
├── images/
│   └── profile.jpg         # Hero profile photo
├── index.html              # Semantic page markup & sections
├── style.css               # Green/Orange/White Light & Dark themes + responsive styles
├── script.js               # Canvas storm/ocean engine, Web Audio synth & UI logic
└── README.md               # Project documentation
