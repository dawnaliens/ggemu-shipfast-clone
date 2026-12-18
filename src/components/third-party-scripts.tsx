import { useEffect, useState } from 'react'
import { siteConfig } from '#/lib/site-config'
import type { ConsentRegion } from '#/lib/consent-region'
import { isRailPage, loadSideRails } from '#/lib/side-rails'
import { watchGoogleConsent } from '#/lib/google-consent'

const preference = 'twg.analytics.v1'
const choiceEvent = 'twg:analytics-changed'
const settingsEvent = 'twg:analytics-settings'

export function openPrivacySettings() {
  if (location.pathname === '/privacy') {
    location.assign('/#privacy-settings')
    return
  }
  window.dispatchEvent(new Event(settingsEvent))
}

function readChoice() {
  try {
    return localStorage.getItem(preference)
  } catch {
    return null
  }
}

function clearAnalyticsCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (!/^(_ga($|_)|_pv_(id|ft|sid)$)/.test(name)) continue
    const expired = name + '=; Max-Age=0; Path=/'
    document.cookie = expired
    document.cookie = expired + '; Domain=' + location.hostname
  }
}

function stopAnalytics() {
  clearAnalyticsCookies()
  const id = siteConfig.GOOGLE_ANALYTICS_ID.trim()
  if (id) Reflect.set(window, 'ga-disable-' + id, true)
  // PVUV needs a reload to stop its timers. Never interrupt Google's reopen dialog.
  if (document.getElementById('twg-pvuv')) location.reload()
}

function loadAnalytics(includePvuv: boolean) {
  const id = siteConfig.GOOGLE_ANALYTICS_ID.trim()
  if (id) Reflect.set(window, 'ga-disable-' + id, false)
  if (id && !document.getElementById('twg-ga')) {
    const data = window as Window & { dataLayer?: IArguments[] }
    data.dataLayer ??= []
    function gtag(..._args: unknown[]) {
      data.dataLayer!.push(arguments)
    }
    gtag('js', new Date())
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer.split(/[?#]/)[0],
    })
    const tag = document.createElement('script')
    tag.id = 'twg-ga'
    tag.async = true
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
    document.head.append(tag)
  }
  if (includePvuv && siteConfig.PVUV_SITE_ID && !document.getElementById('twg-pvuv')) {
    const tag = document.createElement('script')
    tag.id = 'twg-pvuv'
    tag.dataset.api = 'https://in.pvuv.ai'
    tag.dataset.site = siteConfig.PVUV_SITE_ID
    tag.src = 'https://www.pvuv.ai/f.js'
    document.head.append(tag)
  }
}

async function resolveRegion(signal: AbortSignal): Promise<ConsentRegion> {
  try {
    const response = await fetch('/api/consent-region', {
      cache: 'no-store', credentials: 'omit', signal,
    })
    if (response.ok) {
      const { region } = await response.json()
      if (region === 'google' || region === 'local') return region
    }
  } catch {
    // Never fall back to a second banner when the region is uncertain.
  }
  return 'unknown'
}

export function AnalyticsPreferences({ production, railPath }: {
  production: boolean
  railPath?: string
}) {
  const [region, setRegion] = useState<ConsentRegion | null>(null)
  const [requested, setRequested] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 6000)
    let mounted = true
    void resolveRegion(controller.signal).then(value => {
      clearTimeout(timer)
      const params = new URLSearchParams(location.search)
      const preview = params.get('fc') === 'alwaysshow' && params.get('fctype') === 'gdpr'
      if (mounted) setRegion(preview && value !== 'unknown' ? 'google' : value)
    })
    const open = () => setRequested(true)
    window.addEventListener(settingsEvent, open)
    if (location.hash === '#privacy-settings') {
      history.replaceState(history.state, '', location.pathname + location.search)
      open()
    }
    return () => {
      mounted = false
      clearTimeout(timer)
      controller.abort()
      window.removeEventListener(settingsEvent, open)
    }
  }, [])

  useEffect(() => {
    if (region === 'unknown') stopAnalytics()
    if (region !== 'google') return
    return watchGoogleConsent(allowed => {
      if (!allowed) {
        stopAnalytics()
      } else if (production) {
        setUnavailable(false)
        loadAnalytics(false)
      }
    })
  }, [region, production])

  useEffect(() => {
    if (!production || !region || region === 'unknown' || !railPath || railPath !== location.pathname) return
    loadSideRails(new URL(location.href), siteConfig.ADSENSE_MODE, siteConfig.GOOGLE_ADSENSE_CLIENT.trim(), region === 'google')
  }, [production, region, railPath])

  useEffect(() => {
    if (!requested || !region || region === 'local') return
    if (region === 'google' && production && railPath && !isRailPage(new URL(location.href))) {
      location.assign('/#privacy-settings')
      return
    }
    setUnavailable(false)
    stopAnalytics()
    // From the policy page the request can arrive before Google's tag is ready.
    let attempts = 0
    const reopen = () => {
      if (region === 'google' && window.googlefc?.showRevocationMessage) {
        setRequested(false)
        try {
          window.googlefc.showRevocationMessage()
        } catch {
          setUnavailable(true)
        }
        return true
      }
      if (region === 'unknown' || !railPath || ++attempts >= 40) {
        setRequested(false)
        setUnavailable(true)
        return true
      }
      return false
    }
    if (reopen()) return
    const timer = setInterval(() => {
      if (reopen()) clearInterval(timer)
    }, 200)
    return () => clearInterval(timer)
  }, [requested, region, production, railPath])

  if (region === 'local') {
    return <LocalPreferences production={production} requested={requested} onRequest={setRequested} />
  }
  if (!unavailable) return null
  return (
    <aside role="status" className="p-3 text-center text-sm">
      Privacy settings are unavailable. Optional analytics are off. Please try again later.{' '}
      <a className="link" href="/privacy">Privacy policy</a>{' '}
      <button onClick={() => setUnavailable(false)}>Dismiss</button>
    </aside>
  )
}

function LocalPreferences({ production, requested, onRequest }: {
  production: boolean
  requested: boolean
  onRequest: (requested: boolean) => void
}) {
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    const sync = () => {
      const choice = readChoice()
      setVisible(choice !== 'yes' && choice !== 'no')
      if (choice === 'yes') {
        if (production) loadAnalytics(true)
      } else {
        stopAnalytics()
      }
    }
    const changed = (event: StorageEvent) => {
      if (!event.key || event.key === preference) sync()
    }
    sync()
    window.addEventListener(choiceEvent, sync)
    window.addEventListener('storage', changed)
    window.addEventListener('pageshow', sync)
    return () => {
      window.removeEventListener(choiceEvent, sync)
      window.removeEventListener('storage', changed)
      window.removeEventListener('pageshow', sync)
    }
  }, [production])

  useEffect(() => {
    if (requested) {
      onRequest(false)
      setVisible(true)
      requestAnimationFrame(() => document.getElementById('analytics-choices')?.focus())
    }
  }, [requested, onRequest])

  function choose(value: 'yes' | 'no') {
    try {
      localStorage.setItem(preference, value)
    } catch {
      if (value === 'no') {
        try { localStorage.removeItem(preference) } catch { /* Storage blocked. */ }
        stopAnalytics()
      }
      setError(true)
      return
    }
    setError(false)
    window.dispatchEvent(new Event(choiceEvent))
  }

  if (!visible) return null
  return (
    <aside id="analytics-choices" tabIndex={-1} aria-label="Analytics choices" className="border-b border-base-300 bg-base-200 text-base-content">
      <div google-side-rail-overlap="false" className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 text-sm">
        <p className="min-w-0 grow basis-72">
          Allow Google Analytics and PVUV cookies to measure visits and game launches?
          Playing works either way. Change this in the footer.{' '}
          <a className="link" href="/privacy">Privacy policy</a>
        </p>
        {error && <p role="alert">Could not save your choice. Check browser storage.</p>}
        <button className="btn btn-sm" onClick={() => choose('no')}>Decline</button>
        <button className="btn btn-sm" onClick={() => choose('yes')}>Allow analytics</button>
        <button className="btn btn-ghost btn-sm" aria-label="Close analytics choices" onClick={() => setVisible(false)}>×</button>
      </div>
    </aside>
  )
}
