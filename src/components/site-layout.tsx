import { openPrivacySettings } from '#/components/third-party-scripts'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { AppIcon } from '#/components/app-icon'
import type { Locale } from '#/lib/ggemu'
import { getI18n } from '#/lib/i18n'
import { siteConfig } from '#/lib/site-config'
import { getSiteThemes, normalizeSiteTheme } from '#/lib/site-themes'

export function SiteLayout({
  children,
  headerActions,
  hideHeaderNav = false,
  locale,
}: {
  children: ReactNode
  headerActions?: ReactNode
  hideHeaderNav?: boolean
  locale: Locale
}) {
  const t = getI18n(locale).layout
  const siteThemes = getSiteThemes()
  const [theme, setTheme] = useState(() => normalizeSiteTheme(null))
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false)
  const themeMenuRef = useRef<HTMLDetailsElement>(null)
  const canSwitchTheme = siteThemes.length > 1

  useEffect(() => {
    const storedTheme = normalizeSiteTheme(
      window.localStorage.getItem('retro-games-theme'),
    )
    setTheme(storedTheme)
    document.documentElement.dataset.theme = storedTheme
  }, [])

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      if (!themeMenuRef.current?.contains(target)) {
        setIsThemeMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  function handleThemeChange(nextTheme: string) {
    setTheme(nextTheme)
    setIsThemeMenuOpen(false)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('retro-games-theme', nextTheme)
  }

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <header className="sticky top-0 z-40 border-b border-base-300/70 bg-base-100/90 backdrop-blur">
        <div google-side-rail-overlap="false" className="navbar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="navbar-start">
            <Link
              className="flex min-w-0 items-center gap-3"
              params={{ locale }}
              to="/$locale"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-base-100">
                  <img
                    alt={siteConfig.SITE_NAME}
                    className="h-full w-full object-contain"
                    height={40}
                    src="/logo.png"
                    width={40}
                  />
              </span>
                <span className="min-w-0 leading-tight">
                  <span className="block whitespace-nowrap text-base font-semibold tracking-wide sm:text-lg">
                    {siteConfig.SITE_NAME}
                  </span>
                  <span className="hidden truncate text-xs text-base-content/55 sm:block">
                    {siteConfig.SITE_SLOGAN}
                  </span>
                </span>
            </Link>
          </div>

          {hideHeaderNav ? null : (
            <nav className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal gap-1 px-1">
                <li>
                  <Link params={{ locale }} to="/$locale">
                    <AppIcon name="home" />
                    All Games
                  </Link>
                </li>
                <li>
                  <Link params={{ locale }} to="/$locale/about">
                    <AppIcon name="info" />
                    {t.about}
                  </Link>
                </li>
                <li>
                  <Link params={{ locale }} to="/$locale/contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          )}

          <div className="navbar-end gap-2">
            {headerActions}

            {canSwitchTheme ? (
              <details
                className="dropdown dropdown-end"
                onToggle={(event) => setIsThemeMenuOpen(event.currentTarget.open)}
                open={isThemeMenuOpen}
                ref={themeMenuRef}
              >
                <summary
                  className="btn btn-sm btn-ghost min-h-10 border border-base-300"
                  onClick={(event) => {
                    event.preventDefault()
                    setIsThemeMenuOpen((isOpen) => !isOpen)
                              }}
                >
                  <AppIcon name="palette" />
                  {t.theme}
                </summary>
                <ul className="menu dropdown-content z-50 mt-3 max-h-96 w-56 overflow-y-auto rounded-box border border-base-300 bg-base-100 p-2 shadow-xl">
                  {siteThemes.map((nextTheme) => (
                    <li key={nextTheme}>
                      <button
                        className={theme === nextTheme ? 'active' : ''}
                        onClick={() => handleThemeChange(nextTheme)}
                        type="button"
                      >
                        <span
                          className="inline-block h-3 w-3 rounded-full bg-primary"
                          data-theme={nextTheme}
                        />
                        <span className="capitalize">{nextTheme}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>
        </div>
      </header>

      {children}

      <SiteFooter locale={locale} />
    </main>
  )
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getI18n(locale).layout

  return (
    <footer className="border-t border-base-300 bg-base-100">
      <div google-side-rail-overlap="false" className="mx-auto max-w-7xl px-4 py-8 text-sm text-base-content/70 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-start">
          <section className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-lg bg-base-100">
                  <img
                    alt={siteConfig.SITE_NAME}
                    className="h-full w-full object-contain"
                    height={40}
                    src="/logo.png"
                    width={40}
                  />
              </span>
              <div>
                <p className="text-base font-semibold text-base-content">
                  {siteConfig.SITE_NAME}
                </p>
              </div>
            </div>
            <p className="mt-4 leading-6">Small browser puzzles for a short break.</p>
            <a
              className="mt-4 badge badge-sm badge-outline gap-2 p-3"
              href="https://ggemu.com"
              rel="noopener noreferrer"
              target="_blank"
            >
              <AppIcon className="h-3.5 w-3.5" name="flashlight" />
              Built with GGEMU
            </a>
          </section>

          <nav className="md:min-w-32">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-base-content/45">
              {t.explore}
            </p>
            <div className="flex flex-col items-start gap-2">
              <Link className="link-hover link inline-flex items-center gap-1.5" params={{ locale }} to="/$locale">
                <AppIcon className="h-3.5 w-3.5" name="home" />
                All Games
              </Link>
              <Link className="link-hover link" params={{ locale }} to="/$locale/about">
                {t.about}
              </Link>
              <Link className="link-hover link" params={{ locale }} to="/$locale/contact">
                Contact
              </Link>
            </div>
          </nav>

          <nav className="md:min-w-40">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-base-content/45">
              {t.legal}
            </p>
            <div className="flex flex-col items-start gap-2">
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/privacy-policy"
              >
                {t.privacyPolicy}
              </Link>
              <button className="link-hover link" onClick={openPrivacySettings}>
                Privacy settings
              </button>
              <Link
                className="link-hover link"
                params={{ locale }}
                to="/$locale/terms-of-service"
              >
                {t.termsOfService}
              </Link>
            </div>
          </nav>
        </div>

        <div className="mt-8 border-t border-base-300 pt-5">
          <p className="font-medium text-base-content">
            © 2026 {siteConfig.SITE_NAME}
          </p>
          <p className="mt-2 max-w-5xl leading-6 text-base-content/55">
            Games are embedded from GGEMU. Game rights belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  )
}
