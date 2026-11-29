import { createFileRoute } from '@tanstack/react-router'
import { launchCatalog, productionHost } from '#/lib/launch-catalog'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const paths = ['/', ...launchCatalog.map(({ id }) => `/games/${id}`)]
        const entries = paths.map((path) => `  <url><loc>https://${productionHost}${path}</loc></url>`)

        return new Response(
          ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join('\n'),
          { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
        )
      },
    },
  },
})
