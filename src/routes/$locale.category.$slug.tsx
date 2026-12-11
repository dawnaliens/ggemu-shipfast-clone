import { Link, createFileRoute, notFound } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import {
  findTopicCategory,
  gameTopicCategories,
  getGamesByTopicCategory,
} from '#/lib/launch-catalog'
import { normalizeLocale } from '#/lib/i18n'
import { getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/category/$slug')({
  headers: () => ({
    'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
  }),
  loader: async ({ params }) => {
    const category = findTopicCategory(params.slug)
    if (!category) throw notFound()

    const seoOrigin = await getSeoOrigin()
    return {
      category,
      games: getGamesByTopicCategory(category.slug),
      seoOrigin,
    }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}

    const { category, games, seoOrigin } = loaderData
    const canonicalUrl = `${seoOrigin}/category/${category.slug}`
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: category.metaTitle,
          description: category.metaDescription,
          inLanguage: 'en',
          isPartOf: { '@id': `${seoOrigin}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: games.length,
            itemListElement: games.map((game, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: game.name,
              url: `${seoOrigin}/games/${game.url_slug ?? ''}`,
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Browser Games',
              item: `${seoOrigin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: category.name,
              item: canonicalUrl,
            },
          ],
        },
      ],
    }

    return {
      links: [{ rel: 'canonical', href: canonicalUrl }],
      meta: [
        { title: category.metaTitle },
        { name: 'description', content: category.metaDescription },
        { property: 'og:title', content: category.metaTitle },
        { property: 'og:description', content: category.metaDescription },
        { property: 'og:url', content: canonicalUrl },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:title', content: category.metaTitle },
        { name: 'twitter:description', content: category.metaDescription },
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        },
      ],
    }
  },
  component: CategoryHubPage,
})

function CategoryHubPage() {
  const { category, games } = Route.useLoaderData()
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const otherCategories = gameTopicCategories.filter((item) => item.slug !== category.slug)

  return (
    <SiteLayout locale={lang}>
      <div className="bg-base-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <nav aria-label="Breadcrumb" className="breadcrumbs text-sm">
            <ul>
              <li>
                <Link params={{ locale: lang }} to="/$locale">
                  Browser Games
                </Link>
              </li>
              <li>{category.name}</li>
            </ul>
          </nav>

          <header className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Category · {games.length} Free Games
            </p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight text-base-content sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-3 text-base leading-7 text-base-content/75">
              {category.intro}
            </p>
          </header>

          <section aria-label={category.name}>
            <h2 className="text-xl font-semibold text-base-content">
              Play {category.name} Online
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {games.map((game, index) => {
                const gameId = game.url_slug ?? ''
                return (
                  <Link
                    className="card card-compact group h-full overflow-hidden border border-base-300 bg-base-100 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
                    key={gameId}
                    params={{ gameId, locale: lang }}
                    search={{}}
                    to="/$locale/games/$gameId"
                  >
                    <figure className="relative aspect-[4/3] bg-base-300">
                      {game.game_cover ? (
                        <img
                          alt={game.name ?? 'Game cover'}
                          className="h-full w-full object-cover"
                          decoding="async"
                          fetchPriority={index === 0 ? 'high' : undefined}
                          height={384}
                          loading={index < 4 ? 'eager' : 'lazy'}
                          src={game.game_cover}
                          width={512}
                        />
                      ) : null}
                      {game.categories?.[0] ? (
                        <span className="badge badge-primary badge-sm absolute left-2 top-2 border-0 shadow">
                          {game.categories[0]}
                        </span>
                      ) : null}
                    </figure>
                    <div className="card-body gap-1.5 p-3.5">
                      <h3 className="text-base font-semibold leading-snug text-base-content">
                        {game.name}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-5 text-base-content/70">
                        {game.description}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>

          <section className="max-w-3xl rounded-box border border-base-300 bg-base-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-base-content">
              About Our {category.name} Collection
            </h2>
            <p className="mt-3 leading-7 text-base-content/75">
              {category.guideParagraph}
            </p>
            <p className="mt-3 text-sm text-base-content/60">
              All {games.length} titles are hand-tested on {siteConfig.SITE_NAME} for instant
              browser launch with no downloads or accounts required.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-base-content">
              Explore Other Categories
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {otherCategories.map((item) => (
                <Link
                  className="btn btn-outline btn-sm"
                  key={item.slug}
                  params={{ locale: lang, slug: item.slug }}
                  to="/$locale/category/$slug"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </SiteLayout>
  )
}
