# 🎨 JavaScript Design Tokens

A small, good-looking **design token generator** for the browser. 🧩 Hit **Generate** to get a fresh **colour palette**, browse a ready **spacing scale**, and **click any token to copy it** straight into your CSS.

Plain **HTML, CSS and JavaScript**. No build step, no dependencies, no tracking. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Dependencies-none-success.svg?style=for-the-badge" alt="No dependencies">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🧩 Customising the Tokens](#-customising-the-tokens)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🎨 **Random colour palette:** six random HEX colours per click, each swatch labelled with its code in dark or white text, whichever reads better on it.
- 📏 **Spacing scale:** the classic `4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64` px steps, each with a gradient bar drawn in proportion to its size.
- 📋 **One-click copy:** click a swatch to copy its HEX code, or a spacing bar to copy its value (`16px`), with a short *Copied!* confirmation. Swatches and bars also work from the keyboard (`Tab`, then `Enter` or `Space`).
- 🧊 **Glassmorphism UI:** frosted cards, a blurred glowing background and gradient buttons.
- 🧭 **Sticky navbar** with jump links to each card, and a footer with the project and author links.
- 📱 **Responsive layout:** two columns on desktop, one column on tablets and phones.
- ⚡ **Zero dependencies:** three files, open `index.html` and it works.

## 📸 Screenshots

### 🖥 Desktop

![Desktop](./screenshots/desktop.webp)

### 📋 Copying tokens

| A colour copied | A spacing value copied |
| :---: | :---: |
| ![Colour copied](./screenshots/color-copied.webp) | ![Spacing copied](./screenshots/spacing-copied.webp) |

| A freshly generated palette |
| :---: |
| ![Regenerated palette](./screenshots/color-regenerated.webp) |

### 📱 Tablet and mobile (390 px)

| Tablet (768 px) | Mobile, first screen | Mobile, full page |
| :---: | :---: | :---: |
| <img src="./screenshots/tablet.webp" alt="Tablet" width="260"> | <img src="./screenshots/mobile.webp" alt="Mobile first screen" width="200"> | <img src="./screenshots/mobile-full.webp" alt="Mobile full page" width="200"> |

## 🕹 How to Use

1. 🎨 Press **Generate** on the *Color Palette* card to roll six new colours.
2. 🖱 Click a swatch: its HEX code (for example `#2e2162`) is copied to the clipboard.
3. 📏 Click a bar on the *Spacing Scale* card to copy that step, for example `16px`.
4. 🧩 Paste the values into your CSS variables, Tailwind config or design file.

> 💡 Copying uses the Clipboard API on `https://` and `localhost`, and falls back to the classic copy command when `index.html` is opened straight from disk.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-design-tokens.git
cd javascript-design-tokens
```

Then either open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

VS Code users can also use the **Live Server** extension (the repo sets it to port `5501`).

## 🧩 Customising the Tokens

Everything lives in `script.js`:

- 🎨 `randomColor()` builds one six-digit HEX colour, and `generateColors()` draws six swatches. Change the loop count for a bigger palette.
- 🔠 `readableTextColor()` picks dark or white label text from the colour's luminance.
- 📋 `copyText()` and `makeCopyable()` handle the clipboard, the fallback and the *Copied!* label.
- 📏 `generateSpacing()` reads the `sizes` array. Replace it with your own scale, for example `[2, 4, 8, 16, 32, 64]`.

Colours, radii and the glass effect of the page itself are plain CSS in `style.css`.

## 🗂 Structure

```text
javascript-design-tokens/
├── index.html          # Navbar, hero, the two token cards, footer
├── style.css           # Glassmorphism theme, layout, responsive rules
├── script.js           # Palette + spacing generators and copy-to-clipboard
├── screenshots/        # README images
├── .vscode/            # Live Server port
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5** for the page structure
- 🎨 **CSS3**: grid, flexbox, `backdrop-filter`, gradients, media queries
- ⚙️ **Vanilla JavaScript**: DOM building and the Clipboard API
- 🔤 **Inter** font from Google Fonts

## 🤝 Contributing

Ideas and pull requests are welcome! 🎯 Some good first steps:

- 🌗 A gradient generator and a light/dark preview of the palette
- 💾 Saving favourite palettes in `localStorage`
- 📦 Exporting all tokens as CSS variables or a JSON file
- 🔤 A typography scale card

Fork the repo, create a branch, commit your change and open a pull request.

## 📄 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
