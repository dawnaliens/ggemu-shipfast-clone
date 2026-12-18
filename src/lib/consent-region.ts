// EEA, UK, Switzerland and the EU's outermost regions with separate country codes.
const googleRegions = new Set(
  'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH AX GF GP MQ RE YT MF'.split(' '),
)

export type ConsentRegion = 'google' | 'local' | 'unknown'

export function consentRegion(country?: string): ConsentRegion {
  if (!country || !/^[A-Z]{2}$/.test(country) || country === 'XX') return 'unknown'
  return googleRegions.has(country) ? 'google' : 'local'
}

export function regionResponse(request: Request & { cf?: { country?: string } }) {
  // Return only the policy, never the country or IP. Keep it out of shared HTML caches.
  return Response.json(
    { region: consentRegion(request.cf?.country ?? request.headers.get('CF-IPCountry') ?? undefined) },
    { headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' } },
  )
}
