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
  players?: number,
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
    players,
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
  game(
    'murdoku',
    'murdoku-html5-2026',
    'MURDOKU',
    'https://storage.ggemu.com/games/6a476087b56a702d9d264783/game_cover.jpg',
    'Try the MURDOKU alpha, a murder mystery you solve by reading witness clues and placing suspects on a grid.',
    'Start with a clue that leaves only one possible square for a suspect. Mark placements as you work through the clues, then use those placements to rule out squares for the other suspects.',
    'Logic puzzle',
  ),
  game(
    'pixeltris',
    'pixeltris-html5-2026',
    'PIXELTRIS',
    'https://storage.ggemu.com/games/6a8eed178106d7ecbd514dfe/game_cover.jpg',
    'Arrange falling blocks that break into sand. Connect a single color across the board to clear it.',
    'Move and rotate each block before it lands. Watch where the sand settles, then try to connect a color from the left wall to the right wall. Keep some room at the top for the next piece.',
    'Falling-block puzzle',
  ),
  game(
    'chess-traveler',
    'chess-traveler-pips-journey-html5',
    'Chess Traveler: Pip’s Journey',
    'https://storage.ggemu.com/games/6ad476f9f934821514dc23cf/game_cover.jpg',
    'Play the Chess Traveler demo with Pip the pawn. Try chess puzzles, unusual house rules, and a match in Free Play.',
    'Choose Free Play from the demo menu to start a chess match. Select a piece and then its destination. Read the active house rules before you move, since they can change what happens after a capture.',
    'Chess puzzle',
  ),
  game(
    'mowing-mazes',
    'mowing-mazes-html5-2024',
    'Mowing Mazes',
    'https://storage.ggemu.com/games/6a12bf8dd101760466e09227/game_cover.jpg',
    'Drive a mower through garden mazes and cut every patch of grass. Each move carries you all the way to the next wall.',
    'The first load may take a moment. Use the arrow keys or drag with the mouse to move the mower. Plan where it will stop before choosing a direction, then work through the maze one patch at a time.',
    'Maze puzzle',
  ),
  game(
    'onet-master',
    'onet-master-html5',
    'Onet Master',
    'https://storage.ggemu.com/games/69e01ed7b3f31da225dda726/game_cover.jpg',
    'Match identical picture tiles and clear the board before the timer runs out.',
    'Select two tiles with the same picture. To remove them, the path between them must be clear and can bend at most twice. Start with an adjacent pair or look for a match along the edge of the board.',
    'Tile-matching puzzle',
  ),
  game(
    'duo-survival',
    'duo-survival-html5',
    'Duo Survival',
    'https://storage.ggemu.com/games/69d7a616ad2d3fc837ceaa96/game_cover.jpg',
    'Share a keyboard with a friend and guide two survivors through rooms with switches, doors, and lifts.',
    'Use A and D to move one survivor and the left and right arrow keys to move the other. Jump with W or Up and use S or Down for each survivor’s action. Keep one character on a switch while the other goes through the door.',
    'Puzzle-platformer',
    2,
  ),
  game(
    'kodingergoy',
    'kodingergoy-html5',
    'Kodingergoy',
    'https://storage.ggemu.com/games/69bc1506f8bfc155e8aec3ee/game_cover.jpg',
    'Help Biip get home by programming the little robot to move through each course and charge its spaceship.',
    'Drag direction tiles into the code strip, then press Play to run the sequence. Watch where Biip moves and reorder the tiles if the robot misses its goal.',
    'Coding puzzle',
  ),
  game(
    'find-star-14',
    'find-star-14-html5',
    'Find Star 14',
    'https://storage.ggemu.com/games/69bc1338f8bfc155e8aec3b6/game_cover.jpg',
    'Find hidden stars in Hoshisaga Monochromatic, a set of black-and-white puzzles by Nekogames.',
    'Use the mouse to interact with shapes in the scene. Try dragging a piece and releasing it, then watch how it moves. Look for the star as the shapes change.',
    'Hidden-object puzzle',
  ),
  game(
    'zooblocks',
    'zooblocks-html5',
    'ZooBlocks',
    'https://storage.ggemu.com/games/69b0a11ce1ef46df5c40b3bb/game_cover.jpg',
    'Place shapes from a three-piece tray to clear lines and pop groups of matching animals.',
    'Drag a shape onto empty squares. Fill a row or column to clear it, or connect at least three matching animals along their edges to make them pop.',
    'Block puzzle',
  ),
]

export function findLaunchGame(id: string) {
  return launchCatalog.find((entry) => entry.id === id)
}

export function isIndexablePath(path: string) {
  return path === '/' || launchCatalog.some(({ id }) => path === `/games/${id}`)
}
