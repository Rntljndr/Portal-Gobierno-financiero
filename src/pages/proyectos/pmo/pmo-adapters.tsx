/**
 * Adaptadores del módulo PMO: las primitivas del prototipo (botón, estado, tarjeta, select, input, textarea
 * y drawer) renderizadas con los mismos componentes y estilos que usa Gestión de gastos.
 * Mantienen la interfaz que usaba el prototipo para no alterar campos ni comportamientos.
 */
import { Children, isValidElement, type HTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { Badge, Button, Card, Drawer, Select, Textarea } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { layoutClasses } from './pmo-classes'

/* ---------- Botón ---------- */
type PmoButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }

export function V({ variant = 'primary', className, type = 'button', ...props }: PmoButtonProps) {
  return <Button type={type} variant={variant} className={cn('h-auto min-h-[41px] py-2.5 whitespace-normal', className)} {...props} />
}

/* ---------- Estado -> Badge (el de estados de Forecast, Reales y Mis servicios) ---------- */
const TONE_VARIANT = { success: 'success', warning: 'warning', danger: 'destructive', info: 'primary', neutral: 'neutral' } as const

export function Io({ tone = 'info', children }: { tone?: keyof typeof TONE_VARIANT; children: ReactNode }) {
  return <Badge variant={TONE_VARIANT[tone] ?? 'primary'}>{children}</Badge>
}

/* ---------- Tarjeta / sección -> Card del portal ---------- */
export function H({ className, children, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <Card className={cn('min-w-0 p-0', className)} {...(props as HTMLAttributes<HTMLDivElement>)}>
      {children}
    </Card>
  )
}

/* ---------- Select nativo -> Select del portal ---------- */
const EMPTY = '__pmo_vacio__'

interface OptionData {
  value: string
  label: string
}

function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

function collectOptions(children: ReactNode, acc: OptionData[] = []): OptionData[] {
  Children.forEach(children, (child) => {
    if (!isValidElement<{ value?: string | number; children?: ReactNode }>(child)) return
    if (child.type === 'option') {
      const raw = child.props.value ?? textOf(child.props.children)
      const value = String(raw)
      acc.push({ value: value === '' ? EMPTY : value, label: textOf(child.props.children) })
    } else {
      collectOptions(child.props.children, acc)
    }
  })
  return acc
}

type PSelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> & {
  onChange?: (e: { target: { value: string } }) => void
}

export function PSelect({ value, onChange, children, disabled, className, id, onBlur, ...aria }: PSelectProps) {
  const options = collectOptions(children)
  const current = value == null || value === '' ? EMPTY : String(value)
  const inline = !/(^|\s)w-/.test(className ?? '')
  return (
    <Select
      id={id}
      aria-label={aria['aria-label']}
      aria-invalid={aria['aria-invalid']}
      aria-describedby={aria['aria-describedby']}
      aria-required={aria['aria-required']}
      onBlur={onBlur as (() => void) | undefined}
      value={options.some((o) => o.value === current) ? current : ''}
      onChange={(v) => onChange?.({ target: { value: v === EMPTY ? '' : v } })}
      options={options}
      placeholder={options[0]?.label}
      disabled={disabled}
      className={cn(inline && 'w-auto min-w-[11rem]', layoutClasses(className), /border-destructive/.test(className ?? '') && 'border-destructive')}
    />
  )
}

/* ---------- Input nativo -> campo de formulario de Gestión de gastos (crear servicio / crear forecast) ---------- */
const FIELD =
  'h-10 rounded-lg border border-border bg-white px-3 text-[13px] text-foreground outline-none placeholder:text-muted-foreground hover:border-border-strong focus:border-primary disabled:cursor-not-allowed disabled:bg-surface-disabled disabled:text-text-disabled'

export function PInput({ className, type, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  if (type === 'checkbox' || type === 'radio') return <input type={type} className={cn('size-4 accent-primary', className)} {...props} />
  if (type === 'file') return <input type={type} className={className} {...props} />
  return <input type={type} className={cn(layoutClasses(className), FIELD, /border-destructive/.test(className ?? '') && 'border-destructive')} {...props} />
}

export function PTextarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Textarea className={cn(className, 'resize-y px-3 py-2 text-[13px]', /border-destructive/.test(className ?? '') && 'border-destructive')} {...props} />
}

/* ---------- Ficha lateral -> Drawer del portal ---------- */
export function PmoDrawer({ open, onClose, eyebrow, title, subtitle, footer, half, children }: { open: boolean; onClose: () => void; eyebrow: string; title: string; subtitle: string; footer?: ReactNode; half?: boolean; children: ReactNode }) {
  return (
    <Drawer open={open} onClose={onClose} eyebrow={eyebrow} title={title} subtitle={subtitle} footer={footer} wide half={half}>
      {children}
    </Drawer>
  )
}
