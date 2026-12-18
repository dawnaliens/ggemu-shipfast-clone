import { Link } from '@tanstack/react-router'

import { gameTopicCategories, getGamesByTopicCategory } from '#/lib/launch-catalog'
import {
  GamesSection,
  SearchForm,
} from './shared'
import { RecentPlayedGamesSection } from './recent-played-games'
import type { HomeTemplateProps } from './types'

export function DefaultHomeTemplate(props: HomeTemplateProps) {
  const { lang, pagination } = props

  return (
    <>
      <section className="bg-base-100">
        <div google-side-rail-overlap="false" className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold leading-tight text-base-content sm:text-5xl">
              Play Free Browser Puzzle Games
            </h1>
            <p className="mt-3 text-base leading-7 text-base-content/70 sm:text-lg">
              Play {pagination.total} free browser puzzles and casual games, from logic and tile matching
              to mazes and platformers. No download or account needed.
            </p>
          </div>

          <SearchForm {...props} mode="default" />

          <nav aria-label="Game categories" className="pt-1">
            <h2 className="sr-only">Browse by Category</h2>
            <div className="flex flex-wrap gap-2">
              {gameTopicCategories.map((category) => (
                <Link
                  className="btn btn-outline btn-sm"
                  key={category.slug}
                  params={{ locale: lang, slug: category.slug }}
                  to="/$locale/category/$slug"
                >
                  {category.shortName}
                  <span className="badge badge-ghost badge-xs">
                    {getGamesByTopicCategory(category.slug).length}
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      <RecentPlayedGamesSection lang={lang} />

      <section google-side-rail-overlap="false" className="mx-auto w-full max-w-7xl px-4 pt-2 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-base-content">
          All Browser Games ({pagination.total})
        </h2>
      </section>

      <GamesSection
        {...props}
        gridClassName="grid gap-4 sm:grid-cols-3 lg:grid-cols-5"
        sectionClassName="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8"
        showHeader={false}
      />

      <section google-side-rail-overlap="false" className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 text-base leading-7 text-base-content/70">
          <h2 className="text-xl font-semibold text-base-content">Which game should I try?</h2>
          <p>
            Pick{' '}
            <Link className="link link-primary" params={{ gameId: 'minesweeper', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Minesweeper
            </Link>{' '}
            for a classic logic puzzle you can solve at your own pace, or try{' '}
            <Link className="link link-primary" params={{ gameId: 'ultimate-sudoku', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Ultimate Sudoku
            </Link>{' '}
            for a clean 9×9 number grid.
          </p>
          <p>
            Pick{' '}
            <Link className="link link-primary" params={{ gameId: 'ebb', locale: lang }} search={{}} to="/$locale/games/$gameId">
              EBB
            </Link>{' '}
            or{' '}
            <Link className="link link-primary" params={{ gameId: 'level-devil', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Level Devil
            </Link>{' '}
            if you want keyboard platformers, or test your physics intuition in{' '}
            <Link className="link link-primary" params={{ gameId: 'cut-the-rope-time-travel', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Cut the Rope: Time Travel
            </Link>{' '}
            and{' '}
            <Link className="link link-primary" params={{ gameId: 'happy-glass', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Happy Glass
            </Link>
            .
          </p>
          <p>
            For visual and board strategy games, complete scenes in{' '}
            <Link className="link link-primary" params={{ gameId: 'sticker-book-puzzle', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Sticker Book Puzzle
            </Link>
            , read witness clues in{' '}
            <Link className="link link-primary" params={{ gameId: 'murdoku', locale: lang }} search={{}} to="/$locale/games/$gameId">
              MURDOKU
            </Link>
            , stack falling sand in{' '}
            <Link className="link link-primary" params={{ gameId: 'pixeltris', locale: lang }} search={{}} to="/$locale/games/$gameId">
              PIXELTRIS
            </Link>
            , or play chess in{' '}
            <Link className="link link-primary" params={{ gameId: 'chess-traveler', locale: lang }} search={{}} to="/$locale/games/$gameId">
              Chess Traveler: Pip’s Journey
            </Link>{' '}
            and{' '}
            <Link className="link link-primary" params={{ gameId: 'kings-gambit', locale: lang }} search={{}} to="/$locale/games/$gameId">
              King’s Gambit
            </Link>
            .
          </p>
          <p>
            Every game in our catalog is hand-tested in modern desktop browsers with original
            getting-started guides and control notes. Learn more on our{' '}
            <Link className="link link-primary" params={{ locale: lang }} to="/$locale/about">
              About page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
