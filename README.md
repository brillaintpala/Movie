# The Echo Archive — 120-minute animatic timeline

A browser-playable, procedurally animated Three.js story timeline for the screenplay. The player is scheduled across all 24 screenplay scenes and all 12 sequences in a 120-minute (02:00:00) timeline. Scrub to any scene or use Play to move through it. The procedural lunar station, Earth, rover, suited crew, camera movement, light changes, signal motif, and synthetic ambience make this a watchable visual animatic scaffold.

**Important:** this is not a completed two-hour film. The current 120-minute timeline does not contain two hours of authored animation, full dialogue, voice performances, or finished scene assets. The scene cards and captions are screenplay beats, and the generated ambience is a repeated synthesized bed. Download exports only the opening two minutes as a practical WebM preview; it does not claim to render or download a feature-length movie.

## Run locally

```sh
npm install
npm run dev
```

Open the URL Vite prints. Scrub the full timeline or choose one of the 24 scene cards. Click **Download Preview** to record the opening two minutes with ambient audio. Keep the tab open while it records. Current desktop Chrome and Firefox support WebM capture.

```sh
npm run build
npm run preview
```

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the static site on pushes or manual workflow dispatch. In repository **Settings → Pages**, choose **GitHub Actions** as the deployment source. The resulting Pages URL appears in the workflow deployment job. Vite is configured for the repository path `/Movie/`, and the screenplay is copied into the published site.
