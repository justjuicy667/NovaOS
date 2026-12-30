# NOVA — 3D Venture Command

A premium, mobile-first dashboard for business operations and app creation. Built with plain HTML, CSS and JavaScript so it can be deployed directly to GitHub Pages without a build step.

## Included facets
- **Overview:** venture metrics, mission-control task list, pipeline and quick access.
- **Business HQ:** priorities, portfolio snapshot and founder operating principles.
- **App Studio:** local code scratchpad, language selector, copy and saved snippets.
- **Project Vault:** create and remove venture cards.
- **Launchpad:** release-readiness checklist and GitHub Pages deployment steps.
- **Security Layer:** security-hygiene checklist and practical reminders.
- **Founder Toolbox:** gross-margin calculator, 25-minute focus timer, workspace export and keyboard shortcuts.
- **Settings:** local display branding, JSON backup and reset.
- **3D visual direction:** CSS perspective, orbiting rings, layered glass-like panels, graphite surfaces and electric-green accents.

## Deploy to GitHub Pages
1. Create or open a GitHub repository.
2. Upload the **contents** of this folder to the repository root. `index.html` must be at the root, with `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js` and the `icons/` folder beside it.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for the Pages URL to appear and open it in Safari.
7. On iPhone, use Safari's Share menu → **Add to Home Screen**.

## Local data and limitations
- This is a static client-side app. Projects, tasks, checklists and snippets are stored in browser `localStorage` on that device.
- Export a JSON backup before clearing browser data or moving devices.
- There is no user account, cloud database, multi-device sync, server firewall, malware scanning, remote code execution, or production AI connection in this package.
- The code workbench is a scratchpad; it does not run or compile the entered code.
- Do not put private API keys in `app.js`, HTML, GitHub commits or other browser-delivered files. A GitHub Pages frontend cannot keep a provider key secret. For real AI features, add a backend (for example, a serverless function) and store credentials as server-side secrets.
- The visual 3D effect is implemented in CSS, avoiding a large WebGL dependency and keeping the experience lightweight on phones.

## Customize
- Change display name in **Settings**. This changes the local UI label only.
- For a full rebrand, update the `<title>`, description, manifest name/short_name, icons, service-worker cache name and any domain/repository references.
- Edit `defaults` in `app.js` to change starter tasks and project cards.

## Tech
No package manager, build command or framework required. Deploy the files as-is.

## NOVA Aurora upgrade
- Social HQ: channel launch links for X, Instagram, TikTok, YouTube, LinkedIn and Facebook, plus a locally saved campaign idea planner.
- Immersive environments: Vancouver, Tokyo, Lake Louise, alpine mountains, Earth orbit, nebula and minimal dark backgrounds. Photographic backgrounds are loaded from Unsplash and need an internet connection.
- Haptic-style interaction: subtle vibration is attempted on supported browsers/devices, with a visual tactile pulse fallback. iOS Safari may not expose the vibration API, so physical haptics are not guaranteed.
- Updated palette: Midnight Aurora (navy, teal, ice blue, violet and warm amber).

## Integration boundaries
Social platform cards currently open the official platforms and provide a local content planner. They do not yet authenticate accounts, fetch live analytics, schedule or publish posts. Real platform connections require approved OAuth apps, platform-specific API permissions and a secure backend. Do not put access tokens or API secrets in this GitHub Pages frontend.
