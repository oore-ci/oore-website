# Oore website

Astro source for [oore.build](https://oore.build). Extracted from
[apps/site at 7f6a7162](https://github.com/oore-ci/oore/tree/7f6a7162/apps/site)
with Git subtree history. The original tree ends at 0fde1f34.

Use Node 24 and Bun 1.4.4. Run `bun install --frozen-lockfile`, then
`make dev` for localhost:3002 or `make validate` to lint, build and test.

## Publishing

After website CI passes, update `tools/website.commit` in
[oore-ci/oore](https://github.com/oore-ci/oore) to the reviewed full commit SHA.
The core release workflow builds that revision for channel previews and uses
the latest published stable release's pin for production. Core adds the Pages
worker, headers and installer scripts. Never deploy this output directly to
the production Pages project. Local previews omit those endpoints.
