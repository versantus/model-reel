import { describe, expect, it } from 'vitest'
import { findDemoBySlug, slugify } from './useDeepLink'

const demos = [
  { sim: { id: 'lazy-vs-detailed-prompt', title: 'ChatGPT — Lazy prompt vs. detailed prompt' } },
  { sim: { id: 'claude-chat-demo', title: 'Claude Chat Demo' } },
]

describe('demo deep links', () => {
  it('matches a demo by id so ?demo= still works', () => {
    expect(findDemoBySlug('lazy-vs-detailed-prompt', demos)?.sim.id).toBe('lazy-vs-detailed-prompt')
  })

  it('matches a demo by title slug', () => {
    expect(findDemoBySlug(slugify(demos[1].sim.title), demos)?.sim.id).toBe('claude-chat-demo')
  })

  it('returns undefined for an unknown slug', () => {
    expect(findDemoBySlug('missing-demo', demos)).toBeUndefined()
  })
})
