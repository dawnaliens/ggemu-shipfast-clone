import type { PublicGame } from './ggemu'

export const productionHost = 'tinywebgame.com'
export const siteDescription =
  'Play free browser puzzle games, from Minesweeper and Sudoku to sticker puzzles and puzzle-platformers. No download needed.'

const game = (
  id: string,
  upstreamSlug: string,
  name: string,
  coverUrl: string,
  description: string,
  howToPlay: string,
  category: string,
): { id: string; embedUrl: string; metadata: PublicGame } => ({
  id,
  embedUrl: `https://ggemu.com/en/game/${upstreamSlug}?embed=1&theme=dark`,
  metadata: {
    url_slug: id,
    name,
    game_cover: coverUrl,
    description,
    how_to_play: howToPlay,
    categories: [category],
    languages: ['English'],
    platform: 'HTML5',
    platform_slug: 'html5',
    play_online: 1,
  },
})

export const launchCatalog = [
  game(
    'minesweeper',
    'minesweeper-html5-1990',
    'Minesweeper',
    'https://storage.ggemu.com/games/6a41c68b994a41a9f7355f75/game_cover.jpg',
    'Clear every safe square while leaving the mines untouched.',
    'Reveal a square to see how many mines touch it, including diagonals. Flag covered squares when the clues confirm a mine. On desktop, try right-clicking to flag. Start with the smallest board while learning.',
    'Logic puzzle',
  ),
  game(
    'ebb',
    'ebb-html5',
    'EBB',
    'https://storage.ggemu.com/games/6b0b987eaedb0e61b4bf223a/game_cover.jpeg',
    'Guide a small person made of water through rooms that combine movement and environmental puzzles.',
    'Use WASD to move and Space to jump. Press Space again in the air to double jump. The first level is The Sunken Conservatory. Look for the exit and try one interaction at a time.',
    'Puzzle-platformer',
  ),
  game(
    'ultimate-sudoku',
    'ultimate-sudoku-html5',
    'Ultimate Sudoku',
    'https://storage.ggemu.com/games/69d12c42984565e49ea7a6d1/game_cover.jpg',
    'Complete a classic 9×9 Sudoku grid by working out which numbers fit each row, column, and box.',
    'Choose a difficulty and select an empty square. Pick a number from 1 to 9. Use each number once in every row, column, and 3×3 box. Start with a row or box that is nearly complete.',
    'Logic puzzle',
  ),
  game(
    'sticker-book-puzzle',
    'sticker-book-puzzle-html5',
    'Sticker Book Puzzle',
    'https://storage.ggemu.com/games/69d6da34ad2d3fc837cea4c4/game_cover.jpg',
    'Fill a scene with colorful stickers by matching each sticker to its numbered outline.',
    'Pick a sticker from the tray and find the outline with the same number. Drag the sticker into place, then repeat to complete the illustration.',
    'Sticker puzzle',
  ),
]

export function findLaunchGame(id: string) {
  return launchCatalog.find((entry) => entry.id === id)
}

export function isIndexablePath(path: string) {
  return path === '/' || launchCatalog.some(({ id }) => path === `/games/${id}`)
}
