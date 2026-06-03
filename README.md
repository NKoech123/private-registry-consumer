# private-registry-consumer

This repo intentionally depends on a GitHub Packages–scoped module
(`@nkoech-test/fusion-setup-fixture`).

## Install requirements

Install requires an `NPM_TOKEN` with:

- `read:packages` (classic Personal Access Token), or
- `packages:read` (fine-grained PAT)

## Setup steps

1. Copy the npmrc example:
   ```bash
   cp .npmrc.example .npmrc
   ```
2. Set `NPM_TOKEN` in your environment (e.g. copy `.env.example` to `.env` and
   fill it in, or export it directly).
3. Install:
   ```bash
   pnpm install
   ```

Without a token, install should fail with **401 Unauthorized** from
`npm.pkg.github.com`.

With a valid `.npmrc` + `NPM_TOKEN`, install succeeds **only if** the package
`@nkoech-test/fusion-setup-fixture@1.0.0` has actually been published to
GitHub Packages under an org/repo you control. Until then, install will still
fail with a 401/403 for that scope — which is the expected and sufficient
condition for this test.

## Running the app

After a successful install:

```bash
pnpm dev    # or: pnpm start
```

The app is a trivial Express health server on port 3000:

- `GET /health` → `{ "ok": true }`


