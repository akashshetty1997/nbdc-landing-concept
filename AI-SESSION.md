# AI session log

Tool: Claude (desktop chat, Northeastern account). Work happened in conversation, then code was pasted into the project manually. No editor integration, so this is a written reconstruction rather than a raw export.

## 1. Scoping the product before scoping the page

Before deciding what to rebuild, I wrote a long architecture prompt describing the product mechanics as a full system: challenge discovery, photo submission, a server-side verification pipeline combining AI image analysis with GPS and EXIF signals, an XP ledger, streaks, badges, leaderboards, and reward redemption.

The output was never meant to become code. The point was understanding where the hard problems sit before judging the UI. Two conclusions carried into everything after:

Verification is the real engineering problem, not the photo capture. GPS spoofs and EXIF gets stripped or edited, so the backend has to combine signals and stay auditable.

XP has to run through a transaction ledger rather than a mutable balance field, or the economy becomes impossible to debug and trivial to abuse.

Those two ideas shaped my written critique more than the visual work did. The shortened prompt is at the end of this file.

## 2. Deciding which page to rebuild

The brief allowed onboarding, the landing page, or any flow. I picked the landing page because my strongest criticism is the signup wall, and the landing page is where the wall sits. Rebuilding the page lets the critique and the build make the same argument.

## 3. Research

Signed up and used the live app. Pulled real content out of it rather than inventing placeholder copy: mood categories, task names, XP values, challenge names, the 106 tasks and 26 challenges figures, and the top of the leaderboard.

Looked for reference work in two places. Dribbble for gamified app concepts, searching gamified app landing page, location based app landing, and XP rewards app UI. Mobbin for shipped product screens rather than concepts, mainly Strava, the closest analog since the product also runs on real-world movement and social ranking.

Dribbble surfaced a strong direction: pastel base, rounded heavy type, 3D mascot illustration, dense progress indicators above the fold. Rejected most of it. The pastel palette reads as a kids learning app rather than a nightlife product, custom 3D character art is out of reach inside an hour, and the whole look has become the default for AI-generated concepts.

What I took: mechanics-forward density. The reference put streak, XP, level, weekly progress, and daily goal above the fold with nothing hidden. I applied the same idea to public data, so a guest sees live counts, XP values on every card, and the top of the board before signing up.

## 4. Stack

Next.js, TypeScript, Tailwind, shadcn on Radix, Motion, Lucide.

Chose Radix over Base UI because Radix has more coverage in model training data, which meant fewer generated errors under time pressure.

## 5. Design direction

First attempt: dark base, violet primary. Built, then rejected. Screenshotting the real app showed the brand runs royal blue on a light base, so a dark violet page was a redesign of the identity rather than a concept for the product.

Second attempt: light base, brand blue #1E4FD8, orange XP #FF7A2F, per-card tints with matching borders.

Typography took two passes. Started on Fredoka, found the face too soft at display sizes, switched to Bricolage Grotesque at weight 800 with tight negative tracking. Space Grotesk with tabular figures for every number, so XP values and distances read as game data.

Buttons use a solid drop shadow depressing on press, borrowed from game UI rather than web UI.

## 6. Build sequence

Prompted section by section rather than requesting the whole page at once:

1. Design tokens, fonts, page shell
2. Hero with animated stat counters
3. Challenge grid
4. Leaderboard preview
5. Rewards
6. Signup sheet
7. Footer

## 7. Iterations after first render

Desktop showed a mobile-width column floating in white space. Tried a phone frame, rejected the idea as an unsolved problem announced out loud. Replaced with a two column responsive layout, hero sticky left, content scrolling right.

Challenge cards read as a wireframe without imagery. Considered a random image service, rejected because unrelated photos look like unfinished work. Built CSS panels with tinted backgrounds and large icons instead.

Added a sixth grid tile reading "See all 26" opening the signup sheet, matching the pattern the live app uses.

The sheet had no login path for returning users. Added a mode toggle.

Sheet height changed between modes, so the panel jumped. Fixed with a locked panel height.

Extended the sheet into a four step flow: signup, neighborhood, mood, completion.

Added a profile loading state reading the name from the email local part, then a completion sequence with particle burst, badge pop, and an XP bar filling to level 1.

## 8. What I cut

Background music. Browsers block autoplay and unexpected audio makes people close tabs.

Parallax scrolling. The brief said to cut anything built to impress, and parallax is the clearest example.

Real venue photography. Would improve the page, but sourcing and optimising images was not worth the time against the deadline.

A separate explore page. The brief asked for one page.

## Appendix: the scoping prompt, shortened

Role: senior product engineer, mobile architect, backend architect, UX designer, technical product manager.

Task: design a production-quality mobile app around city exploration as a game. Original branding and UI, same underlying mechanics.

Loop: discover a challenge, travel to the location, complete it, photograph it, submit, verify, earn XP, level up, unlock rewards, repeat.

Roles: player, venue partner, admin.

Verification requirements: never trust the client. Backend receives image, challenge ID, user ID, capture timestamp, client GPS, and EXIF when present. Pipeline validates the request, the challenge, user eligibility, and GPS proximity, extracts EXIF, runs image verification, evaluates challenge-specific rules, scores confidence, then approves, rejects, or routes to manual review. Never rely on EXIF alone since EXIF goes missing or gets edited. Never rely on GPS alone since GPS gets spoofed. Abstract the AI provider so providers swap later. Store every result for audit.

Gamification requirements: XP lives in its own domain, not scattered through the codebase. Every XP change writes a ledger entry. Never mutate a balance directly. Levels, streaks, and badge rules stay data-driven and configurable rather than hard-coded. Leaderboards need pagination, caching, tie handling, and protection against manipulation.

Rewards: redemption runs transactionally. Prevent duplicate redemption, inventory oversell under race conditions, replay attacks, and unauthorized redemption. Write a redemption record and audit trail.

Stack: FastAPI, Postgres, SQLAlchemy, Alembic, Redis, background workers. React Native, Expo, TypeScript. Structure the backend by domain. Keep business logic out of route handlers and out of React components.

Security: treat all client input as untrusted. Rate limiting, input validation, upload validation, signed URLs, idempotency on sensitive operations, audit logging. Users must never award themselves XP from the client.

Deliverable order: produce architecture, user journeys, screen map, database schema, API spec, verification architecture, gamification architecture, security threat model, and analytics taxonomy first. Then identify the smallest production-quality vertical slice and build incrementally, keeping the app runnable after every phase.