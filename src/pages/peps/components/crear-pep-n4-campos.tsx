import type { ReactNode } from 'react'
import { Button, Icon, Select, Tag } from '@/shared/ui'
import { banderaPaisOpciones, cecoOpciones, crearPepAreaOpciones, crearPepPaisOpciones, cuentaContableOpciones, destinoOpciones } from '@/data/peps'
import type { useCrearPepN4 } from '../lib/use-crear-pep-n4'
import { ESTADO_CODIGO, LARGO_CODIGO } from '../lib/codigo-pep'

const label = 'mb-1.5 block text-[12px] font-semibold text-cs-gris-oscuro'

function Field({ children, text, required }: { children: ReactNode; text: string; required?: boolean }) {
  return (
    <div>
      <label className={label}>
        {text} {required && <span className="text-[#DC2626]">*</span>}
      </label>
      {children}
    </div>
  )
}

/** Campos País/Área/Cuenta Contable, Bandera/Destino/Centro de Costos y "Contrato en dólares" —
 * extraído de CrearPepN4Drawer para mantenerlo bajo el límite de líneas del linter. La cascada
 * Gerencia Padre > Gerencia > Equipo vive aparte en CrearPepN4GerenciaSection, porque puede repetirse
 * una vez por ejercicio (ver useCrearPepN4). */
export function CrearPepN4Campos({ s }: { s: ReturnType<typeof useCrearPepN4> }) {
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        <Field text="País" required>
          <Select value={s.form.pais} onChange={s.setPais} options={crearPepPaisOpciones} />
        </Field>
        <Field text="Área" required>
          <Select value={s.form.area} onChange={s.setArea} options={crearPepAreaOpciones} disabled={!s.form.pais} placeholder={s.form.pais ? 'Seleccionar área' : 'Selecciona un país primero'} />
        </Field>
        <Field text="Cuenta Contable" required>
          <Select value={s.form.cuenta} onChange={s.setCuenta} options={cuentaContableOpciones} />
        </Field>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <Field text="Bandera" required>
          <Select value={s.form.bandera} onChange={s.setBandera} options={banderaPaisOpciones.map((b) => `${b.emoji} ${b.label}`)} />
        </Field>
        <Field text="Destino" required>
          <Select value={s.form.destino} onChange={s.setDestino} options={destinoOpciones} />
        </Field>
        <Field text="Centro de Costos">
          <Select value={s.form.ceco} onChange={s.setCeco} options={cecoOpciones} />
        </Field>
      </div>
    </>
  )
}

export function CrearPepN4ContratoDolares({ s }: { s: ReturnType<typeof useCrearPepN4> }) {
  return (
    <label className="mt-5 flex items-start gap-2.5">
      <input type="checkbox" checked={s.form.contratoDolares} onChange={(e) => s.setContratoDolares(e.target.checked)} className="mt-0.5 size-4 accent-primary" />
      <span>
        <span className="block text-[13px] font-medium text-foreground">Contrato en dólares</span>
        <span className="block text-[11.5px] text-muted-foreground">El servicio será planificado y gestionado en USD.</span>
      </span>
    </label>
  )
}

/** Código del PEP N4: campo numérico de 4 dígitos que siempre trae uno autogenerado; se puede escribir uno a mano o
 * volver al último autogenerado. Debajo, el estado del código (ver `codigo-pep`). */
export function CrearPepN4Codigo({ s }: { s: ReturnType<typeof useCrearPepN4> }) {
  const e = s.estado
  const meta = e ? ESTADO_CODIGO[e.estado] : null
  const ayuda = !e
    ? `El código debe tener ${LARGO_CODIGO} dígitos.`
    : e.estado === 'utilizado'
      ? `Ya lo usa el PEP vigente ${e.pep}. Elige otro código.`
      : e.estado === 'reutilizado'
        ? `Era del PEP ${e.pep}, dado de baja: se puede reutilizar.`
        : e.estado === 'manual'
          ? 'Código escrito a mano, no usado por ningún PEP.'
          : 'Siguiente código correlativo.'
  return (
    <Field text="Código" required>
      <div className="flex gap-2">
        {/* El estado del código va dentro del campo, a la derecha de los dígitos. */}
        <div className="relative min-w-0 flex-1">
          <input
            value={s.codigo}
            onChange={(ev) => s.setCodigo(ev.target.value)}
            inputMode="numeric"
            maxLength={LARGO_CODIGO}
            placeholder="0000"
            aria-invalid={!e || e.estado === 'utilizado'}
            aria-describedby="codigo-pep-ayuda"
            className={`h-10 w-full rounded-lg border bg-white pr-40 pl-3 text-[13px] font-semibold tracking-[0.15em] text-foreground tabular-nums outline-none focus:border-primary ${!e || e.estado === 'utilizado' ? 'border-destructive' : 'border-border'}`}
          />
          {meta && (
            <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">
              <Tag color={meta.color} size="sm">
                {meta.label}
              </Tag>
            </span>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="size-10 shrink-0 p-0"
          disabled={e?.estado === 'autogenerado'}
          onClick={s.traerAutogenerado}
          title="Traer último autogenerado"
          aria-label="Traer último autogenerado"
        >
          <Icon name="restore" size={15} color="currentColor" />
        </Button>
      </div>
      <div id="codigo-pep-ayuda" className={`mt-1.5 text-[11.5px] ${e?.estado === 'utilizado' || !e ? 'text-destructive' : 'text-muted-foreground'}`}>
        {ayuda}
      </div>
    </Field>
  )
}

export { Field }
