# HealXYZ development and deployment

- This is a separate product fork of the Apache-2.0 Dracoria source. Preserve the original LICENSE and notes. Do not deploy to Dracoria's existing hosting or domain.
- Use Node 22.23.3, npm ci, and the checked-in package-lock. The new public Next.js app also retains the vinext/Cloudflare recovery build; clear generated .next artifacts when switching build systems.
- Run npm test, npm run lint, npm run typecheck, npm run build, and npm run check:deploy for relevant changes. Test mobile navigation, quiz scoring, progression, and PNG export.
- Wallet login remains intentionally disabled. Preserve signed-auth source and tests; do not provision credentials or treat wallet connection as authentication. The guest game requires no API tokens and uses localStorage, not a server-verifiable credential store.
- Keep the learning deck, class unlocks and XP rules consistent across /play, /how-to-play, /academy, /collection and tests. Do not portray tarot as a guaranteed prediction, health diagnosis, or professional advice.
- Do not commit node_modules, generated output, .env files or secrets. Deploy only to a user-authorized new project. No live deployments are part of this source handoff.
