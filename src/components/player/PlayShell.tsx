import { ChatGptTabView } from '../chatgpt/ChatGptTabView'
import { ChatTabView } from '../desktop/ChatTabView'
import { CoworkTabView } from '../desktop/CoworkTabView'
import { CodeTabView } from '../desktop/CodeTabView'
import { ClaudeCodeGuiView } from '../desktop/ClaudeCodeGuiView'
import { PlaybackControls } from '../layout/PlaybackControls'
import { useSimulationStore } from '../../store/simulation-store'
import { useEditorStore } from '../../store/editor-store'

export function PlayShell() {
  const simulation = useSimulationStore((s) => s.simulation)
  const activeView = useEditorStore((s) => s.activeView)
  const view = simulation?.productType ?? activeView

  return (
    <div
      className="play-shell h-full w-full max-w-full min-w-0 overflow-x-hidden flex flex-col bg-white"
      data-play-mode="true"
    >
      <div className="flex-1 min-h-0 min-w-0 overflow-hidden">
        {!simulation ? (
          <PlayLanding />
        ) : view === 'chatgpt' ? (
          <ChatGptTabView compact />
        ) : view === 'claude-chat' ? (
          <ChatTabView compact />
        ) : view === 'claude-cowork' ? (
          <CoworkTabView compact />
        ) : view === 'claude-code-gui' ? (
          <ClaudeCodeGuiView />
        ) : (
          <CodeTabView />
        )}
      </div>

      {simulation && (
        <div className="shrink-0 w-full min-w-0">
          <PlaybackControls variant="play" />
        </div>
      )}
    </div>
  )
}

function PlayLanding() {
  return (
    <div className="h-full flex items-center justify-center px-6 bg-white">
      <p className="text-sm text-neutral-500 text-center">
        No simulation loaded. Open a demo with <code className="text-neutral-700">?demo=</code>.
      </p>
    </div>
  )
}
