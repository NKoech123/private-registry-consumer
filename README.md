# private-registry-consumer

This repo depends on a scoped npm module (`@nkoech-test/fusion-setup-fixture`)
published to the public npm registry (`registry.npmjs.org`).

The package source lives in [`package/`](./package).

## Publishing the package

From the `package/` folder, with an npm access token that can publish to the
`@nkoech-test` scope:

```bash
cd package
npm publish
```

- The scope `@nkoech-test` must be your npm username or an npm org you own.
- `publishConfig.access` is set to `restricted` (private). Publishing a private
  scoped package requires a **paid npm org**. To publish it publicly instead,
  change `access` to `public` (a public package installs **without** a token).

## Install requirements

Install requires an `NPM_TOKEN` (an npm **access token** from
npmjs.com → Account → Access Tokens) only when the package is **private**.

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

For a **private** package, install fails with **401 Unauthorized** from
`registry.npmjs.org` without a valid token.

## Running the app

After a successful install:

```bash
pnpm dev    # or: pnpm start
```

The app is a trivial Express health server on port 3000:

- `GET /health` → `{ "ok": true }`
