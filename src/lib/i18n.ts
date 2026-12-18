import { gameplayQuestions } from './gameplay-questions'
import type { Locale, PublicGame } from '#/lib/ggemu'
import { enHomeFaqs, enMessages } from '#/lib/i18n/en'

export function normalizeLocale(value: unknown): Locale {
  return value === 'en' || value === 'ja' ? value : 'en'
}

export function formatCopy(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? ''),
  )
}

// This production site is English-only; avoid bundling unused zh-CN and ja dictionaries into client JS.
export const i18n = {
  'zh-CN': enMessages,
  en: enMessages,
  ja: enMessages,
} satisfies Record<Locale, typeof enMessages>

export function getI18n(_locale: Locale) {
  return enMessages
}

const homeFaqs = {
  'zh-CN': enHomeFaqs,
  en: enHomeFaqs,
  ja: enHomeFaqs,
} satisfies Record<Locale, typeof enHomeFaqs>

export function getHomeFaqs(_locale: Locale) {
  return homeFaqs.en
}

const gameDeviceAnswers = new Map([
  ['ebb', 'Use a desktop or laptop browser with a keyboard. EBB uses WASD to move and Space to jump.'],
  ['ultimate-sudoku', 'Use a desktop or mobile browser. Select a square and use the on-screen numbers to fill it.'],
  ['sticker-book-puzzle', 'Use a desktop or mobile browser. Drag a sticker to its outline with a mouse or touch.'],
  ['murdoku', 'Use a desktop or laptop browser. Use the mouse to mark squares as you work through the clues.'],
  ['pixeltris', 'Use a desktop or laptop browser with a keyboard. Use the arrow keys to move and rotate blocks.'],
  ['chess-traveler', 'Use a desktop or laptop browser. Click a piece, then click its destination on the board.'],
  ['mowing-mazes', 'Use a desktop or laptop browser. Move the mower with the arrow keys or drag with the mouse.'],
  ['onet-master', 'Use a desktop or laptop browser. Click one tile, then click its match.'],
  ['duo-survival', 'Play on a desktop or laptop with a shared keyboard. One player uses WASD and the other uses the arrow keys.'],
  ['kodingergoy', 'Use a desktop or laptop browser. Drag direction tiles into the code strip with the mouse.'],
  ['find-star-14', 'Use a desktop or laptop browser. Click or drag shapes with the mouse to reveal the stars.'],
  ['zooblocks', 'Use a desktop or laptop browser. Drag shapes from the tray with the mouse.'],
  ['chess-battle', 'Use a desktop or laptop browser. Click an intersection to place a stone in Gomoku.'],
  ['american-mahjong', 'Use a desktop or laptop browser. Click tiles to select them, then click Pass to confirm the exchange.'],
  ['chaotic-spin', 'Use a desktop or laptop browser. Click the game area to reverse direction.'],
  ['sweet-world', 'Use a desktop or laptop browser. Drag one candy onto a neighboring square with the mouse.'],
  ['choo-choo-world', 'Use a desktop or laptop browser. Click the toolbar to add track pieces and the play button to run the train.'],
  ['pool-battle', 'Use a desktop or laptop browser. Drag to aim and pull the power control with the mouse.'],
  ['tamaweb', 'Use a desktop or laptop browser. Click the handheld buttons and on-screen icons to care for your pet.'],
  ['sport-battle', 'Use a desktop or laptop browser. In bowling, hold the ball with the mouse and flick forward to roll it.'],
  ['watermelon-drop', 'Use a desktop or laptop browser. Position each piece with the mouse and release it into the cup.'],
  ['simon-says', 'Use a desktop or laptop browser. Click commands with the mouse, then click Start to run them.'],
  ['flowline', 'Use a desktop or laptop browser with a keyboard. Press A and D or the left and right arrow keys to turn.'],
  ['firewood-splitting-simulator', 'Use a desktop or laptop browser. Drag with the mouse to rotate the view, then click the wood to split it.'],
  ['her-trees-first-puzzle', 'Use a desktop or laptop browser. Drag objects and click letters with the mouse.'],
  ['cat-survivors', 'Use a desktop or laptop browser with WASD. The game also shows touch controls for movement.'],
  ['doodle-god', 'Use a desktop or laptop browser. Click the element groups and cards in the book with the mouse.'],
  ['micro-waver', 'Use a desktop or laptop browser. Click and hold the mouse button to jump.'],
  ['cyber-snake', 'Use a desktop or laptop browser with W, A, S, and D to turn the snake.'],
  ['find-star-15', 'Use a desktop or laptop browser with a mouse to click and drag objects in the scenes.'],
  ['happy-glass', 'Use a desktop or laptop browser. Drag the mouse to draw a line for the water.'],
  ['foosball-2018', 'Use a desktop or laptop browser with a mouse. Move it to slide the rods and use the left or right button to kick.'],
  ['kartboard', 'Use a desktop or laptop browser with WebGPU or WebGL 2. Drive with WASD or the arrow keys.'],
  ['doodle-shooter', 'Use a desktop or laptop browser and move the ship with the mouse.'],
  ['smash-badminton', 'Use WASD or the arrow keys in a desktop browser. On a touch screen, swipe to hit.'],
  ['ride-tales', 'Use a desktop browser with a keyboard. Follow the driving controls shown for your vehicle.'],
  ['kings-gambit', 'Use a desktop or laptop browser. Click a piece and then a highlighted square to move it.'],
  ['decor-life', 'Use a desktop or laptop browser. Drag items with the mouse to pack them or arrange the room.'],
  ['cut-the-rope-time-travel', 'Use a desktop browser with a mouse. Drag across a rope to cut it.'],
  ['level-devil', 'Use a desktop or laptop browser with a keyboard. Move with A and D or the arrow keys and jump with W, Up, or Space.'],
  ['catrobot-idle-td-battle-cat', 'Use a desktop browser and aim with the mouse. On a touch screen, tap and drag to aim and shoot.'],
  ['battle-nint3d', 'Use a desktop browser with a mouse to select cards and deploy fighters.'],
  ['colorturntable', 'Use a desktop or laptop browser. Click with the mouse to rotate the wheel.'],
  ['sephora-pinball', 'Use a modern browser and follow the on-screen prompts for the flippers and ball launcher.'],
  ['market-sort', 'Click or tap to pick up an item, then select where you want to place it.'],
  ['i-spy', 'Use the mouse on a desktop or tap on a touch screen to mark objects you find.'],
  ['roadster-rush', 'Use a desktop or laptop browser with the left and right arrow keys to steer.'],
  ['snapstyle-dress-up', 'Use a mouse to browse the wardrobe and choose clothes, shoes, and accessories for your character.'],
  ['ouigo-pinball', 'Play in a desktop browser with a keyboard. Follow the table prompts for the launcher and the two flipper keys.'],
  ['bfcm-2026-skate', 'Use a desktop keyboard. Press Up to start rolling, steer with Left and Right, and use Space to jump. If the arrows scroll the page, click inside the park to give the game focus.'],
  ['snooker-ai', 'Use a desktop or laptop browser so you can see the whole table while adjusting your aim and shot power.'],
])

export function getGameDetailFaqs(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || 'this game'
  const platform = game.platform?.trim()
  const developer = game.developer?.trim()
  const category = game.categories?.find((item) => item.trim())?.trim()

  if (locale === 'zh-CN') {
    return [
      {
        question: `${name} 可以在线玩吗？`,
        answer: `可以。${name} 可以直接在浏览器中在线游玩，打开页面后点击开始游戏即可，不需要先安装模拟器。`,
      },
      {
        question: `玩 ${name} 需要下载文件吗？`,
        answer: `不需要。${name} 支持免下载游玩，游戏会在浏览器中启动，适合快速体验经典复古游戏。`,
      },
      {
        question: `${name} 属于什么平台或类型？`,
        answer: `${name}${platform ? ` 是 ${platform} 平台游戏` : ' 是一款复古游戏'}${category ? `，类型包含 ${category}` : ''}。你也可以通过平台、类型和相关游戏继续查找类似作品。`,
      },
      {
        question: `${name} 适合在哪些设备上游玩？`,
        answer: `${name} 通常可以在现代浏览器中运行，包括桌面电脑、平板和手机。为了获得更稳定的体验，建议使用 Chrome 或其他主流浏览器。`,
      },
      ...(developer
        ? [
            {
              question: `${name} 的开发商是谁？`,
              answer: `${name} 的开发商信息为 ${developer}。如果你喜欢这款游戏，可以继续浏览同开发商或同类型的相关游戏。`,
            },
          ]
        : []),
    ]
  }

  if (locale === 'ja') {
    return [
      {
        question: `${name} はオンラインでプレイできますか？`,
        answer: `はい。${name} はブラウザーで直接プレイできます。ゲームページを開き、開始ボタンを押すだけで遊べます。`,
      },
      {
        question: `${name} を遊ぶためにダウンロードは必要ですか？`,
        answer: `必要ありません。${name} はダウンロード不要で、ブラウザー上で起動できます。`,
      },
      {
        question: `${name} はどの機種やジャンルのゲームですか？`,
        answer: `${name}${platform ? ` は ${platform} のゲームです` : ' はレトロゲームです'}${category ? `。ジャンルには ${category} が含まれます` : ''}。関連ゲームから似た作品も探せます。`,
      },
      {
        question: `${name} はどのデバイスで遊べますか？`,
        answer: `${name} は多くのモダンブラウザーで動作します。PC、タブレット、スマートフォンでプレイできますが、安定した体験には Chrome などの主要ブラウザーがおすすめです。`,
      },
      ...(developer
        ? [
            {
              question: `${name} の開発元はどこですか？`,
              answer: `${name} の開発元情報は ${developer} です。同じ開発元や同じジャンルの関連ゲームも確認できます。`,
            },
          ]
        : []),
    ]
  }

  const slug = game.url_slug ?? ''
  const gameplay = gameplayQuestions.get(slug)
  return [
    ...(gameplay ? [gameplay] : []),
    {
      question: `Can I play ${name} online?`,
      answer: `Yes. You can play ${name} directly in your browser. Open the game page and click play to start without setting up an emulator first.`,
    },
    {
      question: `Do I need to download anything to play ${name}?`,
      answer: `No. ${name} is available as a no-download browser game, so you can start playing without installing extra software or downloading files.`,
    },
    {
      question: `What platform or genre is ${name}?`,
      answer: `${name}${platform ? ` is ${getEnglishArticle(platform)} ${platform} game` : ' is a browser game'}${category ? ` in the ${category} category` : ''}. Browse the related games below or filter by category on the home page to discover similar browser games.`,
    },
    {
      question: `What devices can run ${name}?`,
      answer: gameDeviceAnswers.get(game.url_slug ?? '') ?? `${name} is playable in a modern desktop browser.`,
    },
    ...(developer
      ? [
          {
            question: `Who developed ${name}?`,
            answer: `${name} is listed with developer information for ${developer}. You can also browse related games from the same developer or genre.`,
          },
        ]
      : []),
  ]
}

function getEnglishArticle(word: string) {
  return /^(?:[aeiou]|html)/i.test(word.trim()) ? 'an' : 'a'
}

function compactText(value: string) {
  return value.replace(/\s+/g, ' ').trim()
}

function truncateText(value: string, maxLength: number) {
  if (value.length <= maxLength) {
    return value
  }

  return `${value.slice(0, Math.max(0, maxLength - 3)).trim()}...`
}

export function buildGameDetailSeo(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || 'Retro Game'
  const platform = game.platform?.trim()
  const year = game.released_year?.trim()
  const categoryText = (game.categories ?? []).slice(0, 3).join(', ')
  const baseDescription = game.description ? compactText(game.description) : ''

  if (locale === 'zh-CN') {
    return {
      title: [`${name} 在线玩`, platform, year, '浏览器免下载']
        .filter(Boolean)
        .join(' | '),
      description: truncateText(
        baseDescription ||
          `在线游玩 ${name}${platform ? ` ${platform}` : ''} 复古游戏，浏览器直接启动，无需下载。`,
        155,
      ),
      keywords: [
        `${name} 在线玩`,
        `${name} online`,
        platform ? `${platform} 游戏在线玩` : '',
        categoryText,
        '复古游戏',
        '浏览器游戏',
        '免下载游戏',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }

  if (locale === 'ja') {
    return {
      title: [`${name} をオンラインでプレイ`, platform, year, 'ダウンロード不要']
        .filter(Boolean)
        .join(' | '),
      description: truncateText(
        baseDescription ||
          `${name}${platform ? ` for ${platform}` : ''} をブラウザーでそのままプレイ。ダウンロード不要です。`,
        155,
      ),
      keywords: [
        `${name} オンライン`,
        `${name} play online`,
        platform ? `${platform} ゲーム` : '',
        categoryText,
        'レトロゲーム',
        'ブラウザーゲーム',
        'ダウンロード不要',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }

  const seoTitle =
    name.length <= 24
      ? `Play ${name} Online Free — No Download`
      : `Play ${name} Online Free`

  const enrichedDescription = baseDescription
    ? baseDescription.length < 95
      ? `${baseDescription} Play ${name} free in your browser with no download or signup.`
      : baseDescription
    : `Play ${name} free online in your browser. No download or signup required.`

  return {
    title: seoTitle,
    description: truncateText(enrichedDescription, 155),
    keywords: '',
  }
}
