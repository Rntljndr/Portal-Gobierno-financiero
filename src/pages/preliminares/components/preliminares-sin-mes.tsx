import { useNavigate } from 'react-router'
import { Alert, Badge, Breadcrumb, Button, Icon, IconBox } from '@/shared/ui'
import { currentExercise } from '@/data/exercises'
import { monthLabelsShort } from '@/data/reporteria'
import { useMesCierre } from '@/shared/context/use-mes-cierre'
import { MIGAS } from '@/shared/lib/migas'

/** Preliminares cuando diciembre ya tiene cierre contable: no queda ningún mes del ejercicio con reales
 * preliminares. Antes del Cierre de año lleva a Reales para cerrarlo; después, avisa que enero del año siguiente
 * llega con la primera sincronización de SAP. */
export function PreliminaresSinMes() {
  const navigate = useNavigate()
  const { cierres, cierreAnio } = useMesCierre()
  const anio = currentExercise.year
  const siguiente = anio + 1
  const diciembre = cierres.at(-1)
  const anioCerrado = cierreAnio?.anio === anio

  return (
    <div className="h-full overflow-y-auto">
      <Breadcrumb items={[...MIGAS.enCurso, { label: 'Preliminares' }]} />
      <div className="flex flex-wrap items-center gap-2.5 p-[10px_32px_18px]">
        <span className="text-[26px] leading-tight font-bold tracking-tight text-primary">Preliminares</span>
        <Badge variant={anioCerrado ? 'primary' : 'neutral'}>{anioCerrado ? `Enero ${siguiente}` : `Ejercicio ${anio} · sin mes abierto`}</Badge>
      </div>
      {diciembre && !anioCerrado && (
        <Alert variant="success" className="mx-8 mb-4" title={<>Cierre contable de <strong>{diciembre.mes.toLowerCase()}</strong> hecho</>}>
          Lo hizo {diciembre.usuario} el {diciembre.fecha}. Los datos ya están en Reales.
        </Alert>
      )}
      <section className="mx-8 mb-8 rounded-2xl border border-border bg-white px-10 py-12 text-center">
        <IconBox icon={anioCerrado ? 'calendar' : 'check'} variant={anioCerrado ? 'info' : 'success'} size="lg" className="mx-auto" />
        <h2 className="mt-4 text-lg font-bold text-foreground">{anioCerrado ? `Preliminares de enero ${siguiente}` : `No hay preliminares para ${anio}`}</h2>
        <p className="mx-auto mt-1.5 max-w-[580px] text-[13px] leading-relaxed text-muted-foreground">
          {anioCerrado
            ? `El año ${anio} se cerró el ${cierreAnio.fecha} y el ejercicio ${siguiente} pasó a Ejercicio en curso. Los preliminares de enero aparecerán acá con la primera sincronización nocturna de SAP.`
            : `Los 12 meses del ejercicio ${anio} ya tienen cierre contable, así que no queda ningún mes con reales preliminares. Enero ${siguiente} aparecerá acá cuando se cierre el año.`}
        </p>
        <LineaMeses siguiente={siguiente} abierto={anioCerrado} />
        <Alert
          variant="info"
          className="mx-auto mt-8 max-w-[760px] text-left"
          action={
            <Button variant={anioCerrado ? 'outline' : 'primary'} onClick={() => navigate('/reales')}>
              {anioCerrado ? `Ver Reales ${anio}` : `Ir a Reales ${anio}`} <Icon name="arrow_right" size={16} color="currentColor" />
            </Button>
          }
        >
          {anioCerrado ? (
            <>Los reales de {anio} quedan en solo lectura. Puedes consultarlos en Reales.</>
          ) : (
            <>
              Si hace falta ajustar algún real de {anio}, hazlo en Reales con la <strong>Carga masiva N7</strong>. Cuando termines, cierra el año desde ahí con{' '}
              <strong>Cierre de año {anio}</strong>.
            </>
          )}
        </Alert>
      </section>
    </div>
  )
}

/** Los 12 meses con cierre contable y, al final, enero del año siguiente (pendiente o ya abierto). */
function LineaMeses({ siguiente, abierto }: { siguiente: number; abierto: boolean }) {
  return (
    <ol aria-label="Meses del ejercicio" className="mt-7 flex flex-wrap items-center justify-center gap-2">
      {monthLabelsShort.map((m) => (
        <li key={m}>
          <Badge variant="success">
            <Icon name="check" size={10} color="currentColor" /> {m}
          </Badge>
        </li>
      ))}
      <li aria-hidden className="mx-1 h-px w-6 bg-border-strong" />
      <li>
        <Badge variant={abierto ? 'primary' : 'neutral'} className={abierto ? undefined : 'border border-dashed border-border-strong bg-white'}>
          <Icon name={abierto ? 'calendar' : 'lock'} size={10} color="currentColor" /> Ene {siguiente}
        </Badge>
      </li>
    </ol>
  )
}
