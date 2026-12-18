import { expect, it } from 'vitest'
import { consentRegion, regionResponse } from './consent-region'

it.each(['DE', 'GB', 'CH', 'NO', 'FR', 'IS', 'LI', 'AX', 'GP'])('routes %s to Google', country => {
  expect(consentRegion(country)).toBe('google')
})

it.each(['US', 'JP', 'SG', 'HK', 'CA', 'BR'])('preserves the existing banner in %s', country => {
  expect(consentRegion(country)).toBe('local')
})

it.each([undefined, 'XX', 'T1', '', 'unknown'])('rejects an unknown country %s', country => {
  expect(consentRegion(country)).toBe('unknown')
})

it('prefers Worker metadata and returns only a non-cacheable policy', async () => {
  const request = new Request('https://tinywebgame.com/api/consent-region', { headers: { 'CF-IPCountry': 'US' } })
  const response = regionResponse(Object.assign(request, { cf: { country: 'DE' } }))
  expect(response.headers.get('Cache-Control')).toContain('no-store')
  expect(await response.json()).toEqual({ region: 'google' })
})
