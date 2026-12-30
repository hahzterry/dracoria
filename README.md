# HealXYZ — Tarot Academy & Card Game

An original, mobile-responsive tarot learning game reworked from the supplied Apache-2.0 Dracoria project. The new public experience uses an original symbolic tarot card interface, a 78-card reference deck and classroom progression. No wallet is required.

## Run locally
Use Node 22.23.3 (see .nvmrc), then:
```sh
npm ci
npm run dev
```
Open http://localhost:3000. Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` before deployment.

## Pages
- / — home and progress overview
- /play — daily tarot challenge (25 XP once per local day) and unique three-card spreads, optional reversals, private journal
- /how-to-play — instructions and complete level/achievement table
- /academy — 10 sequential classes, 50 questions, pass at 80%; first pass grants 100 XP, next level and a 9:16 achievement
- /collection — 10 achievement collectibles with downloadable 1080×1920 PNGs, complete searchable 78-card deck and saved journal

The Academy starts at level 1 and ends at level 11 after ten passed classes. Daily challenge XP does not change Academy level. Achievements and private journal are stored in localStorage in the current browser, and are not server-verified, transferable, or blockchain assets. Clearing browser/site data removes progress; no cross-device sync or cloud backup. Downloaded card images are ordinary PNG files, not minted NFTs, accredited credentials or physical print orders. Tarot is a symbolic reflection/learning practice, not a guarantee or medical, financial or legal advice.

## Deploy on a separate project
This fork uses the original Next.js dependencies and the provided Cloudflare/vinext alternative. On Vercel create a new project, import this source, select Next.js and Node 22.x, and use `npm run build`. The public game does not need environment variables. In Cloudflare use the original `npm run build:cloudflare` and `npx wrangler deploy` workflow; original Dracoria production routes have been removed to prevent accidental deployment to that domain. Configure your own domain in your hosting dashboard. Do not deploy to the original project.

Wallet sign-in was already disabled in the original project due to unresolved authentication configuration. The original signed-auth modules and tests are preserved, but the guest game does not use them. Do not enable them or provision a signer without a separate verified security review. Any server-verified progression, cross-device accounts, physical card fulfillment, QR verification, payment or blockchain minting is a future integration.

The original LICENSE is preserved. Original Dracoria source and migration notes are retained for attribution and future auth recovery.
