# Traffic Sign Recognition System Using CNN

Interactive web showcase built from the **NIET Deep Learning Project Report (CSE-AI-V, Session 2025–26)**.

## Project Credits
- **Title:** Traffic Sign Recognition System Using CNN
- **Institution:** Noida Institute of Engineering and Technology (NIET), Greater Noida
- **Department:** Computer Science & Engineering (AI) — Semester V, Section B
- **Submission Date:** November, 2025
- **Faculty Guide:** Dr. Kumod Kumar Gupta (Assistant Professor)
- **Team Members:**
  1. Harshita Singh (`2301331520080`)
  2. Krishna Mishra (`2301331520100`)
  3. Garvit Pathak (`2301331520071`)

## Key Highlights
- **94% Test Accuracy** on **50,000+ labeled GTSRB images** across **43 classes**
- **Interactive CNN Architecture Explorer** (Conv2D, MaxPooling, Flatten, Dense/Dropout, Softmax)
- **Interactive Vision & Preprocessing Lab**: live `32×32` resizing, normalization readout, rotation/zoom/blur/noise/brightness sliders, custom photo upload, and simulated Softmax walkthrough *(browser simulation — no live Python/TF backend required)*
- **Results & Illustrative Training Curves** (Accuracy / Loss toggle)
- **Hyperparameter Tuning Hub** & IEEE/APA Reference switcher with one-click copy

## How to Run Locally
This is a 100% static website (no `npm install` or build step required):

1. **Direct open:** Double-click `index.html` in any modern browser.
2. **Optional local server:**
   - Python: `python -m http.server 8080` → open `http://localhost:8080`
   - VS Code: Use the **Live Server** extension on `index.html`

## Folder Structure
```text
traffic-sign-recognition-cnn/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── hero-road.jpg
    └── edge-hardware.jpg
```
