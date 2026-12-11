import { Link, createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/privacy-policy')({
  headers: () => ({
    'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
  }),
  loader: () => getSeoOrigin(),
  head: ({ loaderData }) => {
    const canonicalUrl = loaderData ? `${loaderData}/privacy` : undefined
    const title = `Privacy Policy | ${siteConfig.SITE_NAME}`
    const description =
      'Privacy Policy explaining how Tiny Web Game handles analytics, cookies, Google AdSense advertising, browser storage, and embedded games.'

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
  component: PrivacyPolicyPage,
})

function PrivacyPolicyPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const email = siteConfig.SITE_EMAIL.trim()

  const privacySections: Array<{ title: string; body: ReactNode }> = [
    {
      title: 'Embedded games',
      body: (
        <>
          Opening a game player connects your browser to GGEMU. The embedded player operates
          under its own policies and may use cookies, browser storage, or display its own
          advertising. See the{' '}
          <a
            className="link link-primary"
            href="https://ggemu.com/en/privacy-policy"
            rel="noopener noreferrer"
            target="_blank"
          >
            GGEMU Privacy Policy
          </a>{' '}
          for details.
        </>
      ),
    },
    {
      title: 'Advertising and Google AdSense',
      body: (
        <>
          Tiny Web Game may use Google AdSense and other third-party advertising partners to
          display ads on catalog pages. Third-party vendors, including Google, use cookies to
          serve ads based on your prior visits to this website or other websites on the internet.
          Google’s use of advertising cookies enables it and its partners to serve ads to you
          based on your visit to this site and/or other sites. You may opt out of personalized
          advertising by visiting{' '}
          <a
            className="link link-primary"
            href="https://adssettings.google.com/"
            rel="noopener noreferrer"
            target="_blank"
          >
            Google Ads Settings
          </a>
          , or opt out of third-party vendor cookies for personalized advertising at{' '}
          <a
            className="link link-primary"
            href="https://www.aboutads.info/choices/"
            rel="noopener noreferrer"
            target="_blank"
          >
            aboutads.info
          </a>
          .
        </>
      ),
    },
    {
      title: 'Hosting and analytics',
      body: (
        <>
          Cloudflare processes connection and security information to deliver and protect this
          website. Tiny Web Game also uses PVUV and Google Analytics 4 to understand how visitors
          find and use pages on the site. Google Analytics may use cookies and collect
          information such as pages visited, interactions, referral sources, and browser or
          device details. Learn more at{' '}
          <a
            className="link link-primary"
            href="https://policies.google.com/technologies/partner-sites"
            rel="noopener noreferrer"
            target="_blank"
          >
            How Google uses information from sites or apps that use our services
          </a>
          .
        </>
      ),
    },
    {
      title: 'Recently played & theme preferences',
      body: 'Your browser stores your chosen theme and recently opened Tiny Web Game links locally using browser storage (localStorage). You can play without an account, and clearing this site’s browser data removes that list immediately.',
    },
    {
      title: 'Contact us about privacy',
      body: (
        <>
          If you have questions about this Privacy Policy or data practices on{' '}
          {siteConfig.SITE_NAME}, please{' '}
          <Link className="link link-primary" params={{ locale: lang }} to="/$locale/contact">
            visit our Contact page
          </Link>
          {email ? (
            <>
              {' '}
              or email{' '}
              <a className="link link-primary" href={`mailto:${email}`}>
                {email}
              </a>
            </>
          ) : null}
          .
        </>
      ),
    },
  ]

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-base-content/55">Last updated: December 11, 2026</p>
        <p className="mt-5 text-base leading-7 text-base-content/70">
          {siteConfig.SITE_NAME} presents an independently written browser game catalog and
          embeds playable games hosted by GGEMU. This policy explains what information may be
          processed when you visit our site.
        </p>

        <div className="mt-10 space-y-6">
          {privacySections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-7 text-base-content/70">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </SiteLayout>
  )
}
