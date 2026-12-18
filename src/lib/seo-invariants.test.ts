import { describe, expect, it } from 'vitest'

import { getGameGuide } from '#/lib/game-guides'
import { buildGameDetailSeo, getGameDetailFaqs } from '#/lib/i18n'
import {
  gameTopicCategories,
  getGamesByTopicCategory,
  getRelatedLaunchGames,
  isIndexablePath,
  launchCatalog,
  siteDescription,
} from '#/lib/launch-catalog'
import { getDocumentLang } from '#/lib/seo'

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length
}

describe('SEO and AdSense catalog invariants', () => {
  it('connects every game page with at least 6 inbound links (0 orphans)', () => {
    const inbound = new Map<string, number>()
    for (const entry of launchCatalog) {
      inbound.set(entry.id, 1) // One homepage link per game
    }

    for (const entry of launchCatalog) {
      const related = getRelatedLaunchGames(entry.id, 6)
      expect(related).toHaveLength(6)
      for (const target of related) {
        const targetId = target.url_slug ?? ''
        expect(targetId).not.toBe(entry.id)
        inbound.set(targetId, (inbound.get(targetId) ?? 0) + 1)
      }
    }

    for (const [id, count] of inbound.entries()) {
      expect(count, `Game ${id} inbound link count`).toBeGreaterThanOrEqual(6)
    }
  })

  it('keeps the homepage and category game counts in sync with the catalog', () => {
    expect(siteDescription).toContain(`Play ${launchCatalog.length} free`)
    for (const category of gameTopicCategories) {
      const count = getGamesByTopicCategory(category.slug).length
      expect(category.metaDescription).toContain(`Play ${count} free`)
    }
  })

  it('partitions all games cleanly across 6 indexable topic category hubs', () => {
    expect(gameTopicCategories).toHaveLength(6)
    const coveredIds = new Set<string>()

    for (const category of gameTopicCategories) {
      const games = getGamesByTopicCategory(category.slug)
      expect(games.length, `Category ${category.slug} count`).toBeGreaterThanOrEqual(6)
      expect(category.metaTitle.length).toBeLessThanOrEqual(58)
      expect(category.metaDescription.length).toBeGreaterThanOrEqual(110)
      expect(category.metaDescription.length).toBeLessThanOrEqual(155)
      expect(isIndexablePath(`/category/${category.slug}`)).toBe(true)

      for (const game of games) {
        coveredIds.add(game.url_slug ?? '')
      }
    }

    expect(coveredIds.size).toBe(launchCatalog.length)
  })

  it('provides at least 150 unique editorial words for every single game page', () => {
    for (const entry of launchCatalog) {
      const guide = getGameGuide(entry.id)
      expect(guide, `Missing guide for ${entry.id}`).toBeDefined()
      expect(guide!.tips).toHaveLength(3)

      const combinedText = [
        entry.metadata.description ?? '',
        guide!.overview,
        entry.metadata.how_to_play ?? '',
        guide!.tips.join(' '),
        guide!.bestFor,
      ].join(' ')

      const words = countWords(combinedText)
      expect(words, `Thin editorial content for ${entry.id}: ${words} words`).toBeGreaterThanOrEqual(150)
    }
  })

  it('keeps all English game titles concise and descriptions descriptive', () => {
    for (const entry of launchCatalog) {
      const seo = buildGameDetailSeo(entry.metadata, 'en')
      expect(seo.title.startsWith(`Play ${entry.metadata.name} Online`)).toBe(true)
      expect(seo.title.length, `Title too long for ${entry.id}: ${seo.title}`).toBeLessThanOrEqual(58)
      expect(seo.description.length, `Description too short for ${entry.id}`).toBeGreaterThanOrEqual(90)
      expect(seo.description.length, `Description too long for ${entry.id}`).toBeLessThanOrEqual(155)
      expect(seo.keywords).toBe('')
    }
  })

  it('gives each game a distinct gameplay problem and specific control advice', () => {
    const questions = new Set<string>()
    const answers = new Set<string>()
    for (const { metadata, id } of launchCatalog) {
      const items = getGameDetailFaqs(metadata, 'en')
      expect(items, id).toHaveLength(2)
      expect(items[0].question, id).toMatch(/\?$/)
      expect(items[1].question).toContain(metadata.name)
      for (const { question, answer } of items) {
        expect(answer, id).not.toMatch(/emulator/i)
        expect(questions.has(question), id).toBe(false)
        expect(answers.has(answer), id).toBe(false)
        questions.add(question)
        answers.add(answer)
      }
    }
  })

  it('uses grammatically correct FAQ text without "a HTML5"', () => {
    for (const entry of launchCatalog) {
      const faqs = getGameDetailFaqs(entry.metadata, 'en')
      for (const item of faqs) {
        expect(item.answer).not.toContain('a HTML5')
      }
    }
  })

  it('defaults document lang to English on unknown/404 paths', () => {
    expect(getDocumentLang('/')).toBe('en')
    expect(getDocumentLang('/en/games/minesweeper')).toBe('en')
    expect(getDocumentLang('/nonexistent-404-page')).toBe('en')
    expect(getDocumentLang('/about')).toBe('en')
    expect(getDocumentLang('/category/logic-puzzles')).toBe('en')
  })

  it('marks homepage, categories, all games, and trust/policy pages as indexable, but not /play', () => {
    expect(isIndexablePath('/')).toBe(true)
    expect(isIndexablePath('/about')).toBe(true)
    expect(isIndexablePath('/contact')).toBe(true)
    expect(isIndexablePath('/privacy')).toBe(true)
    expect(isIndexablePath('/terms')).toBe(true)
    expect(isIndexablePath('/category/logic-puzzles')).toBe(true)
    expect(isIndexablePath('/games/minesweeper')).toBe(true)
    expect(isIndexablePath('/games/roadster-rush')).toBe(true)
    expect(isIndexablePath('/games/minesweeper/play')).toBe(false)
  })
})
