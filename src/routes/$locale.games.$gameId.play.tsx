import { createFileRoute, notFound } from '@tanstack/react-router'
import { findLaunchGame } from '#/lib/launch-catalog'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/games/$gameId/play')({
  loader: ({ params }) => {
    const entry = findLaunchGame(params.gameId)
    if (!entry) throw notFound()
    return entry
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `Play ${loaderData.metadata.name} | ${siteConfig.SITE_NAME}` : siteConfig.SITE_NAME },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  headers: () => ({ 'X-Robots-Tag': 'noindex, nofollow' }),
  component: LocalizedPlayGamePage,
})

function LocalizedPlayGamePage() {
  const { embedUrl, metadata } = Route.useLoaderData()
  const url = new URL(embedUrl)
  if (siteConfig.GGEMU_REFCODE) url.searchParams.set('r', siteConfig.GGEMU_REFCODE)

  return (
    <main className="min-h-screen bg-black">
      <iframe
        allow="autoplay; gamepad; fullscreen"
        allowFullScreen
        className="h-screen w-full border-0 bg-black"
        src={url.href}
        title={metadata.name}
      />
    </main>
  )
}
