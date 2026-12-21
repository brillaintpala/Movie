# One Last Frame — stickman adventure animatic

An original Three.js stick-figure adventure and story treatment. The player maps 24 scenes to a two-hour timeline, offers scene-by-scene story notes, scrub/seek, full screen, synthesized ambience, and a WebM export of the opening two-minute preview. Three.js is vendored locally so the published GitHub Pages source can run without a backend or bare npm imports.

**It is not a finished two-hour film.** The 120-minute timeline is a procedural animatic schedule; its simple character motion and environments do not provide two hours of unique authored animation or recorded dialogue. The whole story arc is in [`Stickman Story.txt`](./Stickman%20Story.txt). The download button intentionally exports only the opening two minutes, not a fake feature-length render.

## Run locally

```sh
npm install
npm run dev
```

For a production bundle: `npm run build`. GitHub Pages is configured to deploy through Actions, and the source branch also includes relative paths plus the local Three.js files for branch-root hosting. The animation runs in the browser; no database, application server, AI provider, or API key is required. The ambient soundtrack is synthesized with Web Audio.

## Creative approach

The short-form visual hook is immediate danger, clean silhouettes, readable movement, escalating visual reversals and a clear question at each scene turn. Those are broad animation/storytelling principles, not borrowed characters or scenes. The story and cast here are original.
