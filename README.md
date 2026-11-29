# AHS Enterprise — Website & Admin Panel (Next.js)

Public website and admin panel for M/S A H S Enterprise — built with Next.js (App Router),
Tailwind CSS v4, Framer Motion and MongoDB.

Content (projects, services, clients, site settings) is edited in the admin panel at `/admin`
and stored in MongoDB. Without a database the site falls back to the static content in
`lib/data.ts`, so it can still be previewed.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To build a production bundle:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  page.tsx                   -> Home page (all sections)
  projects/[slug]/page.tsx   -> Individual project detail page (one per project)
  layout.tsx                 -> Fonts, metadata
  globals.css                -> Design tokens (colors/fonts), blueprint grid, stamp styles

components/
  Navbar, Hero, About, Services, ProjectsGrid, Capability,
  Clients, TrustStrip (banks + licenses), Contact, Footer
  Reveal / RevealStagger      -> scroll animations (Framer Motion)
  StatusStamp, CornerMarks    -> small reusable UI pieces

lib/
  data.ts   -> ALL editable content lives here: services, projects,
              clients, banking partners, stats, company info.
              Add a new project by adding one object to the `projects`
              array -- a new page at /projects/your-slug is generated
              automatically.

public/images/  -> real photos & logos extracted from the company profile
public/fonts/   -> self-hosted font files (Big Shoulders Display, Inter,
                  IBM Plex Mono) -- used instead of Google Fonts CDN so
                  the site works fully offline / behind firewalls too.
```

## Editing content

With MongoDB configured, edit content in the admin panel (`/admin`). `lib/data.ts` holds the
starting content that `npm run seed` copies into the database, and the fallback used when no
database is configured.

## MongoDB setup

Content is read from MongoDB when `MONGODB_URI` is set, and falls back to the static
content in `lib/data.ts` when it isn't (or if the database is unreachable), so the public
site never breaks.

```bash
cp .env.example .env.local     # add your MongoDB Atlas / local connection string
npm run seed                   # inserts missing content (safe to re-run, keeps admin edits)
npm run seed -- --force        # overwrite existing documents with lib/data.ts
npm run dev
```

Collections: `projects`, `services`, `clients`, `settings` (single `site` document: company info,
stats, capability, licenses, banking partners, FAQs), `contactmessages` (saved by `POST /api/contact`),
`adminusers` (admin panel users; create the first one with `npm run create-admin`),
`ratelimithits` (login / contact-form rate limiting, emptied automatically by MongoDB).

Pages are statically generated and refreshed every 5 minutes (`revalidate = 300`). Projects added to the
database after a build are rendered on demand. A project appears on the map when it has `geo: { lat, lng, place }`.

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.ahs-enterprise.com`) so canonical URLs, JSON-LD and the
sitemap use the production origin.

## Backups

Download a JSON snapshot from **Admin → Dashboard → Download backup** (`GET /api/admin/backup`,
admin-only). The file is named `ahs-backup-YYYY-MM-DD.json` and contains projects, services, clients,
the settings document and contact messages — never admin users or password hashes.

**M0 clusters have no Atlas backup.** Free MongoDB Atlas M0 clusters do not include automated Atlas
backups, so on that tier this manual download is the only backup — take one regularly and keep a copy
off the server until the cluster is upgraded to a tier with continuous backups.

## Admin security notes

- Every admin page calls `requireAdminPage()` (`lib/adminPage.ts`) and every admin API route calls
  `requireAdmin()` (`lib/adminGuard.ts`). Add the same call to any new admin page or route — the
  layout alone does not protect the pages under it.
- Roles: `admin` can do everything; `editor` can edit content and read messages, but cannot
  delete, change site settings or download backups.
- Signing out, or resetting a password with `npm run create-admin`, ends that user's sessions on
  every device.
- Image fields accept only uploaded images (Cloudinary) or site paths starting with `/`.
  To allow another image host, add it to `images.remotePatterns` in `next.config.ts` and to
  `IMAGE_HOSTS` in `lib/imageUrl.ts`.
