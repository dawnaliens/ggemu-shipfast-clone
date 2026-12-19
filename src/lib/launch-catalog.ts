import type { PublicGame } from './ggemu'

export const productionHost = 'tinywebgame.com'
export const catalogLastUpdated = '2026-12-19'
const pageUpdates = new Map([
  ['/category/arcade-and-reflex', '2026-12-19'],
  ['/games/clash-of-vikings', '2026-12-19'],
  ['/category/sports-and-racing', '2026-12-18'],
  ['/games/bfcm-2026-skate', '2026-12-18'],
])

export function catalogPageLastModified(path: string) {
  if (path === '/') return catalogLastUpdated
  // Existing entries shared this timestamp before per-page tracking began.
  return pageUpdates.get(path) ?? '2026-12-15'
}

export const siteDescription =
  'Play 53 free browser puzzle and casual games, from Minesweeper and Sudoku to sticker puzzles and platformers. Instant play with no download or signup.'

export const legalPublicPaths = ['/about', '/contact', '/privacy', '/terms'] as const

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
  game(
    'chess-battle',
    'chess-battle-html5',
    'Chess Battle',
    'https://storage.ggemu.com/games/6b10183e582feaacc7627908/game_cover.jpg',
    'Play Gomoku, Reversi, or Battleship against the computer or share a device with a friend.',
    'If the lobby opens in Chinese, use the globe icon to select English. Choose VS Computer, then select Gomoku. Click an empty intersection to place a stone and try to make a line of five before the computer does.',
    'Board strategy',
    2,
  ),
  game(
    'american-mahjong',
    'american-mahjong-html5',
    'American Mahjong',
    'https://storage.ggemu.com/games/6a2fe4f0b49eaf0ddec001c7/game_cover.jpg',
    'Practice American mahjong at a four-seat table with three computer opponents.',
    'Choose Play Bots and wait for the tiles to be dealt. In the first Charleston, select three tiles and click Pass to send them to the player on your right. Follow the on-screen prompts for the next pass.',
    'Tile strategy',
  ),
  game(
    'chaotic-spin',
    'chaotic-spin-html5-2021',
    'Chaotic Spin',
    'https://img.gamemonetize.com/zabtlt5bfw8oyj9png8l9zj45jr8udwl/512x384.jpg',
    'Keep a white ball moving around a circular track while collecting small white pieces and dodging obstacles.',
    'Press the play triangle to start. Click the game area to reverse the ball’s direction around the ring. Time each reversal to avoid incoming obstacles and collect another white piece.',
    'Timing puzzle',
  ),
  game(
    'sweet-world',
    'sweet-world-html5-2012',
    'Sweet World',
    'https://storage.ggemu.com/games/69d58f2297f5d82372a1d574/game_cover.jpg',
    'Swap candies to make matches and collect the sweets shown in each level’s goal.',
    'Press the play button, then check the goal before starting the level. Drag a candy onto a neighboring square to make a row or column of three matching candies. In Level 1, collect ten green candies within twenty moves.',
    'Match-3 puzzle',
  ),
  game(
    'choo-choo-world',
    'choo-choo-world-html5-2017',
    'Choo Choo World',
    'https://storage.ggemu.com/games/69c118420a512b57609fab7d/game_cover.jpg',
    'Build a wooden railway in a 3D landscape and send a toy train along your track.',
    'Choose Start Building and follow the guide to open the editor. Use the toolbar in the lower left to extend the starter route. Choose a length under the straight-track icon to add a piece, then press the orange play button on the right to run the train.',
    'Building game',
  ),
  game(
    'pool-battle',
    'pool-battle-html5',
    'Pool Battle',
    'https://storage.ggemu.com/games/6b10044a582feaacc7607b15/game_cover.jpg',
    'Play 8-ball, 9-ball, or snooker against the computer or share the table in local two-player mode.',
    'If the lobby opens in Chinese, select English from the globe menu. Choose VS Computer and 8-Ball for a solo match. Drag on the table to aim, then pull down and release the power control on the right to shoot.',
    'Cue sports',
    2,
  ),
  game(
    'tamaweb',
    'tamaweb-html5-2026',
    'Tamaweb',
    'https://storage.ggemu.com/games/6a53263fe22f7186d2f0af9f/game_cover.jpg',
    'Hatch a pixel-art pet and care for it using the menus on a virtual handheld toy.',
    'Name your egg and wait for it to hatch. Click the left button below the screen to open the menu, then choose the fork and knife icon. Select food, choose milk, and click Eat to feed your new pet.',
    'Virtual pet simulation',
  ),
  game(
    'sport-battle',
    'sport-battle-html5-2026',
    'Sport Battle',
    'https://storage.ggemu.com/games/6b108ec500db82a4dea62490/game_cover.jpg',
    'Play bowling, curling, or darts against the computer or share a device with another player.',
    'If the lobby opens in Chinese, use the globe icon to choose English. Select VS Computer, then Bowling. Hold the ball with the mouse, start behind the foul line, and flick it forward to roll it. Use the spin slider to adjust the curve.',
    'Sports',
    2,
  ),
  game(
    'watermelon-drop',
    'watermelon-drop-html5',
    'Watermelon Drop',
    'https://storage.ggemu.com/games/69d6c3a7ad2d3fc837cea44c/game_cover.jpg',
    'Drop produce into a cup and merge matching pieces into larger ones before the pile overflows.',
    'Move the mouse to line up the item over the cup, then press and release to drop it. Put two identical pieces close enough to touch and merge. Check the Next preview to decide where to leave room.',
    'Merge puzzle',
  ),
  game(
    'simon-says',
    'simon-says-html5',
    'Simon Says',
    'https://storage.ggemu.com/games/69bce09bf8bfc155e8aec597/game_cover.jpg',
    'Guide a character across suspended blocks by building a short list of commands that repeats until the character reaches the green goal or falls.',
    'Choose Begin Cycle. In the first puzzle, click Forward in Available Commands and then click Start to run the loop. Later levels limit how many commands you can use, so look for a short pattern that repeats along the route.',
    'Coding puzzle',
  ),
  game(
    'flowline',
    'flowline-an-endless-mountain-html5',
    'FLOWLINE',
    'https://storage.ggemu.com/games/6a7ec4a458dd8e9e28d0bbdc/game_cover.jpg',
    'Snowboard down an endless mountain and build flow by linking smooth turns.',
    'Click Drop In to start. Hold A or D, or use the left and right arrow keys, to lean into a carve. Hold S or Down to tuck for more speed and grip. Watch the speed and descent counters as you ride.',
    'Snowboarding',
  ),
  game(
    'firewood-splitting-simulator',
    'firewood-splitting-simulator-html5-2026',
    'Firewood Splitting Simulator',
    'https://storage.ggemu.com/games/6a3d9736994a41a9f72354b6/game_cover.jpg',
    'Turn a log on a stump and split it with an axe in a 3D woodland scene.',
    'Drag sideways across the scene to change your angle around the log. Click the log to swing the axe. Watch where the cut opens and rotate the view before making another split.',
    'Simulation',
  ),
  game(
    'her-trees-first-puzzle',
    'her-trees-first-puzzle-html5-2018',
    'HER TREES: First Puzzle',
    'https://storage.ggemu.com/games/69de7ffc003850f11320017b/game_cover.jpg',
    'Move hand-drawn objects to uncover hidden marks and solve a series of black-and-white puzzles by stone.',
    'Follow the hand illustration and drag the large leaf down to expose the marks underneath. Compare those marks with the letters beside the tree, then click the letters to enter your answer.',
    'Point-and-click puzzle',
  ),
  game(
    'cat-survivors',
    'cat-survivors-html5-2025',
    'Cat Survivors',
    'https://storage.ggemu.com/games/69c6c44d70bb2337546dc077/game_cover.jpg',
    'Guide a black cat through the field, collect green bubbles, and level up to survive.',
    'Click Tap to Start and move with WASD. Walk over green bubbles to fill the level bar at the top. The opening tutorial asks you to collect five bubbles. Keep moving to pick up more bubbles and stay clear of enemies.',
    'Survival arcade',
  ),
  game(
    'doodle-god',
    'doodle-god-html5-2010',
    'Doodle God',
    'https://storage.ggemu.com/games/69d10a3f984565e49ea7a468/game_cover.jpg',
    'Combine basic elements to discover new ones in JoyBits’ alchemy puzzle.',
    'Choose Play, then Main Game and Beginning. Open an element group on each page of the book, then click one element card on each side to try a reaction. A successful reaction reveals a new card you can use in later combinations.',
    'Combination puzzle',
  ),
  game(
    'micro-waver',
    'micro-waver-html5',
    'Micro Waver',
    'https://storage.ggemu.com/games/69c12ed80a512b57609fac67/game_cover.jpg',
    'Time your jumps through a neon obstacle course inside the display of a 3D microwave.',
    'Click Insert Coin, then choose New Game. Enter a nickname and follow the jump prompt to start. Click and hold to jump as the course scrolls toward you. Watch the hearts inside the screen and the countdown on the microwave.',
    'Arcade runner',
  ),
  game(
    'cyber-snake',
    'cyber-snake-html5',
    'Cyber Snake',
    'https://storage.ggemu.com/games/69c12e7f0a512b57609fac47/game_cover.jpg',
    'Steer a neon snake through a small arena with obstacles and microphone pickups.',
    'Click Start, then use W, A, S, and D to steer up, left, down, and right. Turn early to avoid the arena walls and the striped blocks. Leave enough space to turn again when you head for a pickup.',
    'Snake arcade',
  ),
  game(
    'find-star-15',
    'find-star-15-html5',
    'Find Star 15',
    'https://storage.ggemu.com/games/69bc13cbf8bfc155e8aec3d3/game_cover.jpg',
    'Open the numbered doors in Nekogames’ Hoshisaga Advent Calendar and uncover hidden stars.',
    'Click the star on the title screen, then choose an unlocked door on the calendar. Each scene hides a star. Try clicking objects or dragging edges that look movable. In door 5, try peeling the red paper from a corner.',
    'Hidden-object puzzle',
  ),
  game(
    'happy-glass',
    'happy-glass-html5-2018',
    'Happy Glass',
    'https://storage.ggemu.com/games/69d731b33388c5955b0b78bd/game_cover.jpg',
    'Draw lines that guide falling water into glasses in this physics puzzle.',
    'Drag the mouse to draw a line, then release to let the water flow. In Level 1, follow the dashed guide to lay a line across the two supports and split the stream between both glasses. Watch the ink meter at the top as you draw.',
    'Physics puzzle',
  ),
  game(
    'foosball-2018',
    'foosball-2018-html5',
    'Foosball 2018',
    'https://storage.ggemu.com/games/6999b0f6918c0efd7fd062c7/game_cover.jpg',
    'Pick a national team and play a three-minute match on a 3D foosball table.',
    'Choose a team, wait for an opponent to be selected, and choose a side. Move the mouse up and down to slide your rods. Left-click to kick forward and right-click to kick backward. Line up a player with the ball before you kick.',
    'Table soccer',
  ),
  game(
    'kartboard',
    'kartboard-html5-2026',
    'Kartboard',
    'https://storage.ggemu.com/games/6afc4526ffd53b8047e40deb/game_cover.jpg',
    'Race through cardboard dioramas with traps, portals, and a built-in track editor.',
    'Choose Race, then 1 Player and Single Race. Pick a track, difficulty, and kart. Drive with WASD or the arrow keys. Try Desk GP first and watch where each portal sends you before using it in a close race.',
    'Kart racing',
    2,
  ),
  game(
    'doodle-shooter',
    'doodle-shooter-html5-2020',
    'Doodle Shooter',
    'https://storage.ggemu.com/games/6aa29bcb64657789b9a9987b/game_cover.jpg',
    'Guide a sketchbook spaceship through waves of enemies in a vertical scrolling arcade game.',
    'Move the ship with the mouse as it fires automatically. Pick up weapon upgrades when you have a clear route. Stay near the bottom of the play area when enemy fire gets crowded so you have time to spot gaps.',
    'Arcade shooter',
  ),
  game(
    'smash-badminton',
    'smash-badminton-html5-2018',
    'Smash Badminton',
    'https://storage.ggemu.com/games/6a12b8e0d101760466e0709d/game_cover.jpg',
    'Play singles badminton and place returns into open space on the other side of the net.',
    'Use WASD or the arrow keys on a keyboard, or swipe to hit on a touch screen. Move toward the shuttle early so you have room for your return. Aim away from your opponent when they move up to the net.',
    'Badminton',
  ),
  game(
    'ride-tales',
    'ride-tales-html5-2026',
    'Ride Tales',
    'https://storage.ggemu.com/games/6adde476efdb9d2d201886b6/game_cover.jpg',
    'Explore an open driving area or take on races, missions, and driving challenges.',
    'Choose One Player. Start with Free Ride to learn how your vehicle steers and brakes, or pick a race or challenge from the menu. Follow the on-screen controls for the vehicle you choose.',
    'Driving game',
  ),
  game(
    'kings-gambit',
    'kings-gambit-medieval-3d-chess-html5-2021',
    'King’s Gambit: Medieval 3D Chess',
    'https://storage.ggemu.com/games/6a7172780b4346a8d755ac8a/game_cover.jpg',
    'Play a standard game of chess with animated pieces on a medieval 3D board.',
    'Play against the computer or share the board with a friend. Select a piece to see its legal moves, then select a destination square. Develop your knights and bishops early so they can help control the center.',
    'Chess',
    2,
  ),
  game(
    'decor-life',
    'decor-life-home-design-game-html5',
    'Decor Life: Home Design Game',
    'https://storage.ggemu.com/games/69ddc5dd007d3c81c196d91b/game_cover.jpg',
    'Sort, unpack, and arrange furniture and everyday objects as you redecorate rooms.',
    'Sort the old room’s belongings into boxes, then choose a look for the room. Open the new boxes and drag furniture and decorations into place. Move the larger pieces first to make space for smaller items.',
    'Room decoration',
  ),
  game(
    'cut-the-rope-time-travel',
    'cut-the-rope-time-travel-html5-2013',
    'Cut the Rope: Time Travel',
    'https://storage.ggemu.com/games/6a11d36cd101760466de82bb/game_cover.jpg',
    'Solve physics puzzles to feed candy to Om Nom and his ancestors in different eras.',
    'Drag across a rope to cut it. Watch how the candy swings before cutting the next rope, and plan a route to both characters. Try to collect the stars along the way.',
    'Physics puzzle',
  ),
  game(
    'level-devil',
    'level-devil-html5-2015',
    'Level Devil',
    'https://storage.ggemu.com/games/6999afc5918c0efd7fd062bd/game_cover.jpg',
    'Reach the exit in short platforming levels where floors and hazards can change as you approach.',
    'Move with A and D or the left and right arrow keys. Jump with W, Up, or Space. If a floor opens or a spike moves, remember what triggered it and change your timing on the next attempt.',
    'Precision platformer',
  ),
  game(
    'catrobot-idle-td-battle-cat',
    'catrobot-idle-td-battle-cat-html5-2022',
    'CatRobot Idle TD Battle Cat',
    'https://img.gamemonetize.com/5n507tqq2ohi9fa4mceehcjo35iv5miv/512x384.jpg',
    'Defend a tower with warrior cats and upgrade your defenses between waves.',
    'Aim with the mouse and left-click to fire arrows. Stop enemies before they reach the tower. Spend your rewards on upgrades that help you deal with the enemies that came closest.',
    'Tower defense',
  ),
  game(
    'clash-of-vikings',
    'clash-of-vikings-html5-2016',
    'Clash of Vikings',
    'https://storage.ggemu.com/games/6a53dffa93023d4670695e41/game_cover.jpg',
    'Play a real-time tower defense card game across two bridges. Send Vikings toward the red towers and keep enough energy to defend your own.',
    'Select Battle and choose Yes for the tutorial. Click the speech bubbles until the game asks you to deploy troops. Drag a card from the bottom row onto your side of the river and release it near a bridge. Your troop will move forward on its own.',
    'Lane strategy',
    1,
  ),
  game(
    'battle-nint3d',
    'battle-nint3d-html5-2026',
    'Battle Nint3D',
    'https://storage.ggemu.com/games/6ae427b007d1e985a6d91cfe/game_cover.jpg',
    'Build a deck of fighters and deploy them across two lanes to defend your towers and take the crown.',
    'Choose a fighter card and deploy it into a lane. Watch which lane your opponent is pushing before using another card. Keep a fighter in reserve so you can respond when the other lane comes under pressure.',
    'Lane strategy',
  ),
  game(
    'colorturntable',
    'colorturntable-html5-2021',
    'ColorTurntable',
    'https://img.gamemonetize.com/9f2npv6tegdd3jl8w1fwu76hks9o1cwb/512x384.jpg',
    'Rotate a color wheel to match incoming pieces in a quick reflex puzzle.',
    'Click to rotate the wheel. Watch the color of the approaching piece and line it up with the matching section before it reaches the wheel. Check the next color as soon as each piece lands.',
    'Color-matching puzzle',
  ),
  game(
    'sephora-pinball',
    'sephora-pinball-html5',
    'SEPHORA Pinball',
    'https://storage.ggemu.com/games/69c1313b0a512b57609facb9/game_cover.jpg',
    'Play a cosmetics-themed pinball table and score by sending the ball into bumpers and targets.',
    'Launch the ball, then use the left and right flippers to keep it in play. Wait until the ball is close to a flipper before hitting it. Try to send it back toward the upper part of the table to reach more targets.',
    'Pinball',
  ),
  game(
    'market-sort',
    'market-sort-html5',
    'Market Sort',
    'https://storage.ggemu.com/games/69d78e67ad2d3fc837ceaa40/game_cover.jpg',
    'Sort mixed groceries so each shelf holds just one kind of item.',
    'Select an item, then select the shelf where you want to put it. Group matching goods on the same shelf and leave an empty spot for moves that free up other items. Use the undo button if you run out of room.',
    'Sorting puzzle',
  ),
  game(
    'i-spy',
    'i-spy-html5-2012',
    'I-SPY',
    'https://storage.ggemu.com/games/6999b249918c0efd7fd062d1/game_cover.jpg',
    'Find hidden objects and animals in busy scenes inspired by New Zealand.',
    'Pick a scene and look for the objects the game asks you to find. Click or tap a match to mark it. Try Freeplay to explore at your own pace, or choose Challenge to race the clock.',
    'Hidden-object puzzle',
  ),
  game(
    'roadster-rush',
    'roadster-rush-html5-2020',
    'Roadster Rush',
    'https://storage.ggemu.com/games/6ad2ac95edf7ef5ea83eb873/game_cover.jpg',
    'Weave through highway traffic and collect coins in an arcade driving game.',
    'Steer left and right to change lanes. Look past the car directly ahead so you can spot the next open lane early. Pick up coins along a clear route and keep driving as long as you can without crashing.',
    'Arcade driving',
  ),
  game(
    'snapstyle-dress-up',
    'snapstyle-dress-up-html5',
    'SnapStyle Dress Up',
    'https://storage.ggemu.com/games/69d71dee3388c5955b0b50ad/game_cover.jpg',
    'Mix clothes, shoes, and accessories in SnapStyle Dress Up. Build a look around one favorite piece and try a second outfit with it.',
    'Choose a character and open a wardrobe category. Select a top and a skirt or trousers, or try a dress. Pick shoes and accessories to finish the outfit. Revisit a category to swap an item and see how it changes the look.',
    'Dress-up game',
  ),
  game(
    'ouigo-pinball',
    'ouigo-pinball-html5',
    'OUIGO Pinball',
    'https://storage.ggemu.com/games/69c119e30a512b57609fab9b/game_cover.jpg',
    'Send the ball up railway ramps and bounce it off bumpers on the colorful, train-themed OUIGO Pinball table.',
    'Launch the ball and follow it back down the table. Tap the flipper on the side where the ball lands to send it back up. Aim for the ramps and targets, and keep the ball out of the gap between the flippers.',
    'Pinball',
  ),
  game(
    'bfcm-2026-skate',
    'bfcm-2026-skate-html5-2026',
    'BFCM 2026 Skate',
    'https://storage.ggemu.com/games/6b105ce195749892dafb9de5/game_cover.webp',
    'Explore a 3D skate park on inline skates. Roll down the waterfront ramps, practice jumps, and find a smooth route around the giant globe.',
    'Select Play Now, then Start when prompted. Wait for the skater to appear on the starting platform. Press the up arrow to roll forward, steer with the left and right arrows, and tap Space to jump. Try the wide slope straight ahead first.',
    'Sports',
    1,
  ),
  game(
    'snooker-ai',
    'snooker-ai-html5',
    'Snooker AI',
    'https://storage.ggemu.com/games/6999b160918c0efd7fd062cc/game_cover.jpg',
    'Play snooker against a computer opponent. Plan a run of reds and colors, then use the shot replay to check where the cue ball went.',
    'Choose an AI level. Aim the white cue ball at a red, set the power, and take your shot. After potting a red, play a color. Alternate until the reds are gone, then clear the colors in order from yellow to black.',
    'Cue sports',
  ),
]

export type GameTopicCategory = {
  slug: string
  name: string
  shortName: string
  metaTitle: string
  metaDescription: string
  intro: string
  guideParagraph: string
}

export const gameTopicCategories: ReadonlyArray<GameTopicCategory> = [
  {
    slug: 'logic-puzzles',
    name: 'Logic & Number Puzzles',
    shortName: 'Logic & Number',
    metaTitle: 'Free Logic & Number Browser Puzzles | Tiny Web Game',
    metaDescription:
      'Play 8 free logic, Sudoku, coding, and deduction puzzle games in your browser. Hand-tested HTML5 games with no download or signup.',
    intro:
      'Deduction grids, classic Sudoku, coding loops, and element-combining puzzles built for thoughtful play at your own pace.',
    guideParagraph:
      'Logic and number puzzles reward careful observation over reflexes. Whether you want a classic 9×9 grid in Ultimate Sudoku, witness deduction in MURDOKU, visual command sequencing in Kodingergoy and Simon Says, or shelf-sorting logic in Market Sort, every title in this collection launches directly in your browser without downloads. Most games here work smoothly with a mouse or trackpad, and you can pause and think between moves.',
  },
  {
    slug: 'board-and-tile',
    name: 'Board & Tile Strategy Games',
    shortName: 'Board & Tile',
    metaTitle: 'Free Board & Tile Browser Games | Tiny Web Game',
    metaDescription:
      'Play 9 free chess, mahjong, match-3, sand-block, and tile-matching games online. Instant HTML5 browser play with no download.',
    intro:
      'Classic tabletop strategy meets relaxing tile matching — from 3D chess and American mahjong to falling-sand blocks and fruit merges.',
    guideParagraph:
      'Board and tile games combine clear rules with high replay value. Try traditional strategy against computer opponents in King’s Gambit, Chess Battle, and American Mahjong, explore playful house rules in Chess Traveler, or unwind with spatial matching in PIXELTRIS, Onet Master, ZooBlocks, Sweet World, and Watermelon Drop. All titles run directly in a desktop browser so you can finish a quick match during a short break.',
  },
  {
    slug: 'hidden-and-creative',
    name: 'Hidden Object & Creative Games',
    shortName: 'Hidden & Creative',
    metaTitle: 'Free Hidden Object & Creative Games | Tiny Web Game',
    metaDescription:
      'Play 9 free hidden-object, point-and-click, dress-up, sticker, room design, and virtual pet games in your browser with no download required.',
    intro:
      'Search monochrome scenes for hidden stars, decorate cozy rooms, build wooden train tracks, or care for a pixel-art virtual pet.',
    guideParagraph:
      'If you prefer curiosity and creativity over timers, this collection brings together point-and-click mysteries and relaxing sandbox games. Uncover clever visual secrets in Find Star 14, Find Star 15, HER TREES: First Puzzle, and I-SPY, or slow down with Sticker Book Puzzle, Decor Life, Choo Choo World, and Tamaweb. Try matching shoes to your favorite outfit in SnapStyle Dress Up.',
  },
  {
    slug: 'physics-and-platformers',
    name: 'Physics & Platformer Puzzles',
    shortName: 'Physics & Platformers',
    metaTitle: 'Free Physics & Platformer Games | Tiny Web Game',
    metaDescription:
      'Play 6 free browser physics puzzles and puzzle-platformers including EBB, Level Devil, Happy Glass, and Cut the Rope. No download needed.',
    intro:
      'Combine movement, gravity, and clever timing to solve room puzzles, guide flowing water, and survive deceptive platforming traps.',
    guideParagraph:
      'Physics and platformer puzzles blend spatial reasoning with hands-on execution. Draw lines to guide water in Happy Glass, time rope cuts in Cut the Rope: Time Travel, slide through garden routes in Mowing Mazes, or grab a keyboard for atmospheric exploration in EBB, co-op switches in Duo Survival, and razor-sharp trap platforming in Level Devil. Check each game’s control notes for keyboard versus mouse play.',
  },
  {
    slug: 'arcade-and-reflex',
    name: 'Arcade & Reflex Games',
    shortName: 'Arcade & Reflex',
    metaTitle: 'Free Arcade & Reflex Browser Games | Tiny Web Game',
    metaDescription:
      'Play 10 free HTML5 arcade, pinball, tower defense, survival, and reflex games online in your browser. Instant play with no download.',
    intro:
      'Fast sessions built around crisp timing, dodging, tower upgrades, and chasing a higher score in minutes.',
    guideParagraph:
      'Test one-button timing in Chaotic Spin and Micro Waver, steer through hazards in Cyber Snake and Doodle Shooter, or defend against waves in Cat Survivors, CatRobot Idle TD, and Battle Nint3D. In Clash of Vikings, drag troop cards into two lanes and defend the bridges. For a change of pace, try hitting the bumpers in SEPHORA Pinball or sending a ball up the railway ramps in OUIGO Pinball.',
  },
  {
    slug: 'sports-and-racing',
    name: 'Sports, Driving & Simulation',
    shortName: 'Sports & Racing',
    metaTitle: 'Free Sports & Racing Browser Games | Tiny Web Game',
    metaDescription:
      'Play 11 free browser sports, skating, snooker, kart racing, snowboarding, and 3D simulation games online with no download required.',
    intro:
      'Cue sports, badminton, table soccer, downhill snowboarding, kart racing, and relaxing 3D simulations playable right in your browser.',
    guideParagraph:
      'Challenge computer opponents or a friend on the same device across Pool Battle, Sport Battle, Foosball 2018, and Smash Badminton. Practice cue ball placement against the computer in Snooker AI. Explore the waterfront skate park in BFCM 2026 Skate. Prefer speed and flow? Carve down endless slopes in FLOWLINE, race cardboard tracks in Kartboard, weave through highway traffic in Roadster Rush, roam open roads in Ride Tales, or unwind splitting logs in Firewood Splitting Simulator.',
  },
] as const

const categoryGroups: Record<string, string> = {
  'Logic puzzle': 'logic-puzzles',
  'Coding puzzle': 'logic-puzzles',
  'Sorting puzzle': 'logic-puzzles',
  'Combination puzzle': 'logic-puzzles',
  'Color-matching puzzle': 'logic-puzzles',
  'Chess': 'board-and-tile',
  'Chess puzzle': 'board-and-tile',
  'Board strategy': 'board-and-tile',
  'Tile strategy': 'board-and-tile',
  'Tile-matching puzzle': 'board-and-tile',
  'Match-3 puzzle': 'board-and-tile',
  'Block puzzle': 'board-and-tile',
  'Falling-block puzzle': 'board-and-tile',
  'Merge puzzle': 'board-and-tile',
  'Hidden-object puzzle': 'hidden-and-creative',
  'Point-and-click puzzle': 'hidden-and-creative',
  'Sticker puzzle': 'hidden-and-creative',
  'Room decoration': 'hidden-and-creative',
  'Dress-up game': 'hidden-and-creative',
  'Building game': 'hidden-and-creative',
  'Virtual pet simulation': 'hidden-and-creative',
  'Puzzle-platformer': 'physics-and-platformers',
  'Precision platformer': 'physics-and-platformers',
  'Physics puzzle': 'physics-and-platformers',
  'Maze puzzle': 'physics-and-platformers',
  'Timing puzzle': 'arcade-and-reflex',
  'Arcade runner': 'arcade-and-reflex',
  'Arcade shooter': 'arcade-and-reflex',
  'Snake arcade': 'arcade-and-reflex',
  'Survival arcade': 'arcade-and-reflex',
  'Pinball': 'arcade-and-reflex',
  'Tower defense': 'arcade-and-reflex',
  'Lane strategy': 'arcade-and-reflex',
  'Sports': 'sports-and-racing',
  'Cue sports': 'sports-and-racing',
  'Table soccer': 'sports-and-racing',
  'Badminton': 'sports-and-racing',
  'Snowboarding': 'sports-and-racing',
  'Kart racing': 'sports-and-racing',
  'Driving game': 'sports-and-racing',
  'Arcade driving': 'sports-and-racing',
  'Simulation': 'sports-and-racing',
}

export function getGameTopicGroup(category?: string) {
  return (category && categoryGroups[category]) || 'logic-puzzles'
}

export function findTopicCategory(slug: string) {
  return gameTopicCategories.find((item) => item.slug === slug)
}

export function getTopicCategoryForGame(game: PublicGame) {
  const slug = getGameTopicGroup(game.categories?.[0])
  return findTopicCategory(slug) ?? gameTopicCategories[0]
}

export function getGamesByTopicCategory(slug: string): Array<PublicGame> {
  return launchCatalog
    .filter(({ metadata }) => getGameTopicGroup(metadata.categories?.[0]) === slug)
    .map(({ metadata }) => metadata)
}

export function findLaunchGame(id: string) {
  return launchCatalog.find((entry) => entry.id === id)
}

/**
 * Selects related games deterministically from the same topic group first using
 * cyclic neighbors so every game receives balanced inbound links without orphans.
 */
export function getRelatedLaunchGames(currentId: string, limit = 6): Array<PublicGame> {
  const currentIndex = launchCatalog.findIndex(({ id }) => id === currentId)
  if (currentIndex === -1) {
    return launchCatalog.slice(0, limit).map(({ metadata }) => metadata)
  }

  const currentGroup = getGameTopicGroup(launchCatalog[currentIndex].metadata.categories?.[0])
  const sameGroupIndices: Array<number> = []
  launchCatalog.forEach((entry, index) => {
    if (getGameTopicGroup(entry.metadata.categories?.[0]) === currentGroup) {
      sameGroupIndices.push(index)
    }
  })

  const selected: Array<PublicGame> = []
  const seen = new Set<string>([currentId])
  const groupPos = sameGroupIndices.indexOf(currentIndex)

  for (let step = 1; step < sameGroupIndices.length && selected.length < limit; step += 1) {
    const candidate = launchCatalog[sameGroupIndices[(groupPos + step) % sameGroupIndices.length]]
    if (!seen.has(candidate.id)) {
      seen.add(candidate.id)
      selected.push(candidate.metadata)
    }
  }

  for (let step = 1; step < launchCatalog.length && selected.length < limit; step += 1) {
    const candidate = launchCatalog[(currentIndex + step) % launchCatalog.length]
    if (!seen.has(candidate.id)) {
      seen.add(candidate.id)
      selected.push(candidate.metadata)
    }
  }

  return selected
}

export function isIndexablePath(path: string) {
  return (
    path === '/' ||
    (legalPublicPaths as ReadonlyArray<string>).includes(path) ||
    gameTopicCategories.some(({ slug }) => path === `/category/${slug}`) ||
    launchCatalog.some(({ id }) => path === `/games/${id}`)
  )
}
