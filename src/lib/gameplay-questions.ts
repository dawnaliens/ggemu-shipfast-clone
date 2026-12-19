// Gameplay questions are shared by the visible FAQ and FAQPage markup.
export const gameplayQuestions = new Map<string, { question: string; answer: string }>([
  ['minesweeper', {
    question: 'Can I trust a 1–2–1 if a flag touches the middle clue?',
    answer: 'Subtract confirmed flags first. A 2 touching one confirmed mine now needs only one more. Use the pattern only if the remaining counts are 1, 2 and 1 and the three aligned covered squares are their only candidates.',
  }],
  ['ebb', {
    question: 'Why do I miss the ledge even with two jumps?',
    answer: 'Try one run without the second jump. Watch where your character starts to fall. On the next run, press Space again near that point while moving toward the ledge. Two quick presses spend both jumps close to the ground.',
  }],
  ['ultimate-sudoku', {
    question: 'What if a square could be either 4 or 7?',
    answer: 'Look for other places a 7 could fit in that box. If every other empty cell shares a row or column with a 7, the original square must take it. Otherwise leave the pair open.',
  }],
  ['sticker-book-puzzle', {
    question: 'How do I find a tiny sticker outline in a busy picture?',
    answer: 'Pick a large numbered patch beside the missing piece and fill it first. Scan the new border for narrow gaps such as a leaf tip or a sleeve. Check the printed number before dragging the sticker over.',
  }],
  ['murdoku', {
    question: 'Two suspects fit the same room. Which clue should I use next?',
    answer: 'Keep both placements open. Trace a clue involving someone outside the room, then check which of the two suspects could still satisfy it. A clue about a neighbor can break the tie even when it never names the room.',
  }],
  ['pixeltris', {
    question: 'Why did a nearly solid stripe of sand stay on the board?',
    answer: 'Follow one color all the way from wall to wall after it settles. A narrow seam of another color can split the stripe. Drop a matching piece just uphill of the gap so the grains spill into it.',
  }],
  ['chess-traveler', {
    question: 'Why did a capture in the demo change my plan for Pip?',
    answer: 'Read the room’s house rule before moving. Picture where each piece will stand after that rule takes effect, then check whether Pip still has a safe next square. Use Free Play to compare the same idea on a regular board.',
  }],
  ['mowing-mazes', {
    question: 'How can I reach a patch I keep sliding past?',
    answer: 'Work backward from the missed patch. Find a wall that can stop the mower in line with it, then approach that wall from the side. Starting the final pass one lane over often changes where you stop.',
  }],
  ['onet-master', {
    question: 'Why can’t I remove two identical tiles across a gap?',
    answer: 'Trace the route with your finger and count corners. A path that goes up, right, down and right turns three times. Clear one blocking pair first, then look for a route with at most two turns.',
  }],
  ['duo-survival', {
    question: 'How can two players get past a switch without losing each other?',
    answer: 'Assign one player to hold the switch while the other checks what changed. Agree on a signal before stepping off. If the route closes immediately, look for a way to hold it open from the far side.',
  }],
  ['kodingergoy', {
    question: 'How do I fix Biip’s route when only the last step looks wrong?',
    answer: 'Follow one tile at a time and mark the earliest square where Biip leaves your intended path. Change that instruction alone and replay. A wrong turn near the start can make every later direction look wrong.',
  }],
  ['find-star-14', {
    question: 'What should I try if a shape slides back when released?',
    answer: 'Drag it slowly and watch the area it uncovers. Try releasing it at the opposite edge and follow the movement. The useful clue may be visible for only part of the return trip.',
  }],
  ['zooblocks', {
    question: 'Should I clear a line or connect a group of animals?',
    answer: 'Check the widest piece in the tray. If clearing a line opens a slot for it, take the line. If the slot is already free, connect a matching group elsewhere and keep that space available.',
  }],
  ['chess-battle', {
    question: 'Where do I put my first stone in Gomoku?',
    answer: 'Choose Gomoku under VS Computer and click a crossing of two lines. Start near the center so a second stone can extend the first horizontally, vertically or diagonally. Watch for an opponent building four in a row.',
  }],
  ['american-mahjong', {
    question: 'Which three tiles should I pass in the first Charleston?',
    answer: 'Compare two possible hands and keep the tiles they share. Pick three loose tiles that help neither hand, check the selection count, then press Pass. Reassess your plan after the incoming tiles arrive.',
  }],
  ['chaotic-spin', {
    question: 'Why does reversing twice put me back in danger?',
    answer: 'The second click sends the ball toward the same obstacle again. Try reversing once and watching it pass your old position. Wait for a clear section of the ring before changing direction again.',
  }],
  ['sweet-world', {
    question: 'Why did a long candy match barely move the goal counter?',
    answer: 'Check the target icon before swapping. If the level asks for a particular candy, a small match of that color can help more than a long chain elsewhere. Compare the counter before and after one swap.',
  }],
  ['choo-choo-world', {
    question: 'How can I tell which track piece breaks the route?',
    answer: 'Run the train after adding a short stretch. Watch the first joint where it stops and check the direction of the two ends. Test that joint again before adding another curve or branch.',
  }],
  ['pool-battle', {
    question: 'How can I line up a straight shot in 8-Ball?',
    answer: 'Imagine a line from the middle of the pocket through the center of the object ball. Extend it back by one ball width. Aim the center of the cue ball at that point and try a modest stroke.',
  }],
  ['tamaweb', {
    question: 'What should I do after the egg hatches?',
    answer: 'Open the menu with the left button and check the food options. Try a single care action, then return to the pet screen and watch its response. That gives you a baseline for the next time its behavior changes.',
  }],
  ['sport-battle', {
    question: 'How can I tell if my bowling flick is drifting?',
    answer: 'Start two rolls from the same spot and finish the mouse movement directly above it. Watch which side of the head pin the ball reaches. Adjust the starting position before changing the speed of your flick.',
  }],
  ['watermelon-drop', {
    question: 'How do I stop a small piece from blocking my next merge?',
    answer: 'Leave a landing lane beside the larger half of a pair. Send unmatched small pieces toward the opposite wall and let them settle before dropping another. A rolling piece can close the lane just before impact.',
  }],
  ['simon-says', {
    question: 'Why does the character walk past a good turn on the second cycle?',
    answer: 'Trace the commands twice on paper, starting the second pass from the first pass’s final square and direction. A turn at the end changes how the next Forward works. Test a shorter loop first.',
  }],
  ['flowline', {
    question: 'How can I avoid swinging too far across the next bend?',
    answer: 'Release the turn as you approach the line you want to follow. Watch how far the rider carries on after release. Use that distance to time a shorter press on the next carve.',
  }],
  ['firewood-splitting-simulator', {
    question: 'How can I check where my last hit landed on the log?',
    answer: 'Rotate the view sideways until the split is visible against the top edge. Use a mark in the bark as a reference and compare the next result from the same angle.',
  }],
  ['her-trees-first-puzzle', {
    question: 'What am I looking for under the big leaf?',
    answer: 'Drag the leaf down and sketch the marks in the order they appear. Compare their spacing and orientation with the nearby symbols. Try reading one group at a time before choosing letters.',
  }],
  ['cat-survivors', {
    question: 'How do I collect green bubbles without getting surrounded?',
    answer: 'Circle around the outside of the group, then cross the trail of bubbles after the crowd follows. Keep an open exit on the far side. A second pass is safer than turning back inside the group.',
  }],
  ['doodle-god', {
    question: 'How can I keep track of combinations that led nowhere?',
    answer: 'Hold one element fixed on the left page and try the cards of one group on the right. Record the pairs you tried. When a new element appears, test it against that same group first.',
  }],
  ['micro-waver', {
    question: 'How do I judge how long to hold a jump?',
    answer: 'Use the first gap as a reference. Start at the same point twice, once with a tap and once with a longer hold. Compare the landing spots before changing where you take off.',
  }],
  ['cyber-snake', {
    question: 'How do I get out of a narrowing corner?',
    answer: 'Look one turn ahead and leave a return lane beside the wall. If your own trail cuts across that lane, follow its outer edge until the tail moves clear. Avoid turning into a pocket for a single pickup.',
  }],
  ['find-star-15', {
    question: 'How can I search a calendar scene without clicking everything?',
    answer: 'Open an unlocked door and choose one repeated object in the picture. Compare it with the others for a different angle, size or gap. Try dragging the odd one and watch the space behind it.',
  }],
  ['happy-glass', {
    question: 'Why does the water miss the rim even with a long ramp?',
    answer: 'Follow the first few drops. If they fly over the glass, shorten the end of the ramp or flatten its slope. If they fall short, extend the line slightly over the near rim.',
  }],
  ['foosball-2018', {
    question: 'How do I stop the ball slipping between two defenders?',
    answer: 'Follow the path from the ball to your goal and slide one figure onto that line. Wait for contact before kicking. Moving the rod again just as the ball arrives can open the gap you were covering.',
  }],
  ['kartboard', {
    question: 'How can I learn a corner without changing karts every race?',
    answer: 'Repeat a Single Race on one track with the same kart. Choose a trackside landmark and turn there each lap. If you keep running wide, slow down before the landmark and compare the exit.',
  }],
  ['doodle-shooter', {
    question: 'When should I skip a floating upgrade?',
    answer: 'Check the return route before steering toward it. If two incoming paths will close behind your ship, let the pickup pass. Automatic fire keeps working while you move back into open space.',
  }],
  ['smash-badminton', {
    question: 'Why do my returns come late even when I swipe quickly?',
    answer: 'Move toward the landing point while the shuttle is still rising. Start the stroke from a balanced position and compare where contact happens. Adjust your approach first, then experiment with the swipe timing.',
  }],
  ['ride-tales', {
    question: 'Which mode helps me judge braking distance?',
    answer: 'Choose One Player and Free Ride. Approach a fixed landmark at a steady speed and begin braking there. Look at where you stop, then repeat with a different vehicle before entering a challenge.',
  }],
  ['kings-gambit', {
    question: 'Why can I move a piece onto a highlighted square and still lose it?',
    answer: 'A legal move can leave a piece undefended. Imagine the piece on the highlighted square and trace the opponent’s diagonals, straight lines and knight jumps. Check whether a friendly piece could recapture.',
  }],
  ['decor-life', {
    question: 'How do I plan a room before unpacking every accessory?',
    answer: 'Choose a spot for the largest item first. Leave a clear path between it and the doorway, then unpack the smaller objects that belong nearby. Grouping items by use makes the last few boxes easier to place.',
  }],
  ['cut-the-rope-time-travel', {
    question: 'How do I feed both characters when one candy moves too soon?',
    answer: 'Trace a separate path for each candy. Identify which rope is keeping the second candy out of the first path and leave it intact. Release the first candy, then reassess the remaining swing.',
  }],
  ['level-devil', {
    question: 'How do I get past a trap that moves when I jump?',
    answer: 'Walk toward it slowly on one attempt and note the floor marking where it activates. On the next run change only the takeoff point. This separates a position trigger from a timing problem.',
  }],
  ['catrobot-idle-td-battle-cat', {
    question: 'Which enemy should I focus on when a wave spreads out?',
    answer: 'Compare how far each one has to travel before reaching the tower. Track the closest threat first, then move your aim along the advancing line. Check the far edge again after each short burst.',
  }],
  ['clash-of-vikings', {
    question: 'Why did my next Viking card turn gray after I played a troop?',
    answer: 'Compare the number in the purple meter with the cost in the corner of the card. A five-point troop has to wait when the meter shows two. Let it refill or use a cheaper card when you can afford it.',
  }],
  ['battle-nint3d', {
    question: 'What if I spend my cards in one lane and the other tower is exposed?',
    answer: 'Wait for the first opposing deployment before committing a second fighter. Keep a playable card for the quieter lane. Once the opponent commits there, decide which side needs help most.',
  }],
  ['colorturntable', {
    question: 'Why does the wrong color arrive after I see a match?',
    answer: 'Try one click and watch which section moves into the contact point. Count the turns needed for the next piece, then stop clicking once the matching section is in place. One extra input can rotate it away.',
  }],
  ['sephora-pinball', {
    question: 'How can I aim at a bumper instead of just keeping the ball up?',
    answer: 'Choose a single bumper and watch where the ball touches the flipper. On its next return to that side, change the timing slightly. Compare the two paths to find a repeatable shot.',
  }],
  ['market-sort', {
    question: 'How do I unstick two shelves that each hold one wrong item?',
    answer: 'Use an empty slot as a temporary holding space. Move one misplaced item there, move its counterpart into the opening, then bring the first item back to its matching shelf.',
  }],
  ['i-spy', {
    question: 'How do I find an object that blends into the background?',
    answer: 'Try Freeplay and scan one narrow strip of the scene at a time. Look for a distinctive outline such as a handle or a wheel. Check partially hidden shapes along the edges of larger objects.',
  }],
  ['roadster-rush', {
    question: 'How can I avoid changing lanes straight into another car?',
    answer: 'Look a car length beyond the gap you want to enter. Pick a lane with room for the next move and steer once. Wait until your car settles before planning a second lane change.',
  }],
  ['snapstyle-dress-up', {
    question: 'How do I compare two looks without changing the whole outfit?',
    answer: 'Keep the same trousers and shoes. Try a patterned top, then a plain one with a small accessory. Switch back once to see whether the color or the pattern changed the balance most.',
  }],
  ['ouigo-pinball', {
    question: 'How can I practice switching between the two flippers?',
    answer: 'Follow the ball as it leaves a rail and predict which side it will reach. Use only that flipper for the return. Let it drop back immediately so the next shot starts from the same position.',
  }],
  ['bfcm-2026-skate', {
    question: 'How do I stop landing on the curved side of a ramp?',
    answer: 'Line up with the middle of the ramp while you are still on flat ground. Release the steering key before takeoff and aim for the flat strip beyond the curve. If you keep landing short, start your run farther back.',
  }],
  ['snooker-ai', {
    question: 'Which color should I aim for after potting a red?',
    answer: 'Look for a color with a clear pocket and a cue-ball path back toward the reds. A lower-value color with a simple follow-up can keep the break going longer than a difficult black.',
  }],
])
