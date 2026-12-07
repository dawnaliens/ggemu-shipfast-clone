import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getSeoOrigin } from '#/lib/seo'

const privacySections = [
  {
    title: 'Embedded games',
    body: 'Opening a game player connects your browser to GGEMU. The player may use cookies or browser storage and may display its own advertising.',
  },
  {
    title: 'Hosting and analytics',
    body: (
      <>
        Cloudflare processes connection information to serve and protect the site.
        Tiny Web Game uses PVUV and Google Analytics 4 to understand how people
        find and use the site. Google Analytics may use cookies and collect
        information such as pages visited, site interactions, referral sources,
        and browser and device details.{' '}
        <a className="link" href="https://policies.google.com/technologies/partner-sites">
          How Google uses this information
        </a>
        .
      </>
    ),
  },
  {
    title: 'Recently played',
    body: 'Your browser stores which Tiny Web Game links you opened to play. Clear this site’s browser data to remove the list. You can play without an account.',
  },
]

export const Route = createFileRoute('/$locale/privacy-policy')({
  loader: () => getSeoOrigin(),
  head: ({ loaderData }) => ({
    links: loaderData ? [{ rel: 'canonical', href: `${loaderData}/privacy` }] : [],
    meta: [
      { title: 'Privacy | Tiny Web Game' },
      { name: 'robots', content: 'noindex' },
      {
        name: 'description',
        content:
          'Privacy Policy explaining how information may be collected, used, and handled on this website.',
      },
    ],
  }),
  component: PrivacyPolicyPage,
})

function PrivacyPolicyPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)

  return (
    <SiteLayout locale={lang}>
      <LegalPage
        intro="Tiny Web Game presents an independently written catalog and embeds games hosted by GGEMU."
        sections={privacySections}
        title="Privacy Policy"
      />
    </SiteLayout>
  )
}

function LegalPage({
  intro,
  sections,
  title,
}: {
  intro: string
  sections: Array<{ title: string; body: ReactNode }>
  title: string
}) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight">{title}</h1>
      <p className="mt-5 text-base leading-7 text-base-content/70">{intro}</p>

      <div className="mt-10 space-y-6">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold">{section.title}</h2>
            <p className="mt-3 leading-7 text-base-content/70">
              {section.body}
            </p>
          </section>
        ))}
      </div>
      <a className="link mt-6 inline-block" href="https://ggemu.com/en/privacy-policy">
        GGEMU privacy policy
      </a>
    </article>
  )
}
