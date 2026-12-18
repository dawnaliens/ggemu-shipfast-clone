import { Link, createFileRoute } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/terms-of-service')({
  headers: () => ({
    'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
  }),
  loader: () => getSeoOrigin(),
  head: ({ loaderData }) => {
    const canonicalUrl = loaderData ? `${loaderData}/terms` : undefined
    const title = `Terms of Service | ${siteConfig.SITE_NAME}`
    const description =
      'Terms of Service describing the rules, third-party embedded games, intellectual property, and acceptable use of Tiny Web Game.'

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
  component: TermsOfServicePage,
})

function TermsOfServicePage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const email = siteConfig.SITE_EMAIL.trim()

  const termsSections = [
    {
      title: 'Use of the website',
      body: 'You may access Tiny Web Game for personal, lawful, non-commercial browsing and gameplay. You agree not to disrupt site availability, bypass technical limits, or scrape the service in a way that harms normal operation.',
    },
    {
      title: 'Embedded third-party games',
      body: 'Playable games linked from this catalog are embedded from GGEMU and other third-party hosts. Game availability, controls, and browser compatibility may change without notice, and not every title supports mobile touch screens.',
    },
    {
      title: 'Intellectual property & takedown requests',
      body: `Original catalog descriptions and guides on Tiny Web Game belong to Tiny Web Game. All game titles, artwork, trademarks, and game software belong to their respective owners.${email ? ` Rights holders requesting updates or removal may contact ${email}.` : ''}`,
    },
    {
      title: 'Advertising and external links',
      body: 'Tiny Web Game may display third-party advertisements (such as Google AdSense) and links to external websites. We are not responsible for the content, privacy practices, or policies of external sites or embedded players.',
    },
    {
      title: 'Disclaimer of warranties',
      body: 'This website is provided on an "as-is" and "as-available" basis without warranties of any kind. We do not guarantee uninterrupted access or compatibility across every browser or device.',
    },
    {
      title: 'Updates to these terms',
      body: 'We may update these Terms of Service as the site evolves. Continued use of Tiny Web Game after changes are published indicates acceptance of the updated terms.',
    },
  ]

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-base-content/55">Last updated: December 11, 2026</p>
        <p className="mt-5 text-base leading-7 text-base-content/70">
          These Terms of Service govern your access to and use of {siteConfig.SITE_NAME}. By
          browsing or playing games through this website, you agree to these terms.
        </p>

        <div className="mt-10 space-y-6">
          {termsSections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-7 text-base-content/70">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm text-base-content/65">
          Questions about these terms? Visit our{' '}
          <Link className="link link-primary" params={{ locale: lang }} to="/$locale/contact">
            Contact page
          </Link>{' '}
          or review our{' '}
          <Link className="link link-primary" params={{ locale: lang }} reloadDocument to="/$locale/privacy-policy">
            Privacy Policy
          </Link>
          .
        </p>
      </article>
    </SiteLayout>
  )
}
