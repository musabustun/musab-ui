# Releasing — site, npm, DNS

Nothing here happens without the owner's go-ahead. npm publishing needs the owner's 2FA, always.

## 1. Docs site (Vercel)

- Vercel project **`musab-ui`** (team `musab-ustuns-projects`), connected to GitHub `musabustun/musab-ui`.
- **Every push to `main` deploys to production** automatically. Other branches get preview deployments.
- Config lives in the root `vercel.json` (the project root directory is the repo root):
  - `installCommand: npm ci`, `buildCommand: npm run build`, `outputDirectory: apps/docs/dist`
  - SPA rewrite `/((?!storybook/|storybook$).*)` → `/index.html`. Real files win over rewrites, so the
    prerendered `dist/<route>/index.html`, `/r/*.json`, `/og.png`, `/llms.txt` etc. are served as files.
  - Security headers (HSTS, nosniff, referrer, permissions, `X-Frame-Options: SAMEORIGIN` — SAMEORIGIN, not DENY,
    because Storybook renders stories in a same-origin iframe) and immutable caching for `/assets/*`.
- Do **not** add `"trailingSlash": false`: it redirects `/storybook/` → `/storybook`, and Storybook's relative
  asset URLs then break.
- The local `.vercel/` link and `.env.local` (Vercel OIDC token) sit at the repo root and are git-ignored.
- CLI checks: `npx vercel ls musab-ui`, `npx vercel inspect <url>`.

### Verify a deploy

```bash
B=https://ui.musabustun.dev
for p in / /docs/kurulum /components/dialog /r/registry.json /r/button.json /storybook/ /og.png /sitemap.xml /robots.txt /llms.txt; do
  printf "%-20s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code} %{content_type}' $B$p)"; done
curl -s $B/components/dialog | grep -o '<title>[^<]*</title>'   # per-route title without JS
```

## 2. DNS

- `musabustun.dev` DNS is on **Cloudflare**. `ui` is a `CNAME` → the Vercel target shown by
  `npx vercel domains inspect ui.musabustun.dev`, with **proxy OFF (DNS only, grey cloud)** — a proxied record
  breaks Vercel's SSL issuance.
- The owner manages Cloudflare; agents only tell them what record to set.

## 3. npm packages

Packages: `@musabustun/tokens` (0.1.0) and `@musabustun/ui` (0.1.1, depends on `@musabustun/tokens ^0.1.0`).
Publishing is from the owner's machine; the npm account (`musabustun`) enforces 2FA.

### Version policy (semver, pre-1.0)

- Patch (`0.1.x`): bug fixes, visual fixes that don't change the API.
- Minor (`0.x.0`): new components, new props/variants, anything that changes the public API.
- Bump only the package that changed: `npm version <x.y.z> -w @musabustun/ui --no-git-tag-version`.
  If tokens change in a way ui needs, publish tokens first and raise the range in `packages/ui/package.json`.

### Procedure (proven)

1. `npm run typecheck && npm run build` — both clean.
2. Pack into a scratch folder so a concurrent build can't change what ships, then inspect:
   ```bash
   D=<scratch dir>; npm pack -w @musabustun/ui --pack-destination $D
   tar tzf $D/musabustun-ui-<v>.tgz | wc -l          # ~83 files: dist, README.md, LICENSE, package.json only
   tar xzf $D/musabustun-ui-<v>.tgz -O package/package.json | grep -E '"version"|"@musabustun/tokens"'
   ```
   The workspace dependency must appear as a real range (`^0.1.0`), never `*` or `workspace:`.
3. Run the publish **in the owner's terminal** (Claude: `run_in_terminal`), because npm opens a browser
   2FA prompt that only the owner can approve:
   `npm publish <path>/musabustun-ui-<v>.tgz --access public`
   Publish tokens before ui when both change.
4. npm says "may take a few minutes to become available"; check the registry directly:
   `curl -s https://registry.npmjs.org/@musabustun/ui | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['dist-tags'],sorted(d['versions']))"`
5. Commit the version bump (`chore: release @musabustun/ui <v>`) and push.

Known oddity: both packages list a `0.0.0-stage` version created by the first (2FA-rejected) publish attempt.
It is harmless (`latest` is correct). It can be deprecated with
`npm deprecate @musabustun/ui@0.0.0-stage "placeholder, use latest"` (needs owner 2FA).

## 4. Registry (shadcn CLI)

- Generated on every build by `apps/docs/scripts/build-registry.mjs` from `packages/ui/src` → `apps/docs/public/r/`
  (git-ignored) → deployed with the site. 39 items: `musab-theme`, `utils`, `overlay-motion`, 36 components.
- Consumers: `npx shadcn@latest init --base radix` (the default Base UI style rewrites `asChild` and breaks types),
  then `npx shadcn@latest add https://ui.musabustun.dev/r/musab-theme.json https://ui.musabustun.dev/r/<slug>.json`.
- `REGISTRY_BASE_URL` / `REGISTRY_OUT` env vars let you generate a local copy for testing.

## 5. GitHub

- Public repo `musabustun/musab-ui`, default branch `main`, MIT.
- `gh` is authenticated as `musabustun` on the owner's machine.
- Before any commit: no secrets in the diff, `.env*`/`.vercel/`/`dist`/`node_modules` not staged, `COMPONENTS.md` not staged.
