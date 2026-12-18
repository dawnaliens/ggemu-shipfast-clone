import { Link, createFileRoute } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/contact')({
  headers: () => ({
    'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
  }),
  loader: () => getSeoOrigin(),
  head: ({ loaderData }) => {
    const canonicalUrl = loaderData ? `${loaderData}/contact` : undefined
    const title = `Contact | ${siteConfig.SITE_NAME}`
    const description =
      'Contact Tiny Web Game for broken game reports, feedback, game suggestions, or copyright and DMCA takedown requests.'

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
  component: ContactPage,
})

function ContactPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const email = siteConfig.SITE_EMAIL.trim()

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Contact
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          Contact {siteConfig.SITE_NAME}
        </h1>
        <p className="mt-5 text-base leading-7 text-base-content/70">
          Have a broken game to report, a puzzle game recommendation, or a copyright question?
          Reach out directly by email and we will review your message as soon as possible.
        </p>

        {email ? (
          <section className="mt-8 rounded-box border border-base-300 bg-base-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Direct Email</h2>
            <p className="mt-3 leading-7 text-base-content/70">
              Send general inquiries, feedback, and support requests to:{' '}
              <a className="link link-primary font-medium" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
            <p className="mt-2 text-sm text-base-content/60">
              We typically respond within 2 to 5 business days.
            </p>
          </section>
        ) : null}

        <div className="mt-8 grid gap-5">
          <section className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Report a Broken Game or Guide Issue</h2>
            <p className="mt-3 leading-7 text-base-content/70">
              If a game fails to load, displays controls that do not match our guide, or has
              layout issues on your device, please include the game page URL, your browser name,
              and a short description of what happened.
            </p>
          </section>

          <section className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Copyright &amp; Removal Requests (DMCA)</h2>
            <p className="mt-3 leading-7 text-base-content/70">
              All game titles, artwork, and embedded software belong to their respective owners.
              If you are a rights holder and want a listing updated or removed from{' '}
              {siteConfig.SITE_NAME}, email us with the exact URL on this site, proof of ownership
              or authorization, and the action requested. Verified takedown requests are prioritized.
            </p>
          </section>
        </div>

        <p className="mt-8 text-sm text-base-content/65">
          Looking for policy details? Read our{' '}
          <Link className="link link-primary" params={{ locale: lang }} reloadDocument to="/$locale/privacy-policy">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link className="link link-primary" params={{ locale: lang }} to="/$locale/terms-of-service">
            Terms of Service
          </Link>
          .
        </p>
      </article>
    </SiteLayout>
  )
}
