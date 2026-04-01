# 🔤 Css Loading Text Animation

<p align="center">
  <img src="assets/Css Loading Text Animation.gif" alt="Project Demo" width="600" style="border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
</p>

---

### 🌟 Overview
Welcome to the **Css Loading Text Animation** project! This project demonstrates a highly creative text loader where letters emerge from square boxes in an alternating top-and-bottom sliding motion. It combines advanced CSS pseudo-elements (`::before`) and JavaScript string manipulation for dynamic generation.

[📺 Watch Live Demo](https://juniordevelopper.github.io/Css-Loading-Text-Animation/)

---

### 🎨 Visual Preview


| 🖼️ Even Letters State | 🌀 Odd Letters State |
| :---: | :---: |
| <img src="assets/Css Loading Text Animation-Image-1.jpg" width="350" alt="Static 1"> | <img src="assets/Css Loading Text Animation-Image-2.jpg" width="350" alt="Static 2"> |
| *Letters sliding from the top* | *Letters sliding from the bottom* |

---

### 🚀 Key Features
- ⚡ **Dynamic Text Splitting:** JavaScript takes a string like `"LOADING"` and automatically splits it into individual letters to keep the HTML clean.
- 🔄 **Alternating Motion:** Uses `:nth-child(even)` and `:nth-child(odd)` to make letters slide in from opposite directions.
- 🎭 **Pseudo-element Magic:** Leverages `content: attr(data-attr)` to dynamically display the letters styled inside CSS.
- 📱 **Perfectly Centered:** Uses absolute positioning with `overflow: hidden` to keep the animation neatly contained.

---

### 📂 File Structure
```bash
├── index.html   # Minimal HTML Markup
├── main.css     # Alternating Animations & Styles
├── main.js      # String Splitter & DOM Generator
└── assets       # Images and GIF of the project
