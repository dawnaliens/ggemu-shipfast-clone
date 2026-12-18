import type { ReactNode } from 'react'
import { useState } from 'react'
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  notFound,
  redirect,
  useRouterState,
} from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import {
  findLaunchGame,
  findTopicCategory,
  isIndexablePath,
  launchCatalog,
  productionHost,
  siteDescription,
} from '#/lib/launch-catalog'
import { needsCleanDocument } from '#/lib/side-rails'
import { AnalyticsPreferences } from '#/components/third-party-scripts'
import { getDocumentLang, getSeoOrigin } from '#/lib/seo'
import { serializeSiteConfig, siteConfig } from '#/lib/site-config'
import { getSiteThemeInitScript } from '#/lib/site-themes'
import appCss from '../styles.css?url'

const defaultSocialImagePath = '/og.png'
const defaultSocialImageAlt = 'Tiny Web Game — play Minesweeper and EBB in your browser.'
const secretGameUrl = 'https://clever-spider-5915.puter.site/'

function getDefaultSocialImage(origin?: string) {
  return origin ? `${origin}${defaultSocialImagePath}` : defaultSocialImagePath
}

function getPwaInstallInitScript() {
  return `
    window.__GGEMU_INSTALL_PROMPT__=null;
    window.addEventListener('beforeinstallprompt',function(event){
      event.preventDefault();
      window.__GGEMU_INSTALL_PROMPT__=event;
      window.dispatchEvent(new Event('ggemu:installprompt'));
    });
    if('serviceWorker' in navigator){
      navigator.serviceWorker.getRegistrations().then(function(regs){
        regs.forEach(function(reg){reg.unregister();});
      }).catch(function(){});
    }
  `
}

const allowedStaticPaths = new Set([
  '/en',
  '/en/about',
  '/en/contact',
  '/en/privacy-policy',
  '/en/terms-of-service',
])

function toPublicPath(matchedPath: string) {
  if (matchedPath === '/en') return '/'
  if (matchedPath === '/en/about') return '/about'
  if (matchedPath === '/en/contact') return '/contact'
  if (matchedPath === '/en/privacy-policy') return '/privacy'
  if (matchedPath === '/en/terms-of-service') return '/terms'
  if (matchedPath.startsWith('/en/')) return matchedPath.slice(3)
  return matchedPath
}

export const Route = createRootRoute({
  beforeLoad: ({ location, preload }) => {
    if (!preload && typeof document !== 'undefined') {
      const target = new URL(location.publicHref, window.location.origin)
      if (target.origin === window.location.origin && needsCleanDocument(target)) {
        throw redirect({ href: target.href, reloadDocument: true, replace: true })
      }
    }
    const path = location.pathname
    if (allowedStaticPaths.has(path)) return

    const categoryRoute = /^\/en\/category\/([^/]+)$/.exec(path)
    if (categoryRoute && findTopicCategory(categoryRoute[1])) return

    const gameRoute = /^\/en\/games\/([^/]+)(?:\/play)?$/.exec(path)
    if (!gameRoute || !findLaunchGame(gameRoute[1])) throw notFound()
  },
  loader: () => getSeoOrigin(),
  head: ({ loaderData, matches }) => {
    const matchedPath = matches.at(-1)?.pathname ?? ''
    const path = toPublicPath(matchedPath)
    const canIndex =
      loaderData && new URL(loaderData).hostname === productionHost &&
      isIndexablePath(path)
    const gameMatch = /^\/games\/([^/]+)(?:\/play)?$/.exec(path)
    const gameHasCover = gameMatch && findLaunchGame(gameMatch[1])?.metadata.game_cover
    const defaultSocialImage = getDefaultSocialImage(loaderData)

    return {
      meta: [
        ...(!canIndex ? [{ name: 'robots', content: 'noindex' }] : []),
        {
          charSet: 'utf-8',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
        {
          title: `${siteConfig.SITE_SLOGAN} | No Downloads Required`,
        },
        {
          name: 'description',
          content: siteDescription,
        },
        {
          property: 'og:title',
          content: siteConfig.SITE_SLOGAN,
        },
        {
          property: 'og:site_name',
          content: siteConfig.SITE_NAME,
        },
        {
          property: 'og:description',
          content: siteDescription,
        },
        {
          property: 'og:type',
          content: 'website',
        },
        ...(gameHasCover ? [] : [
          { property: 'og:image', content: defaultSocialImage },
          { property: 'og:image:type', content: 'image/png' },
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
          { property: 'og:image:alt', content: defaultSocialImageAlt },
          { name: 'twitter:image', content: defaultSocialImage },
          { name: 'twitter:image:alt', content: defaultSocialImageAlt },
        ]),
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: siteConfig.SITE_SLOGAN,
        },
        {
          name: 'twitter:description',
          content: siteDescription,
        },
      ],
      links: [
        {
          rel: 'stylesheet',
          href: appCss,
        },
        {
          rel: 'icon',
          href: '/favicon.ico',
          sizes: '16x16 32x32 48x48 64x64',
          type: 'image/x-icon',
        },
        {
          rel: 'apple-touch-icon',
          href: '/icon-192.png',
          sizes: '192x192',
        },
        {
          rel: 'manifest',
          href: '/manifest.webmanifest',
        },
      ],
    }
  },
  component: RootComponent,
  errorComponent: MaintenanceErrorComponent,
  notFoundComponent: NotFoundComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  return <Outlet />
}

function NotFoundComponent() {
  const featuredGames = launchCatalog.slice(0, 6)

  return (
    <SiteLayout locale="en">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          404 Error
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-base-content/70">
          The page or game you are looking for is not available. Browse the full catalog of free
          browser puzzle games or jump straight into one of our featured games below.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="btn btn-primary" params={{ locale: 'en' }} to="/$locale">
            Browse All Browser Games
          </Link>
          <Link className="btn btn-outline" params={{ locale: 'en' }} to="/$locale/about">
            About Tiny Web Game
          </Link>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold">Featured Browser Games</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGames.map((entry) => (
              <Link
                className="rounded-lg border border-base-300 bg-base-100 p-4 shadow-sm transition hover:border-primary/40 hover:shadow-md"
                key={entry.id}
                params={{ gameId: entry.id, locale: 'en' }}
                search={{}}
                to="/$locale/games/$gameId"
              >
                <p className="font-semibold text-base-content">{entry.metadata.name}</p>
                <p className="mt-1 line-clamp-2 text-sm text-base-content/70">
                  {entry.metadata.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}

function MaintenanceErrorComponent() {
  const [isSecretGameVisible, setIsSecretGameVisible] = useState(false)
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const locale = getDocumentLang(pathname)
  const messages = getMaintenanceMessages(locale)

  if (isSecretGameVisible) {
    return (
      <main className="min-h-screen bg-base-100 px-4 py-6 text-base-content sm:px-6 lg:px-8">
        <section className="mx-auto flex max-w-7xl flex-col gap-5">
          <div className="flex items-center gap-3">
            <img
              alt={siteConfig.SITE_NAME}
              className="h-12 w-12 rounded-xl object-contain"
              src="/logo.png"
            />
            <div className="min-w-0">
              <h1 className="text-xl font-semibold leading-tight">
                {siteConfig.SITE_NAME}
              </h1>
              <p className="truncate text-sm font-medium text-primary">
                {siteConfig.SITE_SLOGAN}
              </p>
            </div>
          </div>
          <iframe
            allow="fullscreen"
            className="h-[calc(100vh-7.5rem)] min-h-[30rem] w-full rounded-box border border-base-300 bg-base-200"
            src={secretGameUrl}
            title="Secret Game"
          />
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-base-100 px-4 py-16 text-base-content sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
        <img
          alt={siteConfig.SITE_NAME}
          className="h-20 w-20 rounded-2xl object-contain"
          src="/logo.png"
        />
        <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
          {siteConfig.SITE_NAME}
        </h1>
        <p className="mt-2 max-w-full truncate text-base font-medium text-primary">
          {siteConfig.SITE_SLOGAN}
        </p>
        <h2 className="mt-8 text-2xl font-semibold leading-tight sm:text-3xl">
          {messages.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-base-content/70">
          {messages.description}
        </p>
        <button
          className="btn btn-primary mt-8"
          onClick={() => {
            setIsSecretGameVisible(true)
          }}
          type="button"
        >
          Play A Secret Game
        </button>
      </section>
    </main>
  )
}

function getMaintenanceMessages(locale: string) {
  if (locale === 'en') {
    return {
      title: 'The server is under maintenance',
      description: 'Scheduled maintenance is in progress. We will be back online shortly.',
    }
  }

  if (locale === 'ja') {
    return {
      title: 'サーバーは現在メンテナンス中です',
      description: '予定されたメンテナンスを実施しています。まもなく再開します。',
    }
  }

  return {
    title: '当前服务器正在维护',
    description: '我们正在进行计划维护，很快就会恢复访问。',
  }
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const ready = useRouterState({
    select: state => state.status === 'idle' && state.statusCode === 200,
  })
  const origin = Route.useLoaderData()
  const trackProduction = Boolean(origin && new URL(origin).hostname === productionHost)

  return (
    <html lang={getDocumentLang(pathname)}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: getSiteThemeInitScript(),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: getPwaInstallInitScript(),
          }}
        />
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__SITE_CONFIG__=${serializeSiteConfig()}`,
          }}
        />
        {trackProduction && /^ca-pub-\d{16}$/.test(siteConfig.GOOGLE_ADSENSE_CLIENT.trim()) && (
          <meta name="google-adsense-account" content={siteConfig.GOOGLE_ADSENSE_CLIENT.trim()} />
        )}
      </head>
      <body>
        {toPublicPath(pathname) !== '/privacy' && isIndexablePath(toPublicPath(pathname)) && (
          <AnalyticsPreferences production={trackProduction} railPath={ready ? toPublicPath(pathname) : undefined} />
        )}
        {children}
        <Scripts />
      </body>
    </html>
  )
}
