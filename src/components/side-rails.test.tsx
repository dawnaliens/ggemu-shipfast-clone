// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://tinywebgame.com/"}
import { act, cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { gameTopicCategories, launchCatalog, legalPublicPaths } from '#/lib/launch-catalog'
import { isRailPage, needsCleanDocument } from '#/lib/side-rails'
import { AnalyticsPreferences } from './third-party-scripts'

// jsdom does not fetch external scripts. Never use a real publisher ID here.
const config = vi.hoisted(() => ({
  GOOGLE_ADSENSE_CLIENT: 'ca-pub-0000000000000000',
  ADSENSE_MODE: 'side-rails',
  GOOGLE_ANALYTICS_ID: '',
  PVUV_SITE_ID: '',
}))
vi.mock('#/lib/site-config', () => ({ siteConfig: config }))

const url = (path: string) => new URL(path, 'https://tinywebgame.com')
const excluded = [
  ...legalPublicPaths, ...gameTopicCategories.map(({ slug }) => '/category/' + slug),
  ...launchCatalog.map(({ id }) => '/games/' + id + '/play'),
  '/games/minesweeper/play?ref=test', '/games/minesweeper/download', '/games/unknown',
  '/games/minesweeper/', '/games/minesweeper%2Fplay', '/en', '/?template=features',
  '/404', '/api/consent-region', '/sitemap.xml', '/anything',
]

beforeEach(() => {
  config.ADSENSE_MODE = 'side-rails'
  config.GOOGLE_ADSENSE_CLIENT = 'ca-pub-0000000000000000'
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ region: 'local' })))
})

afterEach(() => {
  cleanup()
  history.replaceState(null, '', '/')
  document.getElementById('twg-side-rails')?.remove()
  delete window.googlefc
  vi.unstubAllGlobals()
})

async function visit(path: string, production = true) {
  history.replaceState(null, '', path)
  await act(async () => {
    render(<AnalyticsPreferences production={production} railPath={location.pathname} />)
  })
}

it('allows the root and every real detail page, with no child or preview routes', () => {
  for (const path of ['/', ...launchCatalog.map(({ id }) => '/games/' + id)]) {
    expect(isRailPage(url(path)), path).toBe(true)
  }
  for (const path of [...excluded, 'https://preview.tinywebgame.com/', 'http://tinywebgame.com/', 'http://localhost:3000/']) {
    expect(isRailPage(url(path)), path).toBe(false)
  }
})

it('uses one async official tag and requires a clean document for every excluded URL', async () => {
  expect(needsCleanDocument(url('/about'))).toBe(false)
  await visit('/')
  cleanup()
  await visit('/games/minesweeper?utm_source=test')
  const tag = document.head.querySelector<HTMLScriptElement>('#twg-side-rails')
  expect(tag?.src).toBe('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0000000000000000')
  expect(tag?.crossOrigin).toBe('anonymous')
  expect(tag?.async).toBe(true)
  expect(document.scripts).toHaveLength(1)
  expect(document.querySelector('ins.adsbygoogle')).toBeNull()
  expect(needsCleanDocument(url('/games/murdoku'))).toBe(false)
  for (const path of excluded) expect(needsCleanDocument(url(path)), path).toBe(true)
})

it.each(['/games/minesweeper/play', '/about', '/category/logic-puzzles', '/privacy', '/404'])(
  'does not inject the loader on %s even with the mode enabled', async path => {
    await visit(path)
    expect(document.scripts).toHaveLength(0)
  },
)

it.each(['off', '', 'true'])('keeps ads off unless explicitly staged for side rails (%s)', async mode => {
  config.ADSENSE_MODE = mode
  await visit('/')
  expect(document.scripts).toHaveLength(0)
})

it('does not run on preview, invalid publisher ID, or narrow/touch-only screens', async () => {
  await visit('/', false)
  expect(document.scripts).toHaveLength(0)
  cleanup()
  config.GOOGLE_ADSENSE_CLIENT = 'invalid'
  await visit('/')
  expect(document.scripts).toHaveLength(0)
  cleanup()
  config.GOOGLE_ADSENSE_CLIENT = 'ca-pub-0000000000000000'
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  await visit('/')
  expect(document.scripts).toHaveLength(0)
})

it('never starts with unresolved geography or a stale route', async () => {
  await act(async () => { render(<AnalyticsPreferences production railPath="/games/minesweeper" />) })
  expect(document.scripts).toHaveLength(0)
  cleanup()
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ region: 'unknown' })))
  await visit('/')
  expect(document.scripts).toHaveLength(0)
})

it('registers the Google consent callback without authorizing GA or PVUV', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ region: 'google' })))
  await visit('/games/onet-master')
  expect(window.googlefc?.callbackQueue).toHaveLength(1)
  expect(document.querySelector('#analytics-choices, #twg-ga, #twg-pvuv')).toBeNull()
  expect(document.scripts[0].id).toBe('twg-side-rails')
})

it('forces a full document for real navigation but never on link prefetch', async () => {
  const { Route } = await import('#/routes/__root')
  const { isRedirect } = await import('@tanstack/react-router')
  const guard = Route.options.beforeLoad!
  const navigate = (path: string, preload = false) => guard({
    location: { pathname: '/en' + path, publicHref: path }, preload,
  } as Parameters<typeof guard>[0])
  await visit('/games/minesweeper')
  expect(() => navigate('/games/minesweeper/play', true)).not.toThrow()
  expect(() => navigate('/games/murdoku')).not.toThrow()
  for (const path of ['/games/minesweeper/play', '/category/logic-puzzles', '/privacy', '/about']) {
    let result: unknown
    try { navigate(path) } catch (error) { result = error }
    if (!isRedirect(result)) throw new Error('Missing full reload for ' + path)
    expect(result.options.reloadDocument).toBe(true)
    expect(result.options.href).toBe(url(path).href)
  }
})

it('loads the CMP on European mobile without adding a second banner or a manual ad unit', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ region: 'google' })))
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  await visit('/')
  expect(document.scripts[0].id).toBe('twg-side-rails')
  expect(document.querySelector('#analytics-choices, #twg-ga, #twg-pvuv, ins.adsbygoogle')).toBeNull()
  cleanup()
  document.scripts[0].remove()
  await visit('/games/minesweeper/play')
  expect(document.scripts).toHaveLength(0)
})

it('suppresses the local prompt during an official Google CMP preview', async () => {
  await visit('/?fc=alwaysshow&fctype=gdpr')
  expect(window.googlefc?.callbackQueue).toHaveLength(1)
  expect(document.querySelector('#analytics-choices')).toBeNull()
})
