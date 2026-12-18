// The Google CMP tag owns this queue. Registering callbacks does not request ads.
export interface GoogleConsent {
  callbackQueue?: Array<{ CONSENT_MODE_DATA_READY: () => void }>
  ConsentModePurposeStatusEnum?: { GRANTED: number; DENIED: number }
  getGoogleConsentModeValues?: () => { analyticsStoragePurposeConsentStatus?: number }
  showRevocationMessage?: () => void
}

declare global {
  interface Window {
    googlefc?: GoogleConsent
  }
}

export function watchGoogleConsent(onChange: (allowed: boolean) => void) {
  let active = true
  const sync = () => {
    if (!active) return
    const api = window.googlefc
    let allowed = false
    try {
      const value = api?.getGoogleConsentModeValues?.().analyticsStoragePurposeConsentStatus
      allowed = typeof value === 'number' && value === api?.ConsentModePurposeStatusEnum?.GRANTED
    } catch {
      // Unknown, unavailable and unconfigured purposes must not start analytics.
    }
    onChange(allowed)
  }
  const api = window.googlefc ??= {}
  api.callbackQueue ??= []
  api.callbackQueue.push({ CONSENT_MODE_DATA_READY: sync })
  const restore = (event: PageTransitionEvent) => {
    if (event.persisted) sync()
  }
  window.addEventListener('pageshow', restore)
  return () => {
    active = false
    window.removeEventListener('pageshow', restore)
  }
}
