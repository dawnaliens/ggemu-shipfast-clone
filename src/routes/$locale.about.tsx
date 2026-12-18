import { Link, createFileRoute } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { launchCatalog } from '#/lib/launch-catalog'
import { getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'

const aboutSections = [
  {
    title: 'How we curate and test games',
    body: 'Instead of scraping thousands of broken embeds, Tiny Web Game maintains a focused catalog of hand-picked HTML5 puzzle, logic, strategy, and casual browser games. Before a title is listed, we open it in a modern browser, verify that it starts without downloads or signups, note whether keyboard or mouse controls are needed, and write original getting-started instructions.',
  },
  {
    title: 'Built for quick browser breaks',
    body: 'We curate games for a general audience. Every game page summarizes what the game is about, how to play your first move, and what device works best so you can decide in seconds whether to jump in. You can play directly in the browser without installing software or creating an account.',
  },
  {
    title: 'Game hosting and ownership',
    body: 'Tiny Web Game writes and maintains the independent game directory, guides, and metadata on this website. GGEMU has given us permission to embed its player. GGEMU may share revenue with us when you play through our links. Game copyrights, artwork and trademarks remain with their respective owners.',
  },
  {
    title: 'Corrections and feedback',
    body: 'Browser compatibility and third-party embeds can change over time. If you spot a broken game, an outdated control note, or a copyright concern, please let us know through our Contact page so we can update or remove the listing promptly.',
  },
]

export const Route = createFileRoute('/$locale/about')({
  headers: () => ({
    'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
  }),
  loader: () => getSeoOrigin(),
  head: ({ loaderData }) => {
    const canonicalUrl = loaderData ? `${loaderData}/about` : undefined
    const title = `About ${siteConfig.SITE_NAME} | Free Browser Puzzle Games`
    const description = `Learn how ${siteConfig.SITE_NAME} curates, tests, and writes guides for ${launchCatalog.length} free no-download HTML5 browser puzzle and casual games.`

    return {
      links: canonicalUrl ? [{ rel: 'canonical', href: canonicalUrl }] : [],
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        ...(canonicalUrl ? [{ property: 'og:url', content: canonicalUrl }] : []),
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
    }
  },
  component: AboutPage,
})

function AboutPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const siteName = siteConfig.SITE_NAME

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          About
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          About {siteName}
        </h1>
        <p className="mt-5 text-base leading-7 text-base-content/70">
          {siteName} is an independently curated catalog of {launchCatalog.length} free HTML5
          browser puzzle and casual games. Our goal is to make it easy to discover playable games
          for a short break — with clear, first-hand instructions and zero downloads required.
        </p>

        <div className="mt-10 grid gap-5">
          {aboutSections.map((section) => (
            <section
              className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm"
              key={section.title}
            >
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-7 text-base-content/70">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link className="btn btn-primary" params={{ locale: lang }} to="/$locale">
            Browse All {launchCatalog.length} Games
          </Link>
          <Link className="btn btn-outline" params={{ locale: lang }} to="/$locale/contact">
            Contact Us
          </Link>
        </div>
      </article>
    </SiteLayout>
  )
}
