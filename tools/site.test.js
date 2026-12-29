import { expect, test } from 'bun:test'
import { existsSync } from 'node:fs'

test('ships the landing page and its local assets', async () => {
  const page = await Bun.file('dist/index.html').text()
  expect(page).toContain('https://oore.build/install')
  for (const path of [
    'index.md',
    // Without this file Pages answers any unknown path with the home page.
    '404.html',
    'logo.svg',
    'og-image.png',
    'media/oore-intro.mp4',
    'product/demo-dashboard.png',
  ]) {
    expect(existsSync('dist/' + path)).toBe(true)
  }
})

test('leaves installer endpoints and routing to the release workflow', () => {
  for (const path of [
    'install',
    'uninstall',
    '_worker.js',
    '_headers',
    '_redirects',
    '_routes.json',
  ]) {
    expect(existsSync('dist/' + path)).toBe(false)
  }
})
