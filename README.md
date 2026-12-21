# SIGIL//BREAK — 2D stick-fight short

A self-contained, browser-rendered two-minute stickman magic duel. Original characters Aria, Vex, and the Wisp battle through 24 five-second beats with animated poses, hand-drawn-style magic circles, mirror doubles, gravity shifts, impact frames, particles, scene captions, and a synthesized Web Audio score. This version is 2D Canvas by design; it no longer depends on Three.js.

**Play** runs the complete 120-second short. Use the scrubber or the beat cards to jump around, press **F** for fullscreen, or click **Download Film** to record the complete two-minute playback as a WebM. Browser recording happens in real time, so keep the tab open until it downloads. Current Chrome and Firefox support the export. No app server, AI API, external video model, or API key is used.

The full original beat sheet and ending are in [`Last Cast Story.txt`](./Last%20Cast%20Story.txt). Ambient music and hit stingers are synthesized locally with Web Audio; no outside audio/video assets are loaded.

## Local development

```sh
npm install
npm run dev
npm run build
```

GitHub Pages can serve the source directly because the app uses relative paths and browser-native Canvas/Web Audio/MediaRecorder APIs.
