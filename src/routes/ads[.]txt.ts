import { createFileRoute } from '@tanstack/react-router'

import { siteConfig } from '#/lib/site-config'

const GOOGLE_CERT_AUTHORITY_ID = 'f08c47fec0942fa0'

/**
 * Extracts a normalized AdSense publisher ID (pub-xxxxxxxxxxxxxxxx) from
 * either ca-pub-... or pub-... environment values.
 */
function resolvePublisherId(client: string) {
  const trimmed = client.trim()
  if (!trimmed) return ''

  const match = trimmed.match(/pub-\d{10,20}/i)
  return match ? match[0].toLowerCase() : ''
}

export const Route = createFileRoute('/ads.txt')({
  server: {
    handlers: {
      GET: () => {
        const publisherId = resolvePublisherId(siteConfig.GOOGLE_ADSENSE_CLIENT)

        if (!publisherId) {
          return new Response('AdSense publisher ID is not configured.\n', {
            status: 404,
            headers: {
              'Cache-Control': 'no-store',
              'Content-Type': 'text/plain; charset=utf-8',
            },
          })
        }

        const body = `google.com, ${publisherId}, DIRECT, ${GOOGLE_CERT_AUTHORITY_ID}\n`

        return new Response(body, {
          headers: {
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
            'Content-Type': 'text/plain; charset=utf-8',
          },
        })
      },
    },
  },
})
