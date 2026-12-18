# Spot the Scam — Cyber Security Training Lab

Hands-on cyber security training in the browser: phishing cases, fake website
challenges, scam chat simulations, malware spotting and personal safety tools.
Built with plain HTML, CSS and JavaScript. No frameworks, no build step.

## Features
- Interactive phishing investigations with shuffled missions per difficulty
- Fake website / suspicious URL challenges
- Scam chat and malware simulations
- Password safety tools
- Scout, your AI-style cyber analyst coach (offline canned answers in this build)
- Animated holographic cover, shield-scanner canvas and hacker cursor
- Dark and light themes, reduced-motion support

## Run locally
```bash
git clone https://github.com/<your-username>/spot-the-scam.git
cd spot-the-scam
python3 -m http.server 8000
```
Then open http://localhost:8000

(Serve over HTTP rather than double-clicking `index.html`; the celebration
sounds use `fetch()`, which browsers block on `file://`.)

## Project structure
```
index.html          page markup
css/                stylesheets (loaded in order from index.html)
js/                 scripts (loaded in order from index.html)
assets/images/      artwork
assets/audio/       sound effects
```
Keep the `<link>` / `<script>` order in `index.html`; later files build on earlier ones.

## Deploy on GitHub Pages
Repository **Settings → Pages → Deploy from a branch → `main` / root**.
Your site will be live at `https://<your-username>.github.io/spot-the-scam/`.

## Notes
- Sign-in is disabled in this offline build; use **Continue as a guest**.
- All fake URLs (e.g. `paypa1-secure-login.com`) are training examples and are never loaded.

## License
MIT — see [LICENSE](LICENSE).
