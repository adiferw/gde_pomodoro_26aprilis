# 🍅 Pomodoro Időzítő

Testreszabható Pomodoro időzítő webalkalmazás — React, JSX + CSS modulok.

## Projekt struktúra

```
pomodoro/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx              # Gyökér komponens
│   ├── App.css              # Globális stílusok + CSS változók
│   ├── index.js             # React belépési pont
│   │
│   ├── hooks/
│   │   └── usePomodoro.js   # Teljes timer logika (custom hook)
│   │
│   ├── utils/
│   │   ├── audio.js         # Hang értesítések (Web Audio API)
│   │   ├── storage.js       # localStorage read/write
│   │   └── formatTime.js    # mm:ss formázás
│   │
│   └── components/
│       ├── Timer/
│       │   ├── ModeTabs.jsx / .css      # Munka / Szünet / Hosszú szünet gombok
│       │   ├── TimerRing.jsx / .css     # SVG körgyűrű + idő kijelző
│       │   ├── SessionDots.jsx / .css   # Szesszió pontok
│       │   └── Controls.jsx / .css      # Start / Pause / Reset / Skip
│       ├── Stats/
│       │   └── Stats.jsx / .css         # Statisztika kártyák
│       └── Settings/
│           └── Settings.jsx / .css      # Beállítások csúszkák
└── package.json
```

## Telepítés és indítás

```bash
npm install
npm start
```

## Funkciók

- **Pomodoro időzítő** — Munka / Rövid szünet / Hosszú szünet módok automatikus váltással
- **Vezérlők** — Indítás, szüneteltetés, visszaállítás, szesszió kihagyás
- **Testreszabás** — Munkaidő (1–60 p), szünetek, ciklus hossza csúszkával állítható
- **Hang értesítés** — Web Audio API alapú hangjelzés minden időszak végén
- **Statisztikák** — Befejezett szessziók, fókusz percek, sorozat (streak)
- **localStorage** — Beállítások és statisztikák mentése böngészőben
- **Reszponzív** — Mobilon is használható
- **Akadálymentesség** — ARIA szerepek, `aria-live` értesítések, szemantikus HTML

## Architektúra döntések

| Döntés | Indok |
|--------|-------|
| Custom hook (`usePomodoro`) | A timer logika teljesen különválik az UI-tól |
| Timestamp alapú tick | `setInterval` drift elkerülése (böngésző throttling) |
| CSS változók | Mód-váltáskor csak az `--color-accent` változik |
| Komponensenkénti CSS | Könnyű karbantarthatóság, nincs globális névütközés |
