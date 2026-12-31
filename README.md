# Qonic Systems

The public site for Qonic Systems brings enterprise consulting and the company's product studio together. The standalone ShutterPact preview remains on its own hostname. This project contains no employee accounts, recruitment tools, database or admin console.

## Getting started

Use Node.js 22.18 or newer and npm. The Docker build uses Node 24. Run these commands from the repository root. If you already have a local environment file, keep it and check its settings against `.env.example`.

```sh
npm ci
cp -n .env.example .env.local
npm run dev -- --hostname 127.0.0.1
```

Open [the homepage](http://127.0.0.1:3000). The example enables a local preview of the consultation form. It validates requests and clearly reports that no mail or booking was created. The rest of the site works without any credentials. Stop the server with Ctrl+C.

For local hostname routing with Caddy, use Docker Compose instead.

```sh
docker compose -f docker/docker-compose.local.yml up --build
```

Open [Qonic Systems](http://qonicsystems.localhost) or the [product preview](http://shutterpact.qonicsystems.localhost). The local configuration binds port 80 to loopback. The product preview deliberately returns HTTP 503 until launch. Stop both containers with `docker compose -f docker/docker-compose.local.yml down`.

## Visitor journeys

| Page | What visitors can do |
| --- | --- |
| `/` | Switch between consulting, Adobe and the product studio with buttons, keyboard or swipe. Filter the practices, compare commercial terms, explore examples and request a consultation. |
| `/services` | Filter by platform. The `practice` query parameter preserves the selection across navigation and history. |
| `/services/adobe-experience-cloud` | Explore Sites, Assets, Cloud Service, Forms, Edge Delivery Services, Workfront and Analytics. |
| `/services/salesforce`, `/services/servicenow`, `/services/cloud-integration` | Review capabilities, deliverables and an illustrative architecture decision. Each practice links to a preselected consultation form. |
| `/engagements` | Compare a dedicated pod, fixed price, specialist, advisory and managed support. See how to compare staffing, onboarding, accountability and cost across proposals. |
| `/work` | Inspect publishing and cross-platform workflow designs and how to measure their impact. These illustrations make no claims about actual clients. |
| `/about`, `/ventures` | Review delivery standards, access practices and global collaboration. Visit the ShutterPact preview. |
| `/consultation` | Select platforms or “Not sure yet”, a model, timeline and work email. Recover from validation, delivery and network errors without losing entries. Meeting times are agreed by email. |
| `/privacy`, `/terms` | Read the enquiry handling notice and website terms. |

## Implementation

Next.js App Router, React, strict TypeScript and Tailwind CSS power the parent site. Pages are prerendered. Client components handle navigation, the carousel, filters and the enquiry form. Local font packages and Next Image keep the parent site's visual assets on its own origin.

- `src/app` contains routes, layout, error states, metadata, robots rules, sitemap and `api/consultation/route.ts`.
- `src/components` contains the shared header, footer, page introductions, practice grid, comparison, workflow diagrams and consultation components.
- `src/lib/options.ts` defines platform slugs, engagement models and timelines. `src/lib/practices.ts` holds practice details and examples. Update the diagram map in `PracticeGrid.tsx` when adding a platform. Page generation, sitemap, navigation and enquiry choices use the common platform list.
- `src/lib/enquiry.ts` shares validation between browser and server. `src/lib/site.ts` contains the canonical domain, contact and product link.
- `src/proxy.ts` handles the separate product host on a shared Node deployment. Caddy serves the same files from `public/shutterpact` independently.
- `tests/public.spec.ts` covers navigation, filters, enquiry states, route metadata, reflow, accessibility and host isolation.

## Theme

[Design tokens](src/app/system.css) define layout, type, colours, focus indicators and motion. Page-specific rules live in `home.css`, `content.css` and `contact.css`. Tailwind imports them through `globals.css`.

| Role | Value |
| --- | --- |
| Ink, accent, paper | `#111316`, `#FFDA18`, `#F6F6F3` |
| Secondary text, divider | `#52585E`, `#D9DBD8` |
| Type | DM Sans Variable for reading, IBM Plex Mono for labels |
| Body, section heading | 16–19 px, 40–72 px with smaller mobile headings |
| Layout | 1392 px maximum content width, fluid gutters, 62 px mobile section padding |
| Interaction | Visible keyboard focus, native disclosure controls, user-controlled highlights, reduced-motion rules |

See the [artwork files and generation prompts](docs/consulting-redesign/artwork.md) and the [approved design direction](docs/consulting-redesign/proposal.md).

## Verification and build

```sh
npx playwright install chromium webkit
npm run lint
npm run typecheck
npm run build
npm test
```

The build script creates a standalone Node server. Its postbuild step copies the public assets and static bundles. Browser tests start this build on loopback port 3127 in preview mode. Rebuild after changing source. To inspect the production build locally, use an unused port.

```sh
CONSULTATION_PREVIEW=1 HOSTNAME=127.0.0.1 PORT=3100 npm start
```

See [deployment and mail settings](docs/DEPLOY.md) before enabling delivery or switching traffic.
