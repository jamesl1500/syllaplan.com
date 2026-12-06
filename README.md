# Syllaplan

Turn a syllabus PDF into a calendar and task list. Built for college, graduate, MBA, law, nursing, and PhD students.

Next.js 16 (App Router) · React 19 · Supabase (Auth, Postgres, Storage) · Claude (extraction) · Tailwind 4

> This repo uses a Next.js version with breaking changes. Read the matching guide in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Develop

```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run ci` | Lint, typecheck, unit tests, and production build: exactly what CI runs |
| `npm test` | Vitest unit and route tests |
| `npm run audit:site` | Crawls a running site (`BASE_URL=...`) and checks SEO, JSON-LD, links, headers, and the demo's abuse guards |

Audit a production build locally:

```bash
npm run build && npm start &
BASE_URL=http://localhost:3000 npm run audit:site
```

## Marketing site

Pages are statically generated from typed content in `src/lib/marketing/` (audiences, use cases, guides). Adding an entry there creates the page, its metadata and JSON-LD, its footer link, and its sitemap entry. `src/lib/marketing/content.test.ts` enforces unique slugs/titles/descriptions and length limits.

Every signup CTA links to `/signup?from=<source>`; the source is validated and saved as `signup_source` in the user's Supabase metadata.

## Public demo (`/try`) and abuse protection

`POST /api/demo/extract` reads a syllabus for anonymous visitors and spends Anthropic credits, so it is layered (cheapest check first, see `src/app/api/demo/extract/route.ts`):

1. Kill switch: `DEMO_ENABLED=false`
2. Same-origin check and a required, bounded `Content-Length` (4 MB cap) before the body is read
3. Optional Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`)
4. PDF validation: size, MIME type, `%PDF-` magic bytes
5. Per-visitor limit: 3 per day, keyed on a salted hash of the IP (raw IPs are never stored)
6. Global daily budget: `DEMO_DAILY_GLOBAL_LIMIT` (the hard ceiling on spend, and the backstop if an IP is spoofed)
7. Fail closed: if the limiter is unreachable the request is refused
8. Output is schema-validated, bounded to a preview, stripped of control characters, and uncached. Nothing is stored; no file names or contents are logged.

Counters live in `public.demo_rate_limits`, reachable only through a `service_role`-only RPC. **Apply the migration before enabling the demo** (until then the demo safely returns 503): run the *Database migrations* workflow, or `supabase db push`.

Signed-in accounts are also capped (30 extractions/day, fail-open) to bound cost from throwaway signups.

## CI/CD (GitHub Actions)

| Workflow | Trigger | Does |
| --- | --- | --- |
| `ci.yml` | PRs and pushes to `main` | lint (zero warnings), typecheck, tests; production build + full site audit; `npm audit` on production deps; secret scan; dependency review on PRs |
| `codeql.yml` | PRs, `main`, weekly | CodeQL security analysis |
| `deploy.yml` | After CI passes on `main`, or manually | Deploys the validated commit to Vercel, then audits production. **Off until `DEPLOY_PROVIDER=vercel` is set** |
| `scheduled-audit.yml` | Daily | Audits production and re-checks dependency advisories |
| `db-migrate.yml` | Manual only | Dry-runs, then optionally applies, Supabase migrations behind the `production` environment |

Setup, in GitHub **Settings > Secrets and variables > Actions**:

- Deploy: secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`; variables `DEPLOY_PROVIDER=vercel`, `PRODUCTION_URL=https://www.syllaplan.com`. Skip these if you use Vercel's own Git integration.
- Migrations: secrets `SUPABASE_ACCESS_TOKEN`, `SUPABASE_DB_PASSWORD`, `SUPABASE_PROJECT_ID`.
- Recommended: in **Settings > Environments > production**, add required reviewers; in **Settings > Branches**, require the `CI` checks on `main`.

CI never uses real credentials. The audit only sends unauthenticated requests that cannot reach Supabase or Anthropic.
