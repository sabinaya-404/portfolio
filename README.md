# Sabinaya's Portfolio

A personal portfolio showcasing systems and web development projects while learning through hands-on building and experimentation.

The goal is to honestly document projects I've built, technologies I'm learning, and things I break in the lab - no exaggeration, just real progress. (・_・;)

**Live site:** https://sabinayakhadka.com.np

## Tech Stack (ง'̀-'́)ง

- **Framework:** React 19
- **Bundler:** Vite
- **Styling:** Vanilla CSS with custom properties
- **Icons:** react-icons
- **Animation:** Motion
- **Contact form:** Formspree


## Design System: Retro-Pop & Neo-Brutalism (⌐■_■)

I wanted something punchy and tactile instead of another sterile corporate template.

- **Colors:** High-contrast palette (Canary Yellow, Hot Pink, Mint, Cobalt Blue)
- **Borders & Shadows:** Thick 3px black borders with 6px hard offset drop shadows
- **Background:** Cream base with a subtle radial dot grid
- **Theme:** The cream light theme is the original look; dark mode follows your system or the Light/Dark/System switch in the navbar (saved locally)
- **Vibe:** Vibe is so important tho, no cap

## Projects Showcased

This portfolio features five honest projects I've built while learning:

### PixelMM LSPosed
An LSPosed module that adds a Pixel-style squiggly media progress bar to Xiaomi HyperOS SystemUI.

**What it does:** Hooks SystemUI at runtime via reflection and installs its existing SquigglyProgress drawable as the media seekbar, without modifying /system. Tested on one device/ROM.

**Technologies:** Java, LSPosed, Xposed API, Reflection, Android / HyperOS

**Source:** https://github.com/sabinaya-404/pixelmm-lsposed

### BitChord Local Server
A lightweight local music server addon for BitChord that lets you stream music directly from your own device over your network.

**What it does:** Scans and searches your local music library and serves the original audio files (no transcoding) with HTTP byte-range support to the BitChord client.

**Technologies:** Python, HTTP, TinyTag

**Source:** https://github.com/sabinaya-404/bitchord-local-server

### Portfolio Management System
A web application for managing demat accounts, holdings, companies, and IPO news.

**What it does:** Provides interfaces to manage multiple demat accounts, track stock holdings and company information, and monitor upcoming IPO opportunities through an admin panel.

**Technologies:** HTML, CSS, JavaScript, PHP, MySQL

**Source:** https://github.com/sabinaya-404/portfolio-management-system

### Linux System Dashboard
A C/Linux system monitoring dashboard providing real-time system statistics.

**What it does:** Displays live system information including CPU usage, memory, disk I/O, network statistics, and process information through both a terminal user interface and HTTP API.

**Technologies:** C, Linux, /proc, /sys, POSIX sockets, HTTP

**Source:** https://github.com/sabinaya-404/Linux_System_Dashboard

### TinySys
A small Windows system-information utility written in Python, using only the standard library. Made out of boredom while really wanting to write C.

**What it does:** Prints OS, hostname, user, CPU, RAM, system drive usage, and uptime from the command line. A C rewrite is planned, not done.

**Technologies:** Python, Windows, CLI, ctypes

**Source:** https://github.com/sabinaya-404/TinySys

## Folder Structure (*・ω・)ﾉ
```text
portfolio/
├── docs/
│   ├── decisions.md       # ADRs (Why Neo-Brutalism, why plain CSS)
│   └── notes.md           # Scratchpad, bugs smashed, and lessons learned
├── public/
│   ├── favicon.svg        # Custom tab icon
│   └── og-image.png       # Social preview image
├── src/
│   ├── components/        # Isolated component modules + paired stylesheets
│   │   ├── Navbar.jsx   / Navbar.css
│   │   ├── Hero.jsx     / Hero.css
│   │   ├── About.jsx    / About.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── ProjectCard.jsx
│   │   ├── Skills.jsx   / Skills.css
│   │   ├── Lab.jsx      / Lab.css
│   │   ├── Contact.jsx  / Contact.css
│   │   ├── Footer.jsx   / Footer.css
│   │   └── projectsData.js / skillsData.js / labData.js  # Content data
│   ├── App.jsx            # Main view coordinator
│   ├── index.css          # Design tokens & global resets
│   └── main.jsx           # Application entry point
├── index.html
├── package.json
└── README.md

```
## How to Run Locally ( ´ ▽ ` )b
```bash
# 1. Clone the repo
git clone https://github.com/sabinaya-404/portfolio.git

# 2. Install dependencies
npm install

# 3. Fire up the local dev server
npm run dev

# Optional: production build, lint, and preview
npm run build
npm run lint
npm run preview
```
## Current Status

- [x] React 19 + Vite setup
- [x] Neo-Brutalist design tokens & responsive layout
- [x] Modular component architecture (JSX + CSS per section)
- [x] Functional contact form with Formspree
- [x] Accessibility improvements (skip link, focus management, touch targets)
- [x] Accurate project showcases with honest descriptions
- [x] Light/Dark/System theme toggle with localStorage
    

## Philosophy ¯\_(ツ)_/¯

> "Document progress rather than manufacture experience."

Projects get listed when they are actually built. The skills section shifts as I pick up new concepts, and the lab documents experiments with Linux distros, Android custom ROMs, and reverse engineering.

## License

This project is licensed under the [MIT License](LICENSE).