import {
  GamesSection,
  SearchForm,
} from './shared'
import { RecentPlayedGamesSection } from './recent-played-games'
import type { HomeTemplateProps } from './types'

export function DefaultHomeTemplate(props: HomeTemplateProps) {
  const { lang } = props

  return (
    <>
      <RecentPlayedGamesSection lang={lang} />

      <section className="bg-base-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold leading-tight text-base-content sm:text-5xl">
              Play Browser Puzzle Games
            </h1>
            <p className="mt-3 text-base leading-7 text-base-content/70 sm:text-lg">
              Play free browser puzzles, from logic and tile matching to mazes and platformers.
              No download or account needed.
            </p>
          </div>

          <SearchForm {...props} mode="default" />
        </div>
      </section>

      <GamesSection
        {...props}
        gridClassName="grid gap-4 sm:grid-cols-3 lg:grid-cols-5"
        sectionClassName="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8"
        showHeader={false}
      />
      <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 text-base leading-7 text-base-content/70">
          <h2 className="text-xl font-semibold text-base-content">Which game should I try?</h2>
          <p>
            Pick Minesweeper for a logic puzzle you can solve at your own pace. Reveal squares
            and use the numbers to figure out where the mines are. A small board is a good place to start.
          </p>
          <p>
            Pick EBB if you want to explore rooms and solve puzzles as you go. Use a keyboard
            with WASD to move and Space to jump.
          </p>
          <p>
            Try Ultimate Sudoku for a number puzzle, or use the numbered outlines to complete an
            illustration in Sticker Book Puzzle.
          </p>
          <p>
            Read witness clues in the MURDOKU alpha, connect colors across the board in PIXELTRIS,
            or try a match in the Chess Traveler demo.
          </p>
        </div>
      </section>
    </>
  )
}
