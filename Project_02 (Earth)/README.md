# Project 02 — Earth

An interactive 3D Earth rendered in the browser using Three.js.

![Earth preview](./preview.png)

## Features

- 🌍 Photorealistic Earth texture (Blue Marble via CDN)
- 💨 Atmospheric glow layer
- ⭐ Randomized starfield background (1,500 stars)
- 🔆 Directional sun lighting + ambient light
- 🖱️ Orbit controls with inertia damping
- 🔄 Auto-rotation

## How to Run

Open `index.html` directly in a browser. No build step or server needed.

> Requires an internet connection to load the Earth texture and Three.js from CDN.

## Controls

| Action | Control |
|--------|---------|
| Rotate | Left click + drag |
| Zoom | Scroll wheel |
| Pan | Right click + drag |

## Tech

- [Three.js](https://threejs.org/) r161
- `OrbitControls` from Three.js JSM
- Earth texture: `three-globe` CDN