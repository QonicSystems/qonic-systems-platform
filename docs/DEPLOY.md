# Hosting the Qonic Systems site

Run the Next.js application on a Node.js host. Publishing the `public` folder alone omits the site and consultation endpoint. Keep internal design documents and environment files outside the web root.

## Hostnames

| Host | Expected response |
| --- | --- |
| `qonicsystems.com` and `www.qonicsystems.com` | Parent website with canonical links to the apex. Unknown routes return the branded 404. |
| `shutterpact.qonicsystems.com` | Independent product preview with HTTP 503 and `Retry-After: 3600`. Its favicon returns HTTP 200. |

Caddy routes the two sites independently. On a single Next.js deployment, `src/proxy.ts` serves the product host before page routing. Keep the product files in `public/shutterpact`.

## Environment

Use `.env.local` for development. Configure the following on the runtime host for production. Keep mail credentials in a secret store or a private runtime file. If using the production Compose file, create `.env` in the repository root with restricted permissions and do not commit it.

| Variable | Purpose |
| --- | --- |
| `CONSULTATION_PREVIEW` | `1` validates only. Set `0` for delivery. Production Compose forces `0` and local Compose forces `1`. |
| `SMTP_HOST`, `SMTP_PORT` | Mail server hostname and port. Default 587 requires STARTTLS. Port 465 uses implicit TLS. |
| `SMTP_USER`, `SMTP_PASSWORD` | Credentials for the sending account. |
| `MAIL_FROM` | Sender verified by the mail provider. |
| `CONSULTATION_TO` | Enquiry recipient. Defaults to `hello@qonicsystems.com`. Confirm the inbox before enabling production. |
| `NEXT_PUBLIC_SHUTTERPACT_URL` | Optional public build-time link. Defaults to the product hostname. Local Compose sets its own URL. |

The JSON endpoint `POST /api/consultation` accepts platform slugs, an engagement model, a timeline and a work email. It limits the body to 4096 bytes, validates the fields and origin, checks a hidden bot field and counts submissions by source and address per process. Set a shared rate limit at the edge for multiple instances. Preserve the original Host and scheme and configure trusted forwarding headers at the proxy.

The API uses the visitor's email as Reply-To. Missing mail settings return 503 and a rejected delivery returns 502. Only a successful SMTP handoff triggers the live receipt. The site has no lead database or calendar integration. Arrange meeting confirmations through the responding team.

## Hosting options

**Node.js** · Use Node 22.18 or later, run `npm ci` and `npm run build`, then start `node .next/standalone/server.js` with runtime environment variables and explicit `HOSTNAME` and `PORT`. If copying the build, transfer the contents of `.next/standalone` after postbuild. Allow the process to write its image cache.

**Docker and Caddy** · Point the listed hostnames at the intended server and provide ports 80 and 443. Run these commands from the repository root once DNS and mail settings are ready.

```sh
docker compose -f docker/docker-compose.yml config --quiet
docker compose -f docker/docker-compose.yml up -d --build
```

Preserve the Caddy data and configuration volumes. Local development uses the [separate preview configuration](../README.md).

**Vercel** · Use the repository root with the Next.js framework preset. Remove static output overrides. Assign the intended domains, configure the runtime variables for each environment and check the product host independently on a preview before switching DNS.

## Release checks

1. Run lint, type checking, the production build and Playwright as documented in the README. Inspect keyboard focus, zoom, real phone touch interactions and screen-reader announcements.
2. Confirm the company contact, delivery promises, terms, privacy wording and any commercial claims with their owners. Keep the two architecture examples labelled as illustrations.
3. Check the sitemap, canonical URLs, structured data, product preview, favicon, return link and 404s on the target host. Review image performance on a slow connection.
4. Test delivery with a controlled inbox, including the reply path and error recovery. Confirm that preview and real receipts differ.
5. If collecting metrics, connect an approved adapter to the browser's `qonic:engagement` event. It emits practice selections, form starts, failures, preview completions and accepted requests without email or free text. No analytics provider is connected. Count confirmed meetings separately from requests.
6. Keep a previous working build available for rollback. Live services, historical records and persistent volumes are separate from this code change.
