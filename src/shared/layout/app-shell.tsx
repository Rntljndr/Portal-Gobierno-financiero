import { Outlet } from 'react-router'
import { AiAssistantDock, useAiAssistant } from '@/shared/ui'
import { RoleProvider } from '@/shared/context/role-provider'
import { MesCierreProvider } from '@/shared/context/mes-cierre-provider'
import { ForecastProvider } from '@/pages/forecast/lib/forecast-store'
import { RealesComparisonsProvider } from '@/pages/reales/lib/reales-comparisons-provider'
import { useRastreoMigas } from '@/shared/lib/migas'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'

export function AppShell() {
  useRastreoMigas()
  // El agente vive en la barra superior; al abrirse se despliega desde la derecha y el sidebar se comprime.
  const assistant = useAiAssistant()
  const agentOpen = assistant.chatOpen && !assistant.minimized
  return (
    <RoleProvider>
      <ForecastProvider>
        <MesCierreProvider>
          <RealesComparisonsProvider>
            {/* Fijo a la ventana: la página no puede desplazarse y dejar un hueco bajo las barras fijas. Al imprimir vuelve al flujo normal. */}
            <div className="fixed inset-0 flex print:static print:h-auto">
              <Sidebar forceCollapsed={agentOpen} />
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <Topbar assistant={assistant} />
                <div className="flex-1 overflow-y-auto overscroll-y-contain bg-background">
                  <Outlet />
                </div>
              </div>
              <AiAssistantDock assistant={assistant} />
            </div>
          </RealesComparisonsProvider>
        </MesCierreProvider>
      </ForecastProvider>
    </RoleProvider>
  )
}
