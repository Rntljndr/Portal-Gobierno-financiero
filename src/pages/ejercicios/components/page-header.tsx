import { Breadcrumb, Icon, PageHeader } from '@/shared/ui'

export function EjerciciosPageHeader() {
  return (
    <>
      <Breadcrumb items={[{ label: 'SIP', to: '/' }, { label: 'Gestión de gastos' }]} />
      <PageHeader
        title="Gestión de gastos"
        subtitle="Ejercicio en curso, plan y ejercicios anteriores"
        action={
          <div className="flex items-center gap-2.5 rounded-[9px] border border-[#B6E7CC] bg-[#E1FBEF] px-3.5 py-2 text-[13px] font-bold text-[#1F6F47]">
            <Icon name="check" size={13} color="#1F6F47" stroke={2.6} />
            Ejercicio 2027 aperturado
          </div>
        }
      />
    </>
  )
}
