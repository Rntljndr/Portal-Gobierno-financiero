import { AiAssistantIcon } from './ai-assistant-icon'
import { AiAssistantPanel } from './ai-assistant-panel'
import { useAiAssistant } from './lib/use-ai-assistant'

type AiAssistant = ReturnType<typeof useAiAssistant>


/** Icono del agente para la barra superior (al lado del selector de país). */
export function AiAssistantTopbarIcon({ assistant: a }: { assistant: AiAssistant }) {
  return <AiAssistantIcon inline active={a.chatOpen && !a.minimized} onClick={a.toggle} unread={a.minimized ? a.unread : 0} />
}

/** Panel del agente acoplado a la izquierda del contenido; se despliega de izquierda a derecha. */
export function AiAssistantDock({ assistant: a }: { assistant: AiAssistant }) {
  if (!a.chatOpen || a.minimized) return null
  return (
    <AiAssistantPanel
      docked
      msgs={a.msgs}
      sugsHidden={a.sugsHidden}
      input={a.input}
      onInputChange={a.setInput}
      onSend={a.sendMsg}
      onMinimize={() => a.setMinimized(true)}
      onClose={() => {
        a.setChatOpen(false)
        a.setUnread(0)
      }}
      endRef={a.endRef}
    />
  )
}

/** Variante flotante original (abajo a la derecha). */
export function AiAssistantButton() {
  const a = useAiAssistant()

  return (
    <>
      <AiAssistantIcon onClick={a.toggle} unread={a.minimized ? a.unread : 0} />
      {a.chatOpen && !a.minimized && (
        <AiAssistantPanel
          msgs={a.msgs}
          sugsHidden={a.sugsHidden}
          input={a.input}
          onInputChange={a.setInput}
          onSend={a.sendMsg}
          onMinimize={() => a.setMinimized(true)}
          onClose={() => {
            a.setChatOpen(false)
            a.setUnread(0)
          }}
          endRef={a.endRef}
        />
      )}
    </>
  )
}
