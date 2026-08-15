import { describe, expect, it } from 'vitest'
import {
  PHONE_FIT_MAX_WIDTH,
  isEmbedQuery,
  isPhoneFitWidth,
  isPlayPath,
  normalizePathname,
  resolvePlayMode,
} from './play-mode'

describe('play-mode detection', () => {
  it('treats /play as a play route, ignoring trailing slashes', () => {
    expect(isPlayPath('/play')).toBe(true)
    expect(isPlayPath('/play/')).toBe(true)
    expect(isPlayPath('/')).toBe(false)
    expect(isPlayPath('/editor')).toBe(false)
    expect(normalizePathname('/play/')).toBe('/play')
  })

  it('treats embed=1 or embed=true as embed mode', () => {
    expect(isEmbedQuery('?embed=1')).toBe(true)
    expect(isEmbedQuery('embed=1')).toBe(true)
    expect(isEmbedQuery('?demo=lazy-vs-detailed-prompt&embed=true')).toBe(true)
    expect(isEmbedQuery('?embed=0')).toBe(false)
    expect(isEmbedQuery('?demo=lazy-vs-detailed-prompt')).toBe(false)
  })

  it('uses 640px as the phone-fit breakpoint so ~390px phones qualify', () => {
    expect(PHONE_FIT_MAX_WIDTH).toBe(640)
    expect(isPhoneFitWidth(390)).toBe(true)
    expect(isPhoneFitWidth(640)).toBe(true)
    expect(isPhoneFitWidth(641)).toBe(false)
    expect(isPhoneFitWidth(1280)).toBe(false)
  })

  it('auto-enables play mode on a phone-width viewport', () => {
    const decision = resolvePlayMode({
      pathname: '/',
      search: '?demo=lazy-vs-detailed-prompt',
      width: 390,
    })
    expect(decision.active).toBe(true)
    expect(decision.forced).toBe(false)
    expect(decision.phoneFit).toBe(true)
    expect(decision.embed).toBe(false)
  })

  it('keeps the desktop shell on a wide viewport with only ?demo=', () => {
    const decision = resolvePlayMode({
      pathname: '/',
      search: '?demo=lazy-vs-detailed-prompt',
      width: 1280,
    })
    expect(decision.active).toBe(false)
    expect(decision.forced).toBe(false)
  })

  it('forces play mode for ?embed=1 at any width', () => {
    const decision = resolvePlayMode({
      pathname: '/',
      search: '?demo=lazy-vs-detailed-prompt&embed=1',
      width: 1440,
    })
    expect(decision.active).toBe(true)
    expect(decision.forced).toBe(true)
    expect(decision.embed).toBe(true)
  })

  it('forces play mode for /play at any width', () => {
    const decision = resolvePlayMode({
      pathname: '/play',
      search: '?demo=lazy-vs-detailed-prompt',
      width: 1440,
    })
    expect(decision.active).toBe(true)
    expect(decision.forced).toBe(true)
    expect(decision.embed).toBe(false)
  })

  it('lets the desktop editor win over auto phone-fit, but not over forced play', () => {
    expect(resolvePlayMode({
      pathname: '/',
      search: '?demo=lazy-vs-detailed-prompt',
      width: 390,
      editorVisible: true,
    }).active).toBe(false)

    expect(resolvePlayMode({
      pathname: '/play',
      search: '?demo=lazy-vs-detailed-prompt',
      width: 390,
      editorVisible: true,
    }).active).toBe(true)
  })
})
