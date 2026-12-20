# JianXi Shi · Software engineering portfolio

[Explore the live site](https://shijianxi.github.io/) · [Open a case study](https://shijianxi.github.io/#intravalue) · [Try the skills keyboard](https://shijianxi.github.io/#about)

A miniature city turns three projects into places. Select the financial district for IntraValue, the car park for ParkCastSG or the forest for RafflesGo. **Explode** separates the hardware into four navigation layers. **Rebuild** reassembles the city and runs the robot arm through a pick-and-place sequence.

<p align="center">
  <a href="https://shijianxi.github.io/"><img src="public/city.webp" alt="The JX–01 miniature city and robot arm on a layered circuit board" width="520" /></a>
</p>

## How it works

The portfolio uses HTML, CSS, JavaScript and Three.js. Vite builds the static site. The project summaries, experience, education and contact details are present in the HTML before the renderer starts.

| Feature | Implementation |
| --- | --- |
| Robot arm | [arm.js](src/model/arm.js) solves two joint angles from the wrist target and link lengths, keeping the gripper level throughout the animation. |
| City and electronics | [districts.js](src/model/districts.js) builds the roads, traffic and skyline. [hardware.js](src/model/hardware.js) builds the separable plates. [parts.js](src/model/parts.js) batches static geometry by material. |
| Camera and interaction | [system.js](src/model/system.js) frames the layers during rotation and separation. [viewer.js](src/model/viewer.js) maps pointer hits to projects with raycasting and suspends animation offscreen. |
| Case studies | [main.js](src/main.js) connects project links, dialogs and browser history. Each project has a shareable URL fragment. |
| Skills keyboard | [stack.js](src/stack.js) connects the technology keys to projects and examples. [stack.css](src/stack.css) adjusts the key layout to the available width. |

Drag the city or focus it and use the arrow keys. **Home** resets the view. Motion starts paused when the visitor prefers reduced motion. A still render replaces the canvas when WebGL 2 is unavailable, and the project cards provide an alternative to the 3D controls.

## Run locally

Use Node.js 24 and npm. No API keys or backend services are required.

```sh
npm ci
npm run dev
```

For a production check, run the following commands in order. Tests read the generated files in `dist/`.

```sh
npm run build
npm test
npm run preview
```

## Publish

[GitHub Actions](.github/workflows/deploy.yml) builds and tests pull requests against `main`. A push to `main` builds the site and publishes `dist/` to GitHub Pages after the checks pass. The same workflow can be run manually on `main`. The repository uses the GitHub Actions publishing source.

Edit the source files and commit them with the lockfile when dependencies change. Keep generated builds out of Git. Static files under [public](public) are served at the website root, including the résumé, sitemap, robots.txt and Google Search Console verification file.

## Optional tools

- `npm run portable` builds a self-contained HTML copy in `release/` with local fonts, media and the résumé embedded.
- `npm run poster` opens a local render server. Visit the printed address in a WebGL 2 browser and select Save to refresh `public/city.webp` after scene changes.
- `python tools/resume.py` regenerates the one-page PDF on Windows with ReportLab and Calibri installed. The PDF is checked in, so the web build does not require Python.

## Credits

The scene is generated in JavaScript. The three project covers are AI-generated illustrations. The IntraValue walkthrough uses the project's demo assets. The site uses [Three.js](public/Three-LICENSE.txt), [Lucide](public/Lucide-LICENSE.txt), [Simple Icons](https://simpleicons.org/), [Inter](public/Inter-LICENSE.txt) and [IBM Plex Mono](public/Mono-LICENSE.txt).
