# Oddit

A Next.js App Router site for a creative technology studio. The five main pages, seven service routes and seven concept studies share one visual system. The portfolio contains original illustrations and self-initiated concepts. It makes no client or performance claims.

## Run locally

Use Node 22.18 or newer and npm. Development and production builds use Webpack. Fonts, illustrations, material maps and sculpture posters ship with the repository.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To run the optimized build, stop development and use the following commands.

```sh
npm run build
npm run typecheck
npm test
npm start
```

Use a Node-capable Next.js host. The enquiry API needs a server runtime. A static file export alone cannot receive submissions.

## Configure the site

Copy `.env.example` to `.env.local` and fill in the settings you use. Set production variables in the hosting environment. Rebuild after changing public variables, content or images.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin with scheme and no path, query or trailing slash. Enables indexing, canonical links, the sitemap and the sharing image. Leave empty in local development. |
| `RESEND_API_KEY` | Server-side Resend key with sending access. |
| `CONTACT_FROM` | Sender address on a domain verified with Resend. |
| `CONTACT_TO` | Optional recipient. Defaults to the email in `data/branding.ts`. |
| `CONTACT_WEBHOOK_URL` | Optional HTTPS endpoint. When present, this replaces the Resend transport. |
| `CONTACT_WEBHOOK_TOKEN` | Optional bearer token for that endpoint. |
| `CONTACT_TRUSTED_IP_HEADER` | Optional IP header for throttling. Only use a header that your trusted proxy sets and overwrites on all requests. |

### Enquiry delivery

Choose either Resend or a webhook. Keep credentials on the server. For Resend, provide the API key and sender. The built-in transport uses the visitor's address as the reply address and checks for a nonempty message ID in the [Resend response](https://resend.com/docs/api-reference/emails/send-email).

A webhook receives a JSON POST containing `name`, `email`, `phone`, `service`, `description`, `budget` and `message`. The service is a slug or `unsure`. Return a 2xx status and `{"ok":true}` only after accepting the submission. Redirects are rejected. The provider timeout is ten seconds.

With no transport configured, valid requests return HTTP 503. The page keeps the visitor's input and offers direct contact. No enquiries are written to disk. A successful response indicates provider acceptance. Verify inbox delivery with a controlled submission before launch.

The same Zod rules run on the client and server. The endpoint checks origin and content type, limits the body to 32 KiB and rejects a filled honeypot. Rate limits are per server process over ten minutes, with 120 total requests, eight per trusted IP when enabled and four send attempts per email. Configure shared throttling at the edge for serverless or multi-instance deployments. Match the production origin exactly, including any www prefix.

## Edit the content

- `data/branding.ts` holds the name, logo path, contact links, colors, social profiles, navigation and SEO defaults. Social links are omitted until supplied.
- `data/services.ts` defines the seven offerings, visual accents, benefits, workflows and service FAQs. Match each capability name to a scope description in `data/capabilities.ts`.
- `data/projects.ts` supplies portfolio filters and detail pages. Add matching SVG artwork in `public/art` using the project slug. Keep service art separate using the service's `art` key plus `-object.svg`. The current collection is explicitly labelled as concept work throughout.
- `data/faqs.ts` contains the general questions. The homepage introduction, process and statement are in `components/Sections.tsx`.
- `lib/sculpture.ts` generates the meshes. Run `npm run art` after geometry or lighting changes to refresh the studio texture and three WebP posters. The live WebGL scene loads dynamically, pauses offscreen and uses a lighter mesh on phones. Reduced-motion visitors and devices without WebGL 2 get the posters and sculpture controls.
- `app/share/route.tsx` renders the 1200 × 630 Open Graph image at `/share`. Sora and Inter license files are in `app/fonts`.

## Verification

Run the production build before the tests. The route suite exercises the built Next.js request handler in memory, follows internal links, checks metadata, assets, service preselection and missing pages. Component tests use a simulated DOM. API tests substitute provider responses and never send email. The motion and geometry tests check animation cleanup and both mesh resolutions.

For release, check live WebGL, menu focus, scroll behavior, route changes, zoom and reduced motion in desktop and phone browsers. Confirm the production sitemap, sharing preview, contact links and actual delivery to the intended inbox.
