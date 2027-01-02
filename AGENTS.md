# Oore website

The site for oore.build.

- Keep the site static. Use Astro, Bun, shadcn and UI SDK React primitives.
- Use Bun 1.4.4 and Node 24. `bun install --frozen-lockfile`, then `make dev`
  (port 3002). Run `make validate` before handoff.
- Merging to `main` puts the change live without a release, so claim only what
  the stable release does, or say which version it arrives in.
- Keep installer scripts, Pages routing and deployment credentials in
  karyalabs/oore. See README.md for publishing.
