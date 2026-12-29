# NOVA — Development Command Centre (V2)

NOVA is the working brand name for this project. The display name can be changed inside **More → Brand Identity**; the app code and repository remain name-neutral enough to rebrand later.

## Features
- Premium mobile-first dashboard and responsive desktop layout
- Development Studio scratchpad with local snippet saving and copy
- Project vault with local project creation and deletion
- Security and release-readiness checklists
- Workspace JSON backup export
- Editable display brand name
- PWA manifest, icons, service worker and offline app-shell cache

## Install on iPhone
1. Deploy the contents of this repository to an HTTPS static host.
2. Open the deployed URL in Safari.
3. Tap Share → Add to Home Screen → Add.
4. Open NOVA from the new home-screen icon.

## Important production boundaries
This is a functional frontend prototype. Project and snippet data are stored in the current browser's local storage. It does not yet provide cloud sync, real AI code generation, remote code execution, live firewall protection, malware scanning, authentication, encrypted server storage or application deployment. Do not store secrets or sensitive production data in this prototype.

## Next production integrations
1. Authentication and server-side authorization
2. Git provider connection and repository operations
3. Sandboxed build/test runners
4. AI provider gateway with rate limits and secret isolation
5. Dependency scanning, secret scanning and server-side firewall/WAF
6. Deployment provider integration, logs and uptime monitoring
7. Encrypted backups and multi-device sync

## Local preview
Serve this folder from localhost or an HTTPS static host. Service-worker installation requires a secure context.
