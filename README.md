# 🏠 MortgageIQ — Smart Mortgage Calculator

![MortgageIQ](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

> A beautiful, real-time mortgage calculator with animated charts and full amortization schedule — originally built in Java, now with a stunning web frontend.

---

## ✨ Features

- 🔢 **Real-time calculations** — results update instantly as you type or drag sliders
- 📊 **Animated donut chart** — visual principal vs. interest breakdown
- 📅 **Full amortization schedule** — year-by-year payment table
- 🎨 **Dark glassmorphism UI** — premium, modern design
- 📱 **Fully responsive** — works on mobile, tablet & desktop
- ⚡ **Zero dependencies** — pure HTML, CSS & JavaScript

---

## 🧮 The Formula

The mortgage formula used (identical to the original Java implementation):

```
M = P × [r(1+r)^n] / [(1+r)^n - 1]
```

Where:
| Variable | Description |
|----------|-------------|
| `M` | Monthly mortgage payment |
| `P` | Principal loan amount |
| `r` | Monthly interest rate (`annual rate / 100 / 12`) |
| `n` | Total number of payments (`years × 12`) |

---

## 🚀 Getting Started

### Run locally (no build step needed)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/MortgageIQ.git

# Navigate into the project
cd MortgageIQ

# Open in browser
open index.html
```

Or simply drag `index.html` into your browser.

### Run the Java CLI version

```bash
# Compile
javac mortage.java

# Run
java mortage
```

---

## 📁 Project Structure

```
MortgageIQ/
├── index.html       # Main application HTML
├── style.css        # Styles (dark theme, glassmorphism, animations)
├── script.js        # Mortgage logic & UI interactions
├── mortage.java     # Original Java CLI implementation
└── README.md        # You're here!
```

---

## 📸 Preview

| Input Panel | Results & Chart |
|-------------|-----------------|
| Interactive sliders for principal, rate & term | Live donut chart + amortization table |

---

## 🛠 Tech Stack

**Frontend**
- HTML5 (Semantic)
- CSS3 (Custom Properties, Animations, Grid/Flexbox)
- Vanilla JavaScript (ES6+)
- Google Fonts — Inter & JetBrains Mono

**Backend (CLI version)**
- Java with `Scanner` & `NumberFormat`

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

```bash
# Fork → Clone → Create branch → Commit → Push → PR
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

---

## 📄 License

[MIT](LICENSE) © Priyanshu Pandey
