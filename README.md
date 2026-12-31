# Oore website

Astro source for [oore.build](https://oore.build). Extracted from
[apps/site at 7f6a7162](https://github.com/karyalabs/oore/tree/7f6a7162/apps/site)
with Git subtree history. The original tree ends at 0fde1f34.

Use Node 24 and Bun 1.4.4. Run `bun install --frozen-lockfile`, then
`make dev` for localhost:3002 or `make validate` to lint, build and test.

## Publishing

Merge to `main`. Once CI passes, the change is live on oore.build within
about ten minutes. No Oore release is needed. The **Publish sites** workflow
in [karyalabs/oore](https://github.com/karyalabs/oore) builds the newest validated
commit, adds the Pages worker, headers and the current installer scripts,
and deploys it. Dispatch that workflow to publish at once. To take a change
back, revert it on `main`. Never deploy this output directly to the
production Pages project. Local previews omit the installer endpoints.
