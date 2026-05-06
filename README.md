# ⚡ NexCalc — Premium Multi-Tool Calculator

A futuristic, dark-themed multi-tool calculator suite with glassmorphism UI, neon glow effects, and smooth animations. Built with pure HTML, CSS, and JavaScript — zero frameworks, zero dependencies.

---

## 🚀 Features

### 🎂 Age Calculator
- Exact age in years, months & days
- Total months, weeks, and days lived
- Next birthday countdown
- Animated counter roll-up
- 🎉 Birthday confetti explosion if today is your birthday!

### 🔢 Advanced Math Calculator
- Basic operations: `+`, `−`, `×`, `÷`
- Scientific: `sin`, `cos`, `tan`, `log`, `ln`, `√`, `xⁿ`, `π`, `e`
- Parentheses, percentages, and negation
- Full keyboard support (`Enter` = equals, `Backspace` = delete, `Esc` = clear)
- Persistent calculation history (saved to localStorage)
- Elegant error handling
- Optional sound effects toggle
- Smooth button ripple animations

### 💖 Love Calculator
- Enter two names and get a compatibility score
- Animated heart fill meter (SVG clip-path animation)
- Animated percentage counter
- Contextual compatibility messages
- Floating heart particle burst
- Replay button for a new random result

---

## ✨ Design Highlights
- Dark glassmorphism cards with blur backdrop
- Animated gradient background blobs
- Floating particle canvas
- Neon glow effects on hover/focus
- Scroll-reveal fade-in animations
- Button ripple effects on every click
- Light/Dark theme toggle with localStorage persistence
- Custom scrollbar
- Full loading screen animation
- Fully responsive (mobile-first)

---

## 📸 Screenshots

> Add screenshots here after deploying:
> `![Hero](screenshots/hero.png)`
> `![Age Calculator](screenshots/age.png)`
> `![Math Calculator](screenshots/math.png)`
> `![Love Calculator](screenshots/love.png)`

---

## 🖥 How to Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/nexcalc.git

# 2. Navigate into the folder
cd nexcalc

# 3. Open index.html in your browser
#    (double-click it, or use a local server)
open index.html

# Or use a simple local dev server:
npx serve .
# Then visit http://localhost:3000
```

No build step required. It's all static files!

---

## 🌐 GitHub Pages Deployment

### Step 1 — Create a GitHub Repository
1. Go to [github.com](https://github.com) and click **New repository**
2. Name it `nexcalc` (or anything you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 — Upload Your Files
```bash
git init
git add .
git commit -m "Initial commit — NexCalc"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nexcalc.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save**
5. Wait ~60 seconds, then visit:
   `https://YOUR_USERNAME.github.io/nexcalc/`

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure & semantic markup |
| CSS3 | Glassmorphism, animations, responsive grid |
| JavaScript (ES6+) | Calculator logic, canvas particles, animations |
| Web Audio API | Sound effects for math calculator |
| Canvas API | Particle system & confetti |
| SVG | Animated heart meter |
| localStorage | History & theme persistence |
| Google Fonts | Syne + DM Mono typography |
| IntersectionObserver | Scroll reveal animations |

---

## 📁 File Structure

```
nexcalc/
├── index.html    # Main HTML — all three calculators
├── style.css     # Full styling — dark theme, glassmorphism, animations
├── script.js     # All JS logic — age, math, love calculators
└── README.md     # This file
```

---

## 🎨 Customization

**Change accent colors** — edit CSS variables in `:root` inside `style.css`:
```css
--accent:  #4fffb0;   /* Green glow */
--accent2: #63b3ff;   /* Blue glow  */
--accent3: #ff2d6f;   /* Pink/red   */
```

**Add more love messages** — edit the `showMessage()` function in `script.js`.

**Add more math functions** — extend the `mathEval()` function and add a `.key.sci` button in `index.html`.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

> Built with ♥ and pure code. No frameworks were harmed in the making of this calculator.
