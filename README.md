# Futuristic Glassmorphic Developer Portfolio

A responsive, high-end, futuristic developer portfolio website built for **Tuba Shaikh**. Designed with a cyber-grid dark theme, glowing neon accents, and modern glassmorphism features to deliver a premium recruiter impression.

## 🚀 Key Features

* **Futuristic Dark Theme**: Curated colors (`#0B0F19` deep indigo background, `#6C63FF` primary neon indigo, `#00D4FF` secondary neon cyan, and `#8B5CF6` accent violet) modeled after high-fidelity hackathon projects.
* **Canvas Particles System**: Interactive connecting node mesh that moves slowly and repels slightly when interacting with the cursor.
* **Custom Cursor Glow**: A smooth blurred radial glow following the mouse position to highlight tech interactions.
* **Interactive Typewriter**: Animates different roles and skills under the hero introduction heading.
* **Sleek Glassmorphism**: Cards and navigation menus implement backdrop sat/blur saturation settings and thin semi-transparent neon borders.
* **Scroll-Triggered Transitions**: Intersection Observers handle reveal fades, slide actions, and circular progress bar triggers as you scroll sections into focus.
* **Scroll-Progress Tracking**: Custom dynamic top progress bar indicating current page vertical scroll position.
* **Dual Theme Toggle**: Instantly toggles between the default Futuristic Dark Cyberpunk theme and an elegant Light Cyber-grid layout.

---

## 📂 File Architecture

```text
portfolio/
├── index.html         # Document structure and layouts
├── style.css          # Color systems, layouts, animations, and media queries
├── script.js          # Particles, typewriter, theme toggles, and scroll observer logic
├── README.md          # Technical documentation
└── assets/
    ├── images/
    │   └── profile.svg  # High-quality vector futuristic developer avatar
    ├── icons/
    │   └── favicon.svg  # Circular glowing site icon
    └── resume.pdf       # Template resume file for recruiter downloads
```

---

## 💻 Technical Stack

* **Structure**: Semantic HTML5 Markup
* **Styling**: Vanilla CSS3 (Custom properties, CSS Grid, Flexbox, custom `@keyframes` animations)
* **Logic**: Vanilla ES6+ JavaScript (Canvas API, Web Storage API, Intersection Observer API)
* **Assets**: Vector SVG & Font Awesome v6 (loaded securely via CDN)

---

## 🛠️ Local Execution

To run and preview this site locally:

1. **Option A (Simple Launch)**: Double-click or open `index.html` in any modern web browser.
2. **Option B (Local Dev Server)**: 
   If you have Python installed, spin up a lightweight server inside the folder:
   ```bash
   python -m http.server 8000
   ```
   Or use VS Code's **Live Server** extension. Open your browser to `http://localhost:8000`.

---

## 📝 Configuration & Customization

* **Updating Skills**: Open [index.html](file:///c:/Users/Talha%20Shaikh/OneDrive/Desktop/code%20alpha%20day%201/portfolio/index.html) and search for `<section id="skills">`. Adjust the `data-skill` values (e.g. `data-skill="90"`) to change the filling level of progress bars automatically.
* **Updating Projects**: Find `<section id="projects">` in [index.html](file:///c:/Users/Talha%20Shaikh/OneDrive/Desktop/code%20alpha%20day%201/portfolio/index.html) to edit text, repository links, or live demo coordinates.
* **Replacing Assets**: Swap your profile picture or resume document by placing your files at `assets/images/profile.svg` or `assets/resume.pdf` respectively.
