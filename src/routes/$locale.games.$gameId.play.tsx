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
  const { id, embedUrl, metadata } = Route.useLoaderData()
  const url = new URL(embedUrl)
  if (siteConfig.GGEMU_REFCODE) url.searchParams.set('r', siteConfig.GGEMU_REFCODE)

  return (
    <main className="flex h-dvh flex-col bg-black text-white">
      <nav aria-label="Game help" className="flex items-center gap-4 bg-neutral-900 px-3 text-sm">
        <a className="min-w-0 flex-1 truncate py-3 hover:underline" href={`/games/${id}`}>
          ← {metadata.name} guide
        </a>
        <button className="shrink-0 py-3 hover:underline" onClick={() => window.location.reload()}>
          Reload game
        </button>
        <a href="/contact" className="shrink-0 py-3 hover:underline" target="_blank" rel="noopener noreferrer">
          Report issue
        </a>
      </nav>
      <iframe
        allow="autoplay; gamepad; fullscreen"
        allowFullScreen
        className="min-h-0 w-full flex-1 border-0 bg-black"
        referrerPolicy="strict-origin"
        src={url.href}
        title={metadata.name}
      />
    </main>
  )
}
