import { findLaunchGame, productionHost } from './launch-catalog'

const scriptId = 'twg-side-rails'

export function isRailPage(url: URL) {
  if (url.origin !== 'https://' + productionHost || url.searchParams.has('template')) return false
  if (url.pathname === '/') return true
  const match = /^\/games\/([a-z0-9-]+)$/.exec(url.pathname)
  return Boolean(match && findLaunchGame(match[1]))
}

// Removing the loader cannot unload Google's runtime or its existing overlays.
// Cross the boundary in a fresh document, including back/forward navigation.
export function needsCleanDocument(target: URL) {
  return Boolean(document.getElementById(scriptId)) && !isRailPage(target)
}

export function loadSideRails(url: URL, mode: string, client: string, needsGoogleCmp: boolean) {
  // Format and placement are controlled in AdSense, not by script parameters.
  // Enable only after CMP publication and confirming Side rail > Left and right only.
  if (mode !== 'side-rails' || !isRailPage(url) || !/^ca-pub-\d{16}$/.test(client)) return
  // The same tag supplies the European CMP on mobile. Side rails are desktop-only.
  if (!needsGoogleCmp && !window.matchMedia?.('(min-width: 1280px) and (any-pointer: fine)').matches) return
  if (document.getElementById(scriptId)) return

  const tag = document.createElement('script')
  tag.id = scriptId
  tag.async = true
  tag.crossOrigin = 'anonymous'
  tag.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client
  document.head.append(tag)
}
