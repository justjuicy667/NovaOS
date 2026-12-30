# NOVA Unified Command

A single mobile-first, installable web app that brings the supplied NOVA Life OS into one main shell and adds local-first Finance IQ, Survey HQ, Business HQ, Projects, Document Studio, Social HQ, App Studio and AI Command workspaces.

## Included modules

- **Command Centre:** unified navigation and module launch cards.
- **Finance IQ:** local transaction ledger, income/expense/net summary, CSV export, markup-to-margin pricing calculator and configurable GST/PST estimate.
- **Survey HQ:** rise/run/grade, target elevation, rectangular earthworks volume with adjustment, average-end-area volume, pipe invert/fall, density/tonnage/truckloads, and saved field notes.
- **Business HQ:** quote estimate builder and operating checklist.
- **Projects & Tasks:** locally saved project records with status, next action and due date.
- **Document Studio:** touch/mouse photo markup, text annotation, PNG export, multi-photo print-ready report, and email-app handoff.
- **Social HQ:** content idea planner and optional Instagram Worker health check.
- **App Studio:** saved build brief and launch checklist.
- **AI Command:** reusable prompt builder; does not claim to run an AI model.
- **Life OS:** the uploaded Life OS Health, Nutrition, Training, Mind, Goals and Profile pages and their existing Apple Health XML import are retained.

## Deploy to GitHub Pages

1. Download or back up the current repository before replacing anything.
2. Extract this ZIP.
3. Upload the **contents** of the `nova-unified` folder to the repository root (the folder containing the repository's existing `index.html`).
4. Commit the changes to the branch and folder configured for GitHub Pages (commonly `main` / root).
5. Open the Pages URL and hard-refresh. If an old app shell is cached, close the installed PWA/tab and reopen after the service worker update.

The PWA files are `manifest.webmanifest`, `sw.js`, and `icons/`.

## Storage and privacy

This is a static frontend. Finance records, projects, field notes, social ideas and build briefs are stored in browser `localStorage` on the current device/profile. Existing Life OS records use their original `novaLifeOS.v1` key. Browser storage is not encrypted, is not a backup, and does not automatically sync between devices. Export important records and avoid storing credentials or highly sensitive information here.

## Important capability boundaries

- Finance IQ is a manual ledger and estimator, not bank-connected accounting, tax filing or financial advice. Tax settings are editable and do not determine whether a transaction is taxable.
- Survey HQ contains calculation tools only. It does **not** yet import or process Leica DBX, LandXML, DXF, CSV survey points or DJI Terra datasets; it does not build TINs, edit breaklines, create 3D surfaces or compute model-based cut/fill.
- Photo-to-PDF uses the browser print dialog. Choose **Save as PDF**. Email handoff opens a draft; attach the exported PDF manually because `mailto:` cannot silently attach local files.
- Instagram Worker source is included as a separate backend scaffold. It is not deployed or configured by GitHub Pages. Instagram features need Meta app setup, eligible account type, permissions, OAuth redirect configuration, KV namespace and server-side secrets. Review authentication, authorization, CORS and rate limits before production. Never commit secrets or tokens.
- AI Command creates a prompt locally; no AI provider is called by this static page.
- Apple Health import is a user-selected XML import. Safari web apps cannot directly access HealthKit or provide automatic Apple Watch background sync.

## Instagram Worker setup (optional)

The `worker.js` and `wrangler.toml` files are a starting scaffold, not a production-ready connected integration. Replace placeholder values, create and bind a KV namespace, set credentials as Worker secrets, configure Meta OAuth and verify all permissions and endpoint security before use. Do not deploy with placeholder IDs or secrets.

## Quality checks

The JavaScript source is checked with `node --check`, and the ZIP is checked with `unzip -t`. These checks confirm syntax and archive integrity; they are not a substitute for browser QA across iPhone Safari, desktop browsers, real survey data, financial workflows or third-party OAuth.
