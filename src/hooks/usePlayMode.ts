import { useEffect, useState } from 'react'
import { useEditorStore } from '../store/editor-store'
import {
  readPlayLocation,
  resolvePlayMode,
  type PlayLocation,
  type PlayModeDecision,
} from '../play/play-mode'

function currentLocation(): PlayLocation {
  return readPlayLocation()
}

export function usePlayMode(): PlayModeDecision {
  const editorVisible = useEditorStore((s) => s.isEditorVisible)
  const [location, setLocation] = useState<PlayLocation>(currentLocation)
  const [width, setWidth] = useState(() => (
    typeof window === 'undefined' ? 1280 : window.innerWidth
  ))

  useEffect(() => {
    const syncSize = () => setWidth(window.innerWidth)
    const syncLocation = () => setLocation(currentLocation())
    window.addEventListener('resize', syncSize)
    window.addEventListener('popstate', syncLocation)
    return () => {
      window.removeEventListener('resize', syncSize)
      window.removeEventListener('popstate', syncLocation)
    }
  }, [])

  const decision = resolvePlayMode({
    ...location,
    width,
    editorVisible,
  })

  useEffect(() => {
    document.documentElement.classList.toggle('play-mode', decision.active)
    return () => document.documentElement.classList.remove('play-mode')
  }, [decision.active])

  return decision
}
