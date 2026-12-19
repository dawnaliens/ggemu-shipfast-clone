export type GameGuide = {
  overview: string
  tips: ReadonlyArray<string>
  bestFor: string
}

/**
 * Hand-written gameplay guides and practical tips for every title in launchCatalog.
 * Kept separate from launch-catalog.ts so metadata and long-form editorial copy stay modular.
 */
export const gameGuides: Record<string, GameGuide> = {
  minesweeper: {
    overview:
      'Minesweeper turns a blank grid into a pure deduction exercise where every revealed number tells you exactly how many hidden mines touch its eight surrounding squares. A large opening gives you a frontier of clues to compare. Some positions still require a guess, so check the whole frontier before taking a chance.',
    tips: [
      'On a straight edge with just three aligned unknowns and no adjacent flags, a 1-2-1 puts mines at both ends and leaves the middle safe.',
      'Flagging confirmed mines helps you count remaining neighbors quickly, especially around 3s and 4s near board corners.',
      'When an area looks stuck, scan the opposite edge of the open frontier before guessing—another number often resolves the shared mine count.',
    ],
    bestFor:
      'Players who enjoy quiet logic deduction in 2-to-5-minute sessions using a mouse or trackpad.',
  },
  ebb: {
    overview:
      'EBB pairs crisp keyboard platforming with compact, room-based environmental puzzles. Playing as a small figure made of water, you explore interconnected chambers such as The Sunken Conservatory, testing how jumps, switches, and terrain interact before plotting a clean route to the exit.',
    tips: [
      'Save your mid-air double jump until the peak of your first arc so you gain maximum height and horizontal reach.',
      'Pause for a few seconds upon entering a new room to map the exit door and interactive objects before moving.',
      'Change one variable at a time when a switch behaves unexpectedly so you can clearly see which barrier responds.',
    ],
    bestFor:
      'Desktop and laptop players with a keyboard who enjoy thoughtful puzzle-platformers without harsh timers.',
  },
  'ultimate-sudoku': {
    overview:
      'Ultimate Sudoku delivers the timeless 9×9 number grid directly in the browser with multiple difficulty settings. Every row, column, and 3×3 subgrid must contain digits 1 through 9 without repeats, offering a calm mental reset that scales from beginner warmups to multi-step elimination boards.',
    tips: [
      'Cross-hatch the same digit across three horizontal or vertical 3×3 boxes to spot forced placements rapidly.',
      'Focus first on rows, columns, or boxes that already hold six or more filled squares to unlock easy singles.',
      'When stuck on harder grids, check where a missing digit can only appear in one row inside a box—that eliminates it from the rest of that row.',
    ],
    bestFor:
      'Number puzzle fans looking for a clean, distraction-free Sudoku session on either desktop or mobile.',
  },
  'sticker-book-puzzle': {
    overview:
      'Sticker Book Puzzle blends color-by-number calm with illustrated scenes. Each blank canvas outlines dozens of numbered shapes that gradually transform into lively artwork as you locate matching stickers in the tray and drop them into place. With no countdown clock or penalty for misplacing a piece, you can complete an illustration at a relaxed pace.',
    tips: [
      'Work through stickers in small numerical ranges or by color family so your eyes scan fewer outlines per move.',
      'Start with the largest background shapes first—they anchor the scene and make smaller foreground numbers easier to locate.',
      'If a small numbered outline blends into the canvas, zoom or scan along the edges of already placed neighboring stickers.',
    ],
    bestFor:
      'Casual players wanting a zero-stress visual puzzle that works comfortably with either a mouse or touch screen.',
  },
  murdoku: {
    overview:
      'MURDOKU combines the grid logic of Sudoku with classic murder-mystery deduction. Instead of numbers, each witness statement narrows down which room and square each suspect occupied, letting you eliminate impossible cells until only one timeline fits every clue.',
    tips: [
      'Always lock in absolute clues first—statements naming a specific room or corner immediately shrink the board.',
      'Mark ruled-out squares consistently so relational clues like "next to" or "same row" stand out visually.',
      'Re-read earlier witness clues after every confirmed placement, because a single solved suspect often unlocks two more.',
    ],
    bestFor:
      'Fans of logic grid puzzles and detective riddles who enjoy methodical mouse-based deduction.',
  },
  pixeltris: {
    overview:
      'PIXELTRIS reimagines falling-block puzzles by turning every landed piece into granular, colored sand. Rather than filling horizontal rows, your objective is to connect a continuous bridge of a single color from the left wall all the way to the right wall so the entire connected mass dissolves.',
    tips: [
      'Keep one dominant color growing steadily across the middle of the board instead of scattering isolated pockets.',
      'Remember that sand slides diagonally down slopes—drop pieces slightly uphill from where you want the grains to settle.',
      'Preserve breathing room near the top center so a sudden color streak does not trap your spawn zone.',
    ],
    bestFor:
      'Tetris and physics-sandbox fans looking for a fresh keyboard block puzzle with satisfying chain clears.',
  },
  'chess-traveler': {
    overview:
      'Chess Traveler: Pip’s Journey puts a playful spin on classic chess by mixing standard matches with clever house rules and themed puzzles starring Pip the pawn. The playable demo lets you jump into Free Play or test unusual twists that change how captures and positioning play out.',
    tips: [
      'Check the active house rules before making your opening move, because capture side effects can turn a normal trade into a blunder.',
      'Control the center squares early with pawns and knights so your pieces stay flexible regardless of special board modifiers.',
      'Use Free Play to get comfortable with the board highlights and piece selection rhythm before tackling stricter puzzles.',
    ],
    bestFor:
      'Casual chess players who want familiar mechanics refreshed with lighthearted rules and quick browser sessions.',
  },
  'mowing-mazes': {
    overview:
      'Mowing Mazes is an ice-sliding style garden puzzle where every directional move sends your lawnmower rolling until it hits a hedge, fence, or obstacle. Clearing every single patch of grass requires thinking two or three stops ahead so you do not strand an unreachable corner.',
    tips: [
      'Look at dead-end patches first and work backward to figure out which obstacle lets you bounce into them.',
      'Remember that you can only change direction after stopping against a solid wall—open lawns will carry you all the way across.',
      'If a layout feels impossible, restart early and try reversing your opening clockwise or counterclockwise loop.',
    ],
    bestFor:
      'Route-planning puzzle fans who enjoy crisp one-screen challenges using arrow keys or mouse drags.',
  },
  'onet-master': {
    overview:
      'Onet Master is a brisk tile-matching puzzle inspired by classic Mahjong Connect. Your goal is to clear pairs of identical picture tiles before the countdown runs out, using paths that travel through empty space with no more than two 90-degree turns.',
    tips: [
      'Clear adjacent pairs and outer-edge matches immediately to open wide corridors around the perimeter of the board.',
      'Scan by tile icon rather than random spots so your brain quickly spots matching pairs across newly opened lanes.',
      'Avoid leaving isolated single pairs buried inside dense corners late in the timer when connecting paths are tighter.',
    ],
    bestFor:
      'Visual matching fans looking for fast, mouse-friendly 3-minute brain warmups.',
  },
  'duo-survival': {
    overview:
      'Duo Survival is a cooperative puzzle-platformer designed around two characters who rely on each other to escape locked rooms. With one player on WASD and the other on the arrow keys, every stage turns switches, weighted doors, and lifts into shared timing puzzles.',
    tips: [
      'Decide which character handles heavy switches and which one scouts ahead before starting a tricky lift sequence.',
      'Hold a floor switch until your partner has completely cleared the doorway—releasing a split second early can block progress.',
      'Even playing solo, controlling both characters one at a time works well for slow puzzle rooms and teaches the level layout.',
    ],
    bestFor:
      'Two friends sharing a desktop keyboard, or solo players who enjoy two-character switch puzzles.',
  },
  kodingergoy: {
    overview:
      'Kodingergoy introduces visual programming through an approachable puzzle format where you guide a tiny robot named Biip back to its spaceship. Instead of direct movement keys, you arrange directional instruction tiles into a sequence and test whether your program navigates the course cleanly.',
    tips: [
      'Break longer paths into smaller visual checkpoints and trace Biip’s facing direction step by step before pressing Play.',
      'Watch exactly which tile fails during a test run—most fixes only require swapping or inserting a single turn command.',
      'Look for repeating corner patterns so you keep your instruction strip tidy as levels grow more compact.',
    ],
    bestFor:
      'Students, curious beginners, and logic-puzzle fans who enjoy mouse-driven coding challenges.',
  },
  'find-star-14': {
    overview:
      'Find Star 14 brings Nekogames’ beloved Hoshisaga Monochromatic series to the browser. Each minimalist black-and-white screen hides a single star behind an unexpected visual gag, mechanical trick, or playful mouse interaction that rewards lateral thinking.',
    tips: [
      'Test clicking, holding, dragging, and releasing every distinct shape on screen—some stars only appear after momentum carries a piece away.',
      'Pay close attention to negative space and shadows; occasionally the star is formed by aligning shapes rather than hiding behind them.',
      'If a stage seems static, move your cursor slowly across edges or try repeating an action several times to trigger a hidden state.',
    ],
    bestFor:
      'Players who love quirky Japanese point-and-click riddles and short "aha!" puzzle moments.',
  },
  zooblocks: {
    overview:
      'ZooBlocks combines polyomino block placement with color-matching animal combos. Each turn gives you a tray of three shapes to fit onto the grid, allowing you to score by either completing full rows and columns or clustering three or more matching animals side by side.',
    tips: [
      'Look at all three pieces in your tray before placing the first one so you never run out of space for a bulky 3×3 or L-shaped block.',
      'Keep the center of the board open—crowded corners are easy to salvage, while a blocked middle ends runs quickly.',
      'Set up matching animal groups alongside near-complete lines to clear large pockets of space in a single turn.',
    ],
    bestFor:
      'Fans of Woodoku and block-fitting puzzles who want an extra color-matching twist with mouse controls.',
  },
  'chess-battle': {
    overview:
      'Chess Battle packs classic tabletop strategy games—including Gomoku (five in a row), Reversi, and Battleship—into one quick browser lobby. You can test your strategy against the computer or pass the mouse back and forth with a friend on the same screen.',
    tips: [
      'If the title lobby loads in Chinese, click the globe icon in the menu first to switch the interface into English.',
      'In Gomoku, prioritize building an open three (three stones unblocked at both ends) so your opponent cannot block both winning threats.',
      'In Reversi, avoid placing stones on the squares directly adjacent to empty corners unless you can force the corner capture.',
    ],
    bestFor:
      'Board-game enthusiasts wanting quick AI matches or local two-player tabletop duels in one tab.',
  },
  'american-mahjong': {
    overview:
      'American Mahjong offers a relaxed four-seat browser table against three computer opponents, complete with the signature Charleston tile-passing phase. It is a practical way to practice reading your hand, choosing discards, and tracking table rhythm without organizing a full physical group.',
    tips: [
      'During the Charleston, pass isolated winds, dragons, or unmatched numbers that do not support your strongest suit cluster.',
      'Commit to one flexible hand direction early rather than holding scattered pairs across all three suits.',
      'Watch the discard pool carefully so you recognize when key tiles for your planned combination are already gone.',
    ],
    bestFor:
      'Mahjong learners and experienced players wanting solo practice tables against bots in a desktop browser.',
  },
  'chaotic-spin': {
    overview:
      'Chaotic Spin strips arcade reflex play down to a single click. A white ball orbits continuously inside a circular ring; clicking reverses its spin direction, challenging you to snag small white collectibles while dodging incoming spikes and moving hazards.',
    tips: [
      'Make short, deliberate direction reversals rather than panic-clicking—extra taps often swing you straight back into an obstacle.',
      'Watch the opposite side of the ring slightly ahead of your ball so you anticipate hazards entering your lane.',
      'Wait for a clean window after dodging a hazard cluster before reversing for a risky collectible.',
    ],
    bestFor:
      'Players who enjoy one-button score-chasing reflex games during a quick two-minute break.',
  },
  'sweet-world': {
    overview:
      'Sweet World is a cheerful match-3 candy puzzle structured around focused level objectives and finite move counters. Instead of endless clicking, each stage asks you to gather specific colored sweets within a strict move limit, encouraging combos over isolated swaps.',
    tips: [
      'Always read the target candy color and remaining moves at the top of the screen before making your opening swap.',
      'Make matches near the bottom of the board whenever possible so falling cascades trigger bonus matches automatically.',
      'Prioritize four-in-a-row or L-shaped matches to create special candies that clear multiple target sweets in one move.',
    ],
    bestFor:
      'Match-3 fans looking for lightweight, goal-driven browser puzzles controlled entirely with the mouse.',
  },
  'choo-choo-world': {
    overview:
      'Choo Choo World brings the charm of classic wooden toy train sets into a bright 3D browser sandbox. Using a simple track toolbar, you snap straight sections, curves, and scenic routes across a miniature landscape before hitting play to watch your train cruise along your creation.',
    tips: [
      'Start by extending the starter route into a closed loop so your train can run continuously without hitting dead ends.',
      'Leave gentle spacing around curves and hills so adjacent track segments align cleanly when you expand the layout.',
      'Switch between building mode and play mode frequently to test new junctions and watch how the camera follows your route.',
    ],
    bestFor:
      'Creative sandbox players and younger gamers who enjoy relaxing 3D track-building with no fail states.',
  },
  'pool-battle': {
    overview:
      'Pool Battle brings 8-ball, 9-ball, and snooker to a crisp top-down browser table with smooth mouse aiming and a pull-back power meter. You can sharpen your bank shots against computer opponents or challenge a friend in local two-player mode.',
    tips: [
      'If the lobby opens in Chinese, use the globe icon to switch to English before choosing VS Computer and 8-Ball.',
      'Use moderate shot power on angled cuts—hitting softly gives the pocket jaws more forgiveness and keeps cue-ball drift predictable.',
      'Think one ball ahead by checking where the cue ball will roll after contact so you leave an easy angle for your next shot.',
    ],
    bestFor:
      'Fans of cue sports looking for responsive mouse-aimed 8-ball and snooker matches without downloads.',
  },
  tamaweb: {
    overview:
      'Tamaweb recreates the nostalgic virtual handheld pet experience inside your browser window. Starting from a newly named egg, you navigate classic pixel-art menus with the handheld buttons to feed, clean, entertain, and raise your digital companion.',
    tips: [
      'Check the hunger and happiness meters soon after hatching so your pet stays healthy during its earliest growth stage.',
      'Use the left handheld button to cycle through care icons and the confirm button to select meals like milk or snacks.',
      'Keep the tab open during short study or work breaks to check in periodically without interrupting your day.',
    ],
    bestFor:
      'Nostalgic pixel-art lovers and casual players who enjoy low-pressure virtual pet care.',
  },
  'sport-battle': {
    overview:
      'Sport Battle bundles bowling, curling, and darts into a lightweight desktop sports collection playable solo against AI or locally with a second player. Each sport uses intuitive mouse gestures—flicking to roll a bowling ball, sliding stones, or timing dart throws.',
    tips: [
      'Use the globe menu if the opening lobby defaults to Chinese, then select VS Computer to practice your chosen sport.',
      'In bowling, start behind the foul line and make a straight, steady forward mouse flick before experimenting with the spin slider.',
      'Small adjustments to angle matter more than maximum speed—aim just off the center headpin for consistent strikes.',
    ],
    bestFor:
      'Casual sports gamers looking for quick 3-minute bowling, curling, or darts matches in a browser.',
  },
  'watermelon-drop': {
    overview:
      'Watermelon Drop is a satisfying physics merge puzzle inspired by Suika-style fruit droppers. You aim and release produce into a narrow cup, combining two identical fruits into the next larger tier while keeping the growing pile from spilling over the top line.',
    tips: [
      'Keep your largest fruits tucked neatly in one bottom corner and stack smaller pieces in descending order beside them.',
      'Always glance at the Next preview before dropping so you avoid burying a small fruit underneath a massive piece.',
      'Use gentle side-wall bounces to nudge round fruits together when a direct vertical drop is blocked.',
    ],
    bestFor:
      'Merge-puzzle fans who enjoy physics-driven high-score runs with simple mouse positioning.',
  },
  'simon-says': {
    overview:
      'Simon Says turns programming loops into compact spatial puzzles. Rather than walking a character directly across suspended floating blocks, you assemble a short list of movement commands that repeats automatically until your character reaches the green goal or steps off the edge.',
    tips: [
      'Trace the shortest repeating staircase or corridor pattern across the map before clicking your first command.',
      'Because the entire command strip loops automatically, keep your instruction list as short as possible on command-limited levels.',
      'If your character overshoots a turn on the second loop, check whether adding or removing a single Forward step fixes the cycle.',
    ],
    bestFor:
      'Logic and algorithmic-thinking puzzle fans who appreciate clean visual loop challenges.',
  },
  flowline: {
    overview:
      'FLOWLINE captures the meditative rush of carving down an endless snowy mountain. Using simple left-and-right turns plus a downhill tuck, you link smooth arcs across powder slopes while managing speed, grip, and momentum.',
    tips: [
      'Initiate wide, rhythmic carves early instead of sharp last-second turns so you preserve speed and edge control.',
      'Hold S or the Down arrow key on open straightaways to tuck for extra speed, then release before entering tighter turns.',
      'Keep your eyes well down the slope ahead of your rider so you can line up fluid transitions between terrain shifts.',
    ],
    bestFor:
      'Keyboard players seeking a smooth, atmospheric snowboarding flow state in short browser sessions.',
  },
  'firewood-splitting-simulator': {
    overview:
      'Firewood Splitting Simulator offers a tactile 3D woodland sandbox focused on one oddly satisfying task: inspecting a wooden log on a chopping stump, rotating the camera to spot grain angles, and swinging your axe to cleave clean firewood.',
    tips: [
      'Drag sideways across the scene to rotate around the log and check where existing splits or narrow edges give you the cleanest cut.',
      'Line up your next axe strike directly along a newly opened crack to break thick logs into smaller kindling efficiently.',
      'Take your time rotating the view between swings—this is a slow-paced tactile simulator designed for relaxing clicks.',
    ],
    bestFor:
      'Players looking for an unusual, stress-free 3D simulation experience during a short browser break.',
  },
  'her-trees-first-puzzle': {
    overview:
      'HER TREES: First Puzzle is a quiet, hand-drawn point-and-click puzzle experience bathed in monochrome line art. With zero spoken dialogue, it relies on visual cues, draggable objects, and cryptic symbols tucked beside stark trees to guide your discoveries.',
    tips: [
      'Follow the subtle hand illustrations on screen—for example, dragging the large leaf downward reveals hidden markings beneath it.',
      'Compare every newly uncovered symbol directly against the alphabet or markings beside the tree before clicking your answer.',
      'Click and drag slowly on unusual foreground textures, since key clues often hide behind movable paper-like layers.',
    ],
    bestFor:
      'Fans of artistic indie point-and-click mysteries who appreciate atmospheric, wordless visual riddles.',
  },
  'cat-survivors': {
    overview:
      'Cat Survivors distills the auto-attacking horde-survival genre into a snappy browser arcade run. Steering a nimble black cat across an open field with WASD, you weave around approaching waves, vacuum up green experience bubbles, and pick upgrades to outlast tougher swarms.',
    tips: [
      'Move in wide circular loops around enemy clusters so green experience bubbles collect safely behind you instead of getting trapped.',
      'Complete the opening five-bubble pickup immediately to unlock your first power spike before enemy density increases.',
      'Prioritize movement speed or wide-area attacks early so you can carve safe escape corridors when surrounded.',
    ],
    bestFor:
      'Action-arcade fans who enjoy Vampire Survivors-style upgrade loops in quick browser runs.',
  },
  'doodle-god': {
    overview:
      'Doodle God is the classic alchemy combination puzzle where you start with four primal elements—fire, water, earth, and air—and experiment with reactions to invent hundreds of materials, creatures, tools, and civilizations. Every new unlock expands your spellbook and opens up fresh chains of discovery.',
    tips: [
      'Open two different element groups on opposite pages of the book so you can systematically test logical real-world pairings.',
      'Whenever you discover a foundational element like energy, stone, or life, test it immediately against older basic groups.',
      'Think metaphorically as well as scientifically—many clever late-game reactions rely on folklore, everyday tools, or human inventions.',
    ],
    bestFor:
      'Creative thinkers who love open-ended discovery puzzles with zero timer pressure.',
  },
  'micro-waver': {
    overview:
      'Micro Waver sets a neon arcade runner right inside the glowing green display of a 3D microwave oven. With a simple click-and-hold jump mechanic, you leap over scrolling hazards while keeping an eye on your heart icons and the microwave’s ticking countdown.',
    tips: [
      'Tap lightly for low single obstacles and hold the mouse button slightly longer to clear wider hazard gaps.',
      'Focus your eyes on the right edge of the microwave screen rather than on your runner so incoming patterns register earlier.',
      'Use the first few seconds after pressing New Game to feel out the jump arc and landing speed before obstacles accelerate.',
    ],
    bestFor:
      'Arcade runner fans looking for a quirky, one-button reflex game with distinctive retro presentation.',
  },
  'cyber-snake': {
    overview:
      'Cyber Snake refreshes the timeless arcade snake loop with neon visuals, compact obstacle blocks, and glowing pickups inside a tight arena. Using W, A, S, and D, you thread increasingly narrow turns without clipping walls, striped barriers, or your own growing tail.',
    tips: [
      'Turn one tile earlier than feels necessary when approaching striped obstacle blocks so you leave margin for the snake’s speed.',
      'Avoid hugging the outer wall tightly once your tail lengthens, as pickups near corners can trap your exit route.',
      'Weave in wide S-patterns across open lanes to buy space while lining up your next pickup approach.',
    ],
    bestFor:
      'Classic arcade players who want crisp WASD keyboard reflexes in 2-to-3-minute high-score sessions.',
  },
  'find-star-15': {
    overview:
      'Find Star 15 presents Nekogames’ Hoshisaga Advent Calendar, unlocking numbered calendar doors that each conceal a clever monochrome puzzle scene. Every door hides its star behind a different playful mouse trick—from peeling corners of red paper to manipulating simple physics.',
    tips: [
      'Click the title star to enter the calendar, then pick any unlocked door—if one puzzle stumps you, switch doors and come back fresh.',
      'Try dragging corners and edges that look slightly layered; in Door 5, peeling the red paper from a corner reveals what sits underneath.',
      'Experiment with both quick clicks and steady drags, as some calendar puzzles respond to cursor speed or sustained pressure.',
    ],
    bestFor:
      'Puzzle explorers who enjoyed Find Star 14 and want a fresh collection of short visual surprises.',
  },
  'happy-glass': {
    overview:
      'Happy Glass turns freehand mouse drawing into a charming physics puzzle. Each stage challenges you to sketch solid lines, ramps, or bridges that catch falling water from a faucet and guide enough liquid into waiting glasses before your ink meter runs dry.',
    tips: [
      'Follow the dashed hint in Level 1 to see how a single bridged line splits the water stream cleanly into two glasses.',
      'Draw short, anchored lines resting on existing platforms so the weight of the water does not tip your ramp over.',
      'Keep an eye on the ink bar at the top—using less ink not only keeps structures stable but earns higher star ratings.',
    ],
    bestFor:
      'Physics-puzzle fans who enjoy creative problem-solving where multiple drawn solutions can succeed.',
  },
  'foosball-2018': {
    overview:
      'Foosball 2018 puts you at a crisp 3D table soccer match where you choose a national team and face off in brisk three-minute games. Sliding your mouse moves your player rods smoothly up and down, while left- and right-clicking control forward and backward kicks.',
    tips: [
      'Slide your goalkeeper and defense rods early to shadow the ball’s vertical line rather than reacting after a shot is struck.',
      'Wait until the ball rolls squarely under a striker’s feet before left-clicking so your shot fires cleanly toward open corners.',
      'Use right-click backward kicks defensively to clear trapped balls away from your own goal mouth.',
    ],
    bestFor:
      'Desktop players looking for quick three-minute arcade sports matches controlled purely with a mouse.',
  },
  kartboard: {
    overview:
      'Kartboard drops colorful karts onto handcrafted cardboard dioramas packed with clever traps, teleporting portals, and even a built-in track editor. Running smoothly in browsers with WebGPU or WebGL 2, it delivers lively arcade racing without heavy downloads.',
    tips: [
      'Start with Single Race on Desk GP to learn braking grip and see where each portal exits before risking close overtakes.',
      'Feather your steering keys on tight cardboard hairpins rather than holding turn continuously to avoid wide slides.',
      'Watch how computer racers approach trap zones on lap one so you can take the cleaner inside line on laps two and three.',
    ],
    bestFor:
      'Arcade racing fans on desktop browsers who enjoy charming 3D tracks and keyboard steering.',
  },
  'doodle-shooter': {
    overview:
      'Doodle Shooter is a hand-sketched vertical scrolling space shooter where your paper spaceship fires continuously while following your mouse cursor. Dodging enemy formations and snagging weapon upgrades creates an immediately readable, classic arcade loop.',
    tips: [
      'Stay near the lower third of the playfield during crowded enemy waves so you have extra reaction time to spot safe gaps.',
      'Only swoop up for weapon upgrades when the flight path is clear—chasing a risky power-up often costs more than it gains.',
      'Sweep steadily across the screen to thin out outer enemies first so crossfire stays manageable.',
    ],
    bestFor:
      'Shoot-em-up fans wanting crisp, mouse-controlled arcade action straight in a browser window.',
  },
  'smash-badminton': {
    overview:
      'Smash Badminton delivers snappy one-on-one singles badminton rallies where positioning and shot placement matter more than frantic button mashing. Move with WASD or arrow keys on desktop (or swipe on touch screens) to send clears, drops, and smashes into open court.',
    tips: [
      'Recover toward the middle of your court right after every return so you are never caught off balance by a deep shot.',
      'Watch your opponent’s court position—when they creep close to the net, lift a high shot toward the back line.',
      'Move under the shuttle early so you have time to choose between a gentle drop shot and a steep smash.',
    ],
    bestFor:
      'Sports-game players looking for accessible, fast-paced badminton rallies on desktop or touch devices.',
  },
  'ride-tales': {
    overview:
      'Ride Tales lets you switch seamlessly between relaxed open-area Free Ride exploration and structured driving races and missions. With varied vehicles and approachable keyboard handling, it works both as a casual driving sandbox and a short-session challenge game.',
    tips: [
      'Open Free Ride first whenever you switch vehicles so you can test steering weight and braking distance without mission timers.',
      'Brake slightly before entering corners instead of turning at full throttle to keep your vehicle stable on tight roads.',
      'Check the on-screen control hints for each vehicle type, as special actions can vary between rides.',
    ],
    bestFor:
      'Desktop keyboard players who enjoy open driving sandboxes alongside bite-sized racing missions.',
  },
  'kings-gambit': {
    overview:
      'King’s Gambit: Medieval 3D Chess brings full standard chess rules onto an atmospheric medieval 3D board with animated pieces. Highlighted legal move squares make it effortless to play against the computer or share a local match with a friend.',
    tips: [
      'Develop knights and bishops toward the center during your first five moves before launching early queen attacks.',
      'Castle early to tuck your king behind a pawn shield and bring a rook into active play along central files.',
      'Before moving a piece, glance across the entire 3D board from the opposite angle so long-range bishops and rooks do not surprise you.',
    ],
    bestFor:
      'Traditional chess players who enjoy rich 3D presentation and solo or local two-player matches.',
  },
  'decor-life': {
    overview:
      'Decor Life: Home Design Game combines the tidy satisfaction of decluttering with creative interior decorating. Each room flows through three calming steps: packing away old items, picking a fresh style theme, and unpacking new furniture and accents into place.',
    tips: [
      'Place anchor furniture like beds, sofas, and tables first so you can judge remaining walking space for lamps and wall decor.',
      'Group related small items visually near their natural zones—books by shelves, plants near windows—for a cohesive room.',
      'Experiment freely with placement; there are no strict timers or penalties for rearranging pieces until the layout feels right.',
    ],
    bestFor:
      'Cozy-game fans who love relaxing home organization and mouse-driven decorating puzzles.',
  },
  'cut-the-rope-time-travel': {
    overview:
      'Cut the Rope: Time Travel doubles the classic rope-cutting physics puzzle by putting two hungry monsters—Om Nom and his time-traveling ancestor—on every stage. Guiding candy to both characters while collecting three stars requires clean pendulum timing and careful slice order.',
    tips: [
      'Wait for a swinging candy to reach the highest point of its arc before cutting a rope so momentum carries it smoothly toward stars.',
      'Plan the feeding order for both Om Noms before your first slice—cutting a shared support rope too early can strand the second candy.',
      'Replay tricky eras once you see how new gadgets like bubbles or saws interact with gravity.',
    ],
    bestFor:
      'Physics-puzzle fans seeking polished, mouse-friendly levels with rewarding three-star mastery.',
  },
  'level-devil': {
    overview:
      'Level Devil is a famously mischievous precision platformer where innocent-looking short stages hide sudden collapsing floors, moving spikes, and shifting ceilings. Because restarts are instant, each surprise turns into a quick memory-and-timing challenge.',
    tips: [
      'Treat your first run on any new level as a reconnaissance lap—watch closely for the exact step that triggers a trap.',
      'Tap movement keys cautiously near ledges so you can trigger a fake floor and immediately hop back to safety.',
      'Use quick rhythm on jump sequences once you know a trap’s timing; hesitation often lets closing walls catch you.',
    ],
    bestFor:
      'Precision platformer fans who enjoy laughing at clever level tricks and mastering rapid keyboard runs.',
  },
  'catrobot-idle-td-battle-cat': {
    overview:
      'CatRobot Idle TD Battle Cat blends hands-on bow aiming with steady tower-defense upgrades. Between fending off waves with mouse-aimed shots and investing rewards into stronger cat defenders, every wave builds toward bigger defensive combos and stronger tower resilience as tougher enemies march in.',
    tips: [
      'Lead fast-moving enemies slightly with your cursor so arrows land consistently before they chip away at your tower health.',
      'Prioritize upgrades that counter whichever enemy type reached closest to your gate on the previous wave.',
      'Balance active shooting damage with automated cat unit upgrades so later multi-target waves stay under control.',
    ],
    bestFor:
      'Tower-defense and idle-upgrade fans who enjoy active mouse aiming on desktop or tap-dragging on touch screens.',
  },
  'clash-of-vikings': {
    overview:
      'The river divides the arena into two halves. Each bridge leads toward a different tower, so the first decision is where to spend the purple energy below your cards. In the tutorial you start with five points. Sending the four-point Viking up the left lane leaves just one point until the meter refills. Watch the opposite bridge while you wait.',
    tips: [
      'Read the purple number on each card before you drag. With five points and two cards that cost three each, you still need one more point to play both.',
      'Practice dropping a troop just below the left bridge. On the next push, start farther back and see how much energy you recover before the troop reaches the river.',
      'If an enemy is already crossing toward your blue tower, put a defender in its path. A troop sent down the empty lane will keep marching away from the fight.',
    ],
    bestFor:
      'Players who like short tactical decisions about when to attack, which bridge to defend and how much energy to hold in reserve.',
  },
  'battle-nint3d': {
    overview:
      'Battle Nint3D is a crisp two-lane card-deployment strategy game where timing fighter spawns and defending twin towers determines the match. Reading your opponent’s lane pressure and balancing energy costs turn short bouts into tense tactical duels.',
    tips: [
      'Keep one versatile defender card in reserve so you can react immediately if your opponent surprises your weaker lane.',
      'Pair tankier front-line units ahead of ranged fighters to build pushes that chip away at enemy towers efficiently.',
      'Avoid dumping all your cards into one lane at once—overcommitting leaves you vulnerable to a quick counter-push.',
    ],
    bestFor:
      'Strategy fans who like Clash-style lane tactics playable in quick mouse-driven browser matches.',
  },
  colorturntable: {
    overview:
      'ColorTurntable is a crisp color-matching reflex puzzle built around a segmented spinning wheel. As colored pieces approach from above, you click to rotate the turntable so every piece lands cleanly on its matching wedge, keeping your streak alive as the drop cadence gradually accelerates.',
    tips: [
      'Check the color of the next incoming piece immediately after a catch so you rotate smoothly instead of rushing at the last moment.',
      'Memorize the clockwise order of segments around the wheel so you know in advance how many clicks reach each color.',
      'Keep a calm rhythm as speed ramps up—double-clicking cleanly is more reliable than frantic tapping.',
    ],
    bestFor:
      'Reflex-puzzle players wanting an ultra-fast, single-button color-matching score chaser.',
  },
  'sephora-pinball': {
    overview:
      'SEPHORA Pinball delivers a bright, cosmetics-themed arcade pinball table straight in the browser. Launching the ball into colorful bumpers, ramps, and combo targets gives you classic flipper timing with quick restarts and clear scoring zones.',
    tips: [
      'Wait until the ball rolls down toward the lower tip of a flipper before striking—late hits aim more accurately toward upper targets.',
      'Avoid pressing both flippers simultaneously, which opens a wide center drain gap.',
      'Trap the ball briefly by holding a flipper upright when it slows down so you can line up a deliberate ramp shot.',
    ],
    bestFor:
      'Casual arcade players looking for quick pinball high-score runs in any modern browser.',
  },
  'market-sort': {
    overview:
      'Market Sort is a soothing grocery-organizing puzzle where mixed bottles, boxes, and snacks are jumbled across store shelves. Moving items step by step until every shelf holds a single product type rewards tidy planning and smart use of empty slots.',
    tips: [
      'Keep at least one shelf partially open as a temporary staging spot so buried items can be swapped without deadlocking.',
      'Finish grouping items that already appear in pairs near the front of shelves to free up full empty shelves quickly.',
      'Use the undo button early if a sequence traps your last matching pair behind unrelated goods.',
    ],
    bestFor:
      'Fans of water-sort and shelf-organizing logic puzzles on either desktop mouse or mobile touch.',
  },
  'i-spy': {
    overview:
      'I-SPY brings richly detailed hidden-object scenes inspired by New Zealand wildlife and landscapes to your browser. You can explore calmly in Freeplay mode at your own pace or switch to Challenge mode to race the clock spotting every listed item tucked into crowded foliage, coastal paths, and town corners.',
    tips: [
      'Scan each busy scene systematically in a grid—top-left to bottom-right—instead of jumping randomly across the artwork.',
      'Try Freeplay first to get familiar with how small objects blend into foliage, rocks, and shadows before attempting Challenge runs.',
      'Look for contrasting silhouettes and shapes rather than relying purely on expected colors.',
    ],
    bestFor:
      'Hidden-object enthusiasts and families looking for observant, click-or-tap browser play.',
  },
  'roadster-rush': {
    overview:
      'Roadster Rush is a lively highway traffic-dodging racer where sharp lane switches and coin lines drive your score higher. With straightforward left-and-right arrow steering, every run ramps into a quick test of anticipation and clean spacing.',
    tips: [
      'Look two or three cars ahead down the highway rather than staring at your bumper so you spot open lanes early.',
      'Collect coins along safe straight lanes, but never swerve blindly into an occupied lane just for a single bonus.',
      'Stay near the center lanes whenever traffic thickens so you always keep both left and right escape routes open.',
    ],
    bestFor:
      'Arcade driving fans looking for fast keyboard lane-dodging runs during a brief break.',
  },
  'snapstyle-dress-up': {
    overview:
      'How many different outfits can you make with the same pair of jeans? Try a patterned top and a small bag for a day out. Keep the jeans, switch to a plain top, and add a bright bow. Comparing the two looks makes it easy to see which details draw your eye first.',
    tips: [
      'Pick one color from a patterned piece and repeat it in the shoes or a hair accessory to tie the outfit together.',
      'If a bag disappears against a skirt of the same color, try a lighter shade or choose a contrasting shape.',
      'Give yourself a theme, such as a garden picnic. Change just two items to turn that outfit into a party look.',
    ],
    bestFor:
      'Players who like paper dolls, color combinations, and making up their own fashion challenges.',
  },
  'ouigo-pinball': {
    overview:
      'The pink railway tracks curl around the right side of the table, while a second ramp climbs on the left. Pick one entrance and see if you can reach it twice from the same flipper. A shot that misses the ramp can still score as the ball ricochets around the bumpers.',
    tips: [
      'Watch the lower end of a rail as the ball travels along it. You can often tell which flipper you will need before the ball drops.',
      'On a slow return, let the ball roll a little closer to the tip of the flipper. Notice how the angle changes on the next shot.',
      'After a fast rebound, look at the space just above the OUIGO logo to judge which way the ball is moving.',
    ],
    bestFor:
      'Pinball fans who enjoy learning a table by repeating one ramp shot at a time.',
  },
  'bfcm-2026-skate': {
    overview:
      'From the starting platform you can see a giant globe, wind turbines out at sea and several paths through the park. Pick one landmark before you roll down. Try to reach the globe on your first run, then look for a different way back. The curved edges of the ramps make even a short route worth repeating.',
    tips: [
      'Start near the middle of the ramp. If you drift sideways on the descent, make one short steering correction and let the camera settle.',
      'Practice a jump on flat ground first. Watch how far you travel before your wheels touch down, then leave that much clear space beyond your next ramp.',
      'Use the orange checkerboard ramps as a reference. Approach the same ramp twice, changing only where you press Space, and compare your landing spots.',
    ],
    bestFor:
      'Players who like exploring a 3D park at their own pace and practicing the same jump from different angles.',
  },
  'snooker-ai': {
    overview:
      'A break is the number of points you score in one visit to the table. A red earns one point, so the color you play next makes a big difference. A red followed by a black scores eight. A red and a pink score seven and might leave you an easier shot at the next red.',
    tips: [
      'Before playing a red, pick a color you can reach from the spot where you expect the white to stop.',
      'Use the replay after an overhit shot. Check how far the cue ball traveled past the position you wanted and reduce the power on a similar angle.',
      'For the final clearance, remember the sequence yellow, green, brown, blue, pink, black. Plan your position for the next ball in that order.',
    ],
    bestFor:
      'Players who enjoy planning a few shots ahead and practicing cue ball control against a computer opponent.',
  },
}

export function getGameGuide(id?: string): GameGuide | undefined {
  return id ? gameGuides[id] : undefined
}
