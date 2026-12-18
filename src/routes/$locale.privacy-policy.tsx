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
          Game covers may load from GGEMU storage. Opening a game connects your browser
          to GGEMU and may send a site referral code for revenue sharing. GGEMU receives
          connection details such as your IP address and browser type. The embedded player operates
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
          display ads on catalog pages. If ads are enabled, vendors may place and read cookies
          or use web beacons, IP addresses and device identifiers to deliver ads, measure
          performance and detect fraud. Third-party vendors, including Google, use cookies to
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
          website. We use a country-level signal from Cloudflare to choose which privacy
          controls to show. If you allow analytics, Google Analytics 4 and, where enabled,
          PVUV receive visit data
          such as page paths, referral sources, browser details and network information
          including your IP address. Google uses _ga cookies and PVUV uses _pv_id, _pv_ft
          and _pv_sid to help distinguish visits and sessions. PVUV can also record the
          game selected when you press Play Now. We use this information to understand
          which guides people read and which games they open. Learn more at{' '}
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
      title: 'Your privacy choices',
      body: (
        <>
          Optional analytics stay off until you allow them. In the EEA, UK and Switzerland,
          we use Google's privacy message when available. Only permission for analytics
          storage enables Google Analytics. PVUV stays off in these regions. Elsewhere,
          you can allow or decline both analytics tools using our site banner. We store
          that choice in this browser. Allowing analytics does not authorize personalized ads.
          Use Privacy settings in the footer to review or withdraw your choice. On pages without the Google tag,
          this control may open the home page. Withdrawing stops future site analytics
          and clears the analytics cookies we control. The separate GGEMU player has its
          own privacy settings.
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
        <p className="mt-2 text-sm text-base-content/55">Last updated: December 15, 2026</p>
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
