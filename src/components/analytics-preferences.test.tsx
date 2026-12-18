// @vitest-environment jsdom
import { act, waitFor, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, afterEach, expect, it, vi } from 'vitest'
import { AnalyticsPreferences, openPrivacySettings } from './third-party-scripts'

vi.mock('#/lib/site-config', () => ({
  siteConfig: { GOOGLE_ANALYTICS_ID: 'G-TEST', PVUV_SITE_ID: 'test' },
}))

function mockRegion(region: string) {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ region })))
}

beforeEach(() => mockRegion('local'))

afterEach(() => {
  vi.unstubAllGlobals()
  delete window.googlefc
  Reflect.deleteProperty(window, 'ga-disable-G-TEST')
  cleanup()
  localStorage.clear()
  document.querySelectorAll('#twg-ga, #twg-pvuv').forEach(node => node.remove())
})

it('keeps both vendors off before a choice and after decline, including a return visit', async () => {
  document.cookie = '_ga=old; Path=/'
  document.cookie = '_pv_id=old; Path=/'
  render(<AnalyticsPreferences production />)
  await screen.findByText('Decline')
  expect(document.querySelectorAll('script')).toHaveLength(0)
  expect(document.cookie).toBe('')
  fireEvent.click(screen.getByText('Decline'))
  cleanup()
  await act(async () => { render(<AnalyticsPreferences production />) })
  expect(screen.queryByText('Allow analytics')).toBeNull()
  expect(document.querySelectorAll('script')).toHaveLength(0)
})

it('loads vendors once after opt-in and never requests ad code', async () => {
  render(<AnalyticsPreferences production />)
  fireEvent.click(await screen.findByText('Allow analytics'))
  cleanup()
  await act(async () => { render(<AnalyticsPreferences production />) })
  expect(document.querySelectorAll('#twg-ga')).toHaveLength(1)
  expect(document.querySelectorAll('#twg-pvuv')).toHaveLength(1)
  expect(document.querySelector('script[src*="adsbygoogle"]')).toBeNull()
})

it('keeps preview visits out of production reporting', async () => {
  render(<AnalyticsPreferences production={false} />)
  fireEvent.click(await screen.findByText('Allow analytics'))
  expect(document.querySelectorAll('script')).toHaveLength(0)
})

async function mountEuropean(status = 0) {
  mockRegion('google')
  const showRevocationMessage = vi.fn()
  const read = vi.fn(() => ({ analyticsStoragePurposeConsentStatus: status }))
  window.googlefc = {
    ConsentModePurposeStatusEnum: { GRANTED: 1, DENIED: 2 },
    getGoogleConsentModeValues: read,
    showRevocationMessage,
  }
  render(<AnalyticsPreferences production />)
  await waitFor(() => expect(window.googlefc?.callbackQueue).toHaveLength(1))
  const notify = window.googlefc.callbackQueue![0].CONSENT_MODE_DATA_READY
  return { notify: () => act(notify), read, showRevocationMessage }
}

it.each([0, 2, 3, 4])('keeps European analytics off for status %i despite old local opt-in', async status => {
  localStorage.setItem('twg.analytics.v1', 'yes')
  const { notify } = await mountEuropean(status)
  expect(document.scripts).toHaveLength(0)
  notify()
  fireEvent(window, new StorageEvent('storage', { key: 'twg.analytics.v1' }))
  expect(document.scripts).toHaveLength(0)
  expect(screen.queryByText('Allow analytics')).toBeNull()
})

it('loads only GA once on explicit European analytics permission', async () => {
  const { notify } = await mountEuropean(1)
  expect(document.scripts).toHaveLength(0)
  notify()
  notify()
  expect(document.scripts).toHaveLength(1)
  expect(document.scripts[0].id).toBe('twg-ga')
  expect(screen.queryByText('Decline')).toBeNull()
})

it('reopens only Google settings and clears controlled cookies on withdrawal', async () => {
  const { showRevocationMessage, notify } = await mountEuropean(2)
  document.cookie = '_ga=old; Path=/'
  document.cookie = '_pv_sid=old; Path=/'
  act(openPrivacySettings)
  expect(showRevocationMessage).toHaveBeenCalledTimes(1)
  notify()
  expect(document.cookie).toBe('')
  expect(screen.queryByText('Allow analytics')).toBeNull()
})

it('never falls back to a local banner if CMP is blocked', async () => {
  mockRegion('google')
  await act(async () => { render(<AnalyticsPreferences production />) })
  act(openPrivacySettings)
  expect(screen.getByRole('status').textContent).toContain('unavailable')
  expect(screen.queryByText('Decline')).toBeNull()
  expect(document.scripts).toHaveLength(0)
})

it('does not flash a local banner during lookup or after failure', async () => {
  let reject!: () => void
  vi.stubGlobal('fetch', () => new Promise((_, fail) => { reject = () => fail(new Error()) }))
  localStorage.setItem('twg.analytics.v1', 'yes')
  render(<AnalyticsPreferences production />)
  expect(screen.queryByText('Decline')).toBeNull()
  expect(document.scripts).toHaveLength(0)
  await act(async () => reject())
  expect(screen.queryByText('Decline')).toBeNull()
  expect(document.scripts).toHaveLength(0)
})

it('ignores late Google callbacks after leaving the page', async () => {
  const { notify } = await mountEuropean(1)
  cleanup()
  notify()
  expect(document.scripts).toHaveLength(0)
})

it('honors a footer click during lookup even after local decline', async () => {
  localStorage.setItem('twg.analytics.v1', 'no')
  render(<AnalyticsPreferences production />)
  act(openPrivacySettings)
  expect(await screen.findByText('Allow analytics')).toBeTruthy()
})

it('does not use a broken Google API as permission', async () => {
  const { read, notify } = await mountEuropean(1)
  read.mockImplementation(() => { throw new Error('CMP unavailable') })
  notify()
  expect(document.scripts).toHaveLength(0)
})

it('disables an already loaded GA tag immediately when reopening European choices', async () => {
  const { notify, read, showRevocationMessage } = await mountEuropean(1)
  notify()
  expect(Reflect.get(window, 'ga-disable-G-TEST')).toBe(false)
  document.cookie = '_ga=old; Path=/'
  act(openPrivacySettings)
  expect(Reflect.get(window, 'ga-disable-G-TEST')).toBe(true)
  expect(showRevocationMessage).toHaveBeenCalledTimes(1)
  expect(document.cookie).toBe('')
  read.mockReturnValue({ analyticsStoragePurposeConsentStatus: 2 })
  notify()
  expect(Reflect.get(window, 'ga-disable-G-TEST')).toBe(true)
  expect(document.querySelector('#twg-pvuv')).toBeNull()
})

it('shows only the simulated Google dialog when the Google API arrives late', async () => {
  mockRegion('google')
  await act(async () => { render(<AnalyticsPreferences production />) })
  const api = window.googlefc!
  expect(screen.queryByText('Allow analytics')).toBeNull()
  const modal = document.createElement('dialog')
  modal.open = true
  modal.textContent = 'Consent / Do not consent / Manage options'
  document.body.append(modal)
  try {
    expect(document.querySelectorAll('dialog, #analytics-choices')).toHaveLength(1)
    expect(document.scripts).toHaveLength(0)
    api.ConsentModePurposeStatusEnum = { GRANTED: 1, DENIED: 2 }
    api.getGoogleConsentModeValues = () => ({ analyticsStoragePurposeConsentStatus: 1 })
    act(api.callbackQueue![0].CONSENT_MODE_DATA_READY)
    expect(document.scripts).toHaveLength(1)
    expect(document.scripts[0].id).toBe('twg-ga')
    expect(screen.queryByText('Allow analytics')).toBeNull()
  } finally {
    modal.remove()
  }
})
