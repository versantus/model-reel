import { DesktopShell } from './components/desktop/DesktopShell'
import { PlayShell } from './components/player/PlayShell'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useDeepLink } from './hooks/useDeepLink'
import { usePlayMode } from './hooks/usePlayMode'

function App() {
  useKeyboardShortcuts()
  useDeepLink()
  const playMode = usePlayMode()
  return playMode.active ? <PlayShell /> : <DesktopShell />
}

export default App
