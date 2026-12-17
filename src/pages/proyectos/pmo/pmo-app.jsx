// @ts-nocheck
/* eslint-disable */
/**
 * Módulo PMO · Gestión de Proyectos.
 *
 * Generado desde el prototipo "PMO-prototipo_v2.html" (bundle de producción) con el script
 * scratchpad/transform.py: conserva íntegros los campos, textos, datos de ejemplo, validaciones y
 * flujos (propuestas, revisión/aprobación, PEP, Cartera Activa, reportes de avance, proyección,
 * solicitudes, riesgos, métricas, cierre e Implementados). Las primitivas visuales del prototipo
 * (botón, estado, tarjeta, selects, inputs, textareas, drawer, encabezado y navegación) se
 * renderizan con los componentes del portal vía ./pmo-adapters. Homologado con Gestión de gastos (Modal,
 * Toast, Alert, Badge, Card, KpiCard, EmptyState, Pagination, filtros, StatusTabs, ProgressBar, VolverBar e Icon).
 */
import * as k from 'react'
import * as B from 'react/jsx-runtime'
import {
  Link as Hi,
  NavLink as Ui,
  useParams as Sr,
  useSearchParams as Ki,
  Navigate as Yr,
  Outlet as Xr,
  useNavigate as vr,
} from 'react-router'
import { useBlocker, useBeforeUnload } from 'react-router'
import * as ReactDOM from 'react-dom'
import {
  Root as DialogRoot,
  Trigger as DialogTrigger,
  Portal as DialogPortal,
  Overlay as DialogOverlay,
  Content as DialogContent,
  Title as DialogTitle,
  Description as DialogDescription,
  Close as DialogClose,
} from '@radix-ui/react-dialog'
import { cn as z } from '@/shared/lib/utils'
import { V, Io, H, PSelect, PInput, PTextarea, PmoDrawer } from './pmo-adapters'
import { PmoShell } from './pmo-shell'
import { PmoFeedbackHost, PmoStatus } from './pmo-feedback-host'
import { ASK, pmoAsk, pmoNotice, pmoToast } from './pmo-feedback'
import { PDetails, PEmpty, PmoPagination, PSummary, PTd, PTh, PThead, PTr, SortTh } from './pmo-table'
import { usePmoTable } from './pmo-table-state'
import { pmoIcon } from './pmo-icons'
import { PmoInlineSearch, PmoMultiFilter, PmoSheet } from './pmo-dialogs'
import { PmoFilterField, PmoFilterToggle, PmoFiltersPanel, PmoResultCount, PmoSwitchField, PmoTabs } from './pmo-filters'
import { filterInputClass } from './pmo-classes'
import { Alert, BulkUploadDropzone, Button, ColumnsDrawer, Icon, KpiCard, Modal, MultiSelect, ProgressBar, Switch } from '@/shared/ui'
import { formatCompact } from '@/shared/lib/format'
import { useRole } from '@/shared/context/use-role'
import { pmoScrollTop, pmoReload } from './pmo-nav'
import { ViewModeToggle } from '@/pages/mis-servicios/components/view-mode-toggle'
import './pmo-scroll.css'

var qs = (e) => e?.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase()
function Js(e, t, n = []) {
  if (t == null) throw Error(`[lucide]: iconNode is required when icon name is used`)
  return { name: qs(e), size: 24, node: t, ...(n.length > 0 ? { aliases: n } : {}) }
}
var Ys = (e) => {
    let t = ``,
      n = !1
    for (let r of e)
      r === `-` || r === `_` || r <= ` `
        ? (n = t.length > 0)
        : (t.length === 0 ? (t += r.toLowerCase()) : (t += n ? r.toUpperCase() : r), (n = !1))
    return t
  },
  Xs = (e) => {
    let t = Ys(e)
    return t.charAt(0).toUpperCase() + t.slice(1)
  },
  Zs = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  Qs = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    'stroke-width': 2,
    'stroke-linecap': `round`,
    'stroke-linejoin': `round`,
  }
function $s(e) {
  return e != null
}
function ec(e, t = {}) {
  let n = t.attributeNames ?? {},
    r = (e) => n[e] ?? e,
    i = e.size ?? e.width ?? Qs.width,
    a = e.size ?? e.height ?? Qs.height,
    o = e.aliases?.filter((e) => typeof e == `string` && e.trim() !== ``).map((e) => `lucide-${e}`) ?? [],
    s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
    c = t.className?.split(` `).filter(Boolean) ?? [],
    l = t.includeDefaultClasses === !1 ? Zs(...c) : Zs(`lucide`, ...s, ...c),
    u = t.absoluteStrokeWidth
      ? (Number(t.strokeWidth ?? Qs[`stroke-width`]) * Number(e.size ?? e.width ?? Qs.width)) / Number(t.size ?? t.width ?? Qs.width)
      : (t.strokeWidth ?? Qs[`stroke-width`])
  return [
    `svg`,
    {
      ...Object.entries(Qs).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
      ...(`color` in t && t.color && { [r(`stroke`)]: t.color }),
      ...(`size` in t && $s(t.size) && { [r(`width`)]: t.size, [r(`height`)]: t.size }),
      ...(`width` in t && $s(t.width) && { [r(`width`)]: t.width }),
      ...(`height` in t && $s(t.height) && { [r(`height`)]: t.height }),
      [r(`stroke-width`)]: u,
      ...(l && { [r(`class`)]: l }),
      [r(`viewBox`)]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === !1 ? { [r(`aria-hidden`)]: `true` } : {}),
      ...(`attributes` in t && t.attributes),
    },
    e.node.map((e) => {
      let [n, i, a] = e,
        o = t.nonScalingStroke ? { [r(`vector-effect`)]: `non-scaling-stroke`, ...i } : i
      return a ? [n, o, a] : [n, o]
    }),
  ]
}
function tc(e, t = {}) {
  return ec(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: `className`,
      'stroke-width': `strokeWidth`,
      'stroke-linecap': `strokeLinecap`,
      'stroke-linejoin': `strokeLinejoin`,
      'vector-effect': `vectorEffect`,
    },
  })
}
var nc = (e) => {
    for (let t in e) if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0
    return !1
  },
  rc = (0, k.createContext)({}),
  ic = () => (0, k.useContext)(rc),
  ac = (0, k.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: n,
        height: r,
        strokeWidth: i,
        absoluteStrokeWidth: a,
        nonScalingStroke: o,
        className: s = ``,
        children: c,
        iconNode: l = [],
        icon: u = { node: l, aliases: [], size: 24 },
        ...d
      },
      f,
    ) => {
      let {
          size: p = 24,
          strokeWidth: m = 2,
          absoluteStrokeWidth: h = !1,
          nonScalingStroke: g = !1,
          color: _ = `currentColor`,
          className: v = ``,
        } = ic() ?? {},
        y = !!c || nc(d),
        [b, x, S = []] = tc(u, {
          color: e ?? _,
          width: n ?? t ?? p,
          height: r ?? t ?? p,
          strokeWidth: i ?? m,
          absoluteStrokeWidth: a ?? h,
          nonScalingStroke: o ?? g,
          className: Zs(v, s),
          hasA11yProp: y,
          attributes: d,
        })
      return (0, k.createElement)(b, { ref: f, ...x }, [...S.map(([e, t]) => (0, k.createElement)(e, t)), ...(Array.isArray(c) ? c : [c])])
    },
  )
function oc(e, t = [], n = []) {
  let r = typeof e == `string` ? Js(e, t, n) : e,
    i = (0, k.forwardRef)(({ className: e, ...t }, n) => (0, k.createElement)(ac, { ref: n, icon: r, className: e, ...t }))
  return (r.name && (i.displayName = Xs(r.name)), i)
}
var sc = {
  name: `arrow-right`,
  size: 24,
  node: [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ],
}
sc.node
var cc = pmoIcon(`arrow_right`),
  lc = {
    name: `arrow-up-right`,
    size: 24,
    node: [
      [`path`, { d: `M7 7h10v10`, key: `1tivn9` }],
      [`path`, { d: `M7 17 17 7`, key: `1vkiza` }],
    ],
  }
lc.node
var uc = pmoIcon(`arrow_right`),
  dc = {
    name: `book-open`,
    size: 24,
    node: [
      [`path`, { d: `M12 5v16`, key: `1f6ucr` }],
      [
        `path`,
        {
          d: `M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,
          key: `1fyvmf`,
        },
      ],
    ],
  }
dc.node
var fc = pmoIcon(`info`),
  pc = {
    name: `calendar-days`,
    size: 24,
    node: [
      [`path`, { d: `M8 2v3`, key: `1ioesn` }],
      [`path`, { d: `M16 2v3`, key: `otl347` }],
      [`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` }],
      [`path`, { d: `M3 9h18`, key: `1pudct` }],
      [`path`, { d: `M8 13h.01`, key: `1sbv64` }],
      [`path`, { d: `M12 13h.01`, key: `y0uutt` }],
      [`path`, { d: `M16 13h.01`, key: `wip0gl` }],
      [`path`, { d: `M8 17h.01`, key: `p3bg7i` }],
      [`path`, { d: `M12 17h.01`, key: `p32p05` }],
      [`path`, { d: `M16 17h.01`, key: `ql8jdd` }],
    ],
  }
pc.node
var mc = pmoIcon(`calendar`),
  hc = {
    name: `chart-no-axes-combined`,
    size: 24,
    node: [
      [`path`, { d: `M12 16v5`, key: `zza2cw` }],
      [`path`, { d: `M16 14.639V21`, key: `1s85h0` }],
      [`path`, { d: `M20 10.656V21`, key: `q45596` }],
      [`path`, { d: `m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15`, key: `1fw8x9` }],
      [`path`, { d: `M4 18.463V21`, key: `1otddq` }],
      [`path`, { d: `M8 14.656V21`, key: `1t2idw` }],
    ],
  }
hc.node
var gc = pmoIcon(`chart`),
  _c = { name: `check`, size: 24, node: [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]] }
_c.node
var vc = pmoIcon(`check`),
  Da = { name: `chevron-down`, size: 24, node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]] }
Da.node
var Oa = pmoIcon(`chevron_down`),
  yc = {
    name: `circle-alert`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12`, key: `1pkeuh` }],
      [`line`, { x1: `12`, x2: `12.01`, y1: `16`, y2: `16`, key: `4dfq90` }],
    ],
    aliases: [`alert-circle`],
  }
yc.node
var bc = pmoIcon(`alert`),
  xc = {
    name: `circle-check`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `m16 9-5.5 5.5L8 12`, key: `xofnsj` }],
    ],
    aliases: [`check-circle-2`],
  }
xc.node
var Sc = pmoIcon(`circle_check`),
  Na = {
    name: `clipboard-check`,
    size: 24,
    node: [
      [`rect`, { width: `8`, height: `4`, x: `8`, y: `2`, rx: `1`, ry: `1`, key: `tgr4d6` }],
      [`path`, { d: `M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`, key: `116196` }],
      [`path`, { d: `m9 14 2 2 4-4`, key: `df797q` }],
    ],
  }
Na.node
var Pa = pmoIcon(`circle_check`),
  Cc = {
    name: `clipboard-list`,
    size: 24,
    node: [
      [`rect`, { width: `8`, height: `4`, x: `8`, y: `2`, rx: `1`, ry: `1`, key: `tgr4d6` }],
      [`path`, { d: `M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`, key: `116196` }],
      [`path`, { d: `M12 11h4`, key: `1jrz19` }],
      [`path`, { d: `M12 16h4`, key: `n85exb` }],
      [`path`, { d: `M8 11h.01`, key: `1dfujw` }],
      [`path`, { d: `M8 16h.01`, key: `18s6g9` }],
    ],
  }
Cc.node
var wc = pmoIcon(`edit`),
  Dc = {
    name: `database`,
    size: 24,
    node: [
      [`ellipse`, { cx: `12`, cy: `5`, rx: `9`, ry: `3`, key: `msslwz` }],
      [`path`, { d: `M3 5V19A9 3 0 0 0 21 19V5`, key: `1wlel7` }],
      [`path`, { d: `M3 12A9 3 0 0 0 21 12`, key: `mv7ke4` }],
    ],
  }
Dc.node
var Oc = pmoIcon(`dollar`),
  kc = {
    name: `download`,
    size: 24,
    node: [
      [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
      [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
      [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }],
    ],
  }
kc.node
var Ac = pmoIcon(`download`),
  Va = {
    name: `eye`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`, key: `1nclc0` },
      ],
      [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
    ],
  }
Va.node
var Ha = pmoIcon(`eye`),
  jc = {
    name: `file-check-corner`,
    size: 24,
    node: [
      [`path`, { d: `M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6`, key: `g5mvt7` }],
      [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
      [`path`, { d: `m14 20 2 2 4-4`, key: `15kota` }],
    ],
    aliases: [`file-check-2`],
  }
jc.node
var Mc = pmoIcon(`circle_check`),
  Ga = {
    name: `file-pen-line`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z`,
          key: `ukzhwg`,
        },
      ],
      [`path`, { d: `M14.487 7.858A1 1 0 0 1 14 7V2`, key: `1klhew` }],
      [`path`, { d: `M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516`, key: `rxaxab` }],
      [`path`, { d: `M8 18h1`, key: `13wk12` }],
    ],
    aliases: [`file-signature`],
  }
Ga.node
var Ka = pmoIcon(`edit`),
  Nc = {
    name: `folder-kanban`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z`,
          key: `1fr9dc`,
        },
      ],
      [`path`, { d: `M8 10v4`, key: `tgpxqk` }],
      [`path`, { d: `M12 10v2`, key: `hh53o1` }],
      [`path`, { d: `M16 10v6`, key: `1d6xys` }],
    ],
  }
Nc.node
var Pc = pmoIcon(`ejercicios`),
  Ya = {
    name: `funnel`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z`,
          key: `sc7q7i`,
        },
      ],
    ],
    aliases: [`filter`],
  }
Ya.node
var Xa = pmoIcon(`filter`),
  Fc = {
    name: `info`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
      [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
    ],
  }
Fc.node
var Ic = pmoIcon(`info`),
  Lc = {
    name: `layers`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`, key: `zw3jo` },
      ],
      [`path`, { d: `M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`, key: `1wduqc` }],
      [`path`, { d: `M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`, key: `kqbvx6` }],
    ],
    aliases: [`layers-3`],
  }
Lc.node
var Rc = pmoIcon(`view_cards`),
  zc = {
    name: `layout-dashboard`,
    size: 24,
    node: [
      [`rect`, { width: `7`, height: `9`, x: `3`, y: `3`, rx: `1`, key: `10lvy0` }],
      [`rect`, { width: `7`, height: `5`, x: `14`, y: `3`, rx: `1`, key: `16une8` }],
      [`rect`, { width: `7`, height: `9`, x: `14`, y: `12`, rx: `1`, key: `1hutg5` }],
      [`rect`, { width: `7`, height: `5`, x: `3`, y: `16`, rx: `1`, key: `ldoo1y` }],
    ],
  }
zc.node
var Bc = pmoIcon(`dashboard`),
  ro = {
    name: `list-checks`,
    size: 24,
    node: [
      [`path`, { d: `M13 5h8`, key: `a7qcls` }],
      [`path`, { d: `M13 12h8`, key: `h98zly` }],
      [`path`, { d: `M13 19h8`, key: `c3s6r1` }],
      [`path`, { d: `m3 17 2 2 4-4`, key: `1jhpwq` }],
      [`path`, { d: `m3 7 2 2 4-4`, key: `1obspn` }],
    ],
  }
ro.node
var io = pmoIcon(`view_table`),
  ao = {
    name: `message-square-warning`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,
          key: `18887p`,
        },
      ],
      [`path`, { d: `M12 15h.01`, key: `q59x07` }],
      [`path`, { d: `M12 7v4`, key: `xawao1` }],
    ],
  }
ao.node
var oo = pmoIcon(`alert`),
  Vc = {
    name: `paperclip`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551`,
          key: `1miecu`,
        },
      ],
    ],
  }
Vc.node
var Hc = pmoIcon(`upload`),
  lo = {
    name: `receipt`,
    size: 24,
    node: [
      [`path`, { d: `M12 17V7`, key: `pyj7ub` }],
      [`path`, { d: `M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8`, key: `1elt7d` }],
      [
        `path`,
        {
          d: `M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z`,
          key: `ycz6yz`,
        },
      ],
    ],
  }
lo.node
var uo = pmoIcon(`dollar`),
  fo = {
    name: `rotate-ccw-clock`,
    size: 24,
    node: [
      [`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }],
      [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
      [`path`, { d: `M12 7v5l4 2`, key: `1fdv2h` }],
    ],
    aliases: [`history`],
  }
fo.node
var po = pmoIcon(`calendar`),
  Uc = {
    name: `search`,
    size: 24,
    node: [
      [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
      [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
    ],
  }
Uc.node
var Wc = pmoIcon(`search`),
  Gc = {
    name: `send`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,
          key: `1ffxy3`,
        },
      ],
      [`path`, { d: `m21.854 2.147-10.94 10.939`, key: `12cjpa` }],
    ],
  }
Gc.node
var Kc = pmoIcon(`send`),
  vo = {
    name: `share-2`,
    size: 24,
    node: [
      [`circle`, { cx: `18`, cy: `5`, r: `3`, key: `gq8acd` }],
      [`circle`, { cx: `6`, cy: `12`, r: `3`, key: `w7nqdw` }],
      [`circle`, { cx: `18`, cy: `19`, r: `3`, key: `1xt0gg` }],
      [`line`, { x1: `8.59`, x2: `15.42`, y1: `13.51`, y2: `17.49`, key: `47mynk` }],
      [`line`, { x1: `15.41`, x2: `8.59`, y1: `6.51`, y2: `10.49`, key: `1n3mei` }],
    ],
  }
vo.node
var yo = pmoIcon(`send`),
  bo = {
    name: `shield-alert`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
          key: `oel41y`,
        },
      ],
      [`path`, { d: `M12 8v4`, key: `1got3b` }],
      [`path`, { d: `M12 16h.01`, key: `1drbdi` }],
    ],
  }
bo.node
var xo = pmoIcon(`alert`),
  qc = {
    name: `sliders-horizontal`,
    size: 24,
    node: [
      [`path`, { d: `M10 5H3`, key: `1qgfaw` }],
      [`path`, { d: `M12 19H3`, key: `yhmn1j` }],
      [`path`, { d: `M14 3v4`, key: `1sua03` }],
      [`path`, { d: `M16 17v4`, key: `1q0r14` }],
      [`path`, { d: `M21 12h-9`, key: `1o4lsq` }],
      [`path`, { d: `M21 19h-5`, key: `1rlt1p` }],
      [`path`, { d: `M21 5h-7`, key: `1oszz2` }],
      [`path`, { d: `M8 10v4`, key: `tgpxqk` }],
      [`path`, { d: `M8 12H3`, key: `a7s4jb` }],
    ],
  }
qc.node
var Jc = pmoIcon(`filter`),
  wo = {
    name: `target`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`circle`, { cx: `12`, cy: `12`, r: `6`, key: `1vlfrh` }],
      [`circle`, { cx: `12`, cy: `12`, r: `2`, key: `1c9p78` }],
    ],
  }
wo.node
var To = pmoIcon(`chart`),
  Eo = {
    name: `trash`,
    size: 24,
    node: [
      [`path`, { d: `M10 11v6`, key: `nco0om` }],
      [`path`, { d: `M14 11v6`, key: `outv1u` }],
      [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }],
      [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
      [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
    ],
    aliases: [`trash-2`],
  }
Eo.node
var Do = pmoIcon(`trash`),
  Oo = {
    name: `trending-up`,
    size: 24,
    node: [
      [`path`, { d: `M16 7h6v6`, key: `box55l` }],
      [`path`, { d: `m22 7-8.5 8.5-5-5L2 17`, key: `1t1m79` }],
    ],
  }
Oo.node
var ko = pmoIcon(`trendup`),
  Yc = {
    name: `wallet`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`, key: `18etb6` },
      ],
      [`path`, { d: `M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`, key: `xoc0q4` }],
    ],
  }
Yc.node
var Xc = pmoIcon(`dollar`),
  Zc = {
    name: `x`,
    size: 24,
    node: [
      [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
      [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
    ],
  }
Zc.node
var Qc = pmoIcon(`x_close`),
  Fo = `1. Información general y alcance: precisar el número de tiendas que participarán en el piloto, los países involucrados y los criterios utilizados para seleccionar los locales. Diferenciar las actividades que se realizarán en esta primera etapa de las que quedarán para una expansión posterior. Indicar las exclusiones y los supuestos que deben cumplirse para mantener las fechas propuestas.

2. Inversión: revisar los conceptos de desarrollo e integración e implementación y adopción. Explicar qué servicios incluye cada monto, identificar posibles costos duplicados y confirmar que la distribución mensual coincide con el calendario de ejecución. Si cambia algún importe, actualizar también su asignación a los entregables.

3. Beneficios: identificar el reporte utilizado como fuente de información, su período de referencia y el área que valida las cifras. Describir cómo se transforma la mejora de precisión del pronóstico en ahorro y distinguir ese ahorro de las reducciones de costo ya consideradas por otras iniciativas. Revisar los supuestos de los años 1 a 5 y asegurar su consistencia con el tamaño del piloto.

4. Entregables y métricas: precisar el resultado esperado del piloto y las condiciones de aceptación por parte del negocio. Revisar que todas las tareas se encuentren dentro de las fechas del entregable, y que las métricas vinculadas permitan comprobar el beneficio declarado con una línea base, meta y fuente verificables.

5. Riesgos y reenvío: actualizar el plan de mitigación ante falta de disponibilidad de los equipos operativos y retrasos en las integraciones. Una vez incorporadas las correcciones, guardar el borrador, revisar los pendientes de cada sección y enviar nuevamente la propuesta para revisión de PMO.`
// Catálogo de unidades de negocio (UdN) por país, distinto de la División del alcance.
// Las partidas de Inversión, Beneficios y OPEX eligen su UdN según el país de cada partida. Pendiente de validar con datos/PMO.
function udnOf(e) {
  return (
    {
      Argentina: [`Blaisten`, `Cencosud Shopping`, `Corporativo`, `Disco`, `Easy`, `Jumbo`, `Vea`],
      Brasil: [`Bretas`, `Corporativo`, `GBarbosa`, `Giga Atacado`, `Perini`, `Prezunic`],
      Chile: [`Cencosud Shopping`, `Corporativo`, `Easy`, `Jumbo`, `Paris`, `Santa Isabel`, `Servicios Financieros`, `Spid`],
      Colombia: [`Corporativo`, `Easy`, `Jumbo`, `Metro`],
      Perú: [`Cencosud Shopping`, `Corporativo`, `Metro`, `Wong`],
      USA: [`Corporativo`, `The Fresh Market`],
      Uruguay: [`Corporativo`, `Devoto`, `Disco`, `Géant`],
    }[e] ?? []
  )
}
function Io_v2(e) {
  let t = (t, n, r, i = `creator`, a = ``) => ({
      id: `${e.id}-history-${t}`,
      action: n,
      date: `2026-10-${String(r).padStart(2, `0`)}T15:00:00.000Z`,
      role: i,
      actor: i === `pmo` ? `Coordinación PMO` : e.general.owner,
      note: a,
    }),
    n = [
      t(1, `historyCreated`, 1, `creator`, `Información general y alcance inicial.`),
      t(2, `historyDraftUpdated`, 3, `creator`, `Inversión, beneficios y entregables completados.`),
    ]
  return e.status === `draft`
    ? n
    : e.status === `deleted`
      ? [...n, t(3, `historyRemoved`, 7, `creator`, `Alternativa descartada antes de su envío.`)]
      : (n.push(
          t(3, `workflowHistorySend`, 5),
          t(4, `workflowHistoryChanges`, 7, `pmo`, `Precisar la fuente de información de los beneficios.`),
          t(5, `historyDraftUpdated`, 9, `creator`, `Fuente de información y estimación de beneficios actualizadas.`),
          t(6, `workflowHistorySend`, 10, `creator`, `Propuesta corregida y enviada nuevamente.`),
        ),
        e.status === `rejected` && n.push(t(7, `workflowHistoryRejected`, 12, `pmo`, `La iniciativa no se prioriza para este período.`)),
        (e.status === `approved` || e.status === `active`) &&
          n.push(t(7, `workflowHistoryApproved`, 12, `pmo`, `Caso revisado con el sponsor; alcance e inversión validados.`)),
        e.status === `active` && n.push(t(8, `workflowHistoryActive`, 14, `pmo`, `Proyecto incorporado a la cartera activa.`)),
        n)
}
function Lo_v2(e) {
  return { ...e, history: Io_v2(e) }
}
var Qo = (e, t) =>
  t === `investment` ? Number(e.amount) || 0 : [`y0`, `y1`, `y2`, `y3`, `y4`, `y5`].reduce((t, n) => t + (Number(e[n]) || 0), 0)
function $o(e, t, n) {
  let r = (e) => n.filter((t) => t.kind === e).reduce((e, t) => e + (Number(t.amount) || 0), 0)
  return {
    ...e,
    allocations: { ...e.allocations, [t]: n },
    rows: {
      ...e.rows,
      deliverables: e.rows.deliverables.map((e) =>
        e.id === t ? { ...e, investment: String(r(`investment`)), benefit: String(r(`benefits`)), post: String(r(`post`)) } : e,
      ),
    },
  }
}
function es(e, t) {
  e.rows.deliverables.forEach((n, r) => {
    let i = (e, n) => t.push({ section: 6, row: r, message: e, field: n }),
      i7 = (e, n) => t.push({ section: 7, row: r, message: e, field: n }),
      a = e.tasks?.[n.id] ?? [],
      o = e.allocations?.[n.id] ?? []
    ;(a.length || i(`Agrega al menos una tarea estructurada al entregable.`),
      a.forEach((e, t) => {
        for (let n of [`name`, `description`, `owner`, `start`, `end`])
          e[n]?.trim() || i(`Tarea ${t + 1}: completa nombre, descripción, responsable, inicio y fin.`, `task-${e.id}-${n}`)
        e.start &&
          e.end &&
          (e.end < e.start || e.start < n.start || e.end > n.end) &&
          i(`Tarea ${t + 1}: las fechas deben estar dentro del entregable y en orden.`, `task-${e.id}-end`)
      }))
    for (let t of [`investment`, `benefits`]) {
      let r = o.filter((e) => e.kind === t),
        a = Number(n[t === `investment` ? `investment` : `benefit`]) || 0
      ;(Math.abs(r.reduce((e, t) => e + (Number(t.amount) || 0), 0) - a) > 0.011 &&
        i7(`Los montos del entregable deben coincidir con sus partidas vinculadas.`),
        e.rows[t].some((e) => Qo(e, t) > 0) &&
          !r.some((e) => Number(e.amount) > 0) &&
          i7(
            t === `investment`
              ? `Vincula una partida de inversión con monto asignado.`
              : `Vincula una partida de beneficio con monto asignado.`,
          ),
        r.forEach((n) => {
          ;(!e.rows[t].some((e) => e.id === n.lineId) || !Number.isFinite(Number(n.amount)) || Number(n.amount) <= 0) &&
            i7(`Revisa la partida vinculada y su monto: debe ser mayor que cero.`)
        }))
    }
  })
  for (let n of [`investment`, `benefits`, `post`])
    e.rows[n].forEach((r) => {
      e.rows.deliverables.reduce(
        (t, i) =>
          t +
          (e.allocations?.[i.id] ?? []).filter((e) => e.kind === n && e.lineId === r.id).reduce((e, t) => e + (Number(t.amount) || 0), 0),
        0,
      ) >
        Qo(r, n) + 0.011 &&
        t.push({ section: 7, message: `La partida ${r.concept || r.kpi || r.id} está sobreasignada. Revisa sus entregables.` })
    })
}
function ts(e) {
  let t = Object.fromEntries(
      e.rows.deliverables.map((e) => [
        e.id,
        [{ id: e.id + `-task`, name: `Ejecución y validación`, description: e.description, owner: e.owner, start: e.start, end: e.end }],
      ]),
    ),
    n = Object.fromEntries(
      e.rows.deliverables.map((t, n) => [
        t.id,
        [`investment`, `benefits`].flatMap((r) =>
          e.rows[r]
            .filter((e) => Qo(e, r) > 0)
            .map((e) => ({
              id: t.id + `-` + e.id,
              kind: r,
              lineId: e.id,
              amount: String(Math.round(Qo(e, r) * (n === 0 ? 0.4 : 0.6) * 100) / 100),
            }))
            .filter((e) => Number(e.amount) > 0),
        ),
      ]),
    )
  return {
    ...e,
    tasks: t,
    allocations: n,
    rows: {
      ...e.rows,
      deliverables: e.rows.deliverables.map((e) => ({
        ...e,
        tasks: ``,
        benefit: String(n[e.id].filter((e) => e.kind === `benefits`).reduce((e, t) => e + Number(t.amount), 0)),
      })),
    },
  }
}
var ns = (e) => e?.split(`|`).filter(Boolean) ?? []
function rs(e, t) {
  if (!/^\d{4}-\d{2}/.test(e) || !/^\d{4}-\d{2}/.test(t) || t < e) return []
  let n = Number(e.slice(0, 4)) * 12 + Number(e.slice(5, 7)) - 1,
    r = Number(t.slice(0, 4)) * 12 + Number(t.slice(5, 7)) - 1
  return r - n > 600 ? [] : Array.from({ length: r - n + 1 }, (e, t) => is(n + t))
}
function is(e) {
  return `${Math.floor(e / 12)}-${String((e % 12) + 1).padStart(2, `0`)}`
}
function G(e, t) {
  if (!e.general.start || !e.general.end || e.general.end < e.general.start) return []
  if (t === 0) return rs(e.general.start, e.general.end)
  let n = Number(e.general.end.slice(0, 4)) * 12 + Number(e.general.end.slice(5, 7)) - 1
  return Array.from({ length: 12 }, (e, r) => is(n + 1 + (t - 1) * 12 + r))
}
var as = (e, t) => t.reduce((t, n) => t + (Number(e[`m` + n]) || 0), 0)
function os(e, t, n) {
  if (!t.length) return e
  let r = Math.round(n * 100),
    i = Math.floor(r / t.length),
    a = r - i * t.length
  return { ...e, ...Object.fromEntries(t.map((e, t) => [`m` + e, String((i + +(t < a)) / 100)])) }
}
function ss(e, t, n) {
  return t === `investment`
    ? os(n, G(e, 0), Number(n.amount) || 0)
    : Array.from({ length: 6 }, (e, t) => t).reduce((t, r) => os(t, G(e, r), Number(n[`y` + r]) || 0), n)
}
var cs = [`investment`, `benefits`, `post`]
function ls(e, t) {
  let n = new Set((t === `investment` ? [0] : [0, 1, 2, 3, 4, 5]).flatMap((t) => G(e, t))),
    r = {}
  return (
    e.rows[t].forEach((e) =>
      Object.entries(e).forEach(([e, t]) => {
        e.startsWith(`m`) && n.has(e.slice(1)) && (r[e.slice(1, 5)] = (r[e.slice(1, 5)] ?? 0) + (Number(t) || 0))
      }),
    ),
    r
  )
}
var Ko = [
    {
      id: `PMO-0261`,
      name: `p1`,
      owner: `Camila Rojas`,
      sponsor: `Paula Soto`,
      country: `chile`,
      countries: [`chile`],
      unit: `Groceries`,
      stage: `execution`,
      phase: `rollout`,
      admin: `activeAdmin`,
      status: `onTrack`,
      original: 24e5,
      approved: 24e5,
      spent: 168e4,
      committed: 32e4,
      sap: 24e5,
      progress: 72,
      expected: 70,
      implementation: 45,
      metric: 48,
      benefits: 42e5,
      post: 65e4,
      diagnosis: `d1`,
      next: `n1`,
      focus: `efficiency`,
    },
    {
      id: `PMO-0262`,
      name: `p2`,
      owner: `Martín López`,
      sponsor: `Ana Muñoz`,
      country: `argentina`,
      countries: [`argentina`, `chile`],
      unit: `Digital Factory`,
      stage: `execution`,
      phase: `development`,
      admin: `activeAdmin`,
      status: `atRisk`,
      original: 18e5,
      approved: 195e4,
      spent: 117e4,
      committed: 25e4,
      sap: 195e4,
      progress: 48,
      expected: 65,
      implementation: 10,
      metric: 12,
      benefits: 36e5,
      post: 72e4,
      diagnosis: `d2`,
      next: `n2`,
      focus: `experience`,
    },
    {
      id: `PMO-0263`,
      name: `p3`,
      owner: `Valeria Torres`,
      sponsor: `José Paredes`,
      country: `peru`,
      countries: [`peru`],
      unit: `Groceries`,
      stage: `implemented`,
      phase: `closing`,
      admin: `activeAdmin`,
      status: `atRisk`,
      original: 95e4,
      approved: 95e4,
      spent: 91e4,
      committed: 0,
      sap: 95e4,
      progress: 100,
      expected: 100,
      implementation: 100,
      metric: null,
      benefits: 22e5,
      post: 18e4,
      diagnosis: `d3`,
      next: `n3`,
      focus: `efficiency`,
    },
    {
      id: `PMO-0264`,
      name: `p4`,
      owner: `Diego Fuentes`,
      sponsor: `Paula Soto`,
      country: `chile`,
      countries: [`chile`, `peru`],
      unit: `Corporación`,
      stage: `execution`,
      phase: `development`,
      admin: `activeAdmin`,
      status: `delayed`,
      original: 31e5,
      approved: 35e5,
      spent: 28e5,
      committed: 4e5,
      sap: 35e5,
      progress: 61,
      expected: 85,
      implementation: 20,
      metric: 25,
      benefits: 58e5,
      post: 95e4,
      diagnosis: `d4`,
      next: `n4`,
      focus: `efficiency`,
    },
    {
      id: `PMO-0265`,
      name: `p5`,
      owner: `Lucía Pérez`,
      sponsor: `Ana Muñoz`,
      country: `argentina`,
      countries: [`argentina`],
      unit: `Digital Factory`,
      stage: `execution`,
      phase: `development`,
      admin: `activeAdmin`,
      status: `onTrack`,
      original: 165e4,
      approved: 165e4,
      spent: 0,
      committed: 0,
      sap: null,
      progress: 43,
      expected: 42,
      implementation: 0,
      metric: 0,
      benefits: 29e5,
      post: 43e4,
      diagnosis: `d5`,
      next: `n5`,
      focus: `growth`,
    },
    {
      id: `PMO-0266`,
      name: `p6`,
      owner: `Andrés Silva`,
      sponsor: `José Paredes`,
      country: `peru`,
      countries: [`peru`],
      unit: `Finanzas`,
      stage: `implemented`,
      phase: `finished`,
      admin: `activeAdmin`,
      status: `complete`,
      original: 75e4,
      approved: 75e4,
      spent: 71e4,
      committed: 0,
      sap: 75e4,
      progress: 100,
      expected: 100,
      implementation: 100,
      metric: 92,
      benefits: 15e5,
      post: 12e4,
      diagnosis: `d6`,
      next: `n6`,
      focus: `efficiency`,
    },
    {
      id: `PMO-0267`,
      name: `p7`,
      owner: `Camila Rojas`,
      sponsor: `Paula Soto`,
      country: `chile`,
      countries: [`chile`, `argentina`, `peru`],
      unit: `Groceries`,
      stage: `planning`,
      phase: null,
      admin: `draft`,
      status: `onTrack`,
      original: 68e4,
      approved: 68e4,
      spent: 0,
      committed: 0,
      sap: null,
      progress: 0,
      expected: 0,
      implementation: 0,
      metric: null,
      benefits: 18e5,
      post: 3e5,
      diagnosis: `d7`,
      next: `n7`,
      focus: `growth`,
    },
    {
      id: `PMO-0268`,
      name: `p8`,
      owner: `Lucía Pérez`,
      sponsor: `Ana Muñoz`,
      country: `argentina`,
      countries: [`argentina`, `chile`],
      unit: `Digital Factory`,
      stage: `planning`,
      phase: null,
      admin: `approvedAdmin`,
      status: `onTrack`,
      original: 92e4,
      approved: 92e4,
      spent: 0,
      committed: 0,
      sap: null,
      progress: 0,
      expected: 0,
      implementation: 0,
      metric: null,
      benefits: 24e5,
      post: 48e4,
      diagnosis: `d8`,
      next: `n8`,
      focus: `experience`,
    },
  ],
  qo = [
    ...Ko,
    { ...Ko[6], id: `PMO-0269`, title: `Pronóstico de demanda para tiendas piloto`, admin: `submittedAdmin` },
    { ...Ko[6], id: `PMO-0270`, title: `Pronóstico de demanda alternativa descartada`, admin: `deletedAdmin` },
    {
      ...Ko[0],
      id: `PMO-0271`,
      title: `Modernización de cajas — segunda etapa`,
      phase: `notStarted`,
      spent: 0,
      committed: 0,
      progress: 0,
      expected: 0,
      implementation: 0,
      metric: null,
    },
    { ...Ko[1], id: `PMO-0272`, title: `Última milla — expansión suspendida`, phase: `suspended` },
    { ...Ko[1], id: `PMO-0273`, title: `Última milla — piloto cancelado`, phase: `cancelled` },
  ],
  Jo = [`chile`, `argentina`, `peru`, `brazil`, `colombia`, `uruguay`, `usa`],
  Yo = [`planning`, `execution`, `implemented`],
  Xo = { planning: `/proyectos/planificacion`, execution: `/proyectos/cartera-activa`, implemented: `/proyectos/implementados` }
function Zo(e) {
  return e.stage === `planning`
    ? null
    : e.sap === null
      ? `dataPending`
      : e.stage === `implemented` && e.metric === null
        ? `kpiPending`
        : e.stage === `execution` && e.progress < e.expected - 10
          ? `scheduleGap`
          : null
}
var us = [
    `Modernización de cajas`,
    `Plataforma de última milla`,
    `Analítica de inventario`,
    `Migración de servicios cloud`,
    `Experiencia omnicanal`,
    `Automatización de conciliaciones`,
    `Inteligencia de demanda regional`,
    `Integración de canales de atención`,
  ],
  ds = [
    `Reducir el tiempo de atención en caja`,
    `Mejorar entregas dentro del plazo comprometido`,
    `Reducir quiebres de stock`,
    `Aumentar disponibilidad de servicios`,
    `Incrementar conversión omnicanal`,
    `Automatizar conciliaciones diarias`,
    `Mejorar precisión del pronóstico de demanda`,
    `Resolver solicitudes en el primer contacto`,
  ],
  fs = [
    `Tiempo de atención`,
    `Entregas a tiempo`,
    `Quiebres de stock`,
    `Disponibilidad`,
    `Conversión`,
    `Conciliaciones automáticas`,
    `Precisión de pronóstico`,
    `Resolución en primer contacto`,
  ],
  ps = [`8`, `72`, `12`, `97`, `8`, `45`, `65`, `55`],
  ms = [`4`, `95`, `5`, `99.9`, `14`, `92`, `85`, `80`],
  hs = { chile: `Chile`, argentina: `Argentina`, peru: `Perú`, brazil: `Brasil`, colombia: `Colombia`, uruguay: `Uruguay`, usa: `USA` },
  gs = qo
    .map((e, t) => ({
      id: e.id,
      status:
        e.admin === `deletedAdmin`
          ? `deleted`
          : e.admin === `draft`
            ? `draft`
            : e.admin === `approvedAdmin`
              ? `approved`
              : e.stage === `planning`
                ? `sent`
                : `active`,
      general: {
        attachments: `Ficha de ejemplo (referencia simulada).pdf`,
        countries: e.countries.map((e) => hs[e]).join(`|`),
        units: e.unit,
        division: `Corporativo`,
        benefitMode: `financial`,
        name: e.title ?? us[Number(qo[t].name.slice(1)) - 1],
        summary:
          ds[Number(qo[t].name.slice(1)) - 1] +
          `. La operación actual depende de procesos fragmentados y requiere trazabilidad para medir el resultado.`,
        solution: `Implementar una solución integrada, validar un piloto y desplegar por etapas con capacitación y soporte.`,
        start: `2026-01-05`,
        end: `2026-12-18`,
        country: hs[e.country],
        unit: e.unit,
        owner: e.owner,
        responsible: e.owner,
        area: e.unit,
        manager: e.sponsor,
        sponsor: e.sponsor,
        userLeader: `Equipo de operaciones`,
        pmo: `Coordinación PMO regional`,
        strategy: `Planificación estratégica`,
        category: `Eficiencia y experiencia`,
        priority: `Alta`,
        projectType: `Transformación`,
        scope:
          `Piloto y despliegue en ` +
          e.countries.map((e) => hs[e]).join(`, `) +
          `. No incluye reemplazo de infraestructura fuera del alcance aprobado.`,
      },
      rows: {
        domains: [
          {
            id: e.id + `-domain`,
            domain: e.unit,
            capacity: ds[Number(qo[t].name.slice(1)) - 1],
            product: e.title ?? us[Number(qo[t].name.slice(1)) - 1],
            description: `Capacidad operativa soportada por tecnología y datos compartidos.`,
            impact: `Mejorar el indicador objetivo y disminuir las tareas manuales.`,
          },
        ],
        investment: [
          {
            id: e.id + `-inv1`,
            country: hs[e.country],
            unit: udnOf(hs[e.country])[0],
            type: `Activo`,
            concept: `Desarrollo e integración`,
            description: `Configuración, integración y pruebas de la solución.`,
            amount: String(e.approved * 0.75),
          },
          {
            id: e.id + `-inv2`,
            country: hs[e.country],
            unit: udnOf(hs[e.country])[0],
            type: `Gasto`,
            concept: `Implementación y adopción`,
            description: `Piloto, capacitación y acompañamiento de operación.`,
            amount: String(e.approved * 0.25),
          },
        ],
        benefits: [
          {
            id: e.id + `-benefit`,
            classification: `Ahorro`,
            country: hs[e.country],
            unit: udnOf(hs[e.country])[0],
            kpi: fs[Number(qo[t].name.slice(1)) - 1],
            source: `Modelo de volumen operativo y costo unitario · ejemplo`,
            probability: `80`,
            description: `Ahorro nominal estimado a partir de la implementación; validar hipótesis con Finanzas.`,
            y0: `0`,
            y1: String(e.benefits * 0.12),
            y2: String(e.benefits * 0.18),
            y3: String(e.benefits * 0.2),
            y4: String(e.benefits * 0.24),
            y5: String(e.benefits * 0.26),
          },
        ],
        post: [
          {
            id: e.id + `-post`,
            responsible: e.owner,
            area: `Operaciones IT`,
            country: hs[e.country],
            unit: udnOf(hs[e.country])[0],
            type: `Sistemas`,
            concept: `Licencias y soporte`,
            description: `Costo anual de operación y mantenimiento.`,
            y0: `0`,
            y1: String(e.post / 5),
            y2: String(e.post / 5),
            y3: String(e.post / 5),
            y4: String(e.post / 5),
            y5: String(e.post / 5),
          },
        ],
        metrics: [
          {
            id: e.id + `-metric`,
            name: fs[Number(qo[t].name.slice(1)) - 1],
            description: ds[Number(qo[t].name.slice(1)) - 1],
            unit: e.name === `p1` ? `Minutos` : `%`,
            baseline: ps[Number(qo[t].name.slice(1)) - 1],
            target: ms[Number(qo[t].name.slice(1)) - 1],
            source: `Reporte mensual de operación`,
            validator: e.sponsor,
            start: `2027-01-01`,
          },
        ],
        deliverables: [
          {
            id: e.id + `-delivery1`,
            name: `Piloto validado`,
            description: `Pruebas de aceptación aprobadas por operaciones y sin incidencias críticas.`,
            owner: e.owner,
            start: `2026-01-05`,
            end: `2026-06-30`,
            investment: String(e.approved * 0.4),
            benefit: `0`,
            metric: e.id + `-metric`,
            tasks:
              `Diseño y validación · ` +
              e.owner +
              ` · 2026-03-31
Pruebas de aceptación · Operaciones · 2026-06-30`,
          },
          {
            id: e.id + `-delivery2`,
            name: `Despliegue y traspaso a operación`,
            description: `Usuarios capacitados, monitoreo activo y soporte transferido.`,
            owner: e.owner,
            start: `2026-07-01`,
            end: `2026-12-18`,
            investment: String(e.approved * 0.6),
            benefit: String(e.benefits),
            metric: e.id + `-metric`,
            tasks: `Despliegue gradual · Equipo IT · 2026-10-30
Aceptación final · Sponsor · 2026-12-18`,
          },
        ],
        risks: [
          {
            id: e.id + `-risk`,
            name: `Disponibilidad de los equipos para la adopción`,
            type: `Riesgo`,
            status: `En mitigación`,
            category: `Operacional`,
            probability: `Media`,
            impact: `Alto`,
            mitigation: `Reservar capacidad con líderes de operación y validar formación antes del despliegue.`,
            owner: e.owner,
            due: `2026-10-30`,
            comments: `Revisión quincenal con el sponsor.`,
          },
        ],
      },
    }))
    .map((e, t) => ({
      ...e,
      measurements:
        qo[t].stage !== `planning` && qo[t].metric !== null
          ? {
              [e.id + `-metric`]: [
                {
                  id: e.id + `-measurement`,
                  date: `2026-10-19`,
                  value: String(
                    Number(
                      (
                        Number(ps[Number(qo[t].name.slice(1)) - 1]) +
                        ((Number(ms[Number(qo[t].name.slice(1)) - 1]) - Number(ps[Number(qo[t].name.slice(1)) - 1])) * qo[t].metric) / 100
                      ).toFixed(2),
                    ),
                  ),
                  source: `Reporte de operación · observación simulada`,
                },
              ],
            }
          : {},
      rows: {
        ...e.rows,
        metrics: e.rows.metrics.map((e) => ({ ...e, start: qo[t].stage === `planning` ? `2027-01-01` : `2026-09-01` })),
        ...Object.fromEntries([`investment`, `benefits`, `post`].map((t) => [t, e.rows[t].map((n) => ss(e, t, n))])),
      },
    }))
    .map(ts),
  cs_v2 = {
    ...structuredClone(gs.find((e) => e.id === `PMO-0269`)),
    id: `PMO-0274`,
    status: `rejected`,
    general: { ...gs.find((e) => e.id === `PMO-0269`).general, name: `Optimización de demanda · iniciativa no priorizada` },
  },
  ls_v2 = {
    ...structuredClone(gs.find((e) => e.id === `PMO-0269`)),
    id: `PMO-0275`,
    status: `draft`,
    general: { ...gs.find((e) => e.id === `PMO-0269`).general, name: `Pronóstico de demanda · ajustes solicitados` },
  }
;((ls_v2.history = Io_v2({ ...ls_v2, status: `sent` }).slice(0, 4)), (ls_v2.history[3].note = Fo))
var us_v2 = [...gs, cs_v2].map(Lo_v2).concat(ls_v2),
  _s = () =>
    new Intl.DateTimeFormat(`en-CA`, { timeZone: `America/Santiago`, year: `numeric`, month: `2-digit`, day: `2-digit` }).format(new Date())
function vs(e) {
  return { reports: [], taskUpdates: {}, forecast: {}, requests: [], risks: [], closure: {}, ...e.execution }
}
function ys(e) {
  let t = e.tasks ?? us_v2.find((t) => t.id === e.id)?.tasks ?? {},
    n = e.execution?.taskUpdates ?? {}
  return e.rows.deliverables.flatMap((e) =>
    (t[e.id] ?? []).map((t) => ({ ...t, ...n[t.id], deliveryId: e.id, deliveryName: e.name, deliveryStart: e.start, deliveryEnd: e.end })),
  )
}
function bs(e, t, n) {
  let r = ys(e),
    i = 0,
    a = 0
  for (let e of r) {
    let r = Math.max(1, (Date.parse(e.end) - Date.parse(e.start)) / 864e5 + 1)
    Number.isFinite(r) && ((i += r), (a += r * Number(t[e.id] ?? e.progress ?? n)))
  }
  return i ? Math.round(a / i) : n
}
function xs(e, t) {
  return { ...e, execution: { ...vs(e), ...t } }
}
function Ss(e) {
  return e.execution?.reports?.[0]
}
function Cs(e, t) {
  let n = Ss(t)
  return n ? { ...e, progress: Number(n.progress), implementation: Number(n.implementation) } : e
}
var ws = [`endDate`, `scopeChange`, `investmentChange`, `suspendProject`, `resumeProject`, `cancelProject`, `userAcceptance`]
function Ts(e, t) {
  let n = t.reduce((e, t) => e + t, 0),
    r = Math.round(e * 100)
  if (!n) return t.map(() => 0)
  let i = t.map((e) => Math.floor((r * e) / n)),
    a = r - i.reduce((e, t) => e + t, 0)
  for (let e = 0; a > 0; e = (e + 1) % i.length, a--) i[e]++
  return i.map((e) => e / 100)
}
function Es(e, t) {
  let n = e.rows.investment.map((e) => Number(e.amount) || 0),
    r = Ts(t.sap ?? 0, n),
    i = Ts(t.spent, n),
    a = Ts(t.committed, n)
  return e.rows.investment.map((n, o) => ({
    id: n.id,
    country: n.country,
    unit: n.unit,
    concept: n.concept,
    pep: (e.pep || `DEMO-` + e.id) + `-` + String(o + 1).padStart(2, `0`),
    budget: t.sap === null ? null : r[o],
    real: t.sap === null ? null : i[o],
    committed: t.sap === null ? null : a[o],
  }))
}
var xs_v2 = `Camila Rojas`,
  Ss_v2 = [
    { manager: `Paula Soto`, responsible: `Camila Rojas`, area: `Groceries` },
    { manager: `Paula Soto`, responsible: `Diego Fuentes`, area: `Corporación` },
    { manager: `Ana Muñoz`, responsible: `Martín López`, area: `Digital Factory` },
    { manager: `Ana Muñoz`, responsible: `Lucía Pérez`, area: `Digital Factory` },
    { manager: `José Paredes`, responsible: `Valeria Torres`, area: `Groceries` },
    { manager: `José Paredes`, responsible: `Andrés Silva`, area: `Finanzas` },
  ]
function Cs_v2(e, t, n) {
  return t === `manager`
    ? { ...e, manager: n, responsible: ``, area: `` }
    : t === `responsible`
      ? { ...e, responsible: n, area: Ss_v2.find((t) => t.manager === e.manager && t.responsible === n)?.area ?? `` }
      : { ...e, [t]: n }
}
var K = (e, t, n = `text`, r = !0, i) => ({ key: e, label: t, type: n, required: r, options: i }),
  Ds = [
    {
      key: `general`,
      title: `Información general`,
      hint: `Define el problema, la solución y quiénes participan. Las fechas se reutilizan en beneficios y entregables.`,
      fields: [
        K(`name`, `Nombre de la propuesta`, `text`, !0),
        K(`summary`, `Resumen ejecutivo · problema y oportunidad`, `textarea`, !0),
        K(`solution`, `Solución propuesta y alcance`, `textarea`, !0),
        K(`start`, `Inicio estimado`, `date`, !0),
        K(`end`, `Fin de implementación`, `date`, !0),
        K(`countries`, `Países del alcance`, `multi`, !0, [`Chile`, `Argentina`, `Perú`, `Brasil`, `Colombia`, `Uruguay`, `USA`]),
        K(`units`, `División`, `multi`, !0, [
          `Corporación`,
          `Digital Factory`,
          `Easy`,
          `Finanzas`,
          `Groceries`,
          `Jumbo`,
          `Paris`,
          `Recursos Humanos`,
          `Santa Isabel`,
          `Servicios Financieros`,
          `Shopping`,
        ]),
        K(`owner`, `Líder de proyecto / Owner`, `text`, !0),
        K(`responsible`, `Responsable`, `select`, !0),
        K(`area`, `Área responsable`, `text`, !0),
        K(`manager`, `Gerente`, `select`),
        K(`sponsor`, `Sponsor`, `text`, !0),
        K(`userLeader`, `Líder usuario`),
        K(`pmo`, `Focal PMO`),
        K(`strategy`, `Focal Estrategia`),
        K(`category`, `Categoría`, `select`, !0, [`CAPEX IT`, `Costo cero`, `No CAPEX`, `Otra categoría`]),
        K(`priority`, `Prioridad`, `select`, !0, [`Alta`, `Media`, `Baja`]),
        K(`projectType`, `Tipo de proyecto`, `select`, !0, [`Transformación`, `Continuidad`, `Regulatorio`, `Crecimiento`]),
      ],
    },
    {
      key: `domains`,
      title: `Dominios y capacidades`,
      hint: `Relaciona la iniciativa con las capacidades del negocio que busca mejorar.`,
      repeat: !0,
      fields: [
        K(`domain`, `Dominio`, `select`, !0),
        K(`capacity`, `Capacidad`, `select`, !0),
        K(`product`, `Producto`, `select`, !0),
        K(`description`, `Descripción de la capacidad`, `textarea`),
        K(`impact`, `Impacto esperado`, `textarea`, !0),
      ],
    },
    {
      key: `investment`,
      title: `Inversión`,
      hint: `Registra cada partida una sola vez. El total se calcula y queda disponible para asignarlo a entregables. Moneda de ejemplo: USD.`,
      repeat: !0,
      fields: [
        K(`country`, `País`, `select`, !0, [`Chile`, `Argentina`, `Perú`, `Brasil`, `Colombia`, `Uruguay`, `USA`]),
        K(`unit`, `Unidad de negocio`, `select`, !0),
        K(`concept`, `Concepto`, `text`, !0),
        K(`description`, `Descripción`, `textarea`),
        K(`amount`, `Monto USD`, `number`, !0),
      ],
    },
    {
      key: `benefits`,
      title: `Beneficios`,
      hint: `Año 0 abarca toda la implementación. Años 1–5 son períodos de 12 meses posteriores. La vista calendario se calcula desde la distribución mensual.`,
      repeat: !0,
      fields: [
        K(`classification`, `Clasificación`, `select`, !0, [`Ahorro`, `Ingreso`, `Protección de ingresos`]),
        K(`country`, `País`, `select`, !0),
        K(`unit`, `Unidad de negocio`, `select`, !0),
        K(`kpi`, `KPI`, `text`, !0),
        K(`source`, `Fuente de información`, `text`, !0),
        K(`probability`, `Probabilidad de ocurrencia %`, `number`),
        K(`description`, `Descripción`, `textarea`),
        ...Array.from({ length: 6 }, (e, t) => K(`y` + t, `Año ` + t + ` · USD`, `number`)),
      ],
    },
    {
      key: `post`,
      title: `Gastos operacionales · OPEX`,
      hint: `Registra OPEX durante la implementación (año 0) y después (años 1–5). No lo descuentes de los beneficios ni lo dupliques como inversión.`,
      repeat: !0,
      fields: [
        K(`responsible`, `Responsable`, `text`, !0),
        K(`area`, `Gerencia / área`),
        K(`country`, `País`, `select`, !0),
        K(`unit`, `Unidad de negocio`, `select`, !0),
        K(`type`, `Origen`, `select`, !0, [`Negocio`, `Sistemas`]),
        K(`concept`, `Concepto`, `text`, !0),
        K(`description`, `Descripción`, `textarea`),
        ...Array.from({ length: 6 }, (e, t) => K(`y` + t, `Año ` + t + ` · USD`, `number`)),
      ],
    },
    {
      key: `metrics`,
      title: `Value Metrics`,
      hint: `Incluye al menos una métrica verificable: situación actual, meta, fuente y quién validará el resultado.`,
      repeat: !0,
      minimum: 1,
      fields: [
        K(`name`, `Nombre de la métrica`, `text`, !0),
        K(`description`, `Descripción`, `textarea`),
        K(`unit`, `Unidad de medida`, `text`, !0),
        K(`baseline`, `Valor actual`, `number`, !0),
        K(`target`, `Meta`, `number`, !0),
        K(`source`, `Fuente`, `text`, !0),
        K(`validator`, `Validador`, `text`, !0),
        K(`start`, `Inicio de medición`, `date`, !0),
      ],
    },
    {
      key: `deliverables`,
      title: `Cronograma`,
      hint: `Incluye al menos un entregable con sus fechas y ábrelo en tareas. Las tareas no llevan montos: la inversión, los beneficios y las métricas se asignan al entregable en la sección siguiente.`,
      repeat: !0,
      minimum: 1,
      fields: [
        K(`name`, `Entregable`, `text`, !0),
        K(`description`, `Descripción`, `textarea`, !0),
        K(`start`, `Inicio`, `date`, !0),
        K(`end`, `Fin`, `date`, !0),
      ],
    },
    // Acordado en la reunión Planning (16-dic): el cronograma va separado de las partidas y value metrics.
    // Usa los mismos registros de entregables (key `deliverables`); no agrega ni quita filas (linksOnly).
    {
      key: `deliverables`,
      title: `Partidas y value metrics`,
      hint: `Por cada entregable, indica la value metric a la que contribuye y vincula las partidas de inversión, beneficios y gasto post que le corresponden. Los totales se calculan desde estos vínculos y no pueden superar lo declarado.`,
      repeat: !0,
      linksOnly: !0,
      fields: [
        K(`metric`, `Value Metrics vinculadas`, `metric`, !0),
        K(`investment`, `Inversión asignada USD`, `number`),
        K(`benefit`, `Beneficio asignado USD`, `number`),
      ],
    },
    {
      key: `risks`,
      title: `Riesgos`,
      hint: `Registra las amenazas conocidas y su mitigación. Esta sección puede quedar vacía si no identificas riesgos.`,
      repeat: !0,
      fields: [
        K(`name`, `Nombre del riesgo`, `text`, !0),
        K(`category`, `Categoría`, `select`, !0, [`Técnico`, `Financiero`, `Operacional`, `Proveedor`, `Regulatorio`]),
        K(`impact`, `Impacto`, `select`, !0, [`Bajo`, `Medio`, `Alto`]),
        K(`mitigation`, `Plan de mitigación`, `textarea`, !0),
        K(`due`, `Fecha de vencimiento`, `date`, !0),
      ],
    },
  ],
  Os = () => ({
    id: crypto.randomUUID(),
    status: `draft`,
    general: { owner: xs_v2 },
    rows: Object.fromEntries(Ds.filter((e) => e.repeat).map((e) => [e.key, []])),
  }),
  ks = (e, t) => e.reduce((e, n) => e + t.reduce((e, t) => e + (Number(n[t]) || 0), 0), 0),
  As = (e) => ({
    investment: ks(e.rows.investment, [`amount`]),
    benefits: ks(e.rows.benefits, [`y0`, `y1`, `y2`, `y3`, `y4`, `y5`]),
    post: ks(e.rows.post, [`y0`, `y1`, `y2`, `y3`, `y4`, `y5`]),
  })
function js(e) {
  let t = []
  ;(e.general.attachments?.trim() ||
    t.push({ section: 0, field: `attachments`, message: `Información general: adjunta al menos un archivo.` }),
    Ds.forEach((n, r) => {
      let i = n.repeat ? e.rows[n.key] : [e.general]
      ;(i.length < (n.minimum ?? 0) && t.push({ section: r, message: n.title + `: agrega al menos un registro.` }),
        i.forEach((e, i) =>
          n.fields.forEach((a) => {
            let o = n.title + (n.repeat ? ` · ` + (i + 1) : ``) + ` · ` + a.label
            ;(a.required &&
              (n.key !== `benefits` || a.key !== `probability` || e.classification === `Protección de ingresos`) &&
              !e[a.key]?.trim() &&
              t.push({ section: r, row: i, field: a.key, message: o + `: completa este campo.` }),
              a.type === `number` &&
                e[a.key] &&
                (Number(e[a.key]) < 0 || !Number.isFinite(Number(e[a.key]))) &&
                t.push({ section: r, row: i, field: a.key, message: o + `: utiliza un número mayor o igual a cero.` }))
          }),
        ))
    }),
    e.general.start &&
      e.general.end &&
      e.general.end < e.general.start &&
      t.push({ section: 0, row: 0, field: `end`, message: `El fin de implementación debe ser posterior o igual al inicio.` }),
    e.rows.benefits.forEach((e, n) => {
      Number(e.probability) > 100 && t.push({ section: 3, row: n, field: `probability`, message: `La probabilidad no puede superar 100%.` })
    }),
    e.rows.deliverables.forEach((n, r) => {
      ;(n.start &&
        n.end &&
        (n.end < n.start || n.start < e.general.start || n.end > e.general.end) &&
        t.push({
          section: 6,
          row: r,
          field: `end`,
          message: `Las fechas del entregable deben estar dentro del período del proyecto y en orden.`,
        }),
        n.metric &&
          ns(n.metric).some((t) => !e.rows.metrics.some((e) => e.id === t)) &&
          t.push({ section: 7, row: r, field: `metric`, message: `Selecciona una métrica vigente para cada entregable.` }))
    }),
    e.general.manager &&
      e.general.responsible &&
      !Ss_v2.some((t) => t.manager === e.general.manager && t.responsible === e.general.responsible && t.area === e.general.area) &&
      t.push({
        section: 0,
        row: 0,
        field: `responsible`,
        message: `Selecciona un responsable del gerente elegido para completar el área asociada.`,
      }))
  let n = As(e)
  return (
    ks(e.rows.deliverables, [`investment`]) > n.investment &&
      t.push({ section: 7, message: `La inversión asignada supera la inversión de la propuesta.` }),
    ks(e.rows.deliverables, [`benefit`]) > n.benefits &&
      t.push({ section: 7, message: `El beneficio asignado supera el beneficio de la propuesta.` }),
    Ms(e, t),
    es(e, t),
    t
  )
}
function Ms(e, t) {
  let n = As(e)
  for (let [r, i] of [
    [`investment`, n.investment],
    [`benefit`, n.benefits],
  ])
    ks(e.rows.deliverables, [r]) < i - 0.01 &&
      t.push({
        section: 7,
        message:
          r === `investment`
            ? `Falta asignar parte de la inversión a los entregables.`
            : `Falta asignar parte de los beneficios a los entregables.`,
      })
  // Reunión Planning: la propuesta siempre debe tener inversión y beneficio (en la PMO actual ambas son obligatorias).
  ;(e.rows.investment.length || t.push({ section: 2, message: `Inversión: agrega al menos una partida de inversión.` }),
    e.general.benefitMode !== `nonFinancial` &&
      !e.rows.benefits.length &&
      t.push({ section: 3, message: `Beneficios: agrega al menos una partida de beneficio.` }),
    e.general.benefitMode === `nonFinancial` &&
    !e.general.benefitReason?.trim() &&
    t.push({ section: 3, message: `Explica cómo se evaluará el valor del proyecto sin beneficios monetarios.` }),
    e.general.benefitMode === `nonFinancial` &&
      e.rows.benefits.length &&
      t.push({ section: 3, message: `Hay beneficios monetarios registrados. Revisa el modo de evaluación o elimina esas partidas.` }),
    e.general.benefitMode || t.push({ section: 3, message: `Indica si el proyecto tiene beneficios monetarios cuantificables.` }))
  for (let [n, r] of [
    [`investment`, 2],
    [`benefits`, 3],
    [`post`, 4],
  ])
    e.rows[n].forEach((i, a) => {
      for (let [n, o] of [
        [`country`, ns(e.general.countries)],
        [`unit`, udnOf(i.country)],
      ])
        i[n] &&
          o.length &&
          !o.includes(i[n]) &&
          t.push({
            section: r,
            row: a,
            field: n,
            message:
              n === `unit`
                ? `${i[n]}: no es una unidad de negocio de ${i.country}. Selecciona una UdN del país de la partida.`
                : `${i[n]}: no pertenece al alcance. Revisa la partida o amplía el alcance.`,
          })
      n === `benefits` &&
        i.classification === `Protección de ingresos` &&
        !i.probability &&
        t.push({ section: r, row: a, field: `probability`, message: `Indica la probabilidad de ocurrencia para protección de ingresos.` })
      let o = n === `investment` ? [0] : [0, 1, 2, 3, 4, 5]
      ;(o.forEach((o) => {
        let s = G(e, o),
          c = Number(i[n === `investment` ? `amount` : `y` + o]) || 0
        ;(s.some((e) => !i[`m` + e]?.trim()) &&
          t.push({
            section: r,
            row: a,
            message: `Registro ${a + 1} · año ${o}: completa todos los meses; indica 0 cuando no haya importe.`,
          }),
          s.length &&
            Math.abs(as(i, s) - c) > 0.011 &&
            t.push({
              section: r,
              row: a,
              message: `Registro ${a + 1} · año ${o}: la distribución mensual debe sumar ${c.toLocaleString(`es-CL`)} USD.`,
            }))
      }),
        Object.entries(i).some(([e, t]) => /^m\d{4}-\d{2}$/.test(e) && t !== `` && (!Number.isFinite(Number(t)) || Number(t) < 0)) &&
          t.push({ section: r, row: a, message: `Registro ${a + 1}: los importes mensuales deben ser números mayores o iguales a cero.` }))
      let s = new Set(o.flatMap((t) => G(e, t)))
      Object.entries(i).some(([e, t]) => /^m\d{4}-\d{2}$/.test(e) && Number(t) !== 0 && !s.has(e.slice(1))) &&
        t.push({
          section: r,
          row: a,
          message: `Registro ${a + 1}: hay importes fuera del período vigente. Revisa los meses tras cambiar las fechas.`,
        })
    })
}
function Vs(e) {
  if (e.status === `rejected` || e.status === `deleted` || e.status === `approved` || e.status === `active` || e.history?.length)
    return e.status
  let t = qo.find((t) => t.id === e.id)
  return t?.stage !== `planning` && t ? `active` : t?.admin === `approvedAdmin` ? `approved` : e.status
}
function Hs(e, t, n, r, i = ``) {
  return {
    ...e,
    status: t,
    history: [
      ...(e.history ?? []),
      { id: crypto.randomUUID(), date: new Date().toISOString(), action: n, role: r, note: i, actor: r === `pmo` ? `PMO` : `Creador` },
    ],
  }
}
function Ms_v2(e) {
  if (Vs(e) === `draft`)
    for (let t of [...(e.history ?? [])].reverse()) {
      if (t.action === `workflowHistoryChanges`) return t
      if ([`workflowHistorySend`, `workflowHistoryResend`, `workflowHistoryApproved`, `workflowHistoryRejected`].includes(t.action)) return
    }
}
var Ns_v2 = [`name`, `projectId`, `initiative`, `category`, `manager`, `owner`, `responsible`, `countries`, `investmentCountries`, `units`, `capexUnit`, `phase`, `execStatus`, `health`, `reportStatus`, `sapStatus`],
  Ps_v2 = [
    `start`,
    `end`,
    `investment`,
    `post`,
    `benefits`,
    `progress`,
    `expected`,
    `implementation`,
    `sap`,
    `spent`,
    `reportDate`,
    `requests`,
  ],
  Fs = () => ({ selections: {}, ranges: {}, adjustments: !1 })
function Is_v2(e, t, n) {
  return (
    {
      phase: n?.phase
        ? {
            notStarted: `Por iniciar`,
            development: `Desarrollo`,
            rollout: `Despliegue`,
            suspended: `Suspendido`,
            cancelled: `Cancelado`,
            closing: `Cierre`,
            finished: `Finalizado`,
          }[n.phase]
        : ``,
      health: n ? (Zo(n) ? `Con alertas` : `Sin alertas`) : ``,
      // Cartera Activa: identificación y semáforo de estado del proyecto (Al día / En riesgo / Desviado).
      projectId: e.id,
      initiative: e.general.name ?? ``,
      execStatus: n?.status ? W(n.status) : ``,
      capexUnit: e.general.area || n?.unit || ``,
      reportStatus: Ss(e) ? `Con reporte` : `Sin reporte`,
      sapStatus: n?.sap == null ? `Pendiente SAP` : `Con presupuesto SAP`,
      // País donde se pone la inversión y se capturan los beneficios (puede diferir del país del alcance).
      investmentCountries: [...new Set([...e.rows.investment, ...e.rows.benefits].map((e) => e.country).filter(Boolean))].join(`|`),
    }[t] ??
    e.general[t] ??
    ``
  )
    .split(`|`)
    .filter(Boolean)
}
function Ls_v2(e, t, n) {
  return (
    {
      ...As(e),
      start: e.general.start,
      end: e.general.end,
      progress: n?.progress,
      expected: n?.expected,
      implementation: n?.implementation,
      sap: n?.sap,
      spent: n?.sap == null ? null : n.spent,
      reportDate: Ss(e)?.date,
      requests: e.execution?.requests.length ?? 0,
    }[t] ?? null
  )
}
var Rs_v2 = (e) => [`start`, `end`, `reportDate`].includes(e)
function zs_v2(e, t, n) {
  return (t.adjustments && !Ms_v2(e)) ||
    !Ns_v2.every((r) => !t.selections[r]?.length || t.selections[r].some((t) => Is_v2(e, r, n).includes(t)))
    ? !1
    : Ps_v2.every((r) => {
        let i = t.ranges[r]
        if (!i || (!i.min && !i.max)) return !0
        let a = Ls_v2(e, r, n)
        return a === null
          ? !1
          : Rs_v2(r)
            ? (!i.min || String(a) >= i.min) && (!i.max || String(a) <= i.max)
            : (!i.min || Number(a) >= Number(i.min)) && (!i.max || Number(a) <= Number(i.max))
      })
}
function Bs_v2(e) {
  return (
    Object.values(e.selections).filter((e) => e?.length).length +
    Object.values(e.ranges).filter((e) => e && (e.min || e.max)).length +
    Number(e.adjustments)
  )
}
function Vs_v2(e) {
  return Ps_v2.some((t) => {
    let n = e.ranges[t]
    return n
      ? Rs_v2(t)
        ? !!n.min && !!n.max && n.min > n.max
        : [n.min, n.max].some((e) => e !== `` && (!Number.isFinite(Number(e)) || Number(e) < 0)) ||
          (!!n.min && !!n.max && Number(n.min) > Number(n.max))
      : !1
  })
}
var Lo = {
    executionForecastReplace: `El nuevo período excluye meses con importes guardados. ¿Reemplazar la proyección guardada por este período?`,
    executionWorkspace: `Seguimiento de ejecución`,
    executionInitiative: `Iniciativa`,
    executionStatus: `Estado`,
    executionCategory: `Categoría`,
    executionCapexUnit: `CAPEX UdN | Ud`,
    executionProjectId: `ID`,
    executionColumns: `Columnas`,
    executionViewApproved: `Ver propuesta aprobada`,
    executionOpenFull: `Abrir ficha completa`,
    proposalApprovedVersion: `versión aprobada`,
    executionIntro: `Avance, presupuesto y decisiones de los proyectos en curso.`,
    executionRole: `Rol`,
    executionPmo: `PMO · Cartera completa`,
    executionLeader: `Líder · Camila Rojas`,
    executionRoleHint: `PMO consulta la cartera completa. El líder consulta y reporta sus proyectos. Permisos de demostración, pendientes de validación.`,
    executionOverview: `Resumen de ejecución`,
    executionDelivery: `Avance y cronograma`,
    executionBudget: `Presupuesto y proyección`,
    executionRequests: `Solicitudes`,
    executionRisks: `Riesgos e issues`,
    executionValue: `Métricas y beneficios`,
    executionClosure: `Aceptación y cierre`,
    executionOriginal: `Consultar propuesta aprobada`,
    executionOpen: `Abrir seguimiento`,
    executionBack: `Volver a Cartera Activa`,
    executionReadOnly: `Solo lectura. Selecciona el rol Líder para reportar tus proyectos.`,
    executionRestricted: `Este proyecto no está asignado al líder.`,
    executionNotActive: `Este proyecto no pertenece a Cartera Activa.`,
    executionReportDate: `Último reporte`,
    executionNoReportYet: `Todavía no hay reportes de avance para este proyecto.`,
    executionNoReport: `Sin reporte`,
    executionApprovedEnd: `Fin aprobado`,
    executionActual: `Avance real`,
    executionExpected: `Avance estimado`,
    executionImplementation: `Implementación`,
    executionGap: `Desviación de avance`,
    executionPoints: `puntos porcentuales`,
    executionSummary: `Estado actual del proyecto`,
    executionNext: `Próximos pasos`,
    executionReport: `Reportar avance`,
    executionSaveReport: `Guardar reporte de avance`,
    executionReportHint: `Actualiza el avance de cada tarea y describe el estado del proyecto. El avance global usa una ponderación por duración de tareas para esta demostración; fórmula definitiva por validar.`,
    executionTaskProgressShort: `Avance`,
    executionTaskProgress: `Avance de la tarea %`,
    executionTaskComment: `Comentario`,
    executionReportRequired: `Completa fecha, estado actual y próximos pasos. Los porcentajes deben estar entre 0 y 100 y la fecha no puede ser futura ni anterior al último reporte.`,
    executionSaved: `Cambios guardados en este navegador.`,
    executionHistory: `Historial de reportes`,
    executionReplan: `Replanificar tareas`,
    executionReplanHint: `Puedes ajustar las tareas dentro de las fechas aprobadas del entregable. Para cambiar esas fechas, crea una solicitud.`,
    executionReplanSave: `Guardar fechas de tareas`,
    executionBadDates: `Todas las tareas deben tener fechas válidas dentro de su entregable.`,
    executionTaskStart: `Inicio de tarea`,
    executionTaskEnd: `Fin de tarea`,
    executionLegacyTasks: `No hay tareas estructuradas disponibles para este proyecto.`,
    executionFunding: `Presupuesto SAP`,
    executionFundingHint: `Datos y códigos PEP simulados. Crear un PEP no equivale a tener presupuesto liberado en SAP. La distribución por línea es ilustrativa.`,
    executionPep: `Elemento PEP`,
    executionPendingSap: `Pendiente de asignación o carga de presupuesto SAP`,
    executionForecast: `Proyección del gasto restante`,
    executionForecastHint: `Proyecta el gasto por consumir: presupuesto menos real. Incluye lo ya comprometido; no se descuenta dos veces. No modifica la distribución aprobada de Planificación.`,
    executionForecastStart: `Primer mes de proyección`,
    executionForecastEnd: `Último mes de proyección`,
    executionForecastTotal: `Total proyectado`,
    executionToProject: `Por proyectar`,
    executionForecastSave: `Guardar proyección`,
    executionForecastInvalid: `Revisa los meses y los importes: deben ser no negativos y no superar el presupuesto por consumir.`,
    executionForecastIncomplete: `Queda presupuesto por proyectar. Puedes guardar para continuar después.`,
    executionForecastNoSap: `La proyección se habilita cuando existe presupuesto SAP disponible para consultar.`,
    executionReportCount: `Proyectos con reporte`,
    executionPendingRequests: `Solicitudes en revisión`,
    executionCreateRequest: `Nueva solicitud`,
    executionRequestType: `Tipo de solicitud`,
    executionRequestReason: `Justificación`,
    executionRequestedChange: `Cambio solicitado / evidencia de aceptación`,
    executionRequestSubmit: `Registrar solicitud`,
    executionRequestRequired: `Completa el tipo, la justificación y el cambio solicitado.`,
    executionRequestNotice: `La solicitud queda en revisión. No cambia automáticamente el presupuesto, las fechas ni la fase del proyecto. Firmantes definitivos pendientes de configuración.`,
    executionRequestStatus: `En revisión`,
    executionCurrentReviewer: `Responsable actual`,
    executionReviewer: `Focal PMO`,
    executionRequestEmpty: `No hay solicitudes registradas para este proyecto.`,
    executionBefore: `Situación vigente al solicitar`,
    executionSubmitted: `Solicitud registrada. Puedes consultar su seguimiento aquí.`,
    endDate: `Cambio de fecha fin`,
    scopeChange: `Cambio de alcance`,
    investmentChange: `Cambio de inversión`,
    suspendProject: `Suspensión del proyecto`,
    resumeProject: `Reactivación del proyecto`,
    cancelProject: `Cancelación del proyecto`,
    userAcceptance: `Aceptación de usuario`,
    executionRiskName: `Riesgo o issue`,
    executionRiskOwner: `Responsable del riesgo`,
    executionRiskMitigation: `Plan de mitigación`,
    executionRiskDue: `Fecha compromiso`,
    executionRiskStatus: `Estado del riesgo`,
    executionRiskAdd: `Registrar riesgo`,
    executionRiskError: `Completa nombre, responsable, mitigación y fecha.`,
    executionRiskSave: `Guardar seguimiento de riesgos`,
    executionBenefitsHint: `Beneficios y OPEX comprometidos en la propuesta, mostrados como referencia. Las mediciones reales de KPI se registran por separado.`,
    executionCaptured: `Beneficio capturado a la fecha · USD`,
    executionCapturedHint: `Dato acumulado reportado por el líder; no sustituye la medición de KPI.`,
    executionClosureHint: `La aceptación de usuario permite solicitar el paso a Implementados / Cierre. El cierre presupuestario y la toma de control son pasos posteriores; completar esta lista no cambia la fase.`,
    executionAcceptanceEvidence: `Referencia de evidencia de aceptación`,
    executionDeliveryAccepted: `Entregables aceptados por el usuario`,
    executionAcceptanceOwner: `Responsable de la aceptación`,
    executionClosureSave: `Guardar preparación de cierre`,
    executionClosureRequest: `Solicitar aceptación de usuario`,
    executionClosureMissing: `Confirma la aceptación de entregables, su responsable y la referencia de respaldo.`,
    executionFinancialClose: `Cierre financiero · posterior a implementación`,
    executionOpenOrders: `Revisión de órdenes de compra pendientes`,
    executionHandover: `Toma de control y traspaso a operación`,
    executionRua: `Registro de aplicaciones en RUA, cuando corresponda`,
    executionClosurePending: `Pendiente de proceso y aprobación formal`,
    executionSnapshot: `Datos de ejemplo · SAP sin conexión real`,
    executionDateNote: `Avance estimado: referencia del último corte de ejemplo. No se recalcula con la fecha de hoy.`,
    executionRequestHelp: `El seguimiento permanece visible para quien solicita, aunque no sea firmante.`,
    executionNoResults: `No hay proyectos en ejecución con estos filtros.`,
    executionReportTotal: `Proyectos en ejecución`,
    executionHealthFilter: `Solo con desviación de avance`,
    executionTaskName: `Tarea`,
    executionSaveRiskChanges: `Actualizar riesgos existentes`,
    executionTaskReport: `Reportes por tarea`,
    executionProgressRule: `El porcentaje de implementación es independiente del avance de tareas.`,
    executionClosureState: `Preparación de aceptación`,
    executionRequestDate: `Fecha de solicitud`,
    executionRiskType: `Tipo`,
    executionRiskNew: `Nuevo riesgo o issue`,
  },
  Ro = {
    newDomainRecord: `Nuevo dominio y capacidad`,
    newBenefitRecord: `Nuevo beneficio`,
    newOpexRecord: `Nuevo gasto OPEX`,
    newRiskRecord: `Nuevo riesgo`,
    filterIdentification: `Identificación y alcance`,
    filterPeople: `Responsables`,
    filterTracking: `Fechas y seguimiento`,
    filterFinancials: `Finanzas`,
    detailAdjustments: `Ajustes`,
    noAdjustmentRequests: `No hay ajustes solicitados para esta propuesta.`,
    previousAdjustments: `Solicitud anterior de ajustes`,
    tableExpandAdjustments: `Ver detalle de los ajustes`,
    tableCollapseAdjustments: `Ocultar detalle`,
    filterReportStatus: `Estado del reporte`,
    filterSapStatus: `Presupuesto SAP`,
    advancedFilters: `Filtros`,
    filterSelected: `seleccionados`,
    filterSearch: `Buscar`,
    filterRemove: `Quitar filtro`,
    filterFrom: `Desde`,
    filterTo: `Hasta`,
    filterApply: `Aplicar filtros`,
    filterClear: `Limpiar filtros`,
    filterOnlyAdjustments: `Solo borradores con ajustes solicitados`,
    filterInvalidRange: `Ingresa un valor válido, mayor o igual a cero.`,
    filterVanUnavailable: `Sin valores calculados para filtrar.`,
    planningDraftAdjustments: `Requiere revisión`,
    planningProposal: `Propuesta`,
    planningState: `Estado`,
    planningCondition: `Condición`,
    conditionActive: `Activa`,
    conditionDropped: `Dada de baja`,
    conditionDeleted: `Eliminada`,
    planningClassification: `Clasificación`,
    planningManager: `Gerente`,
    planningOwner: `Owner`,
    planningResponsible: `Responsable`,
    planningCountry: `País del alcance`,
    filterInvestmentCountry: `País de inversión / beneficio`,
    planningUnit: `División`,
    planningStart: `Fecha inicio`,
    planningEnd: `Fecha fin`,
    planningPost: `Gastos post`,
    planningBenefits: `Beneficios`,
    planningVan: `VAN`,
    planningTable: `Tabla de propuestas de planificación`,
    planningNeedsAttention: `Requiere tu atención`,
    planningAdjustments: `Ajustes solicitados`,
    planningVanPending: `VAN no calculado`,
    rejectionTitle: `Propuesta rechazada por PMO`,
    rejectionMissing: `No se registró un motivo de rechazo.`,
    rejectionHelp: `La propuesta quedó dada de baja y en modo consulta: se conserva su historial. Solo puede reactivarse mediante una solicitud de cambio a PMO.`,
    adjustmentsTitle: `PMO solicitó ajustes`,
    adjustmentsRequested: `Qué debes corregir`,
    adjustmentsMissing: `Consulta con PMO el detalle de los ajustes.`,
    adjustmentsHelp: `Edita la propuesta, revisa los pendientes y envíala nuevamente. Puedes guardar un borrador para continuar después.`,
    workflowHistoryResend: `Propuesta corregida y reenviada`,
    resendProposal: `Enviar nuevamente`,
    pmoChooseDecision: `Selecciona una decisión`,
    pmoRejectReason: `Escribe el motivo del rechazo para continuar.`,
    pmoAdjustReason: `Indica qué debe corregir el creador para continuar.`,
    pmoRejectLabel: `Motivo del rechazo`,
    pmoAdjustLabel: `Correcciones solicitadas al creador`,
    pmoConfirmApproval: `Confirmar aprobación`,
    pmoConfirmReject: `Confirmar rechazo`,
    pmoConfirmAdjustments: `Enviar solicitud de ajustes`,
    pmoCancelDecision: `Volver`,
    pmoReviewTitle: `Revisión PMO`,
    pmoReject: `Rechazar`,
    rejectedAdmin: `Rechazado`,
    rejectedExplanation: `La propuesta fue rechazada por PMO y quedó dada de baja.`,
    rejectedDiagnosis: `Consulta el motivo del rechazo en el historial.`,
    rejectedNext: `Para reactivarla, gestiona una solicitud de cambio con PMO.`,
    workflowHistoryRejected: `Propuesta rechazada · dada de baja`,
    historyCreated: `Propuesta creada`,
    historyRemoved: `Propuesta eliminada`,
    pmoReasonRequired: `Escribe el motivo para rechazar o solicitar ajustes.`,
    pmoRejectConfirm: `¿Rechazar esta propuesta? Quedará dada de baja y no continuará en el flujo. La decisión y su motivo quedarán registrados.`,
    pmoChangesConfirm: `¿Solicitar ajustes? La propuesta pasará a Requiere revisión para que el creador la corrija y la reenvíe.`,
    pmoDecisionDone: `Decisión registrada.`,
    pmoApprovalPending: `Completa los pendientes y adjunta un respaldo para aprobar.`,
    pmoNotes: `Observaciones / motivo`,
    pmoEvidence: `Respaldos de aprobación`,
    historyEvidenceUpdated: `Respaldos actualizados`,
    pmoValidate: `Revisar pendientes`,
    historyButton: `Historial`,
    historyLatest: `Última actividad`,
    historyNoDate: `Fecha no registrada`,
    historyDraftUpdated: `Borrador actualizado`,
    historyDraftSaved: `Borrador guardado`,
    pmoDraftStep: `Pendiente de envío por el creador. PMO podrá revisarla para aprobación cuando sea enviada.`,
    pmoDraftHelp: `Consulta de borrador: PMO no puede editar, enviar ni aprobar esta propuesta en este estado.`,
    draftReadyPmo: `Sin pendientes detectados; aún no enviada`,
    consultDraft: `Consultar borrador`,
    creatorSentStep: `Tu propuesta está pendiente de revisión por PMO. Consulta aquí la decisión y las observaciones.`,
    pmoSentStep: `Revisa la propuesta y decide: aprobar con su respaldo, solicitar ajustes o rechazar.`,
    creatorApprovedStep: `Tu propuesta está aprobada. PMO debe gestionar la creación del PEP y el paso a Cartera Activa.`,
    pmoApprovedStep: `Crea el PEP para pasar la propuesta aprobada a Cartera Activa.`,
    decisionSentTitle: `Seguimiento de la revisión`,
    decisionApprovedTitle: `Aprobación registrada`,
    decisionSentBody: `La propuesta fue enviada. La decisión de aprobación todavía está pendiente.`,
    decisionApprovedBody: `La propuesta cuenta con aprobación registrada. Continúa en Planificación hasta completar el paso a Cartera Activa.`,
    decisionSendDate: `Fecha de envío`,
    decisionApprovalDate: `Fecha de registro de aprobación`,
    decisionSentBy: `Enviada por`,
    decisionRegisteredBy: `Aprobación registrada por`,
    decisionPendingWith: `Revisión pendiente con`,
    decisionReviewer: `Equipo PMO`,
    decisionPepStatus: `Estado del PEP`,
    decisionPepPending: `Pendiente de creación`,
    decisionApprovalNote: `Comentario de aprobación`,
    decisionObservations: `Observaciones y ajustes solicitados`,
    decisionNoApprovalNote: `No se registró un comentario de aprobación.`,
    decisionNoObservations: `No hay observaciones registradas en el historial.`,
    decisionPriorObservations: `Última devolución registrada; se conserva como antecedente del envío actual.`,
    decisionNoEvidence: `Sin respaldos disponibles.`,
    decisionNextStep: `Próximo paso`,
    decisionSentNext: `PMO debe revisar la propuesta y aprobarla con su respaldo, solicitar ajustes o rechazarla. Puedes consultar el seguimiento aquí.`,
    decisionApprovedNext: `Gestionar la creación del PEP y el paso a Cartera Activa. La aprobación por sí sola no implica que el presupuesto esté liberado en SAP.`,
    decisionNotRecorded: `Sin registro disponible`,
    decisionLegacyHint: `Sin historial registrado.`,
    decisionCreatorActor: `Creador`,
    decisionPmoActor: `PMO`,
    taskDateInvalid: `Las fechas de esta tarea deben estar dentro del entregable y en orden.`,
    allocationInUse: `Esta partida está vinculada a entregables. Quita sus vínculos antes de eliminarla.`,
    roleSimulation: `Rol`,
    creatorRole: `Creador`,
    pmoRole: `PMO`,
    simulationRules: `Demostración local: roles y permisos definitivos pendientes de validación. No se envía información ni se crean PEP reales.`,
    workflowTitle: `Estado y siguiente paso`,
    draftStep: `Completa los pendientes y envía la propuesta a revisión.`,
    sentStep: `La propuesta está enviada. PMO puede registrar la decisión y sus respaldos.`,
    approvedStep: `Aprobación registrada. Falta crear el PEP y pasar a Cartera Activa.`,
    activeStep: `Proyecto en Cartera Activa. Ficha de planificación disponible para consulta.`,
    workflowDraft: `Borrador`,
    workflowSent: `Enviado`,
    workflowApproved: `Aprobado`,
    workflowActive: `Cartera Activa`,
    historyTitle: `Historial de la propuesta`,
    historyEmpty: `Todavía no hay movimientos registrados.`,
    approvalEvidence: `Respaldos de aprobación`,
    evidenceHint: `PDF, imágenes o texto. Hasta 1 MB en total; se conservan en este navegador.`,
    evidenceInvalid: `Selecciona archivos PDF, PNG, JPG o TXT de hasta 1 MB en total.`,
    evidenceReading: `Preparando respaldos…`,
    evidenceFailed: `No fue posible leer los archivos. Vuelve a seleccionarlos.`,
    approvalAction: `Aprobar`,
    approvalConfirm: `¿Registrar la aprobación con estos respaldos?`,
    decisionNote: `Comentario de la decisión`,
    requestChanges: `Solicitar ajustes`,
    changesHint: `Una vez enviada la solicitud, la propuesta pasa a Requiere revisión para que el creador la corrija y la reenvíe. Los cambios quedan registrados en el historial.`,
    rejectHint: `La propuesta se da de baja y no continúa en el flujo. Se conserva con su motivo para consulta y solo puede reactivarse mediante una solicitud de cambio.`,
    approveHint: `La propuesta queda aprobada. El siguiente paso es crear el PEP y pasarla a Cartera Activa.`,
    changesReason: `Escribe el motivo antes de solicitar ajustes.`,
    approvalMissing: `Adjunta al menos un respaldo para registrar la aprobación.`,
    pepAction: `Crear PEP y pasar a Cartera Activa`,
    pepProcessing: `Creando PEP…`,
    pepFailed: `No se creó el PEP. La propuesta continúa aprobada; puedes reintentar.`,
    pepFailureDemo: `Simular fallo de creación de PEP`,
    workflowHistorySend: `Propuesta enviada`,
    workflowHistoryApproved: `Aprobación registrada`,
    workflowHistoryChanges: `Ajustes solicitados · Requiere revisión`,
    workflowHistoryActive: `PEP creado · paso a Cartera Activa`,
    taskTitle: `Tareas del entregable`,
    taskAdd: `Agregar tarea`,
    taskName: `Nombre de la tarea`,
    taskDescription: `Descripción de la tarea`,
    taskStart: `Inicio de la tarea`,
    taskEnd: `Fin de la tarea`,
    taskOwner: `Responsable de la tarea`,
    taskRemove: `Eliminar tarea`,
    taskRange: `Fechas entre el`,
    taskLegacy: `Contenido anterior conservado. Crea las tareas estructuradas usando esta información como referencia.`,
    allocationTitle: `Partidas vinculadas`,
    allocationHint: `Selecciona la partida de origen e indica cuánto asignas a este entregable. Los totales se calculan desde estos vínculos.`,
    allocationKind: `Tipo de partida`,
    allocationLine: `Partida de origen`,
    allocationAmount: `Monto a asignar USD`,
    allocationAdd: `Vincular partida`,
    allocationRemove: `Quitar vínculo`,
    allocationInvestment: `Inversión`,
    allocationBenefits: `Beneficios`,
    allocationPost: `Gasto post`,
    allocationConfirm: `Vincular seleccionadas`,
    allocationNoAmount: `Sin monto: completa el monto de la partida en su sección para poder vincularla.`,
    allocationNoBalance: `Sin saldo: esta partida ya está asignada por completo a otros entregables.`,
    allocationLeft: `Te quedan`,
    allocationLeftOf: `por asignar de esta partida.`,
    linksEmpty: `Agrega entregables en Cronograma para vincular sus partidas y value metrics.`,
    allocationAvailable: `Disponible en la partida`,
    allocationInvalid: `Selecciona una partida y un monto positivo que no supere su saldo.`,
    allocationEmpty: `No hay partidas vinculadas.`,
    allocationLegacy: `Los montos anteriores se conservan hasta que vincules las partidas. Revisa los totales al hacerlo.`,
    scheduleTitle: `Cronograma de entregables y tareas`,
    scheduleHint: `Vista mensual. Las tareas deben quedar dentro del período de su entregable.`,
    scheduleEmpty: `Define fechas y agrega entregables para ver el cronograma.`,
    scheduleItem: `Entregable / tarea`,
    investmentRollup: `Consolidado de inversión`,
    investmentByCountry: `Por país`,
    investmentByMonth: `Distribución mensual consolidada`,
    investmentFlowHint: `1. Ingresa el monto de la partida. 2. Distribúyelo por mes. 3. Comprueba que el saldo sea cero.`,
    flowMismatch: `La distribución aún no coincide con el monto declarado.`,
    flowBalanced: `Distribución completa`,
    financialAnalysis: `Análisis financiero`,
    financialAnalysisHint: `Vista de trabajo calculada desde las partidas. No reemplaza la presentación para comité.`,
    financialPendingRulesSim: `VAN, TIR y payback se muestran con valores simulados para el prototipo. Tasas, impuestos y fórmulas definitivas están pendientes de validación con Finanzas.`,
    financialPendingRules: `Tasas, impuestos y fórmulas de VAN, TIR y payback pendientes de validación con Finanzas. No se presentan valores estimados como definitivos.`,
    financialFlow: `Flujo antes de impuestos`,
    financialCumulative: `Flujo acumulado antes de impuestos`,
    financialProbability: `Protección de ingresos ponderada por probabilidad. Los totales nominales de la propuesta se mantienen separados.`,
    financialIncome: `Ingresos y ahorros`,
    financialProtection: `Protección de ingresos ponderada`,
    financialOpex: `Gastos operacionales`,
    financialUnconfirmed: `Pendiente de validación`,
    financialRates: `Tasas de impuesto y descuento`,
    financialLifetime: `Vida útil`,
    draftProgress: `Completitud para enviar`,
    draftPending: `pendientes`,
    draftReady: `Lista para revisión`,
    continuePending: `Continuar en el primer pendiente`,
    draftSaveHelp: `Puedes guardar y retomar aunque falten datos. Enviar se habilita al completar los requisitos.`,
    dependencyChanged: `Cambiaste el alcance o las fechas. Revisa partidas, distribuciones y entregables; los datos anteriores se han conservado.`,
    exampleCopy: `Crear copia`,
    exampleCopyHint: `Crea una propuesta a partir de la plantilla.`,
    exampleName: `Nueva propuesta · planificación completa`,
    briefEvolution: `Resumen para comité · evolutivo`,
    readOnlyRole: `Consulta: cambia al rol Creador para editar un borrador.`,
    fieldRequiredSend: `* Requerido para enviar; puedes guardar el borrador incompleto.`,
  },
  zo = {
    unsavedProposalTitle: `Tienes cambios sin guardar`,
    unsavedProposalDescription: `Guarda los cambios como borrador antes de salir. Si los descartas, perderás lo realizado desde el último guardado.`,
    unsavedProposalFailed: `No fue posible guardar. Sigue editando e intenta guardar nuevamente.`,
    unsavedProposalStay: `Seguir editando`,
    unsavedProposalDiscard: `Descartar y salir`,
    unsavedProposalSave: `Guardar y salir`,
    rolesGuide: `Roles y categorías: cómo completarlos`,
    briefProblem: `Problema y oportunidad`,
    briefSolution: `Solución propuesta`,
    briefYear: `Año calendario`,
    measurementRequired: `Completa fecha, valor numérico y fuente de la medición.`,
    measurementTooEarly: `La medición no puede ser anterior al inicio declarado.`,
    measurementSaved: `Medición guardada en este navegador.`,
    measurementStarts: `Inicio de medición`,
    measurementValidator: `Validador`,
    measurementSource: `Fuente / evidencia de la medición`,
    measurementDate: `Fecha de medición`,
    measurementValue: `Valor observado`,
    reportMetric: `Registrar medición`,
    saveMeasurement: `Guardar medición`,
    measurementHint: `Una medición en la misma fecha reemplaza la anterior.`,
    measurementHistory: `Historial de mediciones`,
    phaseFilter: `Filtrar por fase`,
    allPhases: `Todas las fases`,
    resumeDraft: `Retomar borrador de trabajo`,
    scopeHint: `Selecciona el alcance una sola vez. Las partidas de inversión, beneficios y OPEX usarán estos países; la unidad de negocio de cada partida se elige según su país. Si cambias el alcance, revisaremos los registros existentes.`,
    domainHelp: `Dominio: ámbito del negocio o de tecnología al que contribuye el proyecto. Capacidad: lo que ese ámbito necesita poder hacer. Producto: solución existente que evolucionará o producto nuevo. Ejemplo ilustrativo: Operaciones → Gestión de inventario → Plataforma de stock. Confirma la clasificación con Estrategia; no es un catálogo oficial.`,
    categoryHelp: `Costo cero: sin inversión declarada. No CAPEX: la grabación lo describe como un caso sin creación de CAPEX en SAP; no equivale necesariamente a costo cero. Confirma la categoría con PMO antes de enviar.`,
    rolesHelp: `El líder conduce el proyecto. Estrategia acompaña la preparación y validación del caso de negocio; el focal PMO acompaña su seguimiento. Los catálogos y aprobadores deben configurarse por área.`,
    validationTitle: `Pendientes para enviar`,
    validationHint: `Puedes seguir trabajando y guardar el borrador. Estos pendientes se actualizan sin intentar enviar.`,
    requiredError: `Completa este campo antes de enviar.`,
    numberError: `Ingresa un número mayor o igual a cero.`,
    probabilityError: `La probabilidad debe estar entre 0 y 100%.`,
    scopeEmpty: `Define primero los países y la división en Información general.`,
    benefitMode: `¿Cómo se evaluará el beneficio?`,
    financialBenefits: `Beneficios monetarios cuantificables`,
    nonFinancialBenefits: `Sin beneficio monetario cuantificable`,
    nonFinancialHelp: `No inventes montos para avanzar. Justifica el valor del proyecto y define una métrica verificable; por ejemplo, continuidad operacional o cumplimiento.`,
    benefitReason: `Justificación y criterio de éxito`,
    benefitModeHint: `Ingreso: aumenta ingresos. Ahorro: reduce gasto. Protección de ingresos: evita una pérdida potencial; requiere indicar probabilidad. Los totales mostrados son nominales, no ponderados.`,
    monthlyFlow: `Distribución mensual`,
    monthlyHint: `Distribuye el importe declarado entre los meses del período. El prorrateo es una propuesta editable, no una previsión automática.`,
    spreadEvenly: `Distribuir por igual`,
    replaceDistribution: `Esta acción reemplazará la distribución mensual de este período. ¿Continuar?`,
    declaredAmount: `Declarado`,
    distributedAmount: `Distribuido`,
    remainingAmount: `Diferencia por distribuir`,
    calendarSummary: `Año calendario`,
    calendarTotals: `Totales por año calendario`,
    totalsSummary: `Totales años 0–5`,
    totalsProjectYears: `Años del proyecto`,
    totalsSameBoth: `Total · igual en ambas vistas`,
    calendarHint: `Se suman los importes mensuales registrados de enero a diciembre; no se cambia solo el nombre del año de proyecto.`,
    implementationPeriod: `Año 0 · durante la implementación`,
    projectYear: `Año de proyecto`,
    outdatedMonths: `Hay importes fuera del período actual. Puedes conservarlos para revisarlos o eliminar solo esos meses.`,
    removeOutside: `Eliminar meses fuera de período`,
    confirmOutside: `¿Eliminar los importes de los meses que quedaron fuera del período actual?`,
    briefTitle: `Resumen para comité`,
    briefHint: `Vista generada desde los mismos datos de la propuesta. Los cambios en el formulario se reflejan aquí; no hay que volver a escribir la información.`,
    printBrief: `Imprimir / guardar PDF`,
    briefProvisional: `Borrador con pendientes · no listo para enviar`,
    briefReady: `Sin pendientes detectados`,
    briefSchedule: `Cronograma de entregables`,
    briefFinancialMissing: `VAN, TIR y payback: pendientes de configurar tasas, impuestos y reglas de evaluación con Finanzas. No se calculan valores ficticios.`,
    storedLocally: `Borrador guardado en este navegador.`,
    localNotice: `Prototipo · Guarda el borrador para conservar tus cambios en este navegador. No se envía al PMO real.`,
    storageFailed: `No fue posible guardar en el navegador. Mantén esta pestaña abierta; los cambios siguen en memoria.`,
    workingRecovered: `Borrador recuperado`,
    reviewStatus: `Estado de revisión`,
    reviewStatusHint: `Enviado no significa aprobado ni presupuesto liberado en SAP. La validación y aprobación del caso, la creación de PEP y la liberación presupuestaria son pasos distintos.`,
    scopeChanged: `Revisa las partidas si modificaste el alcance o las fechas; no se borran importes automáticamente.`,
  },
  Bo = {
    ' · ': ` · `,
    ' · USD': ` · USD`,
    ': agrega al menos un registro.': `: agrega al menos un registro.`,
    ': completa este campo.': `: completa este campo.`,
    ': utiliza un número mayor o igual a cero.': `: utiliza un número mayor o igual a cero.`,
    Abierto: `Abierto`,
    Activo: `Activo`,
    Ahorro: `Ahorro`,
    'Alcance geográfico y exclusiones': `Alcance geográfico y exclusiones`,
    Alta: `Alta`,
    Alto: `Alto`,
    Argentina: `Argentina`,
    'Año ': `Año `,
    'Año 0 corresponde al año de fin de implementación. Los siguientes períodos se calculan desde esa fecha; probabilidad entre 0 y 100%.': `Año 0 corresponde al año de fin de implementación. Los siguientes períodos se calculan desde esa fecha; probabilidad entre 0 y 100%.`,
    'Año 0 · USD': `Año 0 · USD`,
    'Año 1 · USD': `Año 1 · USD`,
    'Año 2 · USD': `Año 2 · USD`,
    'Año 3 · USD': `Año 3 · USD`,
    'Año 4 · USD': `Año 4 · USD`,
    'Año 5 · USD': `Año 5 · USD`,
    Baja: `Baja`,
    Bajo: `Bajo`,
    'Beneficio asignado USD': `Beneficio asignado USD`,
    Beneficios: `Beneficios`,
    Brasil: `Brasil`,
    Capacidad: `Capacidad`,
    Categoría: `Categoría`,
    Cerrado: `Cerrado`,
    Chile: `Chile`,
    Clasificación: `Clasificación`,
    Colombia: `Colombia`,
    Comentarios: `Comentarios`,
    Concepto: `Concepto`,
    Continuidad: `Continuidad`,
    'Costos recurrentes de operación a partir del año siguiente a la implementación. Se distinguen negocio y sistemas.': `Costos recurrentes de operación a partir del año siguiente a la implementación. Se distinguen negocio y sistemas.`,
    Crecimiento: `Crecimiento`,
    'Define el problema, la solución y quiénes participan. Las fechas se reutilizan en beneficios y entregables.': `Define el problema, la solución y quiénes participan. Las fechas se reutilizan en beneficios y entregables.`,
    Descripción: `Descripción`,
    'Descripción de la capacidad': `Descripción de la capacidad`,
    'Descripción y criterio de aceptación': `Descripción y criterio de aceptación`,
    Dominio: `Dominio`,
    'Dominios y capacidades': `Dominios y capacidades`,
    'El beneficio asignado supera el beneficio de la propuesta.': `El beneficio asignado supera el beneficio de la propuesta.`,
    'El fin de implementación debe ser posterior o igual al inicio.': `El fin de implementación debe ser posterior o igual al inicio.`,
    'En mitigación': `En mitigación`,
    Entregable: `Entregable`,
    'Entregables y tareas': `Entregables y tareas`,
    Estado: `Estado`,
    'Fecha compromiso': `Fecha compromiso`,
    Fin: `Fin`,
    'Fin de implementación': `Fin de implementación`,
    Financiero: `Financiero`,
    'Focal Estrategia': `Focal Estrategia`,
    'Focal PMO': `Focal PMO`,
    Fuente: `Fuente`,
    'Fuente de cálculo': `Fuente de cálculo`,
    Gasto: `Gasto`,
    'Gastos post implementación': `Gastos post implementación`,
    Gerencia: `Gerencia`,
    'Gerencia / área': `Gerencia / área`,
    Impacto: `Impacto`,
    'Impacto esperado': `Impacto esperado`,
    'Incluye al menos un entregable. Vincúlalo a una métrica y asigna inversión y beneficios sin superar los totales declarados.': `Incluye al menos un entregable. Vincúlalo a una métrica y asigna inversión y beneficios sin superar los totales declarados.`,
    'Incluye al menos una métrica verificable: situación actual, meta, fuente y quién validará el resultado.': `Incluye al menos una métrica verificable: situación actual, meta, fuente y quién validará el resultado.`,
    'Información general': `Información general`,
    Ingreso: `Ingreso`,
    Inicio: `Inicio`,
    'Inicio de medición': `Inicio de medición`,
    'Inicio estimado': `Inicio estimado`,
    Inversión: `Inversión`,
    'Inversión asignada USD': `Inversión asignada USD`,
    Issue: `Issue`,
    'KPI / fuente de medición': `KPI / fuente de medición`,
    'La inversión asignada supera la inversión de la propuesta.': `La inversión asignada supera la inversión de la propuesta.`,
    'La probabilidad no puede superar 100%.': `La probabilidad no puede superar 100%.`,
    'Las fechas del entregable deben estar dentro del período del proyecto y en orden.': `Las fechas del entregable deben estar dentro del período del proyecto y en orden.`,
    'Líder de proyecto / Owner': `Líder de proyecto / Owner`,
    'Líder usuario': `Líder usuario`,
    Media: `Media`,
    Medio: `Medio`,
    Meta: `Meta`,
    'Monto USD': `Monto USD`,
    Negocio: `Negocio`,
    'Nombre de la métrica': `Nombre de la métrica`,
    'Nombre de la propuesta': `Nombre de la propuesta`,
    'Nombre del riesgo': `Nombre del riesgo`,
    Operacional: `Operacional`,
    Origen: `Origen`,
    País: `País`,
    'País principal': `País principal`,
    Perú: `Perú`,
    'Plan de mitigación': `Plan de mitigación`,
    Prioridad: `Prioridad`,
    Probabilidad: `Probabilidad`,
    'Probabilidad de ocurrencia %': `Probabilidad de ocurrencia %`,
    Producto: `Producto`,
    'Protección de ingresos': `Protección de ingresos`,
    Proveedor: `Proveedor`,
    'Registra cada partida una sola vez. El total se calcula y queda disponible para asignarlo a entregables. Moneda de ejemplo: USD.': `Registra cada partida una sola vez. El total se calcula y queda disponible para asignarlo a entregables. Moneda de ejemplo: USD.`,
    'Registra las amenazas conocidas y su mitigación. Esta sección puede quedar vacía si no identificas riesgos.': `Registra las amenazas conocidas y su mitigación. Esta sección puede quedar vacía si no identificas riesgos.`,
    Regulatorio: `Regulatorio`,
    'Relaciona la iniciativa con las capacidades del negocio que busca mejorar.': `Relaciona la iniciativa con las capacidades del negocio que busca mejorar.`,
    Responsable: `Responsable`,
    'Resumen ejecutivo · problema y oportunidad': `Resumen ejecutivo · problema y oportunidad`,
    Riesgo: `Riesgo`,
    Riesgos: `Riesgos`,
    'Selecciona una métrica vigente para cada entregable.': `Selecciona una métrica vigente para cada entregable.`,
    Sistemas: `Sistemas`,
    'Solución propuesta y alcance': `Solución propuesta y alcance`,
    Sponsor: `Sponsor`,
    'Tareas · una por línea con responsable y fecha': `Tareas · una por línea con responsable y fecha`,
    Tipo: `Tipo`,
    'Tipo de proyecto': `Tipo de proyecto`,
    Transformación: `Transformación`,
    Técnico: `Técnico`,
    USA: `USA`,
    'Unidad de medida': `Unidad de medida`,
    'Unidad de negocio': `Unidad de negocio`,
    'Unidad de negocio / UdN CAPEX': `Unidad de negocio / UdN CAPEX`,
    Uruguay: `Uruguay`,
    Validador: `Validador`,
    'Valor actual': `Valor actual`,
    'Value Metric vinculada': `Value Metric vinculada`,
    'Value Metrics': `Value Metrics`,
    'Área responsable': `Área responsable`,
    ')]},\n {key:': `)]},
 {key:`,
    ',fields:[\n f(': `,fields:[
 f(`,
    '),\n f(': `),
 f(`,
    ']),\n f(': `]),
 f(`,
    ',true),\n f(': `,true),
 f(`,
    ',true)]},\n {key:': `,true)]},
 {key:`,
    '})\n if(total(p.rows.deliverables,[': `})
 if(total(p.rows.deliverables,[`,
    '))]},\n {key:': `))]},
 {key:`,
    'Otra categoría': `Otra categoría`,
    'Indica la probabilidad de ocurrencia para protección de ingresos.': `Indica la probabilidad de ocurrencia para protección de ingresos.`,
    'Indica si el proyecto tiene beneficios monetarios cuantificables.': `Indica si el proyecto tiene beneficios monetarios cuantificables.`,
    División: `División`,
    'Santa Isabel': `Santa Isabel`,
    'Falta asignar parte de la inversión a los entregables.': `Falta asignar parte de la inversión a los entregables.`,
    Finanzas: `Finanzas`,
    'Registra OPEX durante la implementación (año 0) y después (años 1–5). No lo descuentes de los beneficios ni lo dupliques como inversión.': `Registra OPEX durante la implementación (año 0) y después (años 1–5). No lo descuentes de los beneficios ni lo dupliques como inversión.`,
    'Mejoramiento del hogar': `Mejoramiento del hogar`,
    'Explica cómo se evaluará el valor del proyecto sin beneficios monetarios.': `Explica cómo se evaluará el valor del proyecto sin beneficios monetarios.`,
    Paris: `Paris`,
    Shopping: `Shopping`,
    'Digital Factory': `Digital Factory`,
    'CAPEX IT': `CAPEX IT`,
    'Costo cero': `Costo cero`,
    'Países del alcance': `Países del alcance`,
    'Año 0 abarca toda la implementación. Años 1–5 son períodos de 12 meses posteriores. La vista calendario se calcula desde la distribución mensual.': `Año 0 abarca toda la implementación. Años 1–5 son períodos de 12 meses posteriores. La vista calendario se calcula desde la distribución mensual.`,
    'Tiendas por departamento': `Tiendas por departamento`,
    Easy: `Easy`,
    Corporación: `Corporación`,
    Groceries: `Groceries`,
    'Unidades de negocio del alcance': `Unidades de negocio del alcance`,
    Jumbo: `Jumbo`,
    Corporativo: `Corporativo`,
    'Falta asignar parte de los beneficios a los entregables.': `Falta asignar parte de los beneficios a los entregables.`,
    'No CAPEX': `No CAPEX`,
    'Hay beneficios monetarios registrados. Revisa el modo de evaluación o elimina esas partidas.': `Hay beneficios monetarios registrados. Revisa el modo de evaluación o elimina esas partidas.`,
    'Centros comerciales': `Centros comerciales`,
    Supermercados: `Supermercados`,
    'Gastos operacionales · OPEX': `Gastos operacionales · OPEX`,
  },
  U = {
    investmentSectionDescription: `Detalla la inversión por país y unidad de negocio, y distribuye los montos en el tiempo.`,
    proposalInvestmentLabel: `Inversión total`,
    proposalBenefitsLabel: `Beneficios`,
    proposalFinancialPeriod: `Años 0–5 · USD`,
    proposalInvestmentHint: `Suma de la inversión de la propuesta.`,
    proposalBenefitsHint: `Beneficios previstos durante los años 0–5.`,
    proposalOpexHint: `Gastos operacionales previstos: años 0–5`,
    submittedAdmin: `Enviada a revisión`,
    brazil: `Brasil`,
    colombia: `Colombia`,
    uruguay: `Uruguay`,
    usa: `USA`,
    referenceProposal: `Ficha de la propuesta`,
    fullProposal: `Ver ficha completa de la propuesta`,
    newProposal: `Nueva propuesta`,
    proposalGuide: `De la idea a una propuesta completa`,
    proposalIntro: `Completa por etapas. Puedes guardar un borrador aunque tengas información pendiente.`,
    backPlanning: `Volver a Planificación`,
    saveDraft: `Guardar borrador`,
    savedDraft: `Borrador guardado durante esta sesión.`,
    sessionNotice: `Prototipo · Los borradores se conservan al navegar; se eliminan al recargar o cerrar la página. No se envía información al PMO.`,
    reviewProposal: `Revisar propuesta`,
    sendProposal: `Enviar propuesta`,
    sentProposal: `Propuesta enviada`,
    sentNotice: `La propuesta está en revisión de PMO y queda disponible para consulta en Planificación. Si PMO solicita ajustes, podrás editarla y enviarla nuevamente.`,
    nextSection: `Continuar`,
    previousSection: `Anterior`,
    addRow: `Agregar registro`,
    removeRow: `Eliminar registro`,
    emptyRows: `Todavía no hay registros en esta sección.`,
    chooseOption: `Seleccionar…`,
    requiredHint: `Los campos con * son necesarios para enviar. Puedes guardar sin completarlos.`,
    sectionDone: `Sin pendientes detectados`,
    sectionPending: `Por completar`,
    reviewTitle: `Revisa antes de enviar`,
    reviewHint: `Revisa la información y corrige los pendientes antes de enviar.`,
    investmentTotal: `Inversión total · USD`,
    benefitTotal: `Beneficios años 0–5 · USD`,
    postTotal: `OPEX años 0–5 · USD`,
    availableInvestment: `Inversión por asignar`,
    availableBenefit: `Beneficio por asignar`,
    datesNeeded: `Primero define las fechas de inicio y fin de implementación en Información general.`,
    goGeneral: `Completar fechas`,
    implementationDate: `Fin de implementación`,
    projectYears: `Años de proyecto`,
    calendarYears: `Años calendario`,
    attachmentsTitle: `Adjuntos de referencia`,
    attachmentHint: `Se conserva solo el nombre del archivo en este navegador; no se guarda ni se sube su contenido.`,
    yourProposals: `Propuestas guardadas`,
    untitledProposal: `Propuesta sin título`,
    draftProposal: `Borrador`,
    sentStatus: `Enviada`,
    openProposal: `Abrir propuesta`,
    financialNote: `Los totales son nominales en USD. VAN, TIR y payback se muestran en la Visión financiera y se calcularán con los criterios acordados con Finanzas.`,
    financialKpiPending: `Se calculará con las tasas e impuestos validados por Finanzas.`,
    financialPaybackUnit: `años`,
    noValue: `Sin información`,
    confirmRemove: `¿Eliminar este registro? Se perderán sus datos.`,
    metricInUse: `Esta métrica está vinculada a un entregable. Cambia el vínculo antes de eliminarla.`,
    editSection: `Editar sección`,
    proposalReadOnly: `Ficha de la propuesta enviada`,
  },
  Vo = {
    submittedExplanation: `La propuesta fue enviada a revisión. Aún no cuenta con aprobación.`,
    deletedExplanation: `La propuesta fue eliminada. Se conserva para consulta y no continúa en el flujo de aprobación.`,
    draftDiagnosis: `El caso de negocio está en preparación; aún no se ha enviado a revisión.`,
    draftNext: `Completar y validar la propuesta antes de enviarla a revisión.`,
    submittedDiagnosis: `La decisión de PMO está pendiente. Consulta la ficha completa para revisar el seguimiento y las observaciones registradas.`,
    submittedNext: `Esperar la revisión de PMO y atender las observaciones que se registren.`,
    approvedDiagnosis: `La propuesta cuenta con aprobación. El inicio de ejecución se gestiona por separado.`,
    approvedNext: `Coordinar con PMO la habilitación del PEP y el paso a Cartera Activa.`,
    deletedDiagnosis: `La propuesta está fuera del proceso vigente. Su eliminación no implica aprobación.`,
    deletedNext: `Sin acciones pendientes para esta propuesta eliminada.`,
    unknownPlanningExplanation: `El estado registrado no corresponde a un estado de Planificación.`,
    unknownPlanningNext: `Revisar el estado de la propuesta con PMO.`,
    pmo: `PMO`,
    productLabel: `Gestión de proyectos e inversión`,
    lifecycle: `CICLO DE VIDA`,
    ecosystem: `ECOSISTEMA PMO`,
    planning: `Planificación`,
    execution: `Cartera Activa`,
    implemented: `Implementados`,
    allStages: `Todo el portafolio`,
    planningSub: `Iniciativas en preparación y aprobación.`,
    executionSub: `Proyectos aprobados, avance y ejecución de inversión.`,
    implementedSub: `Cierre, resultados y seguimiento posterior.`,
    homeSub: `De la propuesta a los resultados: identifica dónde actuar y profundiza en cada proyecto.`,
    approvals: `Mis Aprobaciones`,
    reports: `Reportes`,
    support: `Centro de apoyo`,
    originalSite: `Abrir PMO actual`,
    externalNote: `Accesos al sitio actual`,
    externalSuffix: `Se abre en otra pestaña`,
    portfolioLabel: `VISIÓN DEL PORTAFOLIO`,
    planningLabel: `ANTES DE LA EJECUCIÓN`,
    executionLabel: `SEGUIMIENTO DE PROYECTOS`,
    implementedLabel: `CIERRE Y RESULTADOS`,
    proposals: `Propuestas`,
    activeCount: `En ejecución`,
    implementedCount: `En cierre / finalizados`,
    attentionCount: `Por revisar`,
    acrossStages: `En las tres etapas`,
    reviewHint: `Revisa la información y corrige los pendientes antes de enviar.`,
    investment: `Inversión declarada`,
    lifecycleTitle: `El ciclo de vida, conectado`,
    lifecycleSub: `Explora los proyectos de cada etapa.`,
    viewStage: `Ver proyectos`,
    draft: `Borrador`,
    reviewAdmin: `Requiere revisión`,
    approvedAdmin: `Aprobado`,
    activeAdmin: `Activo`,
    development: `Desarrollo`,
    rollout: `Despliegue`,
    closing: `Cierre`,
    finished: `Finalizado`,
    stage: `Etapa`,
    phase: `Fase`,
    adminState: `Estado administrativo`,
    tracking: `Seguimiento`,
    healthy: `Al día`,
    expected: `Esperado`,
    actualProgress: `Real`,
    implementation: `Implementación`,
    businessUnit: `UdN CAPEX`,
    sapSummary: `Presupuesto SAP`,
    sapSubtitle: `Solo proyectos con información presupuestaria disponible.`,
    sapApproved: `Aprobado SAP`,
    committed: `Comprometido`,
    available: `Disponible`,
    coverage: `Cobertura`,
    of: `de`,
    withSap: `proyectos fuera de planificación con datos SAP`,
    noSap: `Sin información SAP`,
    noSapBody: `Este proyecto aún no tiene datos SAP disponibles. No se interpreta como presupuesto cero.`,
    sapPending: `Pendiente de información`,
    sapNotApplicable: `No corresponde en esta etapa`,
    sapDemo: `SAP`,
    financeNotice: `Inversión declarada y presupuesto SAP son conceptos distintos.`,
    attentionTitle: `Lo que necesita tu atención`,
    attentionDescription: `Prioridades de seguimiento, separadas de la fase del proyecto.`,
    allClear: `No hay pendientes en esta selección.`,
    scheduleGap: `Avance por debajo del plan`,
    kpiPending: `Medición de resultados pendiente`,
    dataPending: `Datos SAP pendientes`,
    nextReview: `Revisión del caso de negocio`,
    allTracking: `Todo el seguimiento`,
    reviewOnly: `Solo por revisar`,
    searchShort: `Buscar iniciativa, ID o líder`,
    filterCountry: `Alcance / país`,
    reset: `Restablecer`,
    viewDetails: `Abrir ficha`,
    results: `resultados`,
    scope: `Alcance`,
    completeScope: `Alcance del proyecto`,
    tableHint: `Selecciona una iniciativa para consultar su ficha.`,
    noMatches: `No hay iniciativas para esta selección.`,
    portfolioTitle: `Iniciativas y proyectos`,
    referenceOnly: `Referencias originales`,
    detailSummary: `Resumen`,
    detailFinance: `Finanzas`,
    detailDelivery: `Entregables y KPI`,
    detailRisks: `Riesgos`,
    detailNav: `Secciones de la ficha`,
    management: `Contexto de gestión`,
    leader: `Líder del proyecto`,
    sponsor: `Sponsor`,
    forecastDate: `Actualización: 19 oct 2026`,
    progressTitle: `Avance del proyecto`,
    progressExplanation: `El avance real, el avance esperado y la implementación se muestran por separado.`,
    noExecution: `La iniciativa aún está en planificación. No tiene avance de ejecución.`,
    originalInvestment: `Inversión original`,
    currentInvestment: `Inversión vigente / estimada`,
    investmentChange: `Cambio vs. original`,
    projectedBenefits: `Beneficios estimados`,
    postExpenses: `OPEX estimado · implementación y operación`,
    horizon: `Implementación (año 0) y años 1–5 · USD`,
    sourceExplanation: `Los valores de este prototipo son ejemplos; no hay conexión a SAP.`,
    metricTitle: `Resultado comprometido`,
    metricName: `Adopción de la solución`,
    metricBaseline: `Inicial`,
    metricTarget: `Meta`,
    metricActual: `Última medición`,
    noMeasurement: `Sin medición`,
    metricUnit: `% de usuarios habilitados`,
    metricSource: `Fuente: reporte de adopción`,
    deliveryName: `Implementación y habilitación operativa`,
    deliveryStatus: `Entrega operativa`,
    accepted: `Entregado`,
    inProgress: `En ejecución`,
    notStarted: `Por iniciar`,
    metricHint: `Completar los entregables no confirma por sí solo la captura de beneficios.`,
    riskTitle: `Riesgo de ejecución`,
    riskExample: `Dependencia de validaciones e integraciones`,
    mitigation: `Mitigación`,
    mitigationExample: `Coordinar validaciones con el negocio y revisar dependencias en el seguimiento semanal.`,
    riskState: `Abierto`,
    noRisk: `Sin riesgos abiertos.`,
    planningChecklist: `Preparación del caso de negocio`,
    checklistGeneral: `Información general y responsables`,
    checklistFinance: `Inversión, beneficios y gastos post`,
    checklistDelivery: `Métricas, entregables y riesgos`,
    reviewExplanation: `PMO solicitó ajustes. La propuesta funciona como un borrador: el creador debe corregirla y reenviarla.`,
    reviewDiagnosis: `Revisa los ajustes solicitados por PMO en el detalle de la propuesta o en su historial.`,
    reviewNext: `Corregir los puntos indicados por PMO y enviar nuevamente la propuesta.`,
    draftExplanation: `La propuesta está en preparación. Las fechas y el caso de negocio deben validarse antes del envío.`,
    approvedExplanation: `La propuesta está aprobada y pendiente de inicio. Aprobación e inicio son hitos diferentes.`,
    p7: `Inteligencia de demanda regional`,
    p8: `Integración de canales de atención`,
    d7: `La propuesta requiere completar supuestos financieros y validar sus métricas con el negocio.`,
    d8: `El caso está aprobado. Falta confirmar la fecha de inicio y la habilitación presupuestaria.`,
    n7: `Completar el caso de negocio · 23 oct 2026`,
    n8: `Coordinar inicio con PMO · 26 oct 2026`,
    multiCountry: `Multipaís`,
    countriesCount: `países`,
    stageCount: `Iniciativas de esta etapa`,
    guideTitle: `El avance no es el resultado`,
    guideBody: `Consulta entregables, implementación y métricas por separado en la ficha.`,
    clearCountry: `Quitar filtro de alcance`,
    breadcrumb: `Portafolio`,
    demoCurrency: `USD`,
    shortlist: `Prioridades`,
    healthExplanation: `La señal de seguimiento se basa en desvío de avance, información SAP pendiente o medición posterior faltante. No sustituye la fase ni el estado administrativo.`,
  },
  Ho = {
    tableViewDetail: `Ver detalle`,
    draftShortcuts: `Accesos rápidos a borradores`,
    riskMitigationBlock: `Mitigación y vencimiento`,
    riskDueDate: `Fecha de vencimiento`,
    taskNew: `Nueva tarea`,
    taskEdit: `Editar`,
    taskView: `Ver detalle`,
    deliveryNeedsMetrics: `Agrega métricas en Value Metrics para poder seleccionarlas aquí.`,
    allocationSelectHelp: `Selecciona una o varias partidas e indica el monto para cada una.`,
    allocationNoSources: `No hay partidas disponibles. Agrégalas en Inversión o Beneficios.`,
    allocationAdded: `Partidas agregadas al entregable.`,
    allocationCancel: `Cancelar`,
    deliveryDefinitionBlock: `Datos del entregable`,
    deliveryPlanningBlock: `Fechas`,
    deliveryMeasurementBlock: `Medición del resultado`,
    deliveryNewRecord: `Nuevo entregable`,
    metricDefinitionBlock: `Definición`,
    metricMeasurementBlock: `Medición`,
    metricVerificationBlock: `Verificación`,
    metricNewRecord: `Nueva métrica`,
    financialIdentification: `Identificación`,
    financialMeasurement: `Medición`,
    financialDescription: `Descripción del gasto`,
    annualFlowUsd: `Flujo anual · USD`,
    expandPeriods: `Expandir todos`,
    collapsePeriods: `Contraer todos`,
    spreadAllPeriods: `Distribuir todos por igual`,
    flowPending: `Falta distribuir`,
    flowExcess: `Exceso distribuido`,
    annualFlowBalanced: `Distribución completa`,
    domainCatalogDemo: `Opciones de ejemplo del prototipo. El catálogo de dominios, capacidades y productos está pendiente de validar con PMO.`,
    investmentNewRecord: `Nueva inversión`,
    investmentSteps: `1. Ingresa el monto de la partida. 2. Distribúyelo por mes. 3. Comprueba que el saldo sea cero.`,
    investmentGrandTotal: `Total inversión`,
    investmentMonthlyConsolidated: `Distribución mensual consolidada`,
    investmentYearTotal: `Total año`,
    investmentMonth: `Mes`,
    investmentChooseScope: `Selecciona los países del alcance en Información general.`,
    generalDescriptionBlock: `Descripción`,
    generalClassificationBlock: `Clasificación`,
    generalDatesBlock: `Fechas y alcance`,
    generalPeopleBlock: `Responsables y gobierno`,
    generalPeopleHint: `Selecciona un gerente y luego uno de sus responsables. El área se completa automáticamente. Catálogo simulado; al cambiar de gerente debes seleccionar nuevamente al responsable.`,
    generalOwnerHint: `En nuevas propuestas, el líder se completa con el usuario simulado Camila Rojas. Puedes editarlo.`,
    attachFile: `Adjuntar archivo`,
    resetExamples: `Restablecer datos iniciales`,
    resetExamplesConfirm: `¿Restablecer los datos iniciales? Se reemplazarán las propuestas, borradores y cambios guardados. Esta acción no se puede deshacer.`,
    resetExamplesError: `No se pudieron restablecer los datos. Inténtalo nuevamente.`,
    prototypeTools: `Herramientas`,
    deletedStep: `Propuesta eliminada. Se conserva para consulta y no admite modificaciones.`,
    ...Lo,
    ...Ro,
    proposalsCount: `Propuestas`,
    activeProjectsCount: `Proyectos activos`,
    implementedProjectsCount: `Proyectos implementados`,
    filteredSummary: `Resumen de la selección`,
    filteredSummaryHint: `Cifras según el estado, la búsqueda y el país. El filtro de alertas solo limita la lista.`,
    sentProposalsCount: `Propuestas enviadas`,
    sentProposalsHint: `En estado Enviado dentro de esta selección.`,
    alertsProjects: `Proyectos con alertas`,
    executionAlertsHint: `Datos SAP pendientes o avance más de 10 puntos bajo lo esperado.`,
    implementedAlertsHint: `Datos SAP o medición de resultados pendientes.`,
    generalAlertsHint: `Proyectos con datos pendientes o desviaciones de avance.`,
    viewAlerts: `Ver proyectos con alertas`,
    showingAlerts: `Mostrando solo proyectos con alertas`,
    onlyAlerts: `Solo con alertas`,
    selectionCountHint: `Cantidad en la selección actual.`,
    investmentSelectionHint: `Suma de la inversión de la selección.`,
    filterProjectsOf: `Filtrar proyectos de`,
    filterScopeHint: `Estos filtros solo afectan a los proyectos de esta sección.`,
    projectStateFilter: `Estado del proyecto`,
    showingState: `Estado seleccionado:`,
    notStartedFilter: `No iniciado`,
    allStates: `Todos`,
    stateFilters: `Filtrar por estado`,
    sentFilter: `Enviado`,
    deletedAdmin: `Eliminado`,
    suspended: `Suspendido`,
    cancelled: `Cancelado`,
    brand: `PMO`,
    portal: `PORTAL IT`,
    workspace: `ECOSISTEMA RETAIL`,
    overview: `Resumen ejecutivo`,
    portfolio: `Portafolio de proyectos`,
    finance: `Ejecución financiera`,
    attention: `Requieren atención`,
    heading: `Tu portafolio, de principio a fin`,
    subtitle: `Conecta el avance de los proyectos con la inversión y los resultados.`,
    demo: `Prototipo · Datos simulados`,
    date: `Corte: 19 oct 2026`,
    year: `Ejercicio 2026`,
    export: `Exportar portafolio`,
    country: `País`,
    all: `Todos los países`,
    chile: `Chile`,
    argentina: `Argentina`,
    peru: `Perú`,
    active: `Proyectos en cartera`,
    approved: `CAPEX aprobado`,
    executed: `CAPEX ejecutado`,
    benefits: `Avance de entregables`,
    projects: `proyectos`,
    ofApproved: `del presupuesto vigente`,
    average: `Promedio del portafolio`,
    budget: `Presupuesto y ejecución`,
    budgetSub: `CAPEX acumulado · Millones de USD`,
    plan: `Planificado`,
    real: `Ejecutado`,
    health: `Estado del portafolio`,
    healthSub: `Distribución de los proyectos seleccionados`,
    onTrack: `Al día`,
    atRisk: `En riesgo`,
    delayed: `Desviado`,
    complete: `Sin pendientes`,
    alertSub: `Prioridades para la próxima conversación de seguimiento.`,
    noAlerts: `No hay proyectos que requieran atención con estos filtros.`,
    search: `Buscar proyecto o responsable`,
    status: `Estado`,
    allStatuses: `Todos los estados`,
    project: `Proyecto / responsable`,
    capex: `CAPEX aprobado`,
    progress: `Avance`,
    detail: `Ver detalle`,
    empty: `No encontramos proyectos con esos filtros.`,
    clear: `Limpiar filtros`,
    count: `proyectos encontrados`,
    note: `Valores en USD`,
    close: `Cerrar detalle`,
    owner: `Responsable`,
    baseline: `Aprobación original`,
    current: `Presupuesto vigente`,
    actual: `Ejecutado a la fecha`,
    variance: `Variación vs. original`,
    next: `Próximo paso`,
    risk: `Diagnóstico PMO`,
    delivery: `Avance de entregables`,
    financialView: `Visión financiera`,
    jan: `Ene`,
    feb: `Feb`,
    mar: `Mar`,
    apr: `Abr`,
    may: `May`,
    jun: `Jun`,
    jul: `Jul`,
    aug: `Ago`,
    sep: `Sep`,
    p1: `Modernización de cajas`,
    p2: `Plataforma de última milla`,
    p3: `Analítica de inventario`,
    p4: `Migración de servicios cloud`,
    p5: `Experiencia omnicanal`,
    p6: `Automatización de conciliaciones`,
    d1: `La implementación avanza según el calendario. El piloto en tiendas ya fue validado.`,
    d2: `El proveedor reprogramó una entrega crítica. Existe riesgo sobre el inicio de operación.`,
    d3: `Los entregables están aceptados. Corresponde iniciar la medición de beneficios.`,
    d4: `La estimación al cierre supera el presupuesto original. Se requiere una decisión de alcance.`,
    d5: `La integración con canales avanza de acuerdo con el plan vigente.`,
    d6: `La implementación está finalizada y la medición de adopción supera la meta comprometida.`,
    n1: `Validar el despliegue de la siguiente ola · 23 oct 2026`,
    n2: `Acordar plan de recuperación con el proveedor · 20 oct 2026`,
    n3: `Revisar el primer reporte de beneficios · 30 oct 2026`,
    n4: `Presentar alternativas al comité · 21 oct 2026`,
    n5: `Completar pruebas integrales · 26 oct 2026`,
    n6: `Revisar sostenibilidad de los resultados · 30 oct 2026`,
    focus: `Foco estratégico`,
    efficiency: `Eficiencia operacional`,
    growth: `Crecimiento rentable`,
    experience: `Experiencia de clientes`,
    user: `Equipo PMO`,
    role: `Vista ejecutiva`,
    nav: `Navegación del resumen`,
    chartLabel: `Ejecución acumulada de enero a septiembre`,
    exported: `Portafolio exportado`,
    helpTitle: `De la idea al impacto`,
    help: `Visibilidad de inversión, ejecución y resultados en un solo lugar.`,
    ...Vo,
    ...U,
    ...zo,
    ...Bo,
  },
  W = (e) => Ho[e],
  Uo = () => ({ t: W })
function Al_v2({ label: e, options: t, value: n, onChange: r }) {
  return (0, B.jsx)(PmoMultiFilter, { label: e, options: t, value: n, onChange: r, placeholder: W(`allStates`) })
}
var jl_v2 = {
  name: `planningProposal`,
  projectId: `executionProjectId`,
  initiative: `executionInitiative`,
  execStatus: `executionStatus`,
  capexUnit: `executionCapexUnit`,
  category: `planningClassification`,
  manager: `planningManager`,
  owner: `planningOwner`,
  responsible: `planningResponsible`,
  countries: `planningCountry`,
  investmentCountries: `filterInvestmentCountry`,
  units: `planningUnit`,
  start: `planningStart`,
  end: `planningEnd`,
  investment: `investment`,
  post: `planningPost`,
  benefits: `planningBenefits`,
  phase: `phase`,
  health: `tracking`,
  reportStatus: `filterReportStatus`,
  sapStatus: `filterSapStatus`,
  progress: `executionActual`,
  expected: `executionExpected`,
  implementation: `executionImplementation`,
  sap: `executionFunding`,
  spent: `real`,
  reportDate: `executionReportDate`,
  requests: `executionRequests`,
}
function Ml_v2({ proposals: e, projects: t = [], stage: n = `planning`, value: r, onChange: i, leading: a, toggleFirst: tf = !1 }) {
  let stg = n,
    [o, s] = (0, k.useState)(!1),
    [c, l] = (0, k.useState)(r)
  ;(0, k.useEffect)(() => l(r), [r])
  let u = Ns_v2.filter((e) => e !== `name`).filter((e) =>
      n === `planning`
        ? [`name`, `category`, `manager`, `owner`, `responsible`, `countries`, `investmentCountries`, `units`].includes(e)
        : n === `execution`
          ? [
              `projectId`,
              `initiative`,
              `phase`,
              `execStatus`,
              `category`,
              `countries`,
              `capexUnit`,
              `manager`,
              `owner`,
              `responsible`,
              `reportStatus`,
              `sapStatus`,
            ].includes(e)
          : [`name`, `owner`, `countries`, `units`, `phase`, `health`].includes(e),
    ),
    d = Ps_v2.filter((e) =>
      n === `planning`
        ? [`start`, `end`, `investment`, `post`, `benefits`].includes(e)
        : n === `execution`
          ? [`progress`, `expected`, `implementation`, `end`, `sap`, `spent`, `reportDate`, `requests`, `investment`, `benefits`].includes(e)
          : [`progress`, `expected`, `implementation`, `investment`].includes(e),
    ),
    f = Bs_v2(r),
    p = Vs_v2(c)
  return (0, B.jsxs)(`div`, {
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [
          // Planificación: botón de filtros a la izquierda y búsqueda a su lado, en la misma sección.
          tf && (0, B.jsx)(`div`, { className: `shrink-0`, children: (0, B.jsx)(PmoFilterToggle, { open: o, onToggle: () => s(!o), activeCount: f }) }),
          (0, B.jsx)(`div`, { className: `min-w-0 flex-1`, children: a }),
          !tf &&
            (0, B.jsx)(`div`, {
              className: `shrink-0`,
              children: (0, B.jsx)(PmoFilterToggle, { open: o, onToggle: () => s(!o), activeCount: f }),
            }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `mt-3 flex flex-wrap items-center gap-2`,
        children: [
          u
            .filter((e) => r.selections[e]?.length)
            .map((e) =>
              (0, B.jsxs)(
                `button`,
                {
                  onClick: () => i({ ...r, selections: { ...r.selections, [e]: [] } }),
                  className: `flex items-center gap-1 rounded-full bg-info-surface px-3 py-1 text-xs text-primary`,
                  'aria-label': `${W(`filterRemove`)} ${W(jl_v2[e])}`,
                  children: [W(jl_v2[e]), `: `, r.selections[e].join(`, `), (0, B.jsx)(Qc, { size: 12 })],
                },
                e,
              ),
            ),
          d
            .filter((e) => r.ranges[e]?.min || r.ranges[e]?.max)
            .map((e) =>
              (0, B.jsxs)(
                `button`,
                {
                  onClick: () => i({ ...r, ranges: { ...r.ranges, [e]: void 0 } }),
                  className: `flex items-center gap-1 rounded-full bg-info-surface px-3 py-1 text-xs text-primary`,
                  children: [W(jl_v2[e]), `: `, r.ranges[e]?.min, (0, B.jsx)(Qc, { size: 12 })],
                },
                e,
              ),
            ),
          r.adjustments &&
            (0, B.jsxs)(`button`, {
              className: `rounded-full bg-warning-surface px-3 py-1 text-xs`,
              onClick: () => i({ ...r, adjustments: !1 }),
              children: [W(`filterOnlyAdjustments`), ` ×`],
            }),
        ],
      }),
      o &&
        (0, B.jsxs)(`div`, {
          id: `planning-advanced-filters`,
          className: `my-4 space-y-5 rounded-xl border border-border bg-white p-4.5 shadow-[0_4px_16px_rgba(6,20,60,0.06)]`,
          children: [
            (0, B.jsxs)(`div`, {
              className: `grid gap-x-4 gap-y-3 sm:grid-cols-2 xl:grid-cols-4`,
              children: [
                [
                  {
                    title: `filterIdentification`,
                    keys: [`projectId`, `initiative`, `phase`, `execStatus`, `category`, `countries`, `investmentCountries`, `units`, `capexUnit`],
                  },
                  { title: `filterPeople`, keys: [`manager`, `owner`, `responsible`] },
                  {
                    title: `filterTracking`,
                    keys: [
                      `health`,
                      `reportStatus`,
                      `sapStatus`,
                      `start`,
                      `end`,
                      `reportDate`,
                      `progress`,
                      `expected`,
                      `implementation`,
                      `requests`,
                    ],
                  },
                  { title: `filterFinancials`, keys: [`investment`, `post`, `benefits`, `sap`, `spent`] },
                ].map((n) => {
                  let r = n.keys.filter((e) => u.includes(e) || d.includes(e))
                  return r.length
                    ? (0, B.jsxs)(
                        k.Fragment,
                        {
                          children: [
                            (0, B.jsx)(`h3`, {
                              className: `col-span-full mt-2 border-b border-primary/10 pb-1 text-[12px] font-bold text-primary`,
                              children: W(n.title),
                            }),
                            r.map((n) => {
                              let r = n
                              if (u.includes(r))
                                return (0, B.jsx)(
                                  Al_v2,
                                  {
                                    label: W(stg === `execution` && r === `category` ? `executionCategory` : jl_v2[r]),
                                    options: [
                                      ...new Set(
                                        e
                                          .flatMap((e) =>
                                            Is_v2(
                                              e,
                                              r,
                                              t.find((t) => t.id === e.id),
                                            ),
                                          )
                                          .filter(Boolean),
                                      ),
                                    ].sort((e, t) => e.localeCompare(t, `es`)),
                                    value: c.selections[r] ?? [],
                                    onChange: (e) => l({ ...c, selections: { ...c.selections, [r]: e } }),
                                  },
                                  r,
                                )
                              let i = r
                              return (0, B.jsx)(
                                PmoFilterField,
                                {
                                  label:
                                    W(jl_v2[r]) +
                                    ([`investment`, `post`, `benefits`, `sap`, `spent`].includes(r)
                                      ? ` · USD`
                                      : [`progress`, `expected`, `implementation`].includes(r)
                                        ? ` · %`
                                        : ``),
                                  children: (0, B.jsx)(PInput, {
                                    type: Rs_v2(r) ? `date` : `number`,
                                    min: Rs_v2(r) ? void 0 : 0,
                                    step: `any`,
                                    value: c.ranges[i]?.min ?? ``,
                                    onChange: (e) =>
                                      l({ ...c, ranges: { ...c.ranges, [r]: { min: e.target.value, max: e.target.value } } }),
                                    className: filterInputClass,
                                    'aria-label': W(jl_v2[r]),
                                  }),
                                },
                                r,
                              )
                            }),
                          ],
                        },
                        n.title,
                      )
                    : null
                }),
                n === `planning` &&
                  (0, B.jsxs)(`div`, {
                    children: [
                      (0, B.jsx)(`span`, { className: `text-xs font-semibold text-muted-foreground`, children: `VAN` }),
                      (0, B.jsx)(`p`, { className: `mt-2 text-xs text-muted-foreground`, children: W(`filterVanUnavailable`) }),
                    ],
                  }),
              ],
            }),
            n === `planning` &&
              (0, B.jsx)(`div`, {
                className: `max-w-xs`,
                children: (0, B.jsx)(PmoSwitchField, {
                  label: W(`filterOnlyAdjustments`),
                  checked: c.adjustments,
                  onChange: (v) => l({ ...c, adjustments: v }),
                }),
              }),
            p && (0, B.jsx)(PmoStatus, { message: W(`filterInvalidRange`) }),
            (0, B.jsxs)(`div`, {
              className: `flex flex-wrap justify-end gap-2 pt-3`,
              children: [
                (0, B.jsx)(V, {
                  variant: `ghost`,
                  onClick: () => {
                    let e = Fs()
                    ;(l(e), i(e))
                  },
                  children: W(`filterClear`),
                }),
                (0, B.jsx)(V, {
                  disabled: p,
                  onClick: () => {
                    ;(i(c), s(!1))
                  },
                  children: W(`filterApply`),
                }),
              ],
            }),
          ],
        }),
    ],
  })
}
function Nl_v2({ indicators: e, note: t, title: n = W(`filteredSummary`), gridClassName: r = `md:grid-cols-3` }) {
  return (0, B.jsxs)(`section`, {
    'aria-label': n,
    className: `space-y-3`,
    children: [
      (0, B.jsxs)(`div`, {
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: n }),
          t && (0, B.jsx)(`p`, { className: `mt-0.5 text-xs text-muted-foreground`, children: t }),
        ],
      }),
      (0, B.jsx)(`div`, {
        className: z(`grid gap-4`, r.replace(/(^|\s)md:/g, `$1sm:`)),
        children: e.map(({ icon: I, ...x }, j) =>
          (0, B.jsx)(
            `div`,
            {
              className: x.selected ? `rounded-xl ring-2 ring-warning` : void 0,
              children: (0, B.jsx)(KpiCard, {
                label: x.labelDetail ? `${x.label} · ${x.labelDetail}` : String(x.label),
                value: String(x.value),
                icon: (0, B.jsx)(I, { size: 16, className: x.warning ? `text-[#B54708]` : `text-primary` }),
                iconBg: x.warning ? `#FFF4E0` : `#EEF1FB`,
                delta:
                  (x.hint || x.action) &&
                  (0, B.jsxs)(`span`, {
                    className: `flex flex-col gap-1.5 text-cs-gris-oscuro`,
                    children: [x.hint, x.action && (0, B.jsx)(`span`, { className: `font-semibold text-primary`, children: x.action })],
                  }),
                onClick: x.onClick,
              }),
            },
            j,
          ),
        ),
      }),
    ],
  })
}
var J = {
  header: `border-y border-border bg-info-surface text-[11px] text-primary`,
  heading: `px-5 py-3 font-semibold`,
  body: `divide-y divide-border`,
  row: `align-middle transition-colors hover:bg-[#F5F8FE] focus-within:bg-[#F5F8FE]`,
  cell: `px-5 py-4`,
  secondary: `mt-1 text-[11px] leading-relaxed text-muted-foreground`,
  action: `inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold text-primary hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-primary`,
}
function Pl_v2({ title: e, description: t, count: n, actions: r }) {
  return (0, B.jsxs)(`div`, {
    className: `flex flex-wrap items-center justify-between gap-3 px-5 py-4`,
    children: [
      (0, B.jsxs)(`div`, {
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: e }),
          t && (0, B.jsx)(`p`, { className: `mt-1 text-xs text-muted-foreground`, children: t }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `ml-auto flex items-center gap-3`,
        children: [(0, B.jsx)(PmoResultCount, { count: n }), r],
      }),
    ],
  })
}
var ta = {
  planning: [`draft`, `reviewAdmin`, `submittedAdmin`, `approvedAdmin`, `rejectedAdmin`, `deletedAdmin`],
  execution: [`notStarted`, `development`, `rollout`, `suspended`, `cancelled`],
  implemented: [`closing`, `finished`],
}
function na(e) {
  return e.stage === `planning` ? e.admin : e.phase
}
var Wo = {
  rejectedAdmin: `danger`,
  draft: `neutral`,
  reviewAdmin: `warning`,
  submittedAdmin: `purple`,
  approvedAdmin: `success`,
  deletedAdmin: `danger`,
  activeAdmin: `info`,
  notStarted: `neutral`,
  development: `info`,
  rollout: `success`,
  suspended: `warning`,
  cancelled: `danger`,
  closing: `warning`,
  finished: `success`,
}
function Go({ project: e }) {
  let t = na(e)
  return t
    ? (0, B.jsx)(Io, { tone: Wo[t], children: W(t === `submittedAdmin` ? `sentFilter` : t === `notStarted` ? `notStartedFilter` : t) })
    : (0, B.jsx)(`span`, { children: `—` })
}
function zl(e, t, n) {
  if (Vs(e) !== `draft`) return e
  let r = Ds.filter(
    (n) => JSON.stringify(n.repeat ? t?.rows[n.key] : t?.general) !== JSON.stringify(n.repeat ? e.rows[n.key] : e.general),
  ).map((e) => e.title)
  if (
    (t &&
      (JSON.stringify(t.tasks) !== JSON.stringify(e.tasks) || JSON.stringify(t.allocations) !== JSON.stringify(e.allocations)) &&
      !r.includes(Ds[6].title) &&
      r.push(Ds[6].title),
    t && !r.length)
  )
    return e
  let i = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    action: t ? `historyDraftUpdated` : `historyDraftSaved`,
    role: n,
    actor: n === `pmo` ? `PMO` : xs_v2,
    note: t ? r.join(` · `) : ``,
  }
  return { ...e, history: [...(e.history ?? []), i] }
}
var Ns = `pmo-prototype-proposals-v2`
function Ps(e) {
  if (!e || typeof e != `object`) return !1
  let t = e
  return (
    typeof t.id == `string` &&
    [`draft`, `sent`, `approved`, `active`, `deleted`, `rejected`].includes(t.status) &&
    !!t.general &&
    typeof t.general == `object` &&
    !!t.rows &&
    [`domains`, `investment`, `benefits`, `post`, `metrics`, `deliverables`, `risks`].every(
      (e) => Array.isArray(t.rows[e]) && t.rows[e].every((e) => e && typeof e == `object`),
    )
  )
}
function Hl_v2() {
  try {
    let e = JSON.parse(localStorage.getItem(Ns) ?? `null`)
    if (e && Array.isArray(e.items) && e.items.every(Ps) && Ps(e.working))
      return {
        ...e,
        items: [
          ...e.items,
          ...us_v2
            .filter((t) => [`PMO-0274`, `PMO-0275`].includes(t.id) && !e.items.some((e) => e.id === t.id))
            .map((e) => structuredClone(e)),
        ].map((e) => {
          if (
            (e.id === `PMO-0275` &&
              (e = {
                ...e,
                history: e.history?.map((e) =>
                  e.id === `PMO-0275-history-4` && e.note?.startsWith(`1. Información general: precisa cuántas tiendas`)
                    ? { ...e, note: Fo }
                    : e,
                ),
              }),
            !us_v2.some((t) => t.id === e.id) || e.history?.some((t) => t.id === `${e.id}-history-1`))
          )
            return e
          let t = e.history?.length ? [...Io_v2({ ...e, status: `draft` }), ...e.history] : Io_v2(e)
          return { ...e, history: t }
        }),
      }
  } catch {}
  return Ls()
}
function Is(e, t) {
  try {
    return (localStorage.setItem(Ns, JSON.stringify({ items: e, working: t })), !0)
  } catch {
    return !1
  }
}
function Ls() {
  return { items: structuredClone(us_v2), working: Os() }
}
var Rs = (0, k.createContext)(null)
function zs({ children: e }) {
  let { role: Ro, setRole: SRo } = useRole(),
    t = Ro === `responsable` ? `leader` : `pmo`,
    n = (v) => SRo(v === `leader` ? `responsable` : `cdg`),
    [r, i] = (0, k.useState)(`creator`),
    [a] = (0, k.useState)(Hl_v2),
    [o, s] = (0, k.useState)(a.items),
    [c, l] = (0, k.useState)(() => a.items.find((e) => e.id === a.working.id) ?? Os()),
    [u, d] = (0, k.useState)(!1),
    f = (e) => l(e)
  return (0, B.jsx)(Rs.Provider, {
    value: {
      executionRole: t,
      setExecutionRole: n,
      role: r,
      setRole: i,
      items: o,
      working: c,
      setWorking: f,
      save: (e) => {
        let t = zl(
            e,
            o.find((t) => t.id === e.id),
            r,
          ),
          n = [t, ...o.filter((e) => e.id !== t.id)],
          i = Is(n, t)
        return (d(!i), i ? (l(t), s(n), !0) : !1)
      },
      start: () => f(Os()),
      storageError: u,
    },
    children: e,
  })
}
function Bs() {
  let e = (0, k.useContext)(Rs)
  if (!e) throw Error(`ProposalProvider missing`)
  return e
}
var Us = { Chile: `chile`, Argentina: `argentina`, Perú: `peru`, Brasil: `brazil`, Colombia: `colombia`, Uruguay: `uruguay`, USA: `usa` }
function Ws(e) {
  return e
    .map((e) => {
      let t = Vs(e),
        n = qo.find((t) => t.id === e.id),
        r = As(e),
        i = Us[e.general.country] ?? `chile`,
        a = ns(e.general.countries)
          .map((e) => Us[e])
          .filter((e) => !!e),
        o = e.rows.metrics[0],
        s = o ? [...(e.measurements?.[o.id] ?? [])].sort((e, t) => t.date.localeCompare(e.date))[0] : void 0,
        c =
          o && s && Number(o.target) !== Number(o.baseline)
            ? Math.round(((Number(s.value) - Number(o.baseline)) / (Number(o.target) - Number(o.baseline))) * 100)
            : null
      return n
        ? {
            ...n,
            ...(t === `active` && n.stage === `planning` ? { stage: `execution`, phase: `notStarted`, admin: `activeAdmin` } : {}),
            metric: c,
            title: e.general.name,
            country: i,
            countries: a,
            unit: ns(e.general.units).join(` · `),
            owner: e.general.owner,
            sponsor: e.general.sponsor,
            approved: r.investment,
            benefits: r.benefits,
            post: r.post,
            admin:
              t === `rejected`
                ? `rejectedAdmin`
                : t === `deleted`
                  ? `deletedAdmin`
                  : t === `approved`
                    ? `approvedAdmin`
                    : t === `active`
                      ? `activeAdmin`
                      : t === `sent`
                        ? `submittedAdmin`
                        : Ms_v2(e)
                          ? `reviewAdmin`
                          : `draft`,
          }
        : {
            id: e.id,
            title: e.general.name || `Propuesta sin título`,
            name: `p7`,
            owner: e.general.owner || `—`,
            sponsor: e.general.sponsor || `—`,
            country: i,
            countries: a,
            unit: ns(e.general.units).join(` · `) || `—`,
            stage: t === `active` ? `execution` : `planning`,
            phase: t === `active` ? `notStarted` : null,
            admin:
              t === `rejected`
                ? `rejectedAdmin`
                : t === `deleted`
                  ? `deletedAdmin`
                  : t === `approved`
                    ? `approvedAdmin`
                    : t === `active`
                      ? `activeAdmin`
                      : t === `sent`
                        ? `submittedAdmin`
                        : Ms_v2(e)
                          ? `reviewAdmin`
                          : `draft`,
            status: `onTrack`,
            original: r.investment,
            approved: r.investment,
            spent: 0,
            committed: 0,
            sap: null,
            progress: 0,
            expected: 0,
            implementation: 0,
            metric: null,
            benefits: r.benefits,
            post: r.post,
            diagnosis: `d7`,
            next: `n7`,
            focus: `growth`,
          }
    })
    .map((t) =>
      Cs(
        t,
        e.find((e) => e.id === t.id),
      ),
    )
}
function Gs() {
  let e = Bs(),
    t = Ws(e.items),
    n = Object.fromEntries([`planning`, `execution`, `implemented`].map((e) => [e, t.filter((t) => t.stage === e).length])),
    r = t.filter((t) => t.stage === `execution` && (e.executionRole === `pmo` || t.owner === `Camila Rojas`))
  return { ...e, projects: t, visible: r, counts: n }
}
function Ks({ readOnly: ro = !1 }) {
  let { executionRole: e } = Bs()
  return (0, B.jsx)(Alert, {
    variant: `info`,
    title: (0, B.jsxs)(B.Fragment, {
      children: [W(`executionRole`), `: `, (0, B.jsx)(`strong`, { children: W(e === `pmo` ? `executionPmo` : `executionLeader`) })],
    }),
    children: [
      W(`executionRoleHint`),
      ` Cambia la vista desde el selector de rol del encabezado: Control de Gestión consulta como PMO y Responsable reporta como Líder.`,
      // Ficha en solo lectura: el aviso va dentro de la misma alerta de rol (antes eran dos alertas seguidas).
      ro && (0, B.jsx)(`strong`, { className: `mt-1 block`, children: W(`executionReadOnly`) }),
    ],
  })
}
function $c({ stage: e, projects: t, value: n, onChange: r }) {
  let { t: i } = Uo(),
    a = [``, ...ta[e]]
  return (0, B.jsx)(PmoTabs, {
    label: i(`stateFilters`),
    value: n,
    onChange: r,
    options: a.map((a) => ({
      value: a,
      label: i(a === `submittedAdmin` ? `sentFilter` : a === `notStarted` ? `notStartedFilter` : a || `allStates`),
      count: t.filter((t) => t.stage === e && (!a || na(t) === a)).length,
    })),
  })
}
var el = [
    { path: `/proyectos`, label: `overview`, icon: Bc },
    { path: `/proyectos/planificacion`, label: `planning`, icon: wc },
    { path: `/proyectos/cartera-activa`, label: `execution`, icon: Pc },
    { path: `/proyectos/implementados`, label: `implemented`, icon: Sc },
  ],
  tl = [
    { path: `CentralAprobaciones`, label: `approvals`, icon: Mc },
    { path: `Reportes`, label: `reports`, icon: gc },
    { path: `CentroApoyo`, label: `support`, icon: fc },
  ]
function nl({ children: e, title: t = `overview`, counts: n = {}, heading: h, subtitle: s, crumbs: c, actions: a, back: b, hideTabs: ht = !1, hideDemo: hd = !1, crumbLabel: cl }) {
  let { t: i } = Uo()
  return (0, B.jsx)(PmoShell, {
    title: h ?? i(t),
    subtitle: s,
    crumbs: c,
    actions: a,
    back: b,
    crumbLabel: cl,
    onReset: hd ? void 0 : vl,
    resetLabel: i(`resetExamples`),
    tabs: ht ? [] : el.map(({ path: e, label: t }) => ({ to: e, label: i(t), count: n[t] })),
    demo: hd ? void 0 : i(`demo`),
    lifecycleLabel: i(`lifecycle`),
    children: e,
  })
}
var q = (e) => new Intl.NumberFormat(`es-CL`, { style: `currency`, currency: `USD`, maximumFractionDigits: 0 }).format(e),
  rl = (e) => new Intl.NumberFormat(`es-CL`, { maximumFractionDigits: 2 }).format(e / 1e6),
  nu = (e) => `US$${new Intl.NumberFormat(`en-US`, { maximumFractionDigits: 3, useGrouping: !1 }).format(e / 1e6)}M`
// Cartera Activa: columnas del listado (integración del prototipo de Cartera Activa). Cada entrada es
// [clave de etiqueta, valor para ordenar(proyecto, general de la propuesta, propuesta)]. Iniciativa y Ver detalle siempre visibles.
var il_cols = [
    [`executionInitiative`, (e) => e.title],
    [`phase`, (e) => W(na(e))],
    [`executionStatus`, (e) => W(e.status)],
    [`planningManager`, (e, g) => g?.manager ?? ``],
    [`planningOwner`, (e) => e.owner],
    [`planningResponsible`, (e, g) => g?.responsible ?? ``],
    [`executionCapexUnit`, (e, g) => g?.area || e.unit],
    [`investment`, (e) => e.approved],
    [`planningBenefits`, (e) => e.benefits],
    [`executionCategory`, (e, g) => g?.category ?? ``],
    [`executionActual`, (e) => e.progress],
    [`executionExpected`, (e) => e.expected],
    [`executionImplementation`, (e) => e.implementation],
    [`executionApprovedEnd`, (e, g) => g?.end ?? ``],
    [`executionFunding`, (e) => e.sap ?? -1],
    [`executionReportDate`, (e, g, p) => Ss(p)?.date ?? ``],
  ],
  // Set por defecto: lo esencial para el seguimiento; el resto se activa desde "Columnas".
  il_default = [
    `phase`,
    `executionStatus`,
    `planningOwner`,
    `executionActual`,
    `executionExpected`,
    `executionApprovedEnd`,
    `executionFunding`,
    `executionReportDate`,
  ],
  il_tone = { onTrack: `success`, atRisk: `warning`, delayed: `danger` }
function il_delta(e) {
  let d = e.progress - e.expected
  return (0, B.jsxs)(`p`, {
    className: z(`mt-0.5 text-[11px] font-semibold`, d < 0 ? `text-warning` : `text-success`),
    children: [d > 0 ? `+` : ``, d, ` pp`],
  })
}
function il_cell(c, e, g, p) {
  let n = J.cell + ` whitespace-nowrap`,
    money = (v) => (0, B.jsx)(PTd, { title: q(v), className: J.cell + ` whitespace-nowrap text-right tabular-nums`, children: q(v) }, c)
  switch (c) {
    case `phase`:
      return (0, B.jsx)(PTd, { className: n, children: (0, B.jsx)(Go, { project: e }) }, c)
    case `executionStatus`:
      return (0, B.jsx)(PTd, { className: n, children: (0, B.jsx)(Io, { tone: il_tone[e.status] ?? `neutral`, children: W(e.status) }) }, c)
    case `planningManager`:
      return (0, B.jsx)(PTd, { className: n, children: g?.manager || `—` }, c)
    case `planningOwner`:
      return (0, B.jsx)(PTd, { className: n, children: e.owner || `—` }, c)
    case `planningResponsible`:
      return (0, B.jsx)(PTd, { className: n, children: g?.responsible || `—` }, c)
    case `executionCapexUnit`:
      return (0, B.jsx)(PTd, { className: n, children: g?.area || e.unit || `—` }, c)
    case `investment`:
      return money(e.approved)
    case `planningBenefits`:
      return money(e.benefits)
    case `executionCategory`:
      return (0, B.jsx)(PTd, { className: J.cell + ` min-w-36`, children: g?.category || `—` }, c)
    case `executionActual`:
      return (0, B.jsxs)(PTd, { className: n, children: [(0, B.jsxs)(`strong`, { children: [e.progress, `%`] }), il_delta(e)] }, c)
    case `executionExpected`:
      return (0, B.jsxs)(PTd, { className: n, children: [e.expected, `%`] }, c)
    case `executionImplementation`:
      return (0, B.jsxs)(PTd, { className: n, children: [e.implementation, `%`] }, c)
    case `executionApprovedEnd`:
      return (0, B.jsx)(PTd, { className: n, children: Xm(g?.end) }, c)
    case `executionFunding`:
      return (0, B.jsxs)(
        PTd,
        {
          className: J.cell + ` min-w-44`,
          children: [
            e.sap === null ? W(`executionPendingSap`) : q(e.sap),
            (0, B.jsxs)(`p`, { className: J.secondary, children: [W(`real`), `: `, e.sap === null ? `—` : q(e.spent)] }),
          ],
        },
        c,
      )
    case `executionReportDate`:
      return (0, B.jsxs)(
        PTd,
        {
          className: n,
          children: [
            Ss(p)?.date ? Xm(Ss(p).date) : W(`executionNoReport`),
            (0, B.jsxs)(`p`, { className: J.secondary, children: [p?.execution?.requests.length ?? 0, ` `, W(`executionRequests`).toLowerCase()] }),
          ],
        },
        c,
      )
  }
  return null
}
// Tarjeta de un proyecto en Cartera Activa (vista Tarjetas), con la misma estructura que las de Planificación.
function il_card({ project: e, proposal: t }) {
  let g = t?.general
  return (0, B.jsxs)(`article`, {
    className: `flex flex-col rounded-xl border border-border bg-white p-4 transition-shadow hover:shadow-[0_2px_15px_-3px_rgba(0,0,0,0.15)]`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `mb-3`,
        children: [
          (0, B.jsx)(Hi, { className: `text-sm font-semibold text-primary hover:underline`, to: `/proyectos/cartera-activa/` + e.id, children: e.title }),
          (0, B.jsxs)(`p`, { className: `mt-0.5 text-xs text-muted-foreground`, children: [e.id, ` · `, e.countries.map((e) => W(e)).join(` · `)] }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `mb-3 flex flex-wrap gap-1.5`,
        children: [(0, B.jsx)(Go, { project: e }), (0, B.jsx)(Io, { tone: il_tone[e.status] ?? `neutral`, children: W(e.status) })],
      }),
      (0, B.jsx)(ProgressBar, {
        value: e.progress,
        marker: e.expected,
        variant: { onTrack: `success`, atRisk: `warning`, delayed: `error` }[e.status] ?? `info`,
        label: W(`executionActual`),
        valueLabel: `${e.progress}% · ${W(`executionExpected`).toLowerCase()} ${e.expected}%`,
      }),
      (0, B.jsxs)(`dl`, {
        className: `mt-3 grid grid-cols-2 gap-2 text-xs`,
        children: [
          [`owner`, g?.owner || e.owner],
          [`executionApprovedEnd`, Xm(g?.end)],
          [`sapApproved`, e.sap === null ? `—` : q(e.sap)],
          [`real`, e.sap === null ? `—` : q(e.spent)],
        ].map(([k, v]) =>
          (0, B.jsxs)(
            `div`,
            {
              children: [
                (0, B.jsx)(`dt`, { className: `text-muted-foreground`, children: W(k) }),
                (0, B.jsx)(`dd`, { className: `font-semibold text-foreground tabular-nums`, children: v }),
              ],
            },
            k,
          ),
        ),
      }),
      (0, B.jsx)(`div`, { className: `flex-1` }),
      (0, B.jsxs)(`div`, {
        className: `mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5`,
        children: [
          (0, B.jsxs)(`span`, { className: `text-[11.5px] text-muted-foreground`, children: [W(`executionReportDate`), `: `, Ss(t)?.date ? Xm(Ss(t).date) : W(`executionNoReport`)] }),
          (0, B.jsxs)(Hi, {
            className: J.action + ` whitespace-nowrap`,
            'aria-label': `${W(`tableViewDetail`)}: ${e.title}`,
            to: `/proyectos/cartera-activa/` + e.id,
            children: [W(`tableViewDetail`), (0, B.jsx)(uc, { size: 15, 'aria-hidden': `true` })],
          }),
        ],
      }),
    ],
  })
}
function il() {
  let { visible: e, counts: t, items: n, executionRole: r } = Gs(),
    [vc, svc] = (0, k.useState)(il_default),
    [oc, soc] = (0, k.useState)(!1),
    [vm, svm] = (0, k.useState)(`tabla`),
    cols = il_cols.map(([c]) => c).filter((c) => c === `executionInitiative` || vc.includes(c)),
    [i, a] = (0, k.useState)(``),
    [o, s] = (0, k.useState)(``),
    [c, l] = (0, k.useState)(!1),
    [u, d] = (0, k.useState)(Fs),
    f = e
      .filter((e) =>
        zs_v2(
          n.find((t) => t.id === e.id),
          u,
          e,
        ),
      )
      .filter((e) => {
        let g = n.find((t) => t.id === e.id)?.general
        return `${e.title} ${e.id} ${e.owner} ${g?.manager ?? ``} ${g?.responsible ?? ``}`.toLocaleLowerCase().includes(o.toLocaleLowerCase())
      }),
    p = f.filter((e) => (!i || na(e) === i) && (!c || e.expected - e.progress > 10)),
    T = usePmoTable(
      p,
      Object.fromEntries(
        il_cols.map(([c, f]) => [
          c,
          (e) => {
            let x = n.find((t) => t.id === e.id)
            return f(e, x?.general, x)
          },
        ]),
      ),
    ),
    m = p.reduce((e, t) => e + (n.find((e) => e.id === t.id)?.execution?.requests.filter((e) => e.status === `pending`).length ?? 0), 0)
  return (0, B.jsx)(nl, {
    title: `execution`,
    counts: t,
    hideTabs: !0,
    subtitle: W(`executionIntro`),
    children: (0, B.jsxs)(`div`, {
      className: `space-y-5`,
      children: [
        (0, B.jsx)(Ks, {}),
        (0, B.jsx)(Nl_v2, {
          indicators: [
            { label: W(`executionReportTotal`), value: p.length, icon: Rc },
            { label: W(`executionReportCount`), value: p.filter((e) => Ss(n.find((t) => t.id === e.id))).length, icon: Pa },
            { label: W(`executionPendingRequests`), value: m, icon: bc, warning: m > 0 },
          ],
        }),
        // Bajo el resumen: Filtros (izquierda) y búsqueda en una fila, como en Planificación.
        (0, B.jsx)(`section`, {
          'aria-label': W(`stateFilters`),
          children: (0, B.jsx)(Ml_v2, {
            toggleFirst: !0,
            leading: (0, B.jsx)(PmoInlineSearch, {
              value: o,
              onChange: s,
              label: W(`searchShort`),
              toggleLabel: W(`executionHealthFilter`),
              toggled: c,
              onToggle: () => l(!c),
              clearLabel: W(`reset`),
              onClear: o || c ? () => (s(``), l(!1)) : void 0,
            }),
            stage: `execution`,
            projects: e,
            proposals: n.filter((t) => e.some((e) => e.id === t.id)),
            value: u,
            onChange: d,
          }),
        }),
        (0, B.jsxs)(H, {
          className: `overflow-hidden`,
          children: [
            (0, B.jsx)(Pl_v2, {
              title: W(`executionWorkspace`),
              count: p.length,
              actions: (0, B.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  vm === `tabla` &&
                    (0, B.jsxs)(Button, {
                      variant: `outline`,
                      size: `sm`,
                      onClick: () => soc(!0),
                      children: [(0, B.jsx)(Icon, { name: `eye`, size: 12, color: `var(--color-primary)` }), ` `, W(`executionColumns`)],
                    }),
                  (0, B.jsx)(ViewModeToggle, { value: vm, onChange: svm }),
                ],
              }),
            }),
            // Pestañas de estado sobre la tabla.
            (0, B.jsx)(`div`, { className: `px-5`, children: (0, B.jsx)($c, { stage: `execution`, projects: f, value: i, onChange: a }) }),
            (0, B.jsx)(ColumnsDrawer, {
              open: oc,
              cols: il_cols.filter(([c]) => c !== `executionInitiative`).map(([c]) => ({ key: c, label: W(c) })),
              visibleCols: vc,
              onApply: svc,
              onClose: () => soc(!1),
            }),
            vm === `cards` &&
              p.length > 0 &&
              (0, B.jsx)(`div`, {
                className: `grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3`,
                children: T.rows.map((e) => (0, B.jsx)(il_card, { project: e, proposal: n.find((t) => t.id === e.id) }, e.id)),
              }),
            // Primera columna (Iniciativa) fija; el resto se desplaza con la barra horizontal, como en Planificación.
            vm === `tabla` &&
            (0, B.jsx)(`div`, {
              className: `pmo-scroll-x`,
              role: `region`,
              'aria-label': W(`executionWorkspace`),
              tabIndex: 0,
              children: (0, B.jsxs)(`table`, {
                className: `w-full min-w-max border-separate border-spacing-0 text-left text-xs`,
                children: [
                  (0, B.jsx)(`thead`, {
                    children: (0, B.jsxs)(`tr`, {
                      children: [
                        cols.map((c, x) =>
                          (0, B.jsx)(
                            SortTh,
                            {
                              label: W(c),
                              col: c,
                              sort: T.sort,
                              onSort: T.onSort,
                              className: x === 0 ? `sticky left-0 z-20 w-64 min-w-64 border-r` : ``,
                            },
                            c,
                          ),
                        ),
                        (0, B.jsx)(PTh, { scope: `col`, children: W(`detail`) }, `detail`),
                      ],
                    }),
                  }),
                  (0, B.jsx)(`tbody`, {
                    children: T.rows.map((e) => {
                      let t = n.find((t) => t.id === e.id),
                        g = t?.general
                      return (0, B.jsxs)(
                        `tr`,
                        {
                          className: `align-middle transition-colors hover:bg-[#F5F8FE]`,
                          children: [
                            (0, B.jsxs)(`td`, {
                              className: `sticky left-0 z-10 w-64 min-w-64 max-w-72 border-r border-b border-border bg-white px-5 py-4 align-middle`,
                              children: [
                                (0, B.jsx)(Hi, {
                                  className: `text-[12.5px] font-semibold text-primary hover:underline`,
                                  to: `/proyectos/cartera-activa/` + e.id,
                                  children: e.title,
                                }),
                                (0, B.jsxs)(`p`, { className: J.secondary, children: [e.id, ` · `, e.countries.map((e) => W(e)).join(` · `)] }),
                              ],
                            }),
                            cols.slice(1).map((c) => il_cell(c, e, g, t)),
                            (0, B.jsx)(PTd, {
                              className: J.cell,
                              children: (0, B.jsxs)(Hi, {
                                className: J.action + ` whitespace-nowrap`,
                                'aria-label': `${W(`tableViewDetail`)}: ${e.title}`,
                                to: `/proyectos/cartera-activa/` + e.id,
                                children: [W(`tableViewDetail`), (0, B.jsx)(uc, { size: 15, 'aria-hidden': `true` })],
                              }),
                            }),
                          ],
                        },
                        e.id,
                      )
                    }),
                  }),
                ],
              }),
            }),
            !p.length && (0, B.jsx)(PEmpty, { className: `mx-5`, icon: `search`, title: `Sin resultados`, text: W(`executionNoResults`) }),
            (0, B.jsx)(PmoPagination, {
              page: T.page,
              totalPages: T.totalPages,
              total: T.total,
              pageSize: T.pageSize,
              onPage: T.setPage,
              itemLabel: `proyectos`,
            }),
          ],
        }),
      ],
    }),
  })
}
function al({ proposal: e, project: t }) {
  let n = Ss(e)
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      // Indicadores con la KpiCard del portal (misma tarjeta que el resumen del listado).
      (0, B.jsx)(`div`, {
        className: `grid gap-4 sm:grid-cols-3`,
        children: [
          [`executionExpected`, t.expected, `calendar`],
          [`executionActual`, t.progress, `trendup`],
          [`executionImplementation`, t.implementation, `circle_check`],
        ].map(([e, t, ic]) =>
          (0, B.jsx)(
            KpiCard,
            {
              label: W(e),
              value: `${t}%`,
              icon: (0, B.jsx)(Icon, { name: ic, size: 16, color: `currentColor` }),
              iconBg: `#EEF1FB`,
            },
            e,
          ),
        ),
      }),
      (0, B.jsx)(H, {
        className: `p-5`,
        children: (0, B.jsx)(`dl`, {
          className: `grid gap-4 sm:grid-cols-3`,
          children: [
            [`leader`, t.owner],
            [`sponsor`, e.general.sponsor],
            [`executionApprovedEnd`, Xm(e.general.end)],
            [`businessUnit`, t.unit],
            [`executionReportDate`, n?.date ? Xm(n.date) : W(`executionNoReport`)],
            [`phase`, t.phase ? W(t.phase) : `—`],
          ].map(([e, n]) =>
            (0, B.jsxs)(
              `div`,
              {
                children: [
                  (0, B.jsx)(`dt`, { className: `text-xs font-medium text-muted-foreground`, children: W(e) }),
                  (0, B.jsx)(`dd`, {
                    className: `mt-1 text-sm font-semibold text-foreground`,
                    children: e === `phase` ? (0, B.jsx)(Go, { project: t }) : n,
                  }),
                ],
              },
              e,
            ),
          ),
        }),
      }),
      (0, B.jsxs)(H, {
        className: `space-y-4 p-5`,
        children: [
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(`executionSummary`) }),
              (0, B.jsx)(`p`, { className: `mt-2 whitespace-pre-wrap text-sm`, children: n?.summary || W(t.diagnosis) }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(`executionNext`) }),
              (0, B.jsx)(`p`, { className: `mt-2 whitespace-pre-wrap text-sm`, children: n?.next || W(t.next) }),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(`executionHistory`) }),
          e.execution?.reports.map((e) =>
            (0, B.jsxs)(
              PDetails,
              {
                className: `mt-3 rounded-lg border border-border p-3 text-xs`,
                children: [
                  (0, B.jsxs)(PSummary, { children: [Xm(e.date), ` · `, e.progress, `% · `, e.author] }),
                  (0, B.jsx)(`p`, { className: `mt-2`, children: e.summary }),
                  (0, B.jsx)(`p`, { className: `mt-2`, children: e.next }),
                ],
              },
              e.id,
            ),
          ),
          !e.execution?.reports.length && (0, B.jsx)(PEmpty, { text: W(`executionNoReportYet`) }),
        ],
      }),
    ],
  })
}
function ol({ proposal: e }) {
  let t = G(e, 0),
    n = e.rows.deliverables.flatMap((t) => [{ row: t, task: !1 }, ...(e.tasks?.[t.id] ?? []).map((e) => ({ row: e, task: !0 }))])
  return (0, B.jsxs)(PDetails, {
    open: !0,
    className: `my-5 rounded-xl border border-border p-4`,
    children: [
      (0, B.jsx)(PSummary, { className: `cursor-pointer font-semibold text-primary`, children: W(`scheduleTitle`) }),
      (0, B.jsx)(`p`, { className: `my-3 text-xs text-muted-foreground`, children: W(`scheduleHint`) }),
      t.length && n.length
        ? (0, B.jsx)(`div`, {
            className: `pmo-scroll-x max-h-96 overflow-auto`,
            children: (0, B.jsxs)(`table`, {
              className: `w-full text-left text-xs`,
              children: [
                (0, B.jsx)(PThead, {
                  children: (0, B.jsxs)(PTr, {
                    children: [
                      (0, B.jsx)(PTh, { className: `min-w-52 p-2`, children: W(`scheduleItem`) }),
                      t.map((e) => (0, B.jsx)(PTh, { className: `min-w-20 p-2 font-normal`, children: Rl_mes(e) }, e)),
                    ],
                  }),
                }),
                (0, B.jsx)(`tbody`, {
                  children: n.map(({ row: e, task: n }) =>
                    (0, B.jsxs)(
                      PTr,
                      {
                        children: [
                          (0, B.jsxs)(PTh, {
                            className: z(`p-2`, n ? `pl-6 font-normal` : `font-semibold`),
                            children: [
                              e.name || W(`noValue`),
                              (0, B.jsxs)(`span`, {
                                className: `block text-[10px] font-normal text-muted-foreground`,
                                children: [Xm(e.start), ` → `, Xm(e.end)],
                              }),
                            ],
                          }),
                          t.map((t) =>
                            (0, B.jsx)(
                              PTd,
                              {
                                className: `border-b border-border p-1`,
                                children:
                                  e.start &&
                                  e.end &&
                                  e.start <= e.end &&
                                  t >= e.start.slice(0, 7) &&
                                  t <= e.end.slice(0, 7) &&
                                  (0, B.jsx)(`div`, {
                                    'aria-label': `${e.name}: ${t}`,
                                    className: z(`h-3 rounded`, n ? `bg-primary/40` : `bg-primary`),
                                  }),
                              },
                              t,
                            ),
                          ),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
          })
        : (0, B.jsx)(`p`, { className: `text-xs`, children: W(`scheduleEmpty`) }),
    ],
  })
}
function sl({ proposal: e, project: t, editable: n, save: r }) {
  let i = ys(e),
    a = vs(e),
    [o, s] = (0, k.useState)(() => Object.fromEntries(i.map((e) => [e.id, { ...e, progress: e.progress ?? String(t.progress) }]))),
    [c, l] = (0, k.useState)(_s()),
    [u, d] = (0, k.useState)(a.reports[0]?.summary ?? ``),
    [f, p] = (0, k.useState)(a.reports[0]?.next ?? ``),
    [m, h] = (0, k.useState)(String(t.implementation)),
    [g, _] = (0, k.useState)(a.reports[0]?.captured ?? `0`),
    [v, y] = (0, k.useState)(``),
    b = (e, t, n) => s((r) => ({ ...r, [e]: { ...r[e], [t]: n } }))
  function x() {
    let n = i.map((e) => o[e.id]?.progress ?? ``)
    if (
      !c ||
      c > _s() ||
      c < (a.reports[0]?.date ?? e.general.start) ||
      !u.trim() ||
      !f.trim() ||
      [...n, m].some((e) => e === `` || !Number.isFinite(Number(e)) || Number(e) < 0 || Number(e) > 100) ||
      g === `` ||
      !Number.isFinite(Number(g)) ||
      Number(g) < 0
    ) {
      y(W(`executionReportRequired`))
      return
    }
    let s = bs(e, Object.fromEntries(i.map((e) => [e.id, o[e.id].progress])), t.progress),
      l = { id: crypto.randomUUID(), date: c, summary: u, next: f, implementation: m, captured: g, progress: String(s), author: t.owner },
      d = {
        ...a.taskUpdates,
        ...Object.fromEntries(i.map((e) => [e.id, { ...a.taskUpdates[e.id], progress: o[e.id].progress, comment: o[e.id].comment ?? `` }])),
      }
    ;(r(xs(e, { reports: [l, ...a.reports], taskUpdates: d })), (y(``), pmoToast(W(`executionSaved`))))
  }
  function S() {
    i.some(
      (e) =>
        !o[e.id]?.start || !o[e.id]?.end || o[e.id].end < o[e.id].start || o[e.id].start < e.deliveryStart || o[e.id].end > e.deliveryEnd,
    )
      ? y(W(`executionBadDates`))
      : (r(
          xs(e, {
            taskUpdates: {
              ...a.taskUpdates,
              ...Object.fromEntries(i.map((e) => [e.id, { ...a.taskUpdates[e.id], start: o[e.id].start, end: o[e.id].end }])),
            },
          }),
        ),
        (y(``), pmoToast(W(`executionSaved`))))
  }
  let C = { ...e, tasks: Object.fromEntries(e.rows.deliverables.map((e) => [e.id, i.filter((t) => t.deliveryId === e.id)])) }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsx)(ol, { proposal: C }),
      (0, B.jsxs)(H, {
        className: `space-y-4 p-5`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionReport`) }),
          n &&
            (0, B.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`measurementDate`),
                    (0, B.jsx)(PInput, {
                      type: `date`,
                      value: c,
                      max: _s(),
                      onChange: (e) => l(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`executionImplementation`),
                    ` %`,
                    (0, B.jsx)(PInput, {
                      type: `number`,
                      min: `0`,
                      max: `100`,
                      value: m,
                      onChange: (e) => h(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`executionSummary`),
                    (0, B.jsx)(PTextarea, {
                      value: u,
                      onChange: (e) => d(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`executionNext`),
                    (0, B.jsx)(PTextarea, {
                      value: f,
                      onChange: (e) => p(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`executionCaptured`),
                    (0, B.jsx)(PInput, {
                      type: `number`,
                      min: `0`,
                      value: g,
                      onChange: (e) => _(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsx)(`p`, { className: `self-center text-xs text-muted-foreground`, children: W(`executionCapturedHint`) }),
              ],
            }),
          !n &&
            !!i.length &&
            (0, B.jsx)(`ul`, {
              className: `divide-y divide-border rounded-lg border border-border`,
              children: i.map((e) =>
                (0, B.jsxs)(
                  `li`,
                  {
                    className: `grid items-center gap-3 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_240px]`,
                    children: [
                      (0, B.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, B.jsx)(`p`, { className: `text-sm font-semibold text-foreground`, children: e.name }),
                          (0, B.jsxs)(`p`, {
                            className: `mt-0.5 text-xs text-muted-foreground`,
                            children: [e.deliveryName, ` · `, e.owner, o[e.id]?.comment ? ` · ${o[e.id].comment}` : ``],
                          }),
                        ],
                      }),
                      (0, B.jsx)(ProgressBar, { value: Number(o[e.id]?.progress) || 0, label: W(`executionTaskProgressShort`) }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          n &&
          i.map((e) =>
            (0, B.jsxs)(
              `section`,
              {
                className: `rounded-lg border border-border bg-white p-4`,
                'aria-label': e.name,
                children: [
                  (0, B.jsx)(`h3`, { className: `text-sm font-semibold text-foreground`, children: e.name }),
                  (0, B.jsxs)(`p`, { className: `mt-0.5 mb-3 text-xs text-muted-foreground`, children: [e.deliveryName, ` · `, e.owner] }),
                  (0, B.jsxs)(`div`, {
                    className: `grid gap-3 sm:grid-cols-2`,
                    children: [
                      (0, B.jsxs)(`label`, {
                        className: `block text-xs font-semibold`,
                        children: [
                          W(`executionTaskProgress`),
                          (0, B.jsx)(PInput, {
                            disabled: !n,
                            type: `number`,
                            min: `0`,
                            max: `100`,
                            value: o[e.id]?.progress ?? ``,
                            onChange: (t) => b(e.id, `progress`, t.target.value),
                            className: `mt-1.5 w-full`,
                          }),
                        ],
                      }),
                      (0, B.jsxs)(`label`, {
                        className: `block text-xs font-semibold`,
                        children: [
                          W(`executionTaskComment`),
                          (0, B.jsx)(PInput, {
                            disabled: !n,
                            value: o[e.id]?.comment ?? ``,
                            onChange: (t) => b(e.id, `comment`, t.target.value),
                            className: `mt-1.5 w-full`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              e.id,
            ),
          ),
          !i.length && (0, B.jsx)(`p`, { className: `text-xs text-warning`, children: W(`executionLegacyTasks`) }),
          n && (0, B.jsx)(V, { onClick: x, children: W(`executionSaveReport`) }),
          (0, B.jsx)(PmoStatus, { className: ``, message: v }),
        ],
      }),
      n &&
        !!i.length &&
        (0, B.jsxs)(H, {
          className: `space-y-4 p-5`,
          children: [
            (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionReplan`) }),
            (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`executionReplanHint`) }),
            i.map((e) =>
              (0, B.jsxs)(
                `section`,
                {
                  className: `rounded-lg border border-border bg-white p-4`,
                  'aria-label': e.name,
                  children: [
                    (0, B.jsxs)(`h3`, {
                      className: `mb-3 text-sm font-semibold text-foreground`,
                      children: [e.name, (0, B.jsxs)(`span`, { className: `ml-2 text-xs font-normal text-muted-foreground`, children: [`Entre el `, Xm(e.deliveryStart), ` y el `, Xm(e.deliveryEnd)] })],
                    }),
                    (0, B.jsx)(`div`, {
                      className: `grid gap-3 sm:grid-cols-2`,
                      children: [
                        [`start`, `executionTaskStart`],
                        [`end`, `executionTaskEnd`],
                      ].map(([t, n]) =>
                        (0, B.jsxs)(
                          `label`,
                          {
                            className: `block text-xs font-semibold`,
                            children: [
                              W(n),
                              (0, B.jsx)(PInput, {
                                type: `date`,
                                min: e.deliveryStart,
                                max: e.deliveryEnd,
                                value: o[e.id]?.[t] ?? ``,
                                onChange: (n) => b(e.id, t, n.target.value),
                                className: `mt-1.5 w-full`,
                              }),
                            ],
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                },
                e.id,
              ),
            ),
            (0, B.jsx)(V, { variant: `outline`, onClick: S, children: W(`executionReplanSave`) }),
          ],
        }),
    ],
  })
}
function cl({ proposal: e, project: t, editable: n, save: r }) {
  let s_area = e.general.area,
    i = Es(e, t),
    a = vs(e),
    [o, s] = (0, k.useState)(a.forecast),
    [c, l] = (0, k.useState)(``),
    [u, d] = (0, k.useState)(a.forecast.start || _s().slice(0, 7)),
    [f, p] = (0, k.useState)(a.forecast.end || [_s().slice(0, 7), e.general.end?.slice(0, 7)].sort().at(-1) || _s().slice(0, 7)),
    m = rs(u, f),
    h = t.sap === null ? 0 : t.sap - t.spent,
    g = m.reduce((e, t) => e + (Number(o[t]) || 0), 0)
  function _() {
    u < _s().slice(0, 7) ||
    !m.length ||
    m.length > 60 ||
    m.some((e) => o[e] !== void 0 && (!Number.isFinite(Number(o[e])) || Number(o[e]) < 0)) ||
    g > h + 0.01
      ? l(W(`executionForecastInvalid`))
      : ((Rp) =>
          Object.entries(a.forecast).some(([e, t]) => /^\d{4}-\d{2}$/.test(e) && !m.includes(e) && Number(t) !== 0)
            ? pmoAsk(W(`executionForecastReplace`), Rp, ASK.replace)
            : Rp())(
          () => (
            r(xs(e, { forecast: { ...Object.fromEntries(m.map((e) => [e, o[e] ?? `0`])), start: u, end: f } })),
            g < h - 0.01 ? l(W(`executionForecastIncomplete`)) : (l(``), pmoToast(W(`executionSaved`)))
          ),
        )
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionFunding`) }),
          (0, B.jsx)(`div`, {
            className: `mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4`,
            children: [
              [`sapApproved`, t.sap, `dollar`],
              [`real`, t.sap === null ? null : t.spent, `chart`],
              [`committed`, t.sap === null ? null : t.committed, `lock`],
              [`available`, t.sap === null ? null : t.sap - t.spent - t.committed, `circle_check`],
            ].map(([e, t, ic]) =>
              (0, B.jsx)(
                KpiCard,
                {
                  label: W(e),
                  value: t === null ? `—` : q(Number(t)),
                  valueSize: `md`,
                  icon: (0, B.jsx)(Icon, { name: ic, size: 16, color: `currentColor` }),
                  iconBg: `#EEF1FB`,
                },
                e,
              ),
            ),
          }),
          (0, B.jsx)(`div`, {
            className: `mt-4 overflow-auto`,
            children: (0, B.jsxs)(`table`, {
              className: `w-full min-w-[650px] text-left text-sm`,
              children: [
                (0, B.jsx)(PThead, {
                  children: (0, B.jsx)(PTr, {
                    children: [`executionPep`, `scope`, `concept`, `sapApproved`, `real`, `committed`, `available`].map((e, i) =>
                      (0, B.jsx)(PTh, { className: z(`p-3`, i > 2 && `text-right`), children: W(e === `concept` ? `Concepto` : e) }, e),
                    ),
                  }),
                }),
                (0, B.jsx)(`tbody`, {
                  children: i.map((e) =>
                    (0, B.jsxs)(
                      PTr,
                      {
                        className: `border-t border-border`,
                        children: [
                          (0, B.jsx)(PTd, { className: `p-3`, children: e.pep }),
                          // Alcance del elemento PEP: país de la partida y UdN CAPEX del proyecto.
                          (0, B.jsxs)(PTd, { className: `p-3`, children: [e.country, ` · `, s_area || e.unit] }),
                          (0, B.jsx)(PTd, { className: `p-3`, children: e.concept }),
                          [e.budget, e.real, e.committed, e.budget === null ? null : e.budget - (e.real ?? 0) - (e.committed ?? 0)].map(
                            (e, t) => (0, B.jsx)(PTd, { className: `p-3 text-right tabular-nums`, children: e === null ? `—` : q(e) }, t),
                          ),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
        ],
      }),
      (0, B.jsxs)(H, {
        className: `space-y-4 p-5`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionForecast`) }),
          (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`executionForecastHint`) }),
          t.sap === null
            ? (0, B.jsx)(Alert, { variant: `warning`, children: W(`executionForecastNoSap`) })
            : (0, B.jsxs)(B.Fragment, {
                children: [
                  (0, B.jsxs)(`div`, {
                    className: `grid gap-3 sm:grid-cols-2`,
                    children: [
                      (0, B.jsxs)(`label`, {
                        className: `block text-xs font-semibold`,
                        children: [
                          W(`executionForecastStart`),
                          (0, B.jsx)(PInput, {
                            type: `month`,
                            min: _s().slice(0, 7),
                            disabled: !n,
                            value: u,
                            onChange: (e) => d(e.target.value),
                            className: `mt-1.5 w-full`,
                          }),
                        ],
                      }),
                      (0, B.jsxs)(`label`, {
                        className: `block text-xs font-semibold`,
                        children: [
                          W(`executionForecastEnd`),
                          (0, B.jsx)(PInput, {
                            type: `month`,
                            disabled: !n,
                            value: f,
                            onChange: (e) => p(e.target.value),
                            className: `mt-1.5 w-full`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, B.jsx)(`div`, {
                    className: `grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-6`,
                    children: m.slice(0, 60).map((e) =>
                      (0, B.jsxs)(
                        `label`,
                        {
                          className: `block text-xs font-semibold`,
                          children: [
                            Rl_mes(e),
                            (0, B.jsx)(PInput, {
                              'aria-label': `${W(`executionForecast`)} ${e}`,
                              type: `number`,
                              min: `0`,
                              step: `0.01`,
                              disabled: !n,
                              value: o[e] ?? ``,
                              onChange: (t) => s((n) => ({ ...n, [e]: t.target.value })),
                              className: `mt-1.5 w-full`,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, B.jsx)(`dl`, {
                    className: `grid gap-2 rounded-lg bg-info-surface px-4 py-3 text-sm sm:grid-cols-2`,
                    children: [
                      [`executionForecastTotal`, g],
                      [`executionToProject`, h - g],
                    ].map(([k, v]) =>
                      (0, B.jsxs)(
                        `div`,
                        {
                          className: `flex items-center justify-between gap-3`,
                          children: [
                            (0, B.jsx)(`dt`, { className: `font-semibold text-primary`, children: W(k) }),
                            (0, B.jsx)(`dd`, { className: `font-bold text-primary tabular-nums`, children: q(v) }),
                          ],
                        },
                        k,
                      ),
                    ),
                  }),
                  n && (0, B.jsx)(V, { onClick: _, children: W(`executionForecastSave`) }),
                ],
              }),
          (0, B.jsx)(PmoStatus, { className: ``, message: c }),
        ],
      }),
    ],
  })
}
function ll_body({ proposal: e, editable: t, save: n }) {
  let [r, i] = (0, k.useState)(`endDate`),
    [a, o] = (0, k.useState)(``),
    [s, c] = (0, k.useState)(``),
    [l, u] = (0, k.useState)(``),
    d = vs(e)
  function f() {
    !a.trim() || !s.trim()
      ? u(W(`executionRequestRequired`))
      : (n(
          xs(e, {
            requests: [
              {
                id: crypto.randomUUID(),
                type: r,
                reason: a,
                change: s,
                date: _s(),
                status: `pending`,
                reviewer: W(`executionReviewer`),
                before:
                  r === `endDate`
                    ? e.general.end
                    : r === `scopeChange`
                      ? e.general.scope
                      : r === `investmentChange`
                        ? String(As(e).investment) + ` USD`
                        : e.general.name,
              },
              ...d.requests,
            ],
          }),
        ),
        o(``),
        c(``),
        (u(``), pmoToast(W(`executionSubmitted`))))
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      t &&
        (0, B.jsxs)(H, {
          className: `space-y-3 p-5`,
          children: [
            (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(`executionCreateRequest`) }),
            (0, B.jsxs)(`label`, {
              className: `block max-w-sm text-xs font-semibold`,
              children: [
                W(`executionRequestType`),
                (0, B.jsx)(PSelect, {
                  value: r,
                  onChange: (e) => i(e.target.value),
                  className: `mt-1.5 w-full`,
                  children: ws.map((e) => (0, B.jsx)(`option`, { value: e, children: W(e) }, e)),
                }),
              ],
            }),
            (0, B.jsxs)(`label`, {
              className: `block text-xs font-semibold`,
              children: [
                W(`executionRequestReason`),
                (0, B.jsx)(PTextarea, {
                  value: a,
                  onChange: (e) => o(e.target.value),
                  className: `mt-1.5 w-full`,
                }),
              ],
            }),
            (0, B.jsxs)(`label`, {
              className: `block text-xs font-semibold`,
              children: [
                W(`executionRequestedChange`),
                (0, B.jsx)(PTextarea, {
                  value: s,
                  onChange: (e) => c(e.target.value),
                  className: `mt-1.5 w-full`,
                }),
              ],
            }),
            (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`executionRequestNotice`) }),
            (0, B.jsx)(V, { onClick: f, children: W(`executionRequestSubmit`) }),
            (0, B.jsx)(PmoStatus, { className: ``, message: l }),
          ],
        }),
      d.requests.map((e) =>
        (0, B.jsxs)(
          H,
          {
            className: `space-y-3 p-5`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex flex-wrap justify-between gap-3`,
                children: [
                  (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(e.type) }),
                  (0, B.jsx)(Io, { tone: `warning`, children: W(`executionRequestStatus`) }),
                ],
              }),
              (0, B.jsxs)(`p`, { className: `text-xs text-muted-foreground`, children: [Xm(e.date), ` · `, e.id.slice(0, 8)] }),
              (0, B.jsx)(`p`, { className: `text-sm`, children: e.reason }),
              (0, B.jsxs)(`dl`, {
                className: `grid gap-3 sm:grid-cols-2`,
                children: [
                  (0, B.jsxs)(`div`, {
                    children: [
                      (0, B.jsx)(`dt`, { className: `text-xs text-muted-foreground`, children: W(`executionBefore`) }),
                      (0, B.jsx)(`dd`, { className: `mt-1 whitespace-pre-wrap text-sm`, children: e.before }),
                    ],
                  }),
                  (0, B.jsxs)(`div`, {
                    children: [
                      (0, B.jsx)(`dt`, { className: `text-xs text-muted-foreground`, children: W(`executionRequestedChange`) }),
                      (0, B.jsx)(`dd`, { className: `mt-1 whitespace-pre-wrap text-sm`, children: e.change }),
                    ],
                  }),
                ],
              }),
              (0, B.jsxs)(Alert, {
                variant: `info`,
                children: [(0, B.jsxs)(`strong`, { children: [W(`executionCurrentReviewer`), `:`] }), ` `, e.reviewer],
              }),
            ],
          },
          e.id,
        ),
      ),
    ],
  })
}
// Solicitudes: encabezado, historial y vacío en una sola card, como las demás pestañas.
function ll({ proposal: e, editable: t, save: n }) {
  let d = vs(e)
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(H, {
        className: `space-y-4 p-5`,
        children: [
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionRequests`) }),
              (0, B.jsx)(`p`, { className: `mt-1 text-xs text-muted-foreground`, children: W(`executionRequestHelp`) }),
            ],
          }),
          !d.requests.length && (0, B.jsx)(PEmpty, { text: W(`executionRequestEmpty`) }),
        ],
      }),
      (0, B.jsx)(ll_body, { proposal: e, editable: t, save: n }),
    ],
  })
}
function ul({ proposal: e, editable: t, save: n }) {
  let r = vs(e),
    [i, a] = (0, k.useState)(r.risks.length ? r.risks : e.rows.risks),
    [o, s] = (0, k.useState)({ type: `Riesgo`, status: `Abierto` }),
    [c, l] = (0, k.useState)(``)
  function u() {
    if ([`name`, `owner`, `mitigation`, `due`].some((e) => !o[e]?.trim())) {
      l(W(`executionRiskError`))
      return
    }
    let t = [...i, { ...o, id: crypto.randomUUID() }]
    ;(a(t), n(xs(e, { risks: t })), s({ type: `Riesgo`, status: `Abierto` }), (l(``), pmoToast(W(`executionSaved`))))
  }
  // Riesgos: una card con la lista; el PMO ve el estado como badge y el líder lo cambia con el select del portal.
  let tone = { Abierto: `danger`, 'En mitigación': `warning`, Pospuesto: `neutral`, Cerrado: `success` }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(H, {
        className: `space-y-4 p-5`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `flex flex-wrap items-baseline justify-between gap-2`,
            children: [
              (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionRisks`) }),
              (0, B.jsxs)(`span`, { className: `text-xs text-muted-foreground`, children: [i.length, ` `, i.length === 1 ? `registro` : `registros`] }),
            ],
          }),
          !i.length && (0, B.jsx)(PEmpty, { text: W(`emptyRows`) }),
          !!i.length &&
            (0, B.jsx)(`ul`, {
              className: `divide-y divide-border rounded-lg border border-border`,
              children: i.map((e) =>
                (0, B.jsxs)(
                  `li`,
                  {
                    className: `grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_200px] sm:items-start`,
                    children: [
                      (0, B.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, B.jsx)(`h3`, { className: `text-sm font-semibold text-foreground`, children: e.name }),
                          (0, B.jsxs)(`p`, { className: `mt-0.5 text-xs text-muted-foreground`, children: [e.type, ` · `, e.owner, ` · `, Xm(e.due)] }),
                          (0, B.jsx)(`p`, { className: `mt-2 text-sm`, children: e.mitigation }),
                        ],
                      }),
                      t
                        ? (0, B.jsxs)(`label`, {
                            className: `block text-xs font-semibold`,
                            children: [
                              W(`executionRiskStatus`),
                              (0, B.jsx)(PSelect, {
                                value: e.status,
                                onChange: (t) => a((n) => n.map((n) => (n.id === e.id ? { ...n, status: t.target.value } : n))),
                                className: `mt-1.5 w-full`,
                                children: [`Abierto`, `En mitigación`, `Pospuesto`, `Cerrado`].map((e) => (0, B.jsx)(`option`, { value: e, children: e }, e)),
                              }),
                            ],
                          })
                        : (0, B.jsx)(`div`, { className: `sm:text-right`, children: (0, B.jsx)(Io, { tone: tone[e.status] ?? `neutral`, children: e.status }) }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          t &&
            !!i.length &&
            (0, B.jsx)(V, {
              variant: `outline`,
              onClick: () => {
                ;(n(xs(e, { risks: i })), (l(``), pmoToast(W(`executionSaved`))))
              },
              children: W(`executionRiskSave`),
            }),
        ],
      }),
      t &&
        (0, B.jsxs)(H, {
          className: `space-y-3 p-5`,
          children: [
            (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(`executionRiskNew`) }),
            (0, B.jsxs)(`label`, {
              className: `block max-w-xs text-xs font-semibold`,
              children: [
                W(`executionRiskType`),
                (0, B.jsxs)(PSelect, {
                  value: o.type,
                  onChange: (e) => s({ ...o, type: e.target.value }),
                  className: `mt-1.5 w-full`,
                  children: [(0, B.jsx)(`option`, { value: `Riesgo`, children: `Riesgo` }), (0, B.jsx)(`option`, { value: `Issue`, children: `Issue` })],
                }),
              ],
            }),
            (0, B.jsx)(`div`, {
              className: `grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-4`,
              children: [
                [`name`, `executionRiskName`],
                [`owner`, `executionRiskOwner`],
                [`due`, `executionRiskDue`],
                [`mitigation`, `executionRiskMitigation`],
              ].map(([e, t]) =>
                (0, B.jsxs)(
                  `label`,
                  {
                    className:
                      e === `mitigation`
                        ? `block text-xs font-semibold sm:col-span-2 xl:col-span-4`
                        : e === `name`
                          ? `block text-xs font-semibold xl:col-span-2`
                          : `block min-w-0 text-xs font-semibold`,
                    children: [
                      W(t),
                      (0, B.jsx)(PInput, {
                        type: e === `due` ? `date` : `text`,
                        value: o[e] ?? ``,
                        onChange: (t) => s({ ...o, [e]: t.target.value }),
                        className: `mt-1.5 w-full`,
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
            (0, B.jsx)(V, { onClick: u, children: W(`executionRiskAdd`) }),
          ],
        }),
      (0, B.jsx)(PmoStatus, { className: ``, message: c }),
    ],
  })
}
function dl({ proposal: e, metric: t, canReport: n }) {
  let { save: r } = Bs(),
    [i, a] = (0, k.useState)(``),
    [o, s] = (0, k.useState)(``),
    [c, l] = (0, k.useState)(``),
    [u, d] = (0, k.useState)(``),
    f = [...(e.measurements?.[t.id] ?? [])].sort((e, t) => t.date.localeCompare(e.date)),
    p = f[0]
  function m() {
    if (i === `` || !Number.isFinite(Number(i)) || !o || !c.trim()) {
      d(W(`measurementRequired`))
      return
    }
    if (t.start && o < t.start) {
      d(W(`measurementTooEarly`))
      return
    }
    let n = { id: crypto.randomUUID(), value: i, date: o, source: c.trim() }
    ;(r({ ...e, measurements: { ...e.measurements, [t.id]: [n, ...f.filter((e) => e.date !== o)] } }),
      (d(``), pmoToast(W(`measurementSaved`))),
      a(``),
      s(``),
      l(``))
  }
  return (0, B.jsxs)(H, {
    className: `p-5`,
    children: [
      (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: t.name }),
      (0, B.jsx)(`p`, { className: `mt-2 text-xs`, children: t.description }),
      (0, B.jsx)(`dl`, {
        className: `my-4 grid grid-cols-3 gap-3`,
        children: [
          [`metricBaseline`, t.baseline],
          [`metricTarget`, t.target],
          [`metricActual`, p?.value ?? W(`noMeasurement`)],
        ].map(([e, n]) =>
          (0, B.jsxs)(
            `div`,
            {
              children: [
                (0, B.jsx)(`dt`, { className: `text-xs font-medium text-muted-foreground`, children: W(e) }),
                (0, B.jsxs)(`dd`, { className: `mt-1 text-sm font-bold`, children: [n, ` `, e === `metricActual` && !p ? `` : t.unit] }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, B.jsxs)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: [W(`measurementStarts`), `: `, Xm(t.start), ` · `, W(`measurementValidator`), `: `, t.validator],
      }),
      (0, B.jsxs)(`p`, { className: `mt-2 text-xs`, children: [W(`measurementSource`), `: `, p?.source ?? t.source] }),
      n &&
        (0, B.jsxs)(PDetails, {
          className: `mt-4 rounded-lg bg-background p-3`,
          children: [
            (0, B.jsx)(PSummary, { className: `cursor-pointer text-xs font-semibold text-primary`, children: W(`reportMetric`) }),
            (0, B.jsx)(`p`, { className: `my-3 text-xs text-muted-foreground`, children: W(`measurementHint`) }),
            (0, B.jsxs)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`measurementDate`),
                    (0, B.jsx)(PInput, {
                      'aria-label': W(`measurementDate`),
                      type: `date`,
                      min: t.start,
                      value: o,
                      onChange: (e) => s(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold`,
                  children: [
                    W(`measurementValue`),
                    ` · `,
                    t.unit,
                    (0, B.jsx)(PInput, {
                      'aria-label': W(`measurementValue`),
                      type: `number`,
                      step: `any`,
                      value: i,
                      onChange: (e) => a(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`label`, {
                  className: `block text-xs font-semibold sm:col-span-2`,
                  children: [
                    W(`measurementSource`),
                    (0, B.jsx)(PInput, {
                      'aria-label': W(`measurementSource`),
                      value: c,
                      onChange: (e) => l(e.target.value),
                      className: `mt-1.5 w-full`,
                    }),
                  ],
                }),
              ],
            }),
            (0, B.jsx)(V, { className: `mt-3`, onClick: m, children: W(`saveMeasurement`) }),
            (0, B.jsx)(PmoStatus, { className: `mt-2`, message: u }),
          ],
        }),
      !!f.length &&
        (0, B.jsxs)(PDetails, {
          className: `mt-4`,
          children: [
            (0, B.jsxs)(PSummary, {
              className: `cursor-pointer text-xs font-semibold`,
              children: [W(`measurementHistory`), ` · `, f.length],
            }),
            (0, B.jsx)(`ul`, {
              className: `mt-3 divide-y divide-border rounded-lg border border-border`,
              children: f.map((e) =>
                (0, B.jsxs)(
                  `li`,
                  {
                    className: `flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm`,
                    children: [
                      (0, B.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [
                          (0, B.jsx)(`span`, { className: `font-semibold`, children: Xm(e.date) }),
                          (0, B.jsx)(`span`, { className: `block text-xs text-muted-foreground`, children: e.source }),
                        ],
                      }),
                      (0, B.jsxs)(`strong`, { className: `tabular-nums`, children: [e.value, ` `, t.unit] }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
    ],
  })
}
function fl({ projectId: e, canReport: t }) {
  let { items: n } = Bs(),
    r = n.find((t) => t.id === e)
  return r
    ? (0, B.jsxs)(`div`, {
        className: `space-y-4`,
        children: [
          r.rows.metrics.map((e) => (0, B.jsx)(dl, { proposal: r, metric: e, canReport: t }, e.id)),
          !r.rows.metrics.length && (0, B.jsx)(PEmpty, { text: W(`noMeasurement`) }),
        ],
      })
    : null
}
// Totales de Beneficios y OPEX (reunión Planning): dos vistas de una sola mirada, en el mismo espacio —años del
// proyecto (año 0–5) y año calendario— con un único total, que es el mismo en ambas.
function pl({ proposal: e, section: t }) {
  let n = Object.entries(ls(e, t)),
    y = [0, 1, 2, 3, 4, 5].map((n) => [`Año ${n}`, e.rows[t].reduce((e, t) => e + (Number(t[`y` + n]) || 0), 0)]),
    r = y.reduce((e, [, t]) => e + t, 0),
    cell = ([e, t]) =>
      (0, B.jsxs)(
        `div`,
        {
          className: `min-w-0 rounded-lg border border-border bg-[#FAFBFE] px-1.5 py-1.5`,
          children: [
            (0, B.jsx)(`dt`, { className: `truncate text-[10px] font-bold tracking-[0.04em] text-muted-foreground uppercase`, children: e }),
            (0, B.jsx)(`dd`, {
              title: q(t),
              className: `text-[11px] leading-tight font-semibold whitespace-nowrap text-foreground tabular-nums`,
              children: `${new Intl.NumberFormat(`en-US`, { maximumFractionDigits: 2 }).format(t / 1e6)}M`,
            }),
          ],
        },
        e,
      ),
    view = (e, t, n) =>
      (0, B.jsxs)(`div`, {
        className: `min-w-0`,
        children: [
          (0, B.jsxs)(`h4`, {
            className: `mb-1.5 flex items-baseline justify-between gap-2 text-[11px] font-bold text-primary`,
            children: [e, (0, B.jsxs)(`span`, { className: `font-normal text-muted-foreground`, children: [n, ` · USD`] })],
          }),
          (0, B.jsx)(`dl`, {
            className: `grid gap-1.5`,
            style: { gridTemplateColumns: `repeat(${Math.min(t.length, 6)}, minmax(0, 1fr))` },
            children: t.map(cell),
          }),
        ],
      })
  return (0, B.jsxs)(`section`, {
    className: `my-4 space-y-3 rounded-xl border border-border bg-white p-4`,
    'aria-label': W(`totalsSummary`),
    children: [
      (0, B.jsx)(`h3`, { className: `text-xs font-bold text-primary`, children: W(`totalsSummary`) }),
      r || n.length
        ? (0, B.jsxs)(B.Fragment, {
            children: [
              (0, B.jsxs)(`div`, {
                className: `grid gap-4 lg:grid-cols-2 lg:divide-x lg:divide-border`,
                children: [
                  (0, B.jsx)(`div`, { className: `min-w-0 lg:pr-4`, children: view(W(`totalsProjectYears`), y, `0–5`) }),
                  (0, B.jsx)(`div`, {
                    className: `min-w-0 lg:pl-4`,
                    children: view(W(`calendarSummary`), n, n.length > 1 ? `${n[0][0]}–${n.at(-1)[0]}` : n[0]?.[0] ?? ``),
                  }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: `flex items-center justify-between gap-3 rounded-lg bg-info-surface px-4 py-2 text-[13px]`,
                children: [
                  (0, B.jsx)(`span`, { className: `font-bold text-primary`, children: W(`totalsSameBoth`) }),
                  (0, B.jsx)(`strong`, { className: `text-primary tabular-nums`, children: q(r) }),
                ],
              }),
            ],
          })
        : (0, B.jsx)(PEmpty, { text: W(`emptyRows`) }),
    ],
  })
}
function ml({ proposal: e, editable: t }) {
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsx)(fl, { projectId: e.id, canReport: t }),
      (0, B.jsx)(KpiCard, {
        label: W(`executionCaptured`),
        value: Ss(e) ? q(Number(Ss(e).captured) || 0) : W(`noMeasurement`),
        valueSize: `md`,
        icon: (0, B.jsx)(Icon, { name: `trendup`, size: 16, color: `currentColor` }),
        iconBg: `#EEF1FB`,
        delta: (0, B.jsx)(`span`, { className: `text-muted-foreground`, children: W(`executionCapturedHint`) }),
      }),
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: W(`executionValue`) }),
          (0, B.jsx)(`p`, { className: `my-3 text-xs text-muted-foreground`, children: W(`executionBenefitsHint`) }),
          [`benefits`, `post`].map((t) =>
            (0, B.jsxs)(
              `div`,
              {
                className: `mt-5`,
                children: [
                  (0, B.jsx)(`h3`, { className: `text-sm font-semibold`, children: W(t === `benefits` ? `benefitTotal` : `postTotal`) }),
                  (0, B.jsx)(`ul`, {
                    className: `mt-3 divide-y divide-border rounded-lg border border-border`,
                    children: e.rows[t].map((e, n) =>
                      (0, B.jsxs)(
                        `li`,
                        {
                          className: `px-4 py-3`,
                          children: [
                            (0, B.jsxs)(`div`, {
                              className: `flex flex-wrap items-baseline gap-x-3 gap-y-1`,
                              children: [
                                (0, B.jsxs)(`span`, { className: `text-sm font-bold text-primary`, children: [n + 1, `. `, e.concept || e.kpi] }),
                                (0, B.jsx)(`span`, {
                                  className: `text-xs font-semibold text-muted-foreground`,
                                  children: [e.classification || e.type, e.country, e.unit].filter(Boolean).join(` · `),
                                }),
                                (0, B.jsx)(`strong`, {
                                  className: `ml-auto text-sm text-primary tabular-nums`,
                                  children: q(ks([e], [`y0`, `y1`, `y2`, `y3`, `y4`, `y5`])),
                                }),
                              ],
                            }),
                            e.description && (0, B.jsx)(`p`, { className: `mt-1 text-xs text-muted-foreground`, children: e.description }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                  (0, B.jsx)(pl, { proposal: e, section: t }),
                ],
              },
              t,
            ),
          ),
        ],
      }),
    ],
  })
}
function hl({ proposal: e, editable: t, save: n }) {
  let r = vs(e),
    [i, a] = (0, k.useState)(r.closure),
    [o, s] = (0, k.useState)(``)
  function c() {
    if (i.accepted !== `yes` || !i.owner?.trim() || !i.evidence?.trim()) {
      s(W(`executionClosureMissing`))
      return
    }
    let t = {
      id: crypto.randomUUID(),
      type: `userAcceptance`,
      reason: i.owner,
      change: i.evidence,
      before: W(`executionWorkspace`),
      date: _s(),
      status: `pending`,
      reviewer: W(`executionReviewer`),
    }
    ;(n(xs(e, { closure: i, requests: [t, ...r.requests] })), (s(``), pmoToast(W(`executionSubmitted`))))
  }
  let l = r.requests.some((e) => e.type === `userAcceptance` && e.status === `pending`)
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(H, {
        className: `space-y-4 p-5`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`executionClosureState`) }),
          (0, B.jsx)(`p`, { className: `text-sm text-muted-foreground`, children: W(`executionClosureHint`) }),
          (0, B.jsxs)(`label`, {
            className: `flex w-fit items-center gap-3 text-sm font-medium`,
            children: [
              (0, B.jsx)(Switch, {
                label: W(`executionDeliveryAccepted`),
                disabled: !t,
                checked: i.accepted === `yes`,
                onChange: (v) => a({ ...i, accepted: v ? `yes` : `no` }),
              }),
              (0, B.jsx)(`span`, { children: W(`executionDeliveryAccepted`) }),
            ],
          }),
          [
            [`owner`, `executionAcceptanceOwner`],
            [`evidence`, `executionAcceptanceEvidence`],
          ].map(([e, n]) =>
            (0, B.jsxs)(
              `label`,
              {
                className: z(`block text-xs font-semibold`, e === `owner` && `max-w-md`),
                children: [
                  W(n),
                  (0, B.jsx)(e === `owner` ? PInput : PTextarea, {
                    rows: e === `owner` ? void 0 : 3,
                    disabled: !t,
                    value: i[e] ?? ``,
                    onChange: (t) => a({ ...i, [e]: t.target.value }),
                    className: `mt-1.5 w-full`,
                  }),
                ],
              },
              e,
            ),
          ),
          t &&
            (0, B.jsxs)(`div`, {
              className: `flex flex-wrap gap-3`,
              children: [
                (0, B.jsx)(V, {
                  variant: `outline`,
                  onClick: () => {
                    ;(n(xs(e, { closure: i })), (s(``), pmoToast(W(`executionSaved`))))
                  },
                  children: W(`executionClosureSave`),
                }),
                (0, B.jsx)(V, { disabled: l, onClick: c, children: W(`executionClosureRequest`) }),
              ],
            }),
          l && (0, B.jsxs)(`p`, { className: `text-xs text-warning`, children: [W(`userAcceptance`), ` · `, W(`executionRequestStatus`)] }),
          (0, B.jsx)(PmoStatus, { className: ``, message: o }),
        ],
      }),
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h3`, { className: `font-semibold text-primary`, children: W(`executionFinancialClose`) }),
          (0, B.jsx)(`ul`, {
            className: `mt-4 divide-y divide-border rounded-lg border border-border`,
            children: [`executionOpenOrders`, `executionHandover`, `executionRua`].map((e) =>
              (0, B.jsxs)(
                `li`,
                {
                  className: `flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm`,
                  children: [
                    (0, B.jsx)(`span`, { className: `font-medium text-foreground`, children: W(e) }),
                    (0, B.jsx)(Io, { tone: `neutral`, children: W(`executionClosurePending`) }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
    ],
  })
}
var gl = [
  `executionOverview`,
  `executionDelivery`,
  `executionBudget`,
  `executionRequests`,
  `executionRisks`,
  `executionValue`,
  `executionClosure`,
]
function _l() {
  let { id: e } = Sr(),
    { items: t, projects: n, counts: r, save: i, executionRole: a } = Gs(),
    [o, s] = Ki(),
    c = t.find((t) => t.id === e),
    l = n.find((t) => t.id === e),
    u = gl.find((e) => e === o.get(`tab`)) ?? gl[0],
    d = a === `leader` && l?.owner === `Camila Rojas`,
    [op, po] = (0, k.useState)(!1)
  if (!c || !l || l.stage !== `execution` || (a === `leader` && !d))
    return (0, B.jsxs)(nl, {
      title: `execution`,
      counts: r,
      hideTabs: !0,
      back: { label: W(`executionBack`), to: `/proyectos/cartera-activa` },
      children: (0, B.jsxs)(`div`, {
        className: `space-y-5`,
        children: [
          (0, B.jsx)(Ks, {}),
          (0, B.jsx)(Alert, { variant: `warning`, children: W(l?.stage === `execution` ? `executionRestricted` : `executionNotActive`) }),
        ],
      }),
    })
  let f = { proposal: c, project: l, editable: d, save: i },
    pep = (() => {
      let p = [...new Set(Es(c, l).map((e) => e.pep).filter(Boolean))]
      if (!p.length) return l.id
      let root = p[0].replace(/-\d+$/, ``)
      return p.every((e) => e.startsWith(root)) ? root : p[0]
    })(),
    cnt = (e) => (e === `executionRequests` && c.execution?.requests.length ? c.execution.requests.length : void 0)
  return (0, B.jsxs)(nl, {
    title: `execution`,
    counts: r,
    hideTabs: !0,
    heading: l.title,
    // Encabezado: nombre, luego el PEP y luego el estado.
    subtitle: (0, B.jsxs)(`span`, {
      className: `flex flex-wrap items-center gap-2 text-sm`,
      children: [
        (0, B.jsxs)(`span`, { children: [`PEP `, (0, B.jsx)(`strong`, { className: `font-semibold text-foreground`, children: pep })] }),
        (0, B.jsx)(`span`, { 'aria-hidden': `true`, className: `opacity-50`, children: `·` }),
        (0, B.jsx)(Io, { tone: il_tone[l.status] ?? `neutral`, children: W(l.status) }),
        (0, B.jsx)(Go, { project: l }),
      ],
    }),
    crumbs: [{ label: W(`execution`), to: `/proyectos/cartera-activa` }],
    back: { label: W(`executionBack`), to: `/proyectos/cartera-activa` },
    actions: (0, B.jsxs)(B.Fragment, {
      children: [
        d && (0, B.jsx)(V, { onClick: () => s({ tab: `executionDelivery` }), children: W(`executionReport`) }),
        (0, B.jsxs)(V, {
          variant: `outline`,
          onClick: () => po(!0),
          children: [(0, B.jsx)(Icon, { name: `eye`, size: 16, color: `currentColor` }), W(`executionViewApproved`)],
        }),
      ],
    }),
    children: [
      (0, B.jsxs)(`div`, {
        className: `space-y-5`,
        children: [
          (0, B.jsx)(Ks, { readOnly: !d }),
          // Secciones de la ficha en un menú vertical, como en Planificación.
          (0, B.jsxs)(`div`, {
            className: `grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]`,
            children: [
              (0, B.jsxs)(`nav`, {
                'aria-label': W(`executionWorkspace`),
                className: `lg:sticky lg:top-4`,
                children: [
                  (0, B.jsx)(PSelect, {
                    'aria-label': W(`executionWorkspace`),
                    value: u,
                    onChange: (e) => s({ tab: e.target.value }),
                    className: `mb-3 w-full lg:hidden`,
                    children: gl.map((e, t) => (0, B.jsxs)(`option`, { value: e, children: [t + 1, `. `, W(e)] }, e)),
                  }),
                  (0, B.jsx)(`div`, {
                    className: `hidden space-y-1 lg:block`,
                    children: gl.map((e, t) =>
                      (0, B.jsxs)(
                        `button`,
                        {
                          type: `button`,
                          onClick: () => s({ tab: e }),
                          'aria-current': u === e ? `page` : void 0,
                          className: z(
                            `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-xs`,
                            u === e ? `bg-primary text-primary-foreground` : `bg-white hover:bg-background`,
                          ),
                          children: [
                            (0, B.jsxs)(`span`, { children: [t + 1, `.`] }),
                            (0, B.jsx)(`span`, { className: `min-w-0 flex-1 font-semibold`, children: W(e) }),
                            cnt(e) &&
                              (0, B.jsx)(`span`, {
                                className: z(`rounded-full px-2 text-[11px] font-bold`, u === e ? `bg-white/20` : `bg-info-surface text-primary`),
                                children: cnt(e),
                              }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: `min-w-0 space-y-5`,
                children: [
                  u === `executionOverview` && (0, B.jsx)(al, { ...f }),
                  u === `executionDelivery` && (0, B.jsx)(sl, { ...f }, e),
                  u === `executionBudget` && (0, B.jsx)(cl, { ...f }, e),
                  u === `executionRequests` && (0, B.jsx)(ll, { ...f }, e),
                  u === `executionRisks` && (0, B.jsx)(ul, { ...f }, e),
                  u === `executionValue` && (0, B.jsx)(ml, { ...f }),
                  u === `executionClosure` && (0, B.jsx)(hl, { ...f }, e),
                ],
              }),
            ],
          }),
        ],
      }),
      // Propuesta aprobada en un drawer: el resumen de Planificación en modo consulta.
      (0, B.jsx)(PmoDrawer, {
        open: op,
        onClose: () => po(!1),
        eyebrow: W(`executionViewApproved`),
        title: c.general.name || l.title,
        subtitle: `${l.id} · ${W(`proposalApprovedVersion`)}`,
        footer: (0, B.jsxs)(`div`, {
          className: `flex flex-wrap justify-end gap-2`,
          children: [
            (0, B.jsx)(Rm, { proposal: c }),
            (0, B.jsx)(Button, {
              variant: `outline`,
              asChild: !0,
              children: (0, B.jsx)(Hi, { to: `/proyectos/planificacion/propuesta/` + e + `?from=execution`, children: W(`executionOpenFull`) }),
            }),
          ],
        }),
        children: op
          ? (0, B.jsx)(`div`, {
              className: `space-y-5`,
              children: Ds.map((t, n) =>
                (0, B.jsxs)(
                  `section`,
                  {
                    className: `space-y-3`,
                    children: [
                      (0, B.jsxs)(`h3`, { className: `text-base font-bold text-primary`, children: [n + 1, `. `, Ml(t.title)] }),
                      (0, B.jsx)(Rl_Body, { e: c, r: n }),
                    ],
                  },
                  `${t.key}-${n}`,
                ),
              ),
            })
          : null,
      }),
    ],
  })
}
function vl() {
  pmoAsk(
    W(`resetExamplesConfirm`),
    () => {
      let e = Ls()
      if (!Is(e.items, e.working)) return pmoNotice(W(`resetExamplesError`))
      pmoReload(`/proyectos/planificacion`)
    },
    ASK.reset,
  )
  return !0
}
function yl() {
  return (
    (0, k.useEffect)(
      () => (
        (window.PMO = { restablecerEjemplos: vl }),
        () => {
          delete window.PMO
        }
      ),
      [],
    ),
    null
  )
}
function bl() {
  return (0, B.jsx)(`div`, {
    id: `pmo-root`,
    className: `min-h-full`,
    children: (0, B.jsxs)(zs, { children: [(0, B.jsx)(yl, {}), (0, B.jsx)(Xr, {}), (0, B.jsx)(PmoFeedbackHost, {})] }),
  })
}
var Ml = (e) => W(e) || e
function Nl({ field: e, row: t, onChange: n, metrics: r, invalid: i, disabled: a, error: o, anchor: s, className: c }) {
  let [l, u] = (0, k.useState)(!1),
    d = t[e.key] ?? ``,
    f =
      o ||
      (e.required && !d.trim()
        ? W(`requiredError`)
        : e.type === `number` && d && (Number(d) < 0 || !Number.isFinite(Number(d)))
          ? W(`numberError`)
          : e.key === `probability` && Number(d) > 100
            ? W(`probabilityError`)
            : ``),
    p = !!f && (l || i) && !a,
    m = {
      id: s,
      value: d,
      disabled: a,
      'aria-required': e.required || void 0,
      'aria-invalid': p || void 0,
      'aria-describedby': p ? s + `-error` : void 0,
      onBlur: () => u(!0),
      onChange: (t) => n(e.key, t.target.value),
      className: z(
        `mt-1.5 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-2 focus:outline-primary disabled:opacity-70`,
        p ? `border-destructive` : `border-border`,
      ),
    }
  return (0, B.jsxs)(`div`, {
    className: z(`min-w-0`, c),
    children: [
      (0, B.jsxs)(`label`, { htmlFor: s, className: `text-xs font-semibold`, children: [Ml(e.label), e.required ? ` *` : ``] }),
      e.type === `metric`
        ? (0, B.jsxs)(`fieldset`, {
            id: s,
            tabIndex: -1,
            'aria-label': Ml(e.label),
            'aria-required': e.required,
            className: `mt-2 flex flex-wrap gap-2`,
            children: [
              r.map((t) =>
                (0, B.jsxs)(
                  `label`,
                  {
                    className: `flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs`,
                    children: [
                      (0, B.jsx)(PInput, {
                        type: `checkbox`,
                        disabled: a,
                        checked: ns(d).includes(t.id),
                        onChange: (r) => {
                          ;(u(!0), n(e.key, (r.target.checked ? [...ns(d), t.id] : ns(d).filter((e) => e !== t.id)).join(`|`)))
                        },
                      }),
                      t.name || W(`noValue`),
                    ],
                  },
                  t.id,
                ),
              ),
              !r.length && (0, B.jsx)(`p`, { className: `text-xs text-warning`, children: W(`deliveryNeedsMetrics`) }),
            ],
          })
        : e.type === `multi`
          ? (0, B.jsx)(`fieldset`, {
              id: s,
              tabIndex: -1,
              'aria-label': Ml(e.label),
              className: `mt-2 flex flex-wrap gap-2`,
              children: e.options?.map((t) =>
                (0, B.jsxs)(
                  `label`,
                  {
                    className: `flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs`,
                    children: [
                      (0, B.jsx)(PInput, {
                        type: `checkbox`,
                        disabled: a,
                        checked: ns(d).includes(t),
                        onChange: (r) => {
                          ;(u(!0), n(e.key, (r.target.checked ? [...ns(d), t] : ns(d).filter((e) => e !== t)).join(`|`)))
                        },
                      }),
                      Ml(t),
                    ],
                  },
                  t,
                ),
              ),
            })
          : e.type === `textarea`
            ? (0, B.jsx)(PTextarea, { ...m, rows: [`summary`, `solution`].includes(e.key) ? 3 : 2, maxLength: 1e4 })
            : e.type === `select` || e.type === `metric`
              ? (0, B.jsxs)(PSelect, {
                  ...m,
                  children: [
                    (0, B.jsx)(`option`, { value: ``, children: W(`chooseOption`) }),
                    e.type === `metric`
                      ? r.map((e) => (0, B.jsx)(`option`, { value: e.id, children: e.name || W(`noValue`) }, e.id))
                      : (0, B.jsxs)(B.Fragment, {
                          children: [
                            d && !e.options?.includes(d) && (0, B.jsx)(`option`, { value: d, children: d }),
                            e.options?.map((e) => (0, B.jsx)(`option`, { value: e, children: Ml(e) }, e)),
                          ],
                        }),
                  ],
                })
              : (0, B.jsx)(PInput, {
                  ...m,
                  type: e.type ?? `text`,
                  min: e.type === `number` ? 0 : void 0,
                  max: e.key === `probability` ? 100 : void 0,
                  step: e.type === `number` ? `any` : void 0,
                  maxLength: e.key === `name` ? 80 : void 0,
                }),
      p && (0, B.jsx)(`p`, { id: s + `-error`, className: `mt-1 text-xs text-destructive`, children: Ml(f) }),
    ],
  })
}
function ym({ proposal: e, row: t, number: n, issues: r, showErrors: i, locked: a, change: o }) {
  function s(s) {
    return (0, B.jsx)(
      Nl,
      {
        field: Ds[8].fields.find((e) => e.key === s),
        row: t,
        anchor: `proposal-8-${n}-${s}`,
        metrics: e.rows.metrics,
        onChange: o,
        invalid: i,
        error: r.find((e) => e.row === n && e.field === s)?.message,
        disabled: a,
      },
      s,
    )
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`financialIdentification`) }),
          (0, B.jsxs)(`div`, {
            className: `grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-4`,
            children: [(0, B.jsx)(`div`, { className: `sm:col-span-2`, children: s(`name`) }), s(`category`), s(`impact`)],
          }),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3 border-t border-border pt-4`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`riskMitigationBlock`) }),
          (0, B.jsxs)(`div`, {
            className: `grid items-start gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(180px,1fr)]`,
            children: [s(`mitigation`), s(`due`)],
          }),
        ],
      }),
    ],
  })
}
function bm({ proposal: e, row: t, number: n, issues: r, showErrors: i, locked: a, change: o }) {
  function s(s) {
    return (0, B.jsx)(
      Nl,
      {
        field: Ds[6].fields.find((e) => e.key === s),
        row: t,
        anchor: `proposal-6-${n}-${s}`,
        metrics: e.rows.metrics,
        onChange: o,
        invalid: i,
        error: r.find((e) => e.row === n && e.field === s)?.message,
        disabled: a,
      },
      s,
    )
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`deliveryDefinitionBlock`) }),
          s(`name`),
          s(`description`),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3 border-t border-border pt-4`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`deliveryPlanningBlock`) }),
          (0, B.jsxs)(`div`, { className: `grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-2`, children: [s(`start`), s(`end`)] }),
        ],
      }),
    ],
  })
}
// Sección «Partidas y value metrics»: por entregable, la métrica a la que contribuye y sus partidas vinculadas.
function dl7({ proposal: e, row: t, number: n, issues: r, showErrors: i, locked: a, change: o, update: u }) {
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: [t.start && t.end ? `${Xm(t.start)} → ${Xm(t.end)} · ` : ``, (e.tasks?.[t.id] ?? []).length, ` tareas en el cronograma`],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`deliveryMeasurementBlock`) }),
          (0, B.jsx)(Nl, {
            field: Ds[7].fields.find((e) => e.key === `metric`),
            row: t,
            anchor: `proposal-7-${n}-metric`,
            metrics: e.rows.metrics,
            onChange: o,
            invalid: i,
            error: r.find((e) => e.row === n && e.field === `metric`)?.message,
            disabled: a,
          }),
        ],
      }),
      (0, B.jsx)(jl, { proposal: e, row: t, update: u }),
    ],
  })
}
function xm({ proposal: e, row: t, number: n, issues: r, showErrors: i, locked: a, change: o }) {
  function s(s) {
    return (0, B.jsx)(
      Nl,
      {
        field: Ds[5].fields.find((e) => e.key === s),
        row: t,
        anchor: `proposal-5-${n}-${s}`,
        metrics: e.rows.metrics,
        onChange: o,
        invalid: i,
        error: r.find((e) => e.row === n && e.field === s)?.message,
        disabled: a,
      },
      s,
    )
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, B.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`metricDefinitionBlock`) }),
          (0, B.jsxs)(`div`, { className: `min-w-0 space-y-3`, children: [s(`name`), s(`description`)] }),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3 border-t border-border pt-4`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`metricMeasurementBlock`) }),
          (0, B.jsxs)(`div`, {
            className: `min-w-0 space-y-3`,
            children: [
              (0, B.jsxs)(`div`, { className: `grid items-start gap-3 sm:grid-cols-2`, children: [s(`unit`), s(`start`)] }),
              (0, B.jsxs)(`div`, {
                className: `grid items-start gap-3 rounded-lg bg-info-surface p-3 sm:grid-cols-2`,
                children: [s(`baseline`), s(`target`)],
              }),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3 border-t border-border pt-4`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`metricVerificationBlock`) }),
          (0, B.jsxs)(`div`, { className: `grid min-w-0 items-start gap-3 sm:grid-cols-2`, children: [s(`source`), s(`validator`)] }),
        ],
      }),
    ],
  })
}
function Sm({ proposal: e, row: t, index: n, number: r, issues: i, showErrors: a, locked: o, change: s }) {
  function c(c) {
    let l = Ds[n].fields.find((e) => e.key === c),
      u = c === `country` ? { ...l, options: ns(e.general.countries) } : c === `unit` ? { ...l, options: udnOf(t.country) } : l
    return (0, B.jsx)(Nl, {
      field: u,
      row: t,
      anchor: `proposal-${n}-${r}-${c}`,
      metrics: e.rows.metrics,
      onChange: s,
      invalid: a,
      error: i.find((e) => e.row === r && e.field === c)?.message,
      disabled: o,
    })
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-5`,
    children: [
      (0, B.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`financialIdentification`) }),
          (0, B.jsx)(`div`, {
            className: `grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-3`,
            children: (n === 3 ? [`classification`, `country`, `unit`] : [`responsible`, `area`, `country`, `unit`, `type`, `concept`]).map((e) =>
              (0, B.jsx)(`div`, { children: c(e) }, e),
            ),
          }),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3 border-t border-border pt-4`,
        children: [
          (0, B.jsx)(`h4`, {
            className: `text-xs font-bold text-primary`,
            children: W(n === 3 ? `financialMeasurement` : `financialDescription`),
          }),
          n === 3 &&
            (0, B.jsx)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [`kpi`, `source`].map((e) => (0, B.jsx)(`div`, { children: c(e) }, e)),
            }),
          n === 3 &&
            t.classification === `Protección de ingresos` &&
            (0, B.jsx)(`div`, { className: `max-w-xs`, children: c(`probability`) }),
          c(`description`),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: `space-y-3 rounded-lg bg-background p-3`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`annualFlowUsd`) }),
          (0, B.jsx)(`div`, {
            className: `grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6`,
            children: Array.from({ length: 6 }, (t, n) => {
              let r = G(e, n)
              return (0, B.jsxs)(
                `div`,
                {
                  className: `min-w-0 rounded-lg border border-border bg-white p-2`,
                  children: [
                    (0, B.jsxs)(`p`, { className: `mb-2 text-[10px] text-muted-foreground`, children: [r[0], ` → `, r.at(-1)] }),
                    c(`y` + n),
                  ],
                },
                n,
              )
            }),
          }),
        ],
      }),
    ],
  })
}
// Ir a un pendiente: abre la fila (y la tarea) que lo contiene, lleva al campo exacto y lo resalta.
function pmoReveal(t, e) {
  window.dispatchEvent(new CustomEvent(`pmo-reveal`, { detail: { section: t, row: e.row ?? 0, field: e.field ?? `` } }))
  setTimeout(() => {
    let n =
      document.getElementById(`proposal-${t}-${e.row ?? 0}-${e.field ?? `row`}`) ??
      document.getElementById(`proposal-${t}-${e.row ?? 0}-row`)
    if (!n) return
    ;(n.scrollIntoView({ block: `center`, behavior: `smooth` }), n.focus({ preventScroll: !0 }), n.classList.add(`pmo-reveal-flash`))
    setTimeout(() => n.classList.remove(`pmo-reveal-flash`), 2400)
  }, 160)
}
function Cm({ row: e, index: t, number: n, children: r, pending: pd = !0 }) {
  let i = [``, e.domain, e.concept, e.kpi || e.classification, e.concept, e.name, e.name, e.name, e.name],
    a = [
      `newDomainRecord`,
      `newDomainRecord`,
      `investmentNewRecord`,
      `newBenefitRecord`,
      `newOpexRecord`,
      `metricNewRecord`,
      `deliveryNewRecord`,
      `deliveryNewRecord`,
      `newRiskRecord`,
    ],
    // Los registros con pendientes parten desplegados; los completos parten colapsados en modo resumen (revisión rápida).
    [o, s] = (0, k.useState)(pd),
    c = `proposal-${t}-${n}-row`,
    _rv = (0, k.useEffect)(() => {
      let h = (v) => v.detail.section === t && v.detail.row === n && s(!0)
      return (window.addEventListener(`pmo-reveal`, h), () => window.removeEventListener(`pmo-reveal`, h))
    }, [t, n]),
    l =
      t === 1
        ? [e.capacity, e.product]
        : t === 5
          ? [e.unit]
          : t === 6 || t === 7
            ? [e.start && e.end ? `${Xm(e.start)} → ${Xm(e.end)}` : ``]
            : t === 8
              ? [e.category, e.impact]
              : t === 3
                ? [e.classification, e.country, e.unit]
                : [2, 4].includes(t)
                  ? [e.type, e.country, e.unit]
                  : [e.country, e.unit],
    u =
      t === 2
        ? Number(e.amount) || 0
        : [3, 4].includes(t)
          ? Array.from({ length: 6 }, (t, n) => Number(e[`y` + n]) || 0).reduce((e, t) => e + t, 0)
          : null
  return (0, B.jsxs)(PDetails, {
    id: c,
    tabIndex: -1,
    open: o,
    onToggle: (e) => s(e.currentTarget.open),
    className: `group rounded-xl border border-border bg-white`,
    children: [
      (0, B.jsx)(PSummary, {
        className: `cursor-pointer rounded-xl p-4 text-sm focus-visible:outline-2 focus-visible:outline-primary`,
        children:
          // Inversión: colapsada muestra una línea jerarquizada (concepto · país · UdN · monto);
          // desplegada solo deja el nombre, porque el detalle está en los campos del formulario.
          t === 2
            ? o
              ? (0, B.jsxs)(`strong`, { className: `break-words text-primary`, children: [n + 1, `. `, i[t] || W(a[t])] })
              : (0, B.jsxs)(`span`, {
                  className: `grid w-full items-center gap-x-6 gap-y-2 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,1fr)_auto]`,
                  children: [
                    (0, B.jsxs)(`span`, {
                      className: `min-w-0`,
                      children: [
                        (0, B.jsx)(`span`, { className: `block text-[10.5px] font-semibold tracking-[0.05em] text-muted-foreground uppercase`, children: `Concepto` }),
                        (0, B.jsxs)(`span`, { className: `block truncate text-sm font-bold text-primary`, children: [n + 1, `. `, i[t] || W(a[t])] }),
                      ],
                    }),
                    [
                      [`País`, e.country],
                      [`Unidad de negocio`, e.unit],
                    ].map(([e, t]) =>
                      (0, B.jsxs)(
                        `span`,
                        {
                          className: `min-w-0`,
                          children: [
                            (0, B.jsx)(`span`, { className: `block text-[10.5px] font-semibold tracking-[0.05em] text-muted-foreground uppercase`, children: e }),
                            (0, B.jsx)(`span`, { className: `block truncate text-xs font-medium text-foreground`, children: t || `—` }),
                          ],
                        },
                        e,
                      ),
                    ),
                    (0, B.jsxs)(`span`, {
                      className: `sm:text-right`,
                      children: [
                        (0, B.jsx)(`span`, { className: `block text-[10.5px] font-semibold tracking-[0.05em] text-muted-foreground uppercase`, children: `Monto USD` }),
                        (0, B.jsx)(`span`, { className: `block text-base font-bold tabular-nums text-cs-azul-oscuro`, children: q(u) }),
                      ],
                    }),
                  ],
                })
            : (0, B.jsxs)(`span`, {
          className: `ml-2 inline-flex max-w-[90%] flex-wrap items-center gap-x-4 gap-y-1 align-middle`,
          children: [
            (0, B.jsxs)(`strong`, { className: `break-words text-primary`, children: [n + 1, `. `, i[t] || W(a[t])] }),
            (0, B.jsx)(`span`, { className: `text-xs text-muted-foreground`, children: l.filter(Boolean).join(` · `) }),
            u !== null && (0, B.jsx)(`strong`, { className: `tabular-nums`, children: q(u) }),
          ],
        }),
      }),
      (0, B.jsx)(`div`, { className: `border-t border-border p-4 md:p-5`, children: r }),
    ],
  })
}
function wm({ proposal: e, issues: t, showErrors: n, locked: r, change: i }) {
  let a = e.general
  function o(o) {
    let s = Ds[0].fields.find((e) => e.key === o),
      c =
        o === `manager`
          ? [...new Set(Ss_v2.map((e) => e.manager))]
          : o === `responsible`
            ? Ss_v2.filter((e) => e.manager === a.manager).map((e) => e.responsible)
            : s.options
    return (0, B.jsx)(
      Nl,
      {
        anchor: `proposal-0-0-${o}`,
        field: { ...s, options: c },
        row: a,
        onChange: i,
        metrics: e.rows.metrics,
        invalid: n,
        error: t.find((e) => e.field === o)?.message,
        disabled: r || o === `area` || (o === `responsible` && !Ss_v2.some((e) => e.manager === a.manager)),
      },
      o,
    )
  }
  let s = `min-w-0 rounded-xl border border-border p-4 md:p-5 space-y-4`
  return (0, B.jsxs)(`div`, {
    id: `proposal-0-0-row`,
    tabIndex: -1,
    className: `grid gap-4 xl:grid-cols-2`,
    children: [
      (0, B.jsxs)(`section`, {
        className: s,
        children: [
          (0, B.jsx)(`h3`, { className: `font-bold text-primary`, children: W(`generalDescriptionBlock`) }),
          [`name`, `summary`, `solution`].map(o),
          (0, B.jsx)(`h4`, { className: `text-xs font-semibold`, children: W(`generalClassificationBlock`) }),
          (0, B.jsx)(`div`, { className: `grid gap-4 sm:grid-cols-3`, children: [`category`, `priority`, `projectType`].map(o) }),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: s,
        children: [
          (0, B.jsx)(`h3`, { className: `font-bold text-primary`, children: W(`generalDatesBlock`) }),
          (0, B.jsx)(`div`, { className: `grid gap-4 sm:grid-cols-2`, children: [`start`, `end`].map(o) }),
          [`countries`, `units`].map(o),
        ],
      }),
      (0, B.jsxs)(`section`, {
        className: s + ` xl:col-span-2`,
        children: [
          (0, B.jsx)(`h3`, { className: `font-bold text-primary`, children: W(`generalPeopleBlock`) }),
          (0, B.jsx)(`div`, { className: `grid gap-4 md:grid-cols-3`, children: [`manager`, `responsible`, `area`].map(o) }),
          (0, B.jsx)(`div`, {
            className: `grid gap-4 border-t border-border pt-4 md:grid-cols-3`,
            children: [`owner`, `sponsor`, `userLeader`, `pmo`, `strategy`].map(o),
          }),
        ],
      }),
    ],
  })
}
function Cl({ id: e, accept: t, disabled: n, onFiles: r }) {
  return (0, B.jsx)(`div`, {
    id: e,
    children: (0, B.jsx)(BulkUploadDropzone, {
      fileName: ``,
      disabled: !!n,
      accept: t,
      onFile: (e) => r([e]),
      prompt: `${W(`attachFile`)}: arrastrá tu respaldo aquí, o hacé clic para elegirlo`,
      hint: `Formatos aceptados: .pdf, .png, .jpg, .txt · hasta 1 MB en total`,
    }),
  })
}
function Em({ proposal: e }) {
  let t = e.rows.investment,
    n = G(e, 0),
    r = [...new Set([...ns(e.general.countries), ...t.map((e) => e.country).filter(Boolean)])],
    i = t.reduce((e, t) => e + (Number(t.amount) || 0), 0),
    a = (e) => t.reduce((t, n) => t + (Number(n[`m` + e]) || 0), 0),
    o = [...new Set(n.map((e) => e.slice(0, 4)))]
  return (0, B.jsxs)(`section`, {
    className: `my-5 overflow-hidden rounded-xl border border-border bg-white`,
    'aria-label': W(`investmentRollup`),
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex flex-wrap items-start justify-between gap-4 border-b border-border p-5`,
        children: [
          (0, B.jsx)(`div`, { children: (0, B.jsx)(`h3`, { className: `font-bold text-primary`, children: W(`investmentRollup`) }) }),
          (0, B.jsxs)(`div`, {
            className: `text-right`,
            children: [
              (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`investmentGrandTotal`) }),
              (0, B.jsx)(`strong`, { className: `text-2xl text-primary`, children: q(i) }),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `border-b border-border p-5`,
        children: [
          (0, B.jsx)(`h4`, { className: `mb-3 text-sm font-semibold`, children: W(`investmentByCountry`) }),
          (0, B.jsx)(`dl`, {
            className: `grid grid-cols-[repeat(auto-fit,minmax(min(100%,130px),1fr))] gap-2`,
            children: r.map((e) => {
              let n = t.filter((t) => t.country === e).reduce((e, t) => e + (Number(t.amount) || 0), 0)
              return (0, B.jsxs)(
                `div`,
                {
                  className: `rounded-lg border border-border p-3`,
                  children: [
                    (0, B.jsxs)(`dt`, {
                      className: `flex justify-between gap-2 text-xs text-muted-foreground`,
                      children: [
                        (0, B.jsx)(`span`, { children: e }),
                        (0, B.jsxs)(`span`, {
                          children: [i ? new Intl.NumberFormat(`es-CL`, { maximumFractionDigits: 1 }).format((n / i) * 100) : 0, `%`],
                        }),
                      ],
                    }),
                    (0, B.jsx)(`dd`, { className: `mt-1 text-sm font-bold`, children: q(n) }),
                  ],
                },
                e,
              )
            }),
          }),
          !r.length && (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`investmentChooseScope`) }),
        ],
      }),
      // Distribución mensual consolidada: tabla año × mes con total por año (columna) y total general al pie.
      (0, B.jsxs)(`div`, {
        className: `space-y-3 p-5`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-sm font-semibold`, children: W(`investmentMonthlyConsolidated`) }),
          n.length
            ? (0, B.jsx)(`div`, {
                className: `pmo-scroll-x rounded-lg border border-border`,
                children: (0, B.jsxs)(`table`, {
                  className: `w-full min-w-[960px] border-collapse text-xs`,
                  children: [
                    (0, B.jsx)(`thead`, {
                      children: (0, B.jsxs)(`tr`, {
                        children: [
                          (0, B.jsx)(`th`, { scope: `col`, className: TH_M + ` text-left`, children: `Año` }),
                          Em_meses.map((e) => (0, B.jsx)(`th`, { scope: `col`, className: TH_M, children: e }, e)),
                          (0, B.jsx)(`th`, { scope: `col`, className: TH_M + ` text-primary`, children: `Total año` }),
                        ],
                      }),
                    }),
                    (0, B.jsx)(`tbody`, {
                      children: o.map((e) =>
                        (0, B.jsxs)(
                          `tr`,
                          {
                            children: [
                              (0, B.jsx)(`th`, { scope: `row`, className: `border-b border-border px-3 py-2.5 text-left font-bold`, children: e }),
                              Em_meses.map((t, r) => {
                                let i = `${e}-${String(r + 1).padStart(2, `0`)}`
                                return (0, B.jsx)(
                                  `td`,
                                  {
                                    className: `border-b border-border px-3 py-2.5 text-right tabular-nums ` + (n.includes(i) ? `` : `bg-background text-muted-foreground`),
                                    children: n.includes(i) ? nu(a(i)) : `—`,
                                    title: n.includes(i) ? `${W(`investmentMonth`)} ${n.indexOf(i) + 1} · ${q(a(i))}` : void 0,
                                  },
                                  t,
                                )
                              }),
                              (0, B.jsx)(`td`, {
                                className: `border-b border-border bg-info-surface px-3 py-2.5 text-right font-bold text-primary tabular-nums`,
                                children: q(n.filter((t) => t.startsWith(e)).reduce((e, t) => e + a(t), 0)),
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, B.jsx)(`tfoot`, {
                      children: (0, B.jsxs)(`tr`, {
                        className: `bg-[#FAFBFE] font-bold`,
                        children: [
                          // Solo el total general, bajo la columna Total año.
                          (0, B.jsx)(`th`, { scope: `row`, colSpan: 13, className: `px-3 py-2.5 text-right text-primary`, children: W(`investmentGrandTotal`) }),
                          (0, B.jsx)(`td`, {
                            className: `bg-primary px-3 py-2.5 text-right text-white tabular-nums`,
                            children: q(n.reduce((e, t) => e + a(t), 0)),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              })
            : (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`datesNeeded`) }),
        ],
      }),
    ],
  })
}
var Em_meses = [`Ene`, `Feb`, `Mar`, `Abr`, `May`, `Jun`, `Jul`, `Ago`, `Sep`, `Oct`, `Nov`, `Dic`],
  TH_M = `border-b border-border bg-[#FAFBFE] px-3 py-2.5 text-right text-[10.5px] font-bold tracking-[0.05em] text-muted-foreground uppercase whitespace-nowrap`
function Al({ proposal: e, row: t, update: n }) {
  let [r, i] = (0, k.useState)(() => (e.tasks?.[t.id] ?? []).map((e) => e.id)),
    a = e.rows.deliverables.findIndex((e) => e.id === t.id),
    o = e.tasks?.[t.id] ?? [],
    s = e.status !== `draft`,
    c = (r) => n({ ...e, tasks: { ...e.tasks, [t.id]: r } }),
    _rv = (0, k.useEffect)(() => {
      let h = (v) => {
        let f = v.detail.field
        v.detail.section === 6 && v.detail.row === a && f.startsWith(`task-`) && i((e) => [...new Set([...e, f.split(`-`).slice(1, -1).join(`-`)])])
      }
      return (window.addEventListener(`pmo-reveal`, h), () => window.removeEventListener(`pmo-reveal`, h))
    }, [a]),
    l = [
      [`name`, `taskName`, `text`],
      [`owner`, `taskOwner`, `text`],
      [`start`, `taskStart`, `date`],
      [`end`, `taskEnd`, `date`],
      [`description`, `taskDescription`, `text`],
    ]
  return (0, B.jsxs)(`div`, {
    className: `mt-5 space-y-3 border-t border-border pt-5`,
    children: [
      (0, B.jsx)(`h4`, { className: `font-semibold text-primary`, children: W(`taskTitle`) }),
      t.tasks &&
        (0, B.jsxs)(PDetails, {
          open: !0,
          className: `rounded-lg bg-info-surface p-3 text-xs`,
          children: [
            (0, B.jsx)(PSummary, { children: W(`taskLegacy`) }),
            (0, B.jsx)(`p`, { className: `mt-2 whitespace-pre-wrap`, children: t.tasks }),
          ],
        }),
      o.map((e, n) =>
        (0, B.jsxs)(
          PDetails,
          {
            open: r.includes(e.id),
            onToggle: (t) => {
              let n = t.currentTarget.open
              i((t) => (n ? [...new Set([...t, e.id])] : t.filter((t) => t !== e.id)))
            },
            className: `rounded-lg border border-border p-3`,
            children: [
              (0, B.jsxs)(PSummary, {
                className: `cursor-pointer text-xs`,
                children: [
                  (0, B.jsxs)(`span`, {
                    className: `inline-flex w-[95%] flex-wrap justify-between gap-2`,
                    children: [
                      (0, B.jsx)(`strong`, { children: e.name || W(`taskNew`) }),
                      (0, B.jsxs)(`span`, { children: [e.start, ` → `, e.end] }),
                      (0, B.jsx)(`span`, { className: `text-primary`, children: W(s ? `taskView` : `taskEdit`) }),
                    ],
                  }),
                  (0, B.jsx)(`span`, { className: `mt-1 block truncate text-muted-foreground`, children: e.description }),
                ],
              }),
              (0, B.jsxs)(`fieldset`, {
                className: `mt-3`,
                children: [
                  (0, B.jsxs)(`legend`, { className: `sr-only`, children: [W(`taskTitle`), ` · `, n + 1] }),
                  t.start &&
                    t.end &&
                    (0, B.jsxs)(`p`, {
                      className: `mb-2 text-[11px] text-muted-foreground`,
                      children: [W(`taskRange`), ` `, Xm(t.start), ` y `, Xm(t.end), ` (período del entregable).`],
                    }),
                  (0, B.jsx)(`div`, {
                    className: `grid gap-3 sm:grid-cols-2 xl:grid-cols-4`,
                    children: l.map(([r, i, l]) =>
                      (0, B.jsxs)(
                        `label`,
                        {
                          className: r === `description` ? `text-xs sm:col-span-2 xl:col-span-4` : `min-w-0 text-xs`,
                          children: [
                            W(i),
                            ` *`,
                            (0, B.jsx)(PInput, {
                              'aria-required': `true`,
                              id: `proposal-6-${a}-task-${e.id}-${r}`,
                              'aria-label': `${W(i)} ${n + 1}`,
                              type: l,
                              disabled: s,
                              min: l === `date` ? t.start : void 0,
                              max: l === `date` ? t.end : void 0,
                              value: e[r] ?? ``,
                              onChange: (t) => c(o.map((n) => (n.id === e.id ? { ...n, [r]: t.target.value } : n))),
                              className: `mt-1 w-full rounded-lg border border-border bg-background p-2`,
                            }),
                          ],
                        },
                        r,
                      ),
                    ),
                  }),
                  e.start &&
                    e.end &&
                    (e.end < e.start || e.start < t.start || e.end > t.end) &&
                    (0, B.jsx)(PmoStatus, { className: `mt-2`, message: W(`taskDateInvalid`) }),
                  !s &&
                    (0, B.jsx)(V, {
                      variant: `ghost`,
                      className: `mt-2`,
                      onClick: () => {
                        pmoAsk(W(`confirmRemove`), () => c(o.filter((t) => t.id !== e.id)), ASK.remove)
                      },
                      children: W(`taskRemove`),
                    }),
                ],
              }),
            ],
          },
          e.id,
        ),
      ),
      !s &&
        (0, B.jsx)(V, {
          variant: `outline`,
          onClick: () => {
            let n = crypto.randomUUID()
            ;(i((e) => [...e, n]), c([...o, { id: n, name: ``, description: ``, owner: e.general.owner, start: ``, end: `` }]))
          },
          children: W(`taskAdd`),
        }),
    ],
  })
}
// Partidas vinculadas del entregable (reunión Planning): tres bloques dentro de la misma sección —Inversión,
// Beneficios y Gasto post—, cada uno con su totalizador, su lista y su propio «Vincular». Las partidas sin monto
// o sin saldo se muestran deshabilitadas con el motivo, y el saldo se informa como «te quedan US$ X».
var jl_kinds = [
  [`investment`, `allocationInvestment`, `investmentSection`],
  [`benefits`, `allocationBenefits`, `benefitsSection`],
  [`post`, `allocationPost`, `postSection`],
]
function jl({ proposal: e, row: t, update: n }) {
  let [r, i] = (0, k.useState)(``),
    [a, o] = (0, k.useState)({}),
    [s, c] = (0, k.useState)(``),
    l = e.allocations?.[t.id] ?? [],
    u = e.status !== `draft`,
    d = jl_kinds.flatMap(([t]) =>
      e.rows[t].map((n) => {
        let r = e.rows.deliverables
            .flatMap((t) => e.allocations?.[t.id] ?? [])
            .filter((e) => e.kind === t && e.lineId === n.id)
            .reduce((e, t) => e + (Number(t.amount) || 0), 0),
          i = Qo(n, t)
        return { kind: t, line: n, key: t + `:` + n.id, total: i, available: Math.max(0, Math.round((i - r) * 100) / 100) }
      }),
    )
  function f(kd) {
    let r = d.filter((e) => e.kind === kd && e.key in a)
    !r.length ||
    r.some(
      (e) => !a[e.key]?.trim() || !Number.isFinite(Number(a[e.key])) || Number(a[e.key]) <= 0 || Number(a[e.key]) > e.available + 0.001,
    )
      ? c(W(`allocationInvalid`))
      : (n($o(e, t.id, [...l, ...r.map((e) => ({ id: crypto.randomUUID(), kind: e.kind, lineId: e.line.id, amount: a[e.key] }))])),
        i(``),
        o({}),
        c(W(`allocationAdded`)))
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-3 border-t border-border pt-4`,
    children: [
      (0, B.jsx)(`h4`, { className: `text-xs font-bold text-primary`, children: W(`allocationTitle`) }),
      !l.length &&
        (Number(t.investment) || Number(t.benefit)) &&
        (0, B.jsx)(`p`, { className: `text-xs text-warning`, children: W(`allocationLegacy`) }),
      (0, B.jsx)(`div`, {
        className: `grid gap-3 lg:grid-cols-3`,
        children: jl_kinds.map(([kd, lb]) => {
          let li = l.filter((e) => e.kind === kd),
            tot = li.reduce((e, t) => e + (Number(t.amount) || 0), 0),
            src = d.filter((e) => e.kind === kd)
          return (0, B.jsxs)(
            `section`,
            {
              'aria-label': W(lb),
              className: `flex flex-col rounded-xl border border-border bg-white`,
              children: [
                (0, B.jsxs)(`div`, {
                  className: `flex items-baseline justify-between gap-2 border-b border-border bg-[#FAFBFE] px-3.5 py-2.5`,
                  children: [
                    (0, B.jsxs)(`span`, {
                      className: `text-xs font-bold text-primary`,
                      children: [W(lb), (0, B.jsxs)(`span`, { className: `ml-1.5 font-normal text-muted-foreground`, children: [`· `, li.length] })],
                    }),
                    (0, B.jsx)(`strong`, { className: `text-sm tabular-nums text-cs-azul-oscuro`, children: q(tot) }),
                  ],
                }),
                (0, B.jsxs)(`div`, {
                  className: `flex-1 space-y-2 p-3`,
                  children: [
                    li.map((r) => {
                      let i = e.rows[r.kind]?.find((e) => e.id === r.lineId)
                      return (0, B.jsxs)(
                        `div`,
                        {
                          className: `flex items-start justify-between gap-2 text-xs`,
                          children: [
                            (0, B.jsxs)(`span`, {
                              className: `min-w-0`,
                              children: [
                                (0, B.jsx)(`span`, { className: `block font-semibold break-words`, children: i?.concept || i?.kpi || r.lineId }),
                                (0, B.jsx)(`span`, { className: `block text-muted-foreground`, children: [i?.country, i?.unit].filter(Boolean).join(` · `) }),
                              ],
                            }),
                            (0, B.jsxs)(`span`, {
                              className: `flex shrink-0 flex-col items-end`,
                              children: [
                                (0, B.jsx)(`strong`, { className: `tabular-nums`, children: q(Number(r.amount)) }),
                                !u &&
                                  (0, B.jsx)(`button`, {
                                    type: `button`,
                                    className: `text-[11px] text-primary hover:underline`,
                                    onClick: () => pmoAsk(W(`confirmRemove`), () => n($o(e, t.id, l.filter((e) => e.id !== r.id))), ASK.remove),
                                    children: W(`allocationRemove`),
                                  }),
                              ],
                            }),
                          ],
                        },
                        r.id,
                      )
                    }),
                    !li.length && (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`allocationEmpty`) }),
                    !u &&
                      r === kd &&
                      (0, B.jsxs)(`fieldset`, {
                        className: `space-y-2 rounded-lg bg-background p-2.5`,
                        children: [
                          (0, B.jsx)(`legend`, { className: `sr-only`, children: W(`allocationLine`) }),
                          src.map((e) => {
                            let off = e.available <= 0
                            return (0, B.jsxs)(
                              `div`,
                              {
                                className: z(`rounded-lg border border-border bg-white p-2.5 text-xs`, off && `opacity-70`),
                                children: [
                                  (0, B.jsxs)(`label`, {
                                    className: `flex items-start gap-2`,
                                    children: [
                                      (0, B.jsx)(PInput, {
                                        type: `checkbox`,
                                        disabled: off,
                                        checked: e.key in a,
                                        onChange: (t) => {
                                          ;(c(``),
                                            o((n) => {
                                              let r = { ...n }
                                              return (t.target.checked ? (r[e.key] = ``) : delete r[e.key], r)
                                            }))
                                        },
                                      }),
                                      (0, B.jsxs)(`span`, {
                                        className: `min-w-0`,
                                        children: [
                                          (0, B.jsx)(`span`, { className: `block font-semibold`, children: e.line.concept || e.line.kpi || W(`noValue`) }),
                                          (0, B.jsx)(`span`, {
                                            className: z(`block`, off ? `text-warning` : `text-muted-foreground`),
                                            children: !e.total
                                              ? W(`allocationNoAmount`)
                                              : off
                                                ? W(`allocationNoBalance`)
                                                : `${W(`allocationLeft`)} ${q(e.available)} ${W(`allocationLeftOf`)}`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.key in a &&
                                    (0, B.jsxs)(`label`, {
                                      className: `mt-2 block`,
                                      children: [
                                        W(`allocationAmount`),
                                        ` *`,
                                        (0, B.jsx)(PInput, {
                                          type: `number`,
                                          min: `0.01`,
                                          max: e.available,
                                          step: `0.01`,
                                          'aria-required': `true`,
                                          value: a[e.key],
                                          onChange: (t) => o((n) => ({ ...n, [e.key]: t.target.value })),
                                          className: `mt-1 w-full rounded-lg border border-border p-2`,
                                        }),
                                      ],
                                    }),
                                ],
                              },
                              e.key,
                            )
                          }),
                          !src.length && (0, B.jsx)(`p`, { className: `text-xs text-warning`, children: W(`allocationNoSources`) }),
                          (0, B.jsxs)(`div`, {
                            className: `flex flex-wrap gap-2`,
                            children: [
                              (0, B.jsx)(V, { size: `sm`, onClick: () => f(kd), children: W(`allocationConfirm`) }),
                              (0, B.jsx)(V, {
                                size: `sm`,
                                variant: `outline`,
                                onClick: () => {
                                  ;(i(``), o({}), c(``))
                                },
                                children: W(`allocationCancel`),
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
                !u &&
                  r !== kd &&
                  (0, B.jsx)(`div`, {
                    className: `border-t border-border px-3 py-2`,
                    children: (0, B.jsxs)(`button`, {
                      type: `button`,
                      className: `text-xs font-semibold text-primary hover:underline`,
                      onClick: () => {
                        ;(i(kd), o({}), c(``))
                      },
                      children: [`+ `, W(`allocationAdd`)],
                    }),
                  }),
              ],
            },
            kd,
          )
        }),
      }),
      (0, B.jsx)(PmoStatus, { className: ``, message: s }),
    ],
  })
}
function Pl({ index: e, proposal: t, update: n }) {
  if (e !== 3) return null
  let r = t.status !== `draft`,
    i = (e, r) => n({ ...t, general: { ...t.general, [e]: r } })
  return (0, B.jsx)(`div`, {
    className: `my-4 space-y-3 rounded-xl bg-info-surface p-4 text-xs leading-relaxed`,
    children:
      e === 3 &&
      (0, B.jsxs)(B.Fragment, {
        children: [
          (0, B.jsxs)(`label`, { htmlFor: `benefit-mode`, className: `font-semibold`, children: [W(`benefitMode`), ` *`] }),
          (0, B.jsxs)(PSelect, {
            id: `benefit-mode`,
            'aria-required': `true`,
            disabled: r,
            value: t.general.benefitMode ?? ``,
            onChange: (e) => i(`benefitMode`, e.target.value),
            className: `block w-full rounded-lg border border-border bg-white p-3`,
            children: [
              (0, B.jsx)(`option`, { value: ``, children: W(`chooseOption`) }),
              (0, B.jsx)(`option`, { value: `financial`, children: W(`financialBenefits`) }),
              (0, B.jsx)(`option`, { value: `nonFinancial`, children: W(`nonFinancialBenefits`) }),
            ],
          }),
          t.general.benefitMode === `nonFinancial` &&
            (0, B.jsxs)(B.Fragment, {
              children: [
                (0, B.jsxs)(`label`, { htmlFor: `benefit-reason`, children: [W(`benefitReason`), ` *`] }),
                (0, B.jsx)(PTextarea, {
                  id: `benefit-reason`,
                  'aria-required': `true`,
                  disabled: r,
                  value: t.general.benefitReason ?? ``,
                  onChange: (e) => i(`benefitReason`, e.target.value),
                  rows: 3,
                  className: `w-full rounded-lg border border-border bg-white p-3`,
                }),
              ],
            }),
        ],
      }),
  })
}
function Fl({ proposal: e, row: t, year: n, section: r, update: i, open: a, onToggle: o }) {
  let s = (0, k.useId)(),
    c = G(e, n),
    l = Number(t[r === `investment` ? `amount` : `y` + n]) || 0,
    u = l - as(t, c),
    d = e.status !== `draft`
  return (0, B.jsxs)(`div`, {
    className: `rounded-lg border border-border`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-2 rounded-lg bg-background p-3`,
        children: [
          (0, B.jsxs)(`button`, {
            type: `button`,
            'aria-expanded': a,
            'aria-controls': s,
            onClick: o,
            className: `min-w-0 flex-1 text-left text-xs font-semibold`,
            children: [
              a ? `▾` : `▸`,
              ` `,
              n === 0 ? W(`implementationPeriod`) : `${W(`projectYear`)} ${n}`,
              ` · `,
              c[0],
              ` → `,
              c.at(-1),
              ` · `,
              q(l),
            ],
          }),
          (0, B.jsx)(`span`, {
            className:
              Math.abs(u) > 0.011
                ? `rounded-full bg-warning-surface px-2 py-1 text-xs text-warning`
                : `rounded-full bg-success-surface px-2 py-1 text-xs text-success`,
            children: Math.abs(u) > 0.011 ? `${W(u > 0 ? `flowPending` : `flowExcess`)} ${q(Math.abs(u))}` : W(`annualFlowBalanced`),
          }),
          !d &&
            (0, B.jsx)(V, {
              variant: `outline`,
              onClick: () => {
                c.some((e) => Number(t[`m` + e])) ? pmoAsk(W(`replaceDistribution`), () => i(os(t, c, l)), ASK.replace) : i(os(t, c, l))
              },
              children: W(`spreadEvenly`),
            }),
        ],
      }),
      (0, B.jsx)(`div`, {
        id: s,
        hidden: !a,
        className: `p-3`,
        children: (0, B.jsx)(`div`, {
          className: `grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6`,
          children: c.map((e) =>
            (0, B.jsxs)(
              `label`,
              {
                className: `text-xs`,
                children: [
                  e,
                  ` *`,
                  (0, B.jsx)(PInput, {
                    'aria-required': `true`,
                    'aria-label': `${W(`monthlyFlow`)} ${e}`,
                    type: `number`,
                    min: 0,
                    step: `0.01`,
                    disabled: d,
                    value: t[`m` + e] ?? ``,
                    onChange: (n) => i({ ...t, [`m` + e]: n.target.value }),
                    className: `mt-1 w-full rounded-lg border border-border bg-background p-2`,
                  }),
                ],
              },
              e,
            ),
          ),
        }),
      }),
    ],
  })
}
function Il({ proposal: e, row: t, section: n, update: r }) {
  let [i, a] = (0, k.useState)(n === `investment` ? [0] : [0, 1, 2, 3, 4, 5]),
    [o, s] = (0, k.useState)(``),
    c = n === `investment` ? [0] : [0, 1, 2, 3, 4, 5],
    l = new Set(c.flatMap((t) => G(e, t))),
    u = Object.keys(t).filter((e) => /^m\d{4}-\d{2}$/.test(e) && Number(t[e]) !== 0 && !l.has(e.slice(1)))
  return l.size
    ? (0, B.jsxs)(`div`, {
        className: `mt-5 space-y-3 border-t border-border pt-5`,
        children: [
          (0, B.jsx)(`h4`, { className: `text-sm font-bold text-primary`, children: W(`monthlyFlow`) }),
          n !== `investment` &&
            (0, B.jsxs)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: [
                (0, B.jsx)(V, {
                  variant: `outline`,
                  onClick: () => a(i.length === c.length ? [] : c),
                  children: W(i.length === c.length ? `collapsePeriods` : `expandPeriods`),
                }),
                e.status === `draft` &&
                  (0, B.jsx)(V, {
                    onClick: () => {
                      ;((Rd) => ([...l].some((e) => Number(t[`m` + e])) ? pmoAsk(W(`replaceDistribution`), Rd, ASK.replace) : Rd()))(() =>
                        r(c.reduce((n, r) => os(n, G(e, r), Number(t[`y` + r]) || 0), t)),
                      )
                    },
                    children: W(`spreadAllPeriods`),
                  }),
              ],
            }),
          !!u.length &&
            (0, B.jsxs)(Alert, {
              variant: `warning`,
              children: [
                (0, B.jsx)(`p`, { children: W(`outdatedMonths`) }),
                (0, B.jsx)(`p`, { children: u.map((e) => e.slice(1)).join(`, `) }),
                e.status === `draft` &&
                  (0, B.jsx)(V, {
                    variant: `outline`,
                    onClick: () => {
                      pmoAsk(
                        W(`confirmOutside`),
                        () => (r(Object.fromEntries(Object.entries(t).filter(([e]) => !u.includes(e)))), pmoToast(W(`sectionDone`))),
                        ASK.remove,
                      )
                    },
                    children: W(`removeOutside`),
                  }),
              ],
            }),
          c.map((o) =>
            (0, B.jsx)(
              Fl,
              {
                open: i.includes(o),
                onToggle: () => a((e) => (e.includes(o) ? e.filter((e) => e !== o) : [...e, o])),
                proposal: e,
                row: t,
                year: o,
                section: n,
                update: r,
              },
              o,
            ),
          ),
          (0, B.jsx)(PmoStatus, { className: ``, message: o }),
        ],
      })
    : (0, B.jsx)(`p`, { className: `mt-4 text-xs text-warning`, children: W(`datesNeeded`) })
}
function Ll({ proposal: e, index: t, update: n, showErrors: r, onGeneral: i, bare: bb = !1 }) {
  let a = Ds[t],
    o = a.repeat ? e.rows[a.key] : [e.general],
    s = e.status !== `draft`,
    c = js(e).filter((e) => e.section === t),
    [l, u] = (0, k.useState)(``),
    d = [2, 3, 4, 6, 7].includes(t) && (!e.general.start || !e.general.end || e.general.end < e.general.start),
    f = [2, 3, 4].includes(t) && (!e.general.countries || !e.general.units),
    p = t === 3 && e.general.benefitMode === `nonFinancial`
  function m(t, r) {
    n({ ...e, rows: { ...e.rows, [a.key]: o.map((e, n) => (n === t ? r : e)) } })
  }
  function h(t, r, i) {
    if (a.repeat)
      m(
        t,
        r === `country` && cs.includes(a.key) && !udnOf(i).includes(o[t].unit)
          ? { ...o[t], country: i, unit: udnOf(i)[0] ?? `` }
          : { ...o[t], [r]: i },
      )
    else {
      ;[`start`, `end`, `countries`, `units`].includes(r) && u(W(`dependencyChanged`))
      let t = Cs_v2(e.general, r, i)
      ;(r === `countries` && (t.country = ns(i)[0] ?? ``), r === `units` && (t.unit = ns(i)[0] ?? ``), n({ ...e, general: t }))
    }
  }
  function g() {
    let c0 = ns(e.general.countries)[0] ?? ``,
      r = { id: crypto.randomUUID(), country: c0, unit: cs.includes(a.key) ? (udnOf(c0)[0] ?? ``) : (ns(e.general.units)[0] ?? ``) }
    ;(t === 6 && ((r.start = e.general.start), (r.end = e.general.end)), n({ ...e, rows: { ...e.rows, [a.key]: [...o, r] } }))
  }
  function _(r) {
    ;[`investment`, `benefits`].includes(a.key) &&
    Object.values(e.allocations ?? {})
      .flat()
      .some((e) => e.kind === a.key && e.lineId === o[r].id)
      ? u(W(`allocationInUse`))
      : t === 5 && e.rows.deliverables.some((e) => ns(e.metric).includes(o[r].id))
        ? u(W(`metricInUse`))
        : pmoAsk(W(`confirmRemove`), () => n({ ...e, rows: { ...e.rows, [a.key]: o.filter((e, t) => t !== r) } }), ASK.remove)
  }
  // bare: editor embebido en la revisión (sin tarjeta propia ni título, que ya tiene la sección).
  return (0, B.jsxs)(bb ? `div` : H, {
    className: bb ? `` : `p-5 md:p-7`,
    children: [
      !bb && (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: Ml(a.title) }),
      (0, B.jsx)(`p`, {
        className: `mt-2 mb-5 text-sm leading-relaxed text-muted-foreground`,
        children: t === 2 ? W(`investmentSectionDescription`) : Ml(a.hint),
      }),
      (0, B.jsx)(Pl, { index: t, proposal: e, update: n }),
      !s &&
        !!c.length &&
        (0, B.jsxs)(PDetails, {
          open: r || void 0,
          className: `mb-5 rounded-lg border border-warning/30 bg-warning-surface p-4`,
          children: [
            (0, B.jsxs)(PSummary, {
              className: `cursor-pointer text-xs font-semibold text-warning`,
              children: [W(`validationTitle`), ` · `, c.length],
            }),
            (0, B.jsx)(`ul`, {
              className: `space-y-2`,
              children: c.map((e, n) =>
                (0, B.jsx)(
                  `li`,
                  {
                    children: (0, B.jsx)(`button`, {
                      type: `button`,
                      className: `text-left text-xs underline`,
                      onClick: () => pmoReveal(t, e),
                      children: Ml(e.message),
                    }),
                  },
                  n,
                ),
              ),
            }),
          ],
        }),
      d || f
        ? (0, B.jsxs)(`div`, {
            className: `my-5 rounded-lg bg-background p-5`,
            children: [
              (0, B.jsx)(`p`, { className: `mb-3 text-sm`, children: W(d ? `datesNeeded` : `scopeEmpty`) }),
              (0, B.jsx)(V, { onClick: i, children: W(`goGeneral`) }),
            ],
          })
        : (0, B.jsxs)(B.Fragment, {
            children: [
              t === 2 && (0, B.jsx)(Em, { proposal: e }),
              t === 6 && (0, B.jsx)(ol, { proposal: e }),
              t !== 2 && cs.includes(a.key) && (0, B.jsx)(pl, { proposal: e, section: a.key }),
              (0, B.jsx)(`div`, {
                className: `space-y-5`,
                children:
                  t === 0
                    ? (0, B.jsx)(wm, { proposal: e, issues: c, showErrors: r, locked: s, change: (e, t) => h(0, e, t) })
                    : o.map((i, o) =>
                        (0, B.jsxs)(
                          Cm,
                          {
                            row: i,
                            index: t,
                            number: o,
                            pending: c.some((e) => e.row === o),
                            children: [
                              a.repeat &&
                                (0, B.jsxs)(`div`, {
                                  className: `mb-4 flex items-center justify-between gap-3`,
                                  children: [
                                    (0, B.jsxs)(`h3`, {
                                      className: `text-sm font-bold`,
                                      children: [i.name || i.concept || i.domain || Ml(a.title), ` · `, o + 1],
                                    }),
                                    !s && !a.linksOnly && (0, B.jsx)(V, { variant: `ghost`, onClick: () => _(o), children: W(`removeRow`) }),
                                  ],
                                }),
                              t === 7
                                ? (0, B.jsx)(dl7, {
                                    proposal: e,
                                    row: i,
                                    number: o,
                                    issues: c,
                                    showErrors: r,
                                    locked: s,
                                    change: (e, t) => h(o, e, t),
                                    update: n,
                                  })
                              : t === 8
                                ? (0, B.jsx)(ym, {
                                    proposal: e,
                                    row: i,
                                    number: o,
                                    issues: c,
                                    showErrors: r,
                                    locked: s,
                                    change: (e, t) => h(o, e, t),
                                  })
                                : t === 6
                                  ? (0, B.jsx)(bm, {
                                      proposal: e,
                                      row: i,
                                      number: o,
                                      issues: c,
                                      showErrors: r,
                                      locked: s,
                                      change: (e, t) => h(o, e, t),
                                    })
                                  : t === 5
                                    ? (0, B.jsx)(xm, {
                                        proposal: e,
                                        row: i,
                                        number: o,
                                        issues: c,
                                        showErrors: r,
                                        locked: s,
                                        change: (e, t) => h(o, e, t),
                                      })
                                    : [3, 4].includes(t)
                                      ? (0, B.jsx)(Sm, {
                                          proposal: e,
                                          row: i,
                                          index: t,
                                          number: o,
                                          issues: c,
                                          showErrors: r,
                                          locked: s,
                                          change: (e, t) => h(o, e, t),
                                        })
                                      : (0, B.jsx)(`div`, {
                                          className: `grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-12`,
                                          children: [...a.fields]
                                            .sort((e, t) => Number(e.type === `textarea`) - Number(t.type === `textarea`))
                                            .filter((e) => t !== 6 || ![`investment`, `benefit`].includes(e.key))
                                            .filter(
                                              (e) => t !== 3 || e.key !== `probability` || i.classification === `Protección de ingresos`,
                                            )
                                            .map((n) => {
                                              let l =
                                                  t === 1 && [`domain`, `capacity`, `product`].includes(n.key)
                                                    ? [
                                                        ...new Set(
                                                          [...us_v2.flatMap((e) => e.rows.domains), ...e.rows.domains]
                                                            .map((e) => e[n.key])
                                                            .filter(Boolean),
                                                        ),
                                                      ]
                                                    : void 0,
                                                u = l
                                                  ? { ...n, options: l }
                                                  : cs.includes(a.key) && n.key === `country`
                                                    ? { ...n, options: ns(e.general.countries) }
                                                    : cs.includes(a.key) && n.key === `unit`
                                                      ? { ...n, options: udnOf(i.country) }
                                                      : n,
                                                d = c.find((e) => e.row === o && e.field === n.key)?.message,
                                                f =
                                                  t === 1
                                                    ? n.type === `textarea`
                                                      ? `sm:col-span-2 xl:col-span-6`
                                                      : `xl:col-span-4`
                                                    : /^y[0-5]$/.test(n.key)
                                                      ? `xl:col-span-2`
                                                      : t === 2 && n.key === `concept`
                                                        ? `xl:col-span-3`
                                                        : n.type === `textarea`
                                                          ? `sm:col-span-2 xl:col-span-12`
                                                          : [`number`, `date`, `select`, `metric`].includes(n.type ?? ``)
                                                            ? `xl:col-span-3`
                                                            : `xl:col-span-6`
                                              return (0, B.jsx)(
                                                Nl,
                                                {
                                                  className: f,
                                                  anchor: `proposal-${t}-${o}-${n.key}`,
                                                  field: u,
                                                  row: i,
                                                  onChange: (e, t) => h(o, e, t),
                                                  metrics: e.rows.metrics,
                                                  invalid: r,
                                                  error: d,
                                                  disabled: s,
                                                },
                                                n.key,
                                              )
                                            }),
                                        }),
                              t === 6 && (0, B.jsx)(Al, { proposal: e, row: i, update: n }),
                              cs.includes(a.key) && (0, B.jsx)(Il, { proposal: e, row: i, section: a.key, update: (e) => m(o, e) }),
                            ],
                          },
                          i.id ?? `general`,
                        ),
                      ),
              }),
              !o.length && (0, B.jsx)(PEmpty, { text: W(a.linksOnly ? `linksEmpty` : `emptyRows`) }),
              a.repeat && !a.linksOnly && !s && !p && (0, B.jsx)(V, { variant: `outline`, className: `mt-5`, onClick: g, children: W(`addRow`) }),
            ],
          }),
      t === 0 &&
        (0, B.jsxs)(`div`, {
          className: `mt-6 border-t border-border pt-5`,
          children: [
            (0, B.jsxs)(`label`, {
              htmlFor: `attachments`,
              className: `block text-sm font-semibold`,
              children: [W(`attachmentsTitle`), ` *`],
            }),
            !s && (0, B.jsx)(Cl, { id: `attachments`, onFiles: (e) => h(0, `attachments`, e.map((e) => e.name).join(` · `)) }),
            (0, B.jsx)(`p`, { className: `mt-2 break-words text-xs`, children: e.general.attachments }),
          ],
        }),
      (0, B.jsx)(PmoStatus, { className: `mt-3`, variant: `warning`, message: l }),
    ],
  })
}
// VAN, TIR y Payback simulados SOLO para el prototipo: pseudoaleatorios pero estables por propuesta (semilla = id + inversión)
// y coherentes entre sí (TIR alta → VAN positivo y payback corto). Reemplazar por el cálculo validado por Finanzas.
function evalSim(e) {
  let t = As(e).investment
  if (!t) return null
  let n = 2166136261
  for (let r of `${e.id}|${t}`) n = Math.imul(n ^ r.charCodeAt(0), 16777619)
  let r = ((n >>> 0) % 1e4) / 1e4,
    i = Math.round((6 + r * 36) * 10) / 10,
    a = Math.round(((t * (i - 10)) / 18) / 1e3) * 1e3,
    o = Math.round((5.4 - r * 4.1) * 10) / 10
  return { van: a, tir: i, payback: o }
}
var evalFmt = {
  van: (e) => (e ? `${e.van < 0 ? `-` : ``}US$${new Intl.NumberFormat(`es-CL`, { maximumFractionDigits: 2 }).format(Math.abs(e.van) / 1e6)}M` : `—`),
  tir: (e) => (e ? `${new Intl.NumberFormat(`es-CL`, { maximumFractionDigits: 1 }).format(e.tir)} %` : `—`),
  payback: (e) => (e ? `${new Intl.NumberFormat(`es-CL`, { maximumFractionDigits: 1 }).format(e.payback)} años` : `—`),
}
function Nm({ proposal: e }) {
  let t = As(e),
    ev = evalSim(e),
    kpi = (e, t, n, r, i) =>
      (0, B.jsx)(KpiCard, {
        label: e,
        value: t,
        icon: (0, B.jsx)(n, { size: 16, className: `text-primary` }),
        iconBg: `#EEF1FB`,
        delta: (0, B.jsx)(`span`, { className: `text-cs-gris-oscuro`, children: r }),
      }, i)
  return (0, B.jsxs)(`section`, {
    'aria-label': W(`financialView`),
    className: `space-y-3`,
    children: [
      (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: W(`financialView`) }),
      (0, B.jsxs)(`div`, {
        className: `grid gap-4 sm:grid-cols-3 xl:grid-cols-[1fr_1fr_1fr_1.9fr]`,
        children: [
          kpi(`${W(`proposalInvestmentLabel`)} · USD`, nu(t.investment), Xc, W(`proposalInvestmentHint`), `inv`),
          kpi(`${W(`proposalBenefitsLabel`)} · ${W(`proposalFinancialPeriod`)}`, nu(t.benefits), ko, W(`proposalBenefitsHint`), `ben`),
          kpi(`OPEX · ${W(`proposalFinancialPeriod`)}`, nu(t.post), uo, W(`proposalOpexHint`), `opex`),
          // Evaluación financiera: VAN, TIR y Payback agrupados en una sola card, con el mismo protagonismo que los montos.
          // Se calculan cuando Finanzas valide tasas, impuestos y fórmulas.
          (0, B.jsxs)(`div`, {
            className: `rounded-xl border border-border-table bg-white p-[16px_18px_18px] transition-all hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(6,20,148,0.08)] sm:col-span-3 xl:col-span-1`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `mb-1.5 flex items-start justify-between`,
                children: [
                  (0, B.jsx)(`div`, {
                    className: `text-[10px] leading-snug font-bold tracking-[0.08em] text-muted-foreground uppercase`,
                    children: `Evaluación financiera`,
                  }),
                  (0, B.jsx)(`div`, {
                    className: `flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4E0]`,
                    children: (0, B.jsx)(ko, { size: 16, className: `text-[#B54708]` }),
                  }),
                ],
              }),
              (0, B.jsx)(`dl`, {
                className: `my-1 grid grid-cols-3 divide-x divide-border`,
                children: [
                  [`VAN`, `USD`, `van`],
                  [`TIR`, `%`, `tir`],
                  [`Payback`, W(`financialPaybackUnit`), `payback`],
                ].map(([e, t, k], n) =>
                  (0, B.jsxs)(
                    `div`,
                    {
                      className: z(`min-w-0`, n === 0 ? `pr-3` : n === 2 ? `pl-3` : `px-3`),
                      children: [
                        (0, B.jsxs)(`dt`, {
                          className: `text-xs font-bold text-primary`,
                          children: [e, (0, B.jsxs)(`span`, { className: `font-medium text-muted-foreground`, children: [` · `, t] })],
                        }),
                        (0, B.jsx)(`dd`, {
                          className: z(`mt-0.5 truncate text-[19px] font-extrabold tracking-tight`, k === `van` && ev?.van < 0 ? `text-destructive` : `text-foreground`),
                          children: evalFmt[k](ev),
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  })
}
function Pm({ proposal: e }) {
  let t = `pmo-share:${e.id}`,
    [n, r] = (0, k.useState)(() => {
      try {
        let e = JSON.parse(localStorage.getItem(t) || `[]`)
        return Array.isArray(e) ? e.filter((e) => typeof e == `string`) : []
      } catch {
        return []
      }
    }),
    [i, a] = (0, k.useState)(``),
    [o, s] = (0, k.useState)(``),
    [c, l] = (0, k.useState)(!1),
    [u, d] = (0, k.useState)(0)
  function f(e) {
    try {
      return (localStorage.setItem(t, JSON.stringify(e)), r(e), s(`Accesos de lectura guardados en este navegador.`), !0)
    } catch {
      return (s(`No se pudieron guardar los accesos. Inténtalo nuevamente.`), !1)
    }
  }
  function p() {
    let e = i.trim().toLowerCase()
    ;/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
      ? n.includes(e)
        ? s(`Esta persona ya está agregada.`)
        : f([...n, e]) && a(``)
      : s(`Ingresa un correo electrónico válido.`)
  }
  return (0, B.jsx)(PmoSheet, {
    onOpenChange: (e) => {
      e || (l(!1), s(``))
    },
    trigger: (0, B.jsxs)(V, {
      variant: `outline`,
      title: `Disponible en la iteración 2`,
      children: [(0, B.jsx)(yo, { size: 16 }), `Compartir`, (0, B.jsx)(Io, { tone: `neutral`, children: `Iteración 2` })],
    }),
    title: c ? `Propuesta · Solo lectura` : `Compartir propuesta`,
    subtitle: e.general.name || `Propuesta sin título`,
    children: [
      c
        ? (0, B.jsxs)(`div`, {
            className: `space-y-5`,
            children: [
              (0, B.jsx)(V, { variant: `outline`, onClick: () => l(!1), children: `← Volver a compartir` }),
              (0, B.jsx)(Nm, { proposal: e }),
              (0, B.jsx)(`nav`, {
                'aria-label': `Secciones de la propuesta compartida`,
                className: `flex flex-wrap gap-2`,
                children: Ds.map((e, t) =>
                  (0, B.jsx)(V, { variant: u === t ? `primary` : `outline`, onClick: () => d(t), children: Ml(e.title) }, e.key),
                ),
              }),
              (0, B.jsx)(Ll, { proposal: { ...e, status: `sent` }, index: u, update: () => {}, showErrors: !1, onGeneral: () => d(0) }, u),
            ],
          })
        : (0, B.jsxs)(`div`, {
            className: `space-y-6`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex gap-3 rounded-lg border border-[#C7D7FE] bg-[#EEF4FF] p-[10px_14px] text-[#1D3FAE]`,
                children: [
                  (0, B.jsx)(Ha, { className: `shrink-0 text-primary`, size: 20 }),
                  (0, B.jsx)(`p`, {
                    className: `text-sm`,
                    children: `Las personas seleccionadas podrán consultar únicamente esta propuesta, sin editarla ni acceder al resto del portafolio. Solo el owner de la propuesta o PMO pueden compartirla. Funcionalidad prevista para la iteración 2.`,
                  }),
                ],
              }),
              (0, B.jsxs)(`form`, {
                onSubmit: (e) => {
                  ;(e.preventDefault(), p())
                },
                className: `space-y-2`,
                children: [
                  (0, B.jsx)(`label`, {
                    htmlFor: `share-email`,
                    className: `block text-xs font-semibold`,
                    children: `Correo electrónico`,
                  }),
                  (0, B.jsxs)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: [
                      (0, B.jsx)(PInput, {
                        id: `share-email`,
                        type: `email`,
                        required: !0,
                        value: i,
                        onChange: (e) => a(e.target.value),
                        placeholder: `nombre@empresa.com`,
                        className: `min-w-0 flex-1 rounded-lg border border-border bg-white p-3 text-sm`,
                      }),
                      (0, B.jsx)(V, { type: `submit`, children: `Agregar persona` }),
                    ],
                  }),
                ],
              }),
              (0, B.jsxs)(`section`, {
                children: [
                  (0, B.jsxs)(`h3`, {
                    className: `mb-3 text-sm font-bold text-primary`,
                    children: [`Personas con acceso · `, n.length],
                  }),
                  n.length
                    ? (0, B.jsx)(`ul`, {
                        className: `divide-y divide-border rounded-xl border border-border bg-white px-4`,
                        children: n.map((e) =>
                          (0, B.jsxs)(
                            `li`,
                            {
                              className: `flex items-center gap-3 py-3`,
                              children: [
                                (0, B.jsxs)(`div`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                    (0, B.jsx)(`p`, { className: `break-words text-sm font-semibold`, children: e }),
                                    (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: `Solo lectura` }),
                                  ],
                                }),
                                (0, B.jsx)(V, {
                                  variant: `ghost`,
                                  'aria-label': `Quitar acceso a ${e}`,
                                  onClick: () => f(n.filter((t) => t !== e)),
                                  children: (0, B.jsx)(Do, { size: 16 }),
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      })
                    : (0, B.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `Todavía no has agregado personas.`,
                      }),
                ],
              }),
              o && (0, B.jsx)(PmoStatus, { className: ``, message: o, variant: o.startsWith(`Accesos`) ? `success` : `error` }),
              (0, B.jsxs)(V, {
                variant: `outline`,
                onClick: () => {
                  ;(l(!0), d(0))
                },
                children: [(0, B.jsx)(Ha, { size: 16 }), `Ver como lector`],
              }),
              (0, B.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: `Los destinatarios se guardan localmente. No se envían invitaciones; el acceso por cuenta requiere conexión con el portal.`,
              }),
            ],
          }),
    ],
  })
}
var Vl = { draft: `Borrador`, review: `Requiere revisión`, sent: `Enviado`, approved: `Aprobado`, active: `Cartera Activa`, deleted: `Eliminado`, rejected: `Rechazado` }
function Im({ values: e }) {
  return (0, B.jsx)(`dl`, {
    className: `pdf-fields`,
    children: e.map(([e, t]) =>
      (0, B.jsxs)(
        `div`,
        {
          className: (t?.length ?? 0) > 110 || /descripci|resumen|solución|mitigación|justificación/i.test(e) ? `pdf-field-wide` : ``,
          children: [(0, B.jsx)(`dt`, { children: e }), (0, B.jsx)(`dd`, { children: t?.trim() || `Sin completar` })],
        },
        e,
      ),
    ),
  })
}
function Lm({ proposal: e, section: t, row: n, index: r }) {
  let i = Object.entries(n)
    .filter(([e, t]) => /^m\d{4}-\d{2}$/.test(e) && t.trim())
    .sort(([e], [t]) => e.localeCompare(t))
  return (0, B.jsxs)(`article`, {
    className: `pdf-record` + ([`risks`, `metrics`, `domains`].includes(t.key) ? ` pdf-record-compact` : ``),
    children: [
      t.repeat && (0, B.jsxs)(`h3`, { children: [r + 1, `. `, n.name || n.concept || n.kpi || n.domain || Ml(t.title)] }),
      (0, B.jsx)(Im, {
        values: t.fields
          .filter((e) => e.key !== `probability` || n.classification === `Protección de ingresos`)
          .map((t) => [
            Ml(t.label),
            t.type === `metric`
              ? n[t.key]
                  ?.split(`|`)
                  .map((t) => e.rows.metrics.find((e) => e.id === t)?.name || t)
                  .join(` · `)
              : n[t.key]?.split(`|`).join(` · `),
          ]),
      }),
      !!i.length &&
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(`h4`, { children: `Distribución mensual · USD` }),
            (0, B.jsxs)(`table`, {
              children: [
                (0, B.jsx)(PThead, {
                  children: (0, B.jsx)(PTr, { children: [0, 1, 2].map((e) => (0, B.jsx)(PTh, { children: `Mes / Monto USD` }, e)) }),
                }),
                (0, B.jsx)(`tbody`, {
                  children: Array.from({ length: Math.ceil(i.length / 3) }, (e, t) =>
                    (0, B.jsx)(
                      PTr,
                      {
                        children: [0, 1, 2].map((e) => {
                          let n = i[t * 3 + e]
                          return (0, B.jsx)(
                            PTd,
                            {
                              children:
                                n &&
                                (0, B.jsxs)(B.Fragment, {
                                  children: [
                                    (0, B.jsx)(`span`, { children: n[0].slice(1) }),
                                    (0, B.jsx)(`strong`, { children: q(Number(n[1])) }),
                                  ],
                                }),
                            },
                            e,
                          )
                        }),
                      },
                      t,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      t.key === `deliverables` &&
        t.linksOnly &&
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(`h4`, { children: `Partidas vinculadas` }),
            (e.allocations?.[n.id] ?? []).map((t, n) => {
              let r = e.rows[t.kind]?.find((e) => e.id === t.lineId)
              return (0, B.jsx)(
                Im,
                {
                  values: [
                    [
                      `Partida ${n + 1}`,
                      `${t.kind === `investment` ? `Inversión` : t.kind === `post` ? `Gasto post` : `Beneficios`} · ${r?.concept || r?.kpi || t.lineId} · ${r?.country || ``}`,
                    ],
                    [`Monto asignado USD`, t.amount],
                  ],
                },
                t.id || n,
              )
            }),
            !e.allocations?.[n.id]?.length && (0, B.jsx)(`p`, { children: `Sin partidas vinculadas.` }),
          ],
        }),
      t.key === `deliverables` &&
        !t.linksOnly &&
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(`h4`, { children: `Tareas` }),
            n.tasks && (0, B.jsx)(`p`, { children: n.tasks }),
            (e.tasks?.[n.id] ?? []).map((e, t) =>
              (0, B.jsxs)(
                `div`,
                {
                  className: `pdf-task`,
                  children: [
                    (0, B.jsxs)(`h4`, { children: [`Tarea `, t + 1, `: `, e.name || `Sin nombre`] }),
                    (0, B.jsx)(Im, {
                      values: [
                        [`Descripción`, e.description],
                        [`Responsable`, e.owner],
                        [`Inicio`, e.start],
                        [`Fin`, e.end],
                      ],
                    }),
                  ],
                },
                e.id || t,
              ),
            ),
            !e.tasks?.[n.id]?.length && !n.tasks && (0, B.jsx)(`p`, { children: `Sin tareas registradas.` }),
          ],
        }),
    ],
  })
}
function Rm({ proposal: e }) {
  let [t, n] = (0, k.useState)(!1),
    // Reunión Planning: mientras no esté aprobada, el PDF se marca como borrador para que no se confunda con uno oficial.
    dr = ![`approved`, `active`].includes(Vs(e)),
    when = new Intl.DateTimeFormat(`es-CL`, { dateStyle: `short`, timeStyle: `short`, timeZone: `America/Santiago` }).format(new Date())
  function r() {
    ;((0, ReactDOM.flushSync)(() => n(!0)), (document.body.dataset.proposalPrint = `full`))
    let e = () => {
      ;(delete document.body.dataset.proposalPrint, n(!1))
    }
    window.addEventListener(`afterprint`, e, { once: !0 })
    try {
      window.print()
    } catch {
      ;(window.removeEventListener(`afterprint`, e), e())
    }
  }
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsxs)(V, { variant: `outline`, onClick: r, children: [(0, B.jsx)(Ac, { size: 16 }), `Descargar PDF`] }),
      t &&
        (0, ReactDOM.createPortal)(
          (0, B.jsxs)(`div`, {
            className: z(`proposal-full-pdf`, dr && `is-draft`),
            children: [
              dr && (0, B.jsx)(`div`, { className: `pdf-watermark`, 'aria-hidden': `true`, children: `BORRADOR` }),
              dr &&
                (0, B.jsxs)(`div`, {
                  className: `pdf-draft-banner`,
                  children: [
                    (0, B.jsx)(`strong`, { children: `BORRADOR · Documento no oficial` }),
                    (0, B.jsx)(`span`, { children: `No aprobado por PMO. Su contenido puede cambiar. Descargado el ${when}.` }),
                  ],
                }),
              (0, B.jsxs)(`header`, {
                children: [
                  (0, B.jsxs)(`div`, {
                    className: `pdf-brand`,
                    children: [
                      (0, B.jsx)(`strong`, { children: `PMO` }),
                      (0, B.jsx)(`span`, { children: `Propuesta completa` }),
                      (0, B.jsx)(`b`, { children: Vl[Ms_v2(e) ? `review` : Vs(e)] }),
                    ],
                  }),
                  (0, B.jsx)(`h1`, { children: [dr ? `BORRADOR — ` : ``, e.general.name || `Propuesta sin título`] }),
                  (0, B.jsxs)(`p`, {
                    children: [
                      e.id,
                      ` · `,
                      new Intl.DateTimeFormat(`es-CL`, { dateStyle: `long`, timeZone: `America/Santiago` }).format(new Date()),
                    ],
                  }),
                ],
              }),
              Ds.map((t) =>
                (0, B.jsxs)(
                  `section`,
                  {
                    children: [
                      (0, B.jsxs)(`h2`, {
                        children: [(0, B.jsx)(`span`, { children: String(Ds.indexOf(t) + 1).padStart(2, `0`) }), Ml(t.title)],
                      }),
                      t.key === `benefits` &&
                        (0, B.jsx)(Im, {
                          values: [
                            [
                              `Evaluación del beneficio`,
                              e.general.benefitMode === `financial`
                                ? `Beneficios monetarios cuantificables`
                                : e.general.benefitMode === `nonFinancial`
                                  ? `Beneficios no monetarios`
                                  : void 0,
                            ],
                            [`Justificación`, e.general.benefitReason],
                          ],
                        }),
                      (t.repeat ? e.rows[t.key] : [e.general]).map((n, r) =>
                        (0, B.jsx)(Lm, { proposal: e, section: t, row: n, index: r }, n.id || r),
                      ),
                      t.repeat && !e.rows[t.key].length && (0, B.jsx)(`p`, { children: `Sin registros.` }),
                      t.key === `general` &&
                        (0, B.jsxs)(B.Fragment, {
                          children: [
                            (0, B.jsx)(`h4`, { children: `Archivos adjuntos` }),
                            (0, B.jsx)(`p`, {
                              children:
                                e.general.attachments?.split(`|`).join(`
`) || `Sin archivos adjuntos.`,
                            }),
                          ],
                        }),
                    ],
                  },
                  t.key,
                ),
              ),
            ],
          }),
          document.body,
        ),
    ],
  })
}
// Texto largo truncado a 3 líneas con «Ver más / Ver menos» (mensajes de PMO e historial).
function ClampText({ text: e, className: t, lines: n = 3 }) {
  let [r, i] = (0, k.useState)(!1),
    a = String(e ?? ``).split(`\n`).length > n || String(e ?? ``).length > n * 110
  return (0, B.jsxs)(`div`, {
    className: t,
    children: [
      (0, B.jsx)(`p`, {
        className: z(`whitespace-pre-wrap break-words leading-relaxed`, !r && a && (n === 2 ? `line-clamp-2` : `line-clamp-3`)),
        children: e,
      }),
      a &&
        (0, B.jsx)(`button`, {
          type: `button`,
          onClick: (e) => (e.stopPropagation(), i((e) => !e)),
          'aria-expanded': r,
          className: `mt-1 text-xs font-semibold text-primary hover:underline`,
          children: r ? `Ver menos` : `Ver más`,
        }),
    ],
  })
}
// Mensaje de PMO (ajustes o rechazo): colapsable para no ocupar la ficha completa.
function zm({ proposal: e }) {
  let t = Vs(e) === `rejected`,
    n = t ? [...(e.history ?? [])].reverse().find((e) => e.action === `workflowHistoryRejected`) : Ms_v2(e),
    [r, i] = (0, k.useState)(!0)
  return !n && !t
    ? null
    : (0, B.jsxs)(`section`, {
        'aria-label': W(t ? `rejectionTitle` : `adjustmentsTitle`),
        className:
          `rounded-xl border border-l-4 p-5 ` +
          (t ? `border-destructive/30 border-l-destructive bg-destructive/5` : `border-warning/30 border-l-warning bg-warning-surface`),
        children: [
          (0, B.jsxs)(`button`, {
            type: `button`,
            onClick: () => i((e) => !e),
            'aria-expanded': r,
            className: `flex w-full items-center gap-2 text-left`,
            children: [
              (0, B.jsx)(oo, { size: 20 }),
              (0, B.jsx)(`h2`, { className: `flex-1 text-base font-bold`, children: W(t ? `rejectionTitle` : `adjustmentsTitle`) }),
              (0, B.jsx)(`span`, { className: `text-xs font-semibold text-primary`, children: r ? `Ocultar` : `Mostrar` }),
              (0, B.jsx)(Icon, { name: r ? `chevron_up` : `chevron_down`, size: 16, color: `var(--color-primary)` }),
            ],
          }),
          r &&
            (0, B.jsxs)(B.Fragment, {
              children: [
                (0, B.jsx)(`h3`, { className: `mt-3 text-xs font-semibold`, children: W(t ? `pmoRejectLabel` : `adjustmentsRequested`) }),
                (0, B.jsx)(ClampText, { className: `mt-1 text-sm`, text: n?.note || W(t ? `rejectionMissing` : `adjustmentsMissing`) }),
                (0, B.jsxs)(`p`, {
                  className: `mt-3 text-xs text-muted-foreground`,
                  children: [
                    n?.actor || `PMO`,
                    ` · `,
                    n?.date ? new Date(n.date).toLocaleString(`es-CL`, { timeZone: `America/Santiago` }) : W(`historyNoDate`),
                  ],
                }),
                (0, B.jsx)(`p`, { className: `mt-3 text-xs font-medium`, children: W(t ? `rejectionHelp` : `adjustmentsHelp`) }),
              ],
            }),
        ],
      })
}
function wl({ proposal: e, update: t, editable: n }) {
  let [r, i] = (0, k.useState)(``),
    [a, o] = (0, k.useState)(!1)
  async function s(n) {
    if (
      n.some((e) => ![`application/pdf`, `image/png`, `image/jpeg`, `text/plain`].includes(e.type)) ||
      n.reduce((e, t) => e + t.size, 0) + (e.evidence ?? []).reduce((e, t) => e + Number(t.size), 0) > 1048576
    )
      i(W(`evidenceInvalid`))
    else {
      ;(o(!0), i(``))
      try {
        let r = await Promise.all(
          n.map(
            (e) =>
              new Promise((t, n) => {
                let r = new FileReader()
                ;((r.onload = () =>
                  t({ id: crypto.randomUUID(), name: e.name, type: e.type, size: String(e.size), data: String(r.result) })),
                  (r.onerror = n),
                  r.readAsDataURL(e))
              }),
          ),
        )
        t({ ...e, evidence: [...(e.evidence ?? []), ...r] })
      } catch {
        i(W(`evidenceFailed`))
      } finally {
        o(!1)
      }
    }
  }
  return (0, B.jsxs)(`div`, {
    className: `space-y-2`,
    children: [
      (0, B.jsx)(`label`, { htmlFor: `approval-evidence`, className: `text-xs font-semibold`, children: W(`approvalEvidence`) }),
      (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`evidenceHint`) }),
      n &&
        (0, B.jsx)(Cl, {
          id: `approval-evidence`,
          accept: `.pdf,.png,.jpg,.jpeg,.txt`,
          disabled: a,
          onFiles: (e) => {
            s(e)
          },
        }),
      (0, B.jsx)(`ul`, {
        className: `space-y-2`,
        children: e.evidence?.map((r) =>
          (0, B.jsxs)(
            `li`,
            {
              className: `flex flex-wrap items-center gap-3 text-xs`,
              children: [
                (0, B.jsx)(`a`, { className: `break-all text-primary underline`, href: r.data, download: r.name, children: r.name }),
                n &&
                  (0, B.jsx)(V, {
                    variant: `ghost`,
                    onClick: () => t({ ...e, evidence: e.evidence?.filter((e) => e.id !== r.id) }),
                    children: W(`removeRow`),
                  }),
              ],
            },
            r.id,
          ),
        ),
      }),
      (0, B.jsx)(PmoStatus, { variant: a ? `info` : `error`, message: a ? W(`evidenceReading`) : r }),
    ],
  })
}
function Vm({ proposal: e, onReview: t }) {
  let { role: n, save: r } = Bs(),
    [i, a] = (0, k.useState)(``),
    [o, s] = (0, k.useState)(``),
    c = Vs(e),
    l = js(e),
    [u, d] = (0, k.useState)(null),
    f = (0, k.useRef)(null)
  if (
    ((0, k.useEffect)(() => {
      ;(a(``), s(``), d(null))
    }, [e.id, c]),
    n !== `pmo` || ![`sent`, `approved`].includes(c))
  )
    return null
  function p(t) {
    n === `pmo` &&
      Vs(e) === `sent` &&
      (t !== `approved` && !i.trim()
        ? (s(W(t === `rejected` ? `pmoRejectReason` : `pmoAdjustReason`)), f.current?.focus())
        : t === `approved` && (!e.evidence?.length || l.length)
          ? s(W(`pmoApprovalPending`))
          : pmoAsk(
              W(t === `approved` ? `approvalConfirm` : t === `rejected` ? `pmoRejectConfirm` : `pmoChangesConfirm`),
              () =>
                r(
                  Hs(
                    e,
                    t,
                    t === `approved` ? `workflowHistoryApproved` : t === `rejected` ? `workflowHistoryRejected` : `workflowHistoryChanges`,
                    `pmo`,
                    i.trim(),
                  ),
                )
                  ? (a(``), s(``), pmoToast(W(`pmoDecisionDone`)))
                  : s(W(`storageFailed`)),
              {
                title: W(`pmoReviewTitle`),
                confirmLabel: W(t === `approved` ? `pmoConfirmApproval` : t === `rejected` ? `pmoConfirmReject` : `pmoConfirmAdjustments`),
                destructive: t === `rejected`,
              },
            ))
  }
  function m() {
    n === `pmo` &&
      Vs(e) === `approved` &&
      r({ ...Hs(e, `active`, `workflowHistoryActive`, `pmo`), pep: `PEP-` + crypto.randomUUID().slice(0, 8).toUpperCase() })
  }
  function h(e) {
    ;(d(e), s(``), e !== `approved` && requestAnimationFrame(() => f.current?.focus()))
  }
  return (0, B.jsxs)(H, {
    className: `space-y-4 border-l-4 border-l-primary p-5`,
    children: [
      (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`pmoReviewTitle`) }),
      c === `sent`
        ? (0, B.jsxs)(B.Fragment, {
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex flex-wrap gap-2`,
                role: `group`,
                'aria-label': W(`pmoChooseDecision`),
                children: [
                  (0, B.jsx)(V, {
                    variant: u === `rejected` ? `primary` : `outline`,
                    'aria-pressed': u === `rejected`,
                    onClick: () => h(`rejected`),
                    children: W(`pmoReject`),
                  }),
                  (0, B.jsx)(V, {
                    variant: u === `draft` ? `primary` : `outline`,
                    'aria-pressed': u === `draft`,
                    onClick: () => h(`draft`),
                    children: W(`requestChanges`),
                  }),
                  (0, B.jsx)(V, {
                    variant: u === `approved` ? `primary` : `outline`,
                    'aria-pressed': u === `approved`,
                    onClick: () => h(`approved`),
                    children: W(`approvalAction`),
                  }),
                ],
              }),
              u &&
                (0, B.jsxs)(`div`, {
                  className: `space-y-3 border-t border-border pt-4`,
                  children: [
                    // Franja informativa: explica qué pasa con la propuesta al confirmar la acción elegida.
                    (0, B.jsx)(Alert, {
                      variant: u === `rejected` ? `warning` : `info`,
                      children: W(u === `rejected` ? `rejectHint` : u === `draft` ? `changesHint` : `approveHint`),
                    }),
                    (0, B.jsxs)(`label`, {
                      className: `block text-xs font-semibold`,
                      htmlFor: `pmo-decision-note`,
                      children: [
                        W(u === `rejected` ? `pmoRejectLabel` : u === `draft` ? `pmoAdjustLabel` : `pmoNotes`),
                        u === `approved` ? `` : ` *`,
                      ],
                    }),
                    (0, B.jsx)(PTextarea, {
                      ref: f,
                      id: `pmo-decision-note`,
                      rows: 3,
                      value: i,
                      'aria-required': u !== `approved`,
                      'aria-invalid': !!o,
                      'aria-describedby': o ? `pmo-decision-error` : void 0,
                      onChange: (e) => {
                        ;(a(e.target.value), s(``))
                      },
                      className: `w-full rounded-lg border bg-background p-3 text-sm ` + (o ? `border-destructive` : `border-border`),
                    }),
                    o &&
                      (0, B.jsx)(`p`, {
                        id: `pmo-decision-error`,
                        role: `alert`,
                        className: `rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm font-semibold text-destructive`,
                        children: o,
                      }),
                    u === `approved` &&
                      (0, B.jsxs)(B.Fragment, {
                        children: [
                          (0, B.jsx)(wl, {
                            proposal: e,
                            editable: !0,
                            update: (e) => {
                              r(Hs(e, `sent`, `historyEvidenceUpdated`, `pmo`))
                            },
                          }),
                          !e.evidence?.length &&
                            (0, B.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: W(`approvalMissing`) }),
                          l.length > 0 &&
                            (0, B.jsxs)(`button`, {
                              onClick: t,
                              className: `text-xs text-warning underline`,
                              children: [l.length, ` `, W(`draftPending`), ` · `, W(`pmoValidate`)],
                            }),
                        ],
                      }),
                    (0, B.jsxs)(`div`, {
                      className: `flex justify-end gap-2`,
                      children: [
                        (0, B.jsx)(V, {
                          variant: `ghost`,
                          onClick: () => {
                            ;(d(null), s(``))
                          },
                          children: W(`pmoCancelDecision`),
                        }),
                        (0, B.jsx)(V, {
                          disabled: u === `approved` && (!e.evidence?.length || l.length > 0),
                          onClick: () => p(u),
                          children: W(
                            u === `approved` ? `pmoConfirmApproval` : u === `rejected` ? `pmoConfirmReject` : `pmoConfirmAdjustments`,
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          })
        : (0, B.jsx)(V, { onClick: m, children: W(`pepAction`) }),
    ],
  })
}
function Hm({ proposal: e }) {
  let t = [...(e.history ?? [])].reverse().sort((e, t) => (Date.parse(t.date) || 0) - (Date.parse(e.date) || 0))
  return (0, B.jsx)(PmoSheet, {
    trigger: (0, B.jsxs)(V, { variant: `outline`, children: [(0, B.jsx)(po, { size: 16 }), W(`historyButton`)] }),
    title: W(`historyTitle`),
    subtitle: e.general.name || W(`untitledProposal`),
    children: [
      t.length
        ? (0, B.jsx)(`ol`, {
            className: `mt-8`,
            children: t.map((e, n) => {
              let r = Number.isFinite(Date.parse(e.date)),
                i = (e.actor || W(e.role === `pmo` ? `pmoRole` : `creatorRole`)).replace(/ · usuario simulado/g, ``)
              return (0, B.jsxs)(
                `li`,
                {
                  className: `relative flex gap-4 pb-8 last:pb-0`,
                  children: [
                    n < t.length - 1 &&
                      (0, B.jsx)(`span`, {
                        'aria-hidden': `true`,
                        className: z(`absolute bottom-2 left-5 top-12 w-0.5 rounded-full`, n === 0 ? `bg-primary` : `bg-border`),
                      }),
                    (0, B.jsx)(`span`, {
                      'aria-hidden': `true`,
                      className: z(
                        `relative flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold`,
                        n === 0 ? `bg-primary text-primary-foreground` : `bg-info-surface text-muted-foreground`,
                      ),
                      children: n === 0 ? (0, B.jsx)(vc, { size: 22 }) : t.length - n,
                    }),
                    (0, B.jsxs)(`div`, {
                      className: `min-w-0 flex-1 pt-1`,
                      children: [
                        n === 0 &&
                          (0, B.jsx)(`p`, {
                            className: `mb-1 text-[10px] font-semibold uppercase tracking-wide text-primary`,
                            children: W(`historyLatest`),
                          }),
                        (0, B.jsx)(`h3`, { className: `text-sm font-bold text-foreground`, children: W(e.action) || e.action }),
                        e.note && (0, B.jsx)(ClampText, { text: e.note, className: `mt-1 text-sm text-muted-foreground` }),
                        (0, B.jsx)(`p`, { className: `mt-2 text-xs text-muted-foreground`, children: i }),
                        (0, B.jsx)(`time`, {
                          dateTime: r ? e.date : void 0,
                          className: `mt-1 block text-xs text-muted-foreground`,
                          children: r
                            ? new Intl.DateTimeFormat(`es-CL`, {
                                dateStyle: `medium`,
                                timeStyle: `short`,
                                timeZone: `America/Santiago`,
                              }).format(new Date(e.date))
                            : W(`historyNoDate`),
                        }),
                      ],
                    }),
                  ],
                },
                e.id,
              )
            }),
          })
        : (0, B.jsx)(`p`, {
            className: `mt-8 rounded-xl border border-border bg-white p-5 text-sm text-muted-foreground`,
            children: W(`historyEmpty`),
          }),
    ],
  })
}
function Um({ dirty: e, onSave: t, onDiscard: n }) {
  let r = useBlocker(({ currentLocation: t, nextLocation: n }) => e && (t.pathname !== n.pathname || t.search !== n.search)),
    [i, a] = (0, k.useState)(!1)
  useBeforeUnload(
    (0, k.useCallback)(
      (t) => {
        e && (t.preventDefault(), (t.returnValue = ``))
      },
      [e],
    ),
  )
  function o() {
    ;(a(!1), r.state === `blocked` && r.reset())
  }
  function s(e) {
    r.state === `blocked` && (e && !t() ? a(!0) : (e || n(), a(!1), r.proceed()))
  }
  return (0, B.jsx)(Modal, {
    open: r.state === `blocked`,
    onClose: o,
    title: W(`unsavedProposalTitle`),
    width: 520,
    footer: (0, B.jsxs)(B.Fragment, {
      children: [
        (0, B.jsx)(Button, { variant: `outline`, onClick: o, children: W(`unsavedProposalStay`) }),
        (0, B.jsx)(Button, { className: `bg-[#B42318] hover:bg-[#961d14]`, onClick: () => s(!1), children: W(`unsavedProposalDiscard`) }),
        (0, B.jsx)(Button, { onClick: () => s(!0), children: W(`unsavedProposalSave`) }),
      ],
    }),
    children: (0, B.jsxs)(`div`, {
      className: `space-y-3`,
      children: [
        (0, B.jsx)(`p`, { className: `text-[13px] leading-relaxed text-cs-gris-oscuro`, children: W(`unsavedProposalDescription`) }),
        i && (0, B.jsx)(PmoStatus, { message: W(`unsavedProposalFailed`) }),
      ],
    }),
  })
}
// Análisis financiero con selector de país (fase 2, incluida en el diseño): recalcula los flujos con las partidas de ese país.
function Sl({ proposal: p0 }) {
  let [pc, spc] = (0, k.useState)(``),
    pcs = [...new Set([...p0.rows.investment, ...p0.rows.benefits, ...p0.rows.post].map((e) => e.country).filter(Boolean))].sort(),
    e = pc
      ? {
          ...p0,
          rows: {
            ...p0.rows,
            investment: p0.rows.investment.filter((e) => e.country === pc),
            benefits: p0.rows.benefits.filter((e) => e.country === pc),
            post: p0.rows.post.filter((e) => e.country === pc),
          },
        }
      : p0
  // Propuesta vigente (consolidada o filtrada por país) para los indicadores simulados.
  let e_full = e
  let t = [0, 1, 2, 3, 4, 5],
    n = t.map((t) => (t === 0 ? ks(e.rows.investment, [`amount`]) : 0)),
    r = t.map((t) =>
      ks(
        e.rows.benefits.filter((e) => e.classification !== `Protección de ingresos`),
        [`y` + t],
      ),
    ),
    i = t.map((t) =>
      e.rows.benefits
        .filter((e) => e.classification === `Protección de ingresos`)
        .reduce((e, n) => e + ((Number(n[`y` + t]) || 0) * (Number(n.probability) || 0)) / 100, 0),
    ),
    a = t.map((t) => ks(e.rows.post, [`y` + t])),
    o = t.map((e) => r[e] + i[e] - n[e] - a[e]),
    s = [
      [`investmentTotal`, n],
      [`financialIncome`, r],
      [`financialProtection`, i],
      [`financialOpex`, a],
      [`financialFlow`, o],
      [`financialCumulative`, t.map((e) => o.slice(0, e + 1).reduce((e, t) => e + t, 0))],
    ]
  return (0, B.jsxs)(H, {
    className: `p-5 md:p-7`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex flex-wrap items-start justify-between gap-4`,
        children: [
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsx)(`h2`, { className: `text-lg font-bold text-primary`, children: W(`financialAnalysis`) }),
              (0, B.jsx)(`p`, { className: `mt-2 text-sm text-muted-foreground`, children: W(`financialAnalysisHint`) }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: `min-w-52`,
            children: [
              (0, B.jsxs)(`label`, {
                htmlFor: `financial-country`,
                className: `mb-1 flex items-center gap-2 text-xs font-semibold`,
                children: [`País`, (0, B.jsx)(Io, { tone: `info`, children: `Fase 2` })],
              }),
              (0, B.jsxs)(PSelect, {
                id: `financial-country`,
                value: pc,
                onChange: (e) => spc(e.target.value),
                className: `w-full rounded-lg border border-border bg-white p-2.5 text-sm`,
                children: [
                  (0, B.jsx)(`option`, { value: ``, children: `Todos los países (consolidado)` }),
                  ...pcs.map((e) => (0, B.jsx)(`option`, { value: e, children: e }, e)),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, B.jsx)(Em, { proposal: e }),
      (0, B.jsx)(`div`, {
        className: `overflow-auto`,
        children: (0, B.jsxs)(`table`, {
          className: `w-full text-left text-xs`,
          children: [
            (0, B.jsx)(PThead, {
              children: (0, B.jsxs)(PTr, {
                children: [
                  (0, B.jsx)(PTh, { className: `p-3`, children: W(`detail`) }),
                  t.map((e) => (0, B.jsxs)(PTh, { className: `min-w-28 p-3`, children: [W(`projectYear`), ` `, e] }, e)),
                ],
              }),
            }),
            (0, B.jsx)(`tbody`, {
              children: s.map(([e, t]) =>
                (0, B.jsxs)(
                  PTr,
                  {
                    className: `border-t border-border`,
                    children: [
                      (0, B.jsx)(PTh, { className: `min-w-44 p-3`, children: W(e) }),
                      t.map((e, t) => (0, B.jsx)(PTd, { className: `p-3`, children: q(e) }, t)),
                    ],
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
      }),
      (0, B.jsx)(`p`, { className: `my-4 text-xs text-muted-foreground`, children: W(`financialProbability`) }),
      (0, B.jsxs)(Alert, {
        variant: `warning`,
        children: [
          (0, B.jsx)(`p`, { className: `text-xs`, children: W(`financialPendingRulesSim`) }),
          (0, B.jsx)(`dl`, {
            className: `mt-3 grid gap-3 sm:grid-cols-3`,
            children: [`VAN`, `TIR`, `Payback`, W(`financialRates`), W(`financialLifetime`)].map((e, n) =>
              (0, B.jsxs)(
                `div`,
                {
                  children: [
                    (0, B.jsx)(`dt`, { className: `text-xs font-semibold`, children: e }),
                    (0, B.jsx)(`dd`, {
                      className: z(`text-xs`, n < 3 && `font-bold`),
                      children: n < 3 ? `${evalFmt[[`van`, `tir`, `payback`][n]](evalSim(e_full))} · simulado` : W(`financialUnconfirmed`),
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
    ],
  })
}
function kl({ proposal: e }) {
  let t = As(e),
    n = js(e),
    r = [`investment`, `benefits`, `post`].map((t) => ls(e, t)),
    i = [...new Set(r.flatMap((e) => Object.keys(e)))].sort()
  return (0, B.jsxs)(H, {
    className: `committee-brief border-t-4 border-t-primary p-6 md:p-8`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `mb-6 flex flex-wrap justify-between gap-3`,
        children: [
          (0, B.jsx)(`div`, {
            children: (0, B.jsx)(`h2`, { className: `mt-2 text-lg font-bold text-primary`, children: W(`briefTitle`) }),
          }),
          (0, B.jsx)(V, { className: `print:hidden`, variant: `outline`, onClick: () => window.print(), children: W(`printBrief`) }),
        ],
      }),
      (0, B.jsx)(`h3`, { className: `text-2xl font-bold text-cs-azul-oscuro`, children: e.general.name || W(`untitledProposal`) }),
      (0, B.jsxs)(`p`, {
        className: `mt-2 text-xs`,
        children: [e.general.owner, ` · `, e.general.sponsor, ` · `, ns(e.general.countries).join(`, `)],
      }),
      (0, B.jsx)(`p`, { className: `my-3 text-xs font-semibold`, children: W(n.length ? `briefProvisional` : `briefReady`) }),
      (0, B.jsxs)(`div`, {
        className: `grid gap-5 md:grid-cols-2`,
        children: [
          (0, B.jsxs)(`section`, {
            className: `rounded-xl border border-border bg-info-surface p-4`,
            children: [
              (0, B.jsx)(`h4`, { className: `text-base font-bold text-primary`, children: W(`briefProblem`) }),
              (0, B.jsx)(`p`, { className: `mt-2 whitespace-pre-wrap text-sm`, children: e.general.summary || W(`noValue`) }),
            ],
          }),
          (0, B.jsxs)(`section`, {
            className: `rounded-xl border border-border bg-info-surface p-4`,
            children: [
              (0, B.jsx)(`h4`, { className: `text-base font-bold text-primary`, children: W(`briefSolution`) }),
              (0, B.jsx)(`p`, { className: `mt-2 whitespace-pre-wrap text-sm`, children: e.general.solution || W(`noValue`) }),
            ],
          }),
        ],
      }),
      (0, B.jsx)(`dl`, {
        className: `my-6 grid gap-4 sm:grid-cols-3`,
        children: [
          [`investmentTotal`, t.investment],
          [`benefitTotal`, t.benefits],
          [`postTotal`, t.post],
        ].map(([e, t]) =>
          (0, B.jsxs)(
            `div`,
            {
              className: `rounded-xl border border-border bg-info-surface p-4`,
              children: [
                (0, B.jsx)(`dt`, { className: `text-xs font-semibold text-muted-foreground`, children: W(e) }),
                (0, B.jsx)(`dd`, { className: `mt-2 text-2xl font-bold text-cs-azul-oscuro`, children: nu(Number(t)) }),
              ],
            },
            e,
          ),
        ),
      }),
      e.general.benefitMode === `nonFinancial` &&
        (0, B.jsxs)(Alert, {
          variant: `info`,
          className: `my-4`,
          children: [W(`nonFinancialBenefits`), `: `, e.general.benefitReason],
        }),
      (0, B.jsx)(`h4`, { className: `text-lg font-bold text-primary`, children: W(`calendarTotals`) }),
      (0, B.jsx)(`div`, {
        className: `my-3 overflow-x-auto`,
        children: (0, B.jsxs)(`table`, {
          className: `w-full text-left text-xs`,
          children: [
            (0, B.jsx)(PThead, {
              className: `bg-info-surface text-primary`,
              children: (0, B.jsxs)(PTr, {
                children: [
                  (0, B.jsx)(PTh, { className: `p-2`, children: W(`briefYear`) }),
                  (0, B.jsx)(PTh, { children: W(`investment`) }),
                  (0, B.jsx)(PTh, { children: W(`benefitTotal`) }),
                  (0, B.jsx)(PTh, { children: W(`postTotal`) }),
                ],
              }),
            }),
            (0, B.jsx)(`tbody`, {
              children: i.map((e) =>
                (0, B.jsxs)(
                  PTr,
                  {
                    className: `border-t border-border`,
                    children: [
                      (0, B.jsx)(PTd, { className: `p-2`, children: e }),
                      r.map((t, n) => (0, B.jsx)(PTd, { children: q(t[e] ?? 0) }, n)),
                    ],
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
      }),
      (0, B.jsx)(`h4`, { className: `mt-6 border-b border-border pb-2 text-lg font-bold text-primary`, children: W(`briefSchedule`) }),
      (0, B.jsx)(`div`, {
        className: `mt-3 space-y-3`,
        children: e.rows.deliverables.map((e) =>
          (0, B.jsxs)(
            `div`,
            {
              className: `rounded-lg border border-border p-3`,
              children: [
                (0, B.jsx)(`p`, { className: `text-sm font-semibold`, children: e.name }),
                (0, B.jsxs)(`p`, { className: `mt-1 text-xs`, children: [e.start, ` → `, e.end, ` · `, e.owner] }),
                (0, B.jsx)(`p`, { className: `mt-2 text-xs`, children: e.description }),
              ],
            },
            e.id,
          ),
        ),
      }),
      (0, B.jsx)(`h4`, { className: `mt-6 border-b border-border pb-2 text-lg font-bold text-primary`, children: W(`metricTitle`) }),
      e.rows.metrics.map((e) =>
        (0, B.jsxs)(
          `p`,
          {
            className: `mt-3 text-sm`,
            children: [e.name, `: `, e.baseline, ` → `, e.target, ` `, e.unit, ` · `, e.source, ` · `, e.validator],
          },
          e.id,
        ),
      ),
      (0, B.jsx)(`h4`, { className: `mt-6 border-b border-border pb-2 text-lg font-bold text-primary`, children: W(`riskTitle`) }),
      e.rows.risks.map((e) =>
        (0, B.jsxs)(`p`, { className: `mt-3 text-sm`, children: [e.name, ` · `, e.impact, ` · `, e.mitigation, ` · `, e.owner] }, e.id),
      ),
      e.general.attachments &&
        (0, B.jsxs)(`p`, { className: `mt-6 break-words text-xs`, children: [W(`attachmentsTitle`), `: `, e.general.attachments] }),
    ],
  })
}
var Km = [wc, Rc, Xc, ko, pmoIcon(`ceco`), To, io, Xc, xo]
// ---------- Revisar propuesta ----------
// Mismo orden que antes (cabecera de revisión → 8 secciones), con: checklist por sección y conclusión,
// validaciones de coherencia, datos clave por sección, montos y fechas en un solo formato, años del
// proyecto con su periodo calendario y vistas de lectura (sin campos deshabilitados).
var Rl_money = new Set([`amount`, `y0`, `y1`, `y2`, `y3`, `y4`, `y5`, `investment`, `benefit`]),
  Rl_mes = (e) => (e ? `${e.slice(5, 7)}/${e.slice(0, 4)}` : ``),
  Rl_n = (e) => new Intl.NumberFormat(`es-CL`, { maximumFractionDigits: 2 }).format(e)
function Rl_label(e, t) {
  if (!/^y[0-5]$/.test(t.key)) return Ml(t.label)
  let n = G(e, Number(t.key[1]))
  return n.length ? `${Ml(t.label)} · ${Rl_mes(n[0])} → ${Rl_mes(n.at(-1))}` : Ml(t.label)
}
function Rl_value(e, t, n) {
  let r = n[t.key]
  if (t.type === `metric`)
    return (
      e.rows.metrics
        .filter((e) => r?.split(`|`).includes(e.id))
        .map((e) => e.name)
        .join(` · `) || W(`noValue`)
    )
  if (r === void 0 || r === null || r === ``) return W(`noValue`)
  if (t.type === `number`) return Rl_money.has(t.key) ? q(Number(r) || 0) : Rl_n(Number(r) || 0)
  if (t.type === `date`) return Xm(r)
  return String(r).split(`|`).join(` · `)
}
function Rl_coherence(e) {
  let t = As(e),
    n = e.rows.deliverables.reduce((e, t) => e + (Number(t.investment) || 0), 0)
  return {
    totals: t,
    assigned: n,
    assignedPct: t.investment ? Math.round((n / t.investment) * 100) : 0,
    ratio: t.investment ? t.benefits / t.investment : 0,
  }
}
function Rl_status(e, t) {
  let n = Ds[t],
    r = js(e).filter((e) => e.section === t).length,
    i = n.repeat ? !e.rows[n.key].length : n.fields.every((t) => !e.general[t.key])
  return i ? { kind: `blank`, n: r, label: `Sin información` } : r ? { kind: `pending`, n: r, label: `Incompleta · ${r} pendiente${r === 1 ? `` : `s`}` } : { kind: `done`, n: 0, label: `Completa` }
}
// Ícono de estado: check verde (completa), alerta ámbar (incompleta) o círculo vacío (sin información).
function Rl_statusIcon({ status: e, onDark: t = !1 }) {
  return e.kind === `blank`
    ? (0, B.jsx)(`span`, {
        role: `img`,
        'aria-label': e.label,
        title: e.label,
        className: z(`inline-block size-3.5 shrink-0 rounded-full border-[1.5px]`, t ? `border-white/80` : `border-[#9AA3B5]`),
      })
    : (0, B.jsx)(`span`, {
        role: `img`,
        'aria-label': e.label,
        title: e.label,
        className: `inline-flex shrink-0`,
        children: (0, B.jsx)(Icon, {
          name: e.kind === `done` ? `circle_check` : `alert`,
          size: 14,
          color: t ? `#fff` : e.kind === `done` ? `var(--color-success)` : `var(--color-warning)`,
        }),
      })
}
// ---------- Revisar propuesta: jerarquía «indicadores visuales + tablas consolidadas» ----------
// Cada sección abre con su cifra principal y un gráfico mínimo (decidir) y, debajo, una tabla
// consolidada con todos los datos (auditar). En Información general, Dominios y Riesgos, donde
// predomina el texto, el detalle se agrupa con títulos.
const Rl_pal = [`var(--color-primary)`, `#8FA8E3`, `#0A1F7A`, `#C9D6F5`, `#5B7BD6`, `#3E5BA8`]
const Rl_k = (v) =>
  v >= 1e6 ? `US$${Rl_n(Math.round(v / 1e5) / 10)}M` : v >= 1e3 ? `US$${Rl_n(Math.round(v / 1e3))}k` : q(v)
const Rl_num = (v) => (v === void 0 || v === null || v === `` ? null : Number(v) || 0)
const Rl_dash = (v) => (v === void 0 || v === null || v === `` ? `—` : v)
const Rl_yearCal = (e, t) => G(e, t)[0]?.slice(0, 4)
const Rl_yearHead = (e, t) => {
  let n = Rl_yearCal(e, t)
  return (
    <span>
      Año {t}
      {n && <span className="block font-semibold text-muted-foreground/80 normal-case">{n}</span>}
    </span>
  )
}
function Rl_GroupTitle({ children }) {
  return <h4 className="mb-1.5 text-[10.5px] font-bold tracking-[0.06em] text-primary uppercase">{children}</h4>
}
function Rl_Table({ head, rows, total, minW = 560, caption, firstW, dense }) {
  let cell = (i) => z(dense && i > 0 ? `px-2 py-2.5 align-top` : `px-3 py-2.5 align-top`, head[i][1] && `text-right tabular-nums whitespace-nowrap`)
  return (
    <div className="pmo-scroll-x overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-xs" style={{ minWidth: minW }}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-[#F7F9FC]">
          <tr className="border-b border-border">
            {head.map(([l, n], i) => (
              <th
                key={i}
                scope="col"
                style={i === 0 && firstW ? { width: firstW } : void 0}
                className={z(`px-3 py-2 text-[10.5px] font-bold tracking-[0.05em] whitespace-nowrap text-muted-foreground uppercase`, n ? `text-right` : `text-left`)}
              >
                {l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([cells, key, sub]) => (
            <tr key={key} className={z(`border-b border-border last:border-b-0`, sub && `bg-[#FBFCFE]`)}>
              {cells.map((c, i) => (
                <td key={i} className={cell(i)}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {total && (
          <tfoot>
            <tr className="border-t border-border bg-info-surface font-bold text-primary">
              {total.map((c, i) => (
                <td key={i} className={cell(i)}>
                  {c}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  )
}
function Rl_Main({ title, sub }) {
  return (
    <>
      <span className="font-semibold text-foreground">{title}</span>
      {sub && <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">{sub}</span>}
    </>
  )
}
// Bloque superior de la sección: cifra principal a la izquierda y gráfico a la derecha.
function Rl_Hero({ value, caption, badge, children }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-xl bg-[#F7F9FC] p-4">
      <div className="min-w-[180px]">
        <p className="text-2xl font-bold tracking-tight text-cs-azul-oscuro tabular-nums">{value}</p>
        {caption && <p className="mt-0.5 text-xs text-muted-foreground">{caption}</p>}
        {badge && <div className="mt-2">{badge}</div>}
      </div>
      {children && <div className="min-w-[260px] flex-1">{children}</div>}
    </div>
  )
}
function Rl_Chip({ tone = `info`, children }) {
  let c = {
    info: `bg-info-surface text-primary`,
    ok: `bg-success-surface text-success`,
    warn: `bg-warning-surface text-warning`,
    danger: `bg-destructive-surface text-destructive`,
    neutral: `bg-white text-cs-gris-oscuro border border-border`,
  }[tone]
  return <span className={z(`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold`, c)}>{children}</span>
}
function Rl_Bars({ items, muted }) {
  let max = Math.max(0, ...items.map((e) => e.value)) || 1
  return (
    <div className="flex h-[92px] items-end gap-2" role="img" aria-label={items.map((e) => `${e.label}: ${q(e.value)}`).join(`, `)}>
      {items.map((e) => (
        <div key={e.label} className="flex min-w-0 flex-1 flex-col items-center justify-end">
          <span className="mb-1 text-[10px] font-semibold text-foreground tabular-nums">{Rl_k(e.value)}</span>
          <span
            className={z(`w-full max-w-12 rounded-t`, muted ? `bg-[#8FA0C8]` : `bg-primary`)}
            style={{ height: Math.max(2, Math.round((48 * e.value) / max)) }}
          />
          <span className="mt-1 text-[10px] text-muted-foreground">{e.label}</span>
        </div>
      ))}
    </div>
  )
}
function Rl_Split({ items }) {
  let t = items.reduce((e, t) => e + t.value, 0) || 1
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-[#EEF1F6]" role="img" aria-label={items.map((e) => `${e.label}: ${Math.round((100 * e.value) / t)}%`).join(`, `)}>
        {items.map((e, n) => (
          <span key={e.label} style={{ width: `${(100 * e.value) / t}%`, background: Rl_pal[n % Rl_pal.length] }} />
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {items.map((e, n) => (
          <li key={e.label} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: Rl_pal[n % Rl_pal.length] }} />
            {e.label}
            <b className="text-foreground tabular-nums">{q(e.value)}</b>({Math.round((100 * e.value) / t)}%)
          </li>
        ))}
      </ul>
    </div>
  )
}
function Rl_byCal(e, t) {
  return Object.entries(ls(e, t)).map(([e, t]) => ({ label: e, value: t }))
}
function Rl_Gauge({ m }) {
  let b = Rl_num(m.baseline),
    t = Rl_num(m.target),
    u = m.unit ? ` ${m.unit}` : ``,
    max = m.unit === `%` ? 100 : Math.max(b ?? 0, t ?? 0) * 1.15 || 1,
    p = (v) => `${Math.min(100, Math.max(0, (100 * v) / max))}%`
  return (
    <div className="rounded-lg border border-border bg-white p-3">
      <div className="flex flex-wrap justify-between gap-x-3">
        <b className="text-sm text-foreground">{m.name || W(`noValue`)}</b>
        {m.start && <span className="text-xs text-muted-foreground">desde {Xm(m.start)}</span>}
      </div>
      <div className="relative mt-3 h-2 rounded-full bg-[#EEF1F6]" role="img" aria-label={`Actual ${b ?? `—`}${u}, meta ${t ?? `—`}${u}`}>
        {b !== null && <span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: p(b) }} />}
        {t !== null && <span className="absolute -top-1 h-4 w-0.5 rounded bg-success" style={{ left: p(t) }} />}
      </div>
      <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-xs text-muted-foreground">
        <span>
          Actual <b className="text-primary tabular-nums">{b === null ? `—` : `${Rl_n(b)}${u}`}</b>
        </span>
        <span>
          Meta <b className="text-success tabular-nums">{t === null ? `—` : `${Rl_n(t)}${u}`}</b>
          {b !== null && t !== null && ` (${t - b > 0 ? `+` : ``}${Rl_n(t - b)}${u})`}
        </span>
      </div>
    </div>
  )
}
function Rl_Timeline({ e }) {
  let d = e.rows.deliverables.filter((e) => e.start && e.end),
    s = Math.min(...[e.general.start, ...d.map((e) => e.start)].filter(Boolean).map(Date.parse)),
    f = Math.max(...[e.general.end, ...d.map((e) => e.end)].filter(Boolean).map(Date.parse)),
    w = f - s || 1,
    iso = (v) => new Date(v).toISOString().slice(0, 10)
  if (!d.length || !isFinite(s) || !isFinite(f)) return null
  return (
    <div>
      <div className="flex justify-between text-[10px] text-muted-foreground tabular-nums">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <span key={t}>{Rl_mes(iso(s + w * t))}</span>
        ))}
      </div>
      <div className="mt-1 space-y-1.5 border-l border-border">
        {d.map((e, t) => {
          let n = ((Date.parse(e.start) - s) / w) * 100,
            r = Math.max(2, ((Date.parse(e.end) - Date.parse(e.start)) / w) * 100)
          return (
            <div key={e.id} className="relative h-6">
              <span
                className="absolute inset-y-0 flex items-center overflow-hidden rounded-md px-2 text-[10.5px] font-semibold whitespace-nowrap text-white"
                style={{ left: `${n}%`, width: `${r}%`, background: t % 2 ? `#0A1F7A` : `var(--color-primary)` }}
                title={`${e.name}: ${Xm(e.start)} → ${Xm(e.end)}`}
              >
                <span className="truncate">
                  {e.name}
                  {Rl_num(e.investment) !== null && ` · ${q(Number(e.investment))}`}
                </span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
// Ficha técnica: pares etiqueta–valor en dos columnas, compactos.
function Rl_Ficha({ items }) {
  return (
    <dl className="grid overflow-hidden rounded-lg border border-border sm:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 border-b border-border px-3 py-2 text-xs sm:odd:border-r">
          <dt className="shrink-0 text-muted-foreground">{k}</dt>
          <dd className="text-right font-semibold break-words text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
function Rl_months(e) {
  let t = Date.parse(e.general.start),
    n = Date.parse(e.general.end)
  return isFinite(t) && isFinite(n) && n > t ? Math.round(((n - t) / (30.44 * 864e5)) * 10) / 10 : null
}
function Rl_Body({ e, r }) {
  let g = e.general,
    rows = e.rows,
    c = Rl_coherence(e),
    yrs = [0, 1, 2, 3, 4, 5],
    sumY = (t, n) => t.reduce((e, t) => e + (Number(t[`y${n}`]) || 0), 0),
    rowTot = (e) => yrs.reduce((t, n) => t + (Number(e[`y${n}`]) || 0), 0),
    empty = Ds[r].repeat && !rows[Ds[r].key].length
  if (empty) return <PEmpty text={W(`emptyRows`)} />
  if (r === 0) {
    let mo = Rl_months(e)
    return (
      <>
        <Rl_Hero
          value={<span className="text-xl">{g.name || W(`noValue`)}</span>}
          caption={[...ns(g.countries), ...ns(g.units)].join(` · `) || void 0}
          badge={
            <div className="flex flex-wrap gap-1.5">
              {g.priority && <Rl_Chip tone={g.priority === `Alta` ? `danger` : g.priority === `Media` ? `warn` : `neutral`}>Prioridad {g.priority.toLowerCase()}</Rl_Chip>}
              {g.projectType && <Rl_Chip>{g.projectType}</Rl_Chip>}
              {g.category && <Rl_Chip tone="neutral">{g.category}</Rl_Chip>}
            </div>
          }
        >
          <p className="text-[10.5px] font-bold tracking-[0.05em] text-muted-foreground uppercase">Plazo{mo !== null && ` · ${Rl_n(mo)} meses`}</p>
          <div className="mt-1.5 flex h-6 items-center rounded-md bg-primary px-2.5 text-[11px] font-semibold text-white tabular-nums">
            {g.start ? Xm(g.start) : `—`} → {g.end ? Xm(g.end) : `—`}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-muted-foreground">Owner</p>
              <p className="font-semibold">{Rl_dash(g.owner)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Sponsor</p>
              <p className="font-semibold">{Rl_dash(g.sponsor)}</p>
            </div>
          </div>
        </Rl_Hero>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Rl_GroupTitle>Problema y oportunidad</Rl_GroupTitle>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-cs-gris-oscuro">{g.summary || W(`noValue`)}</p>
          </div>
          <div>
            <Rl_GroupTitle>Solución y alcance</Rl_GroupTitle>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-cs-gris-oscuro">{g.solution || W(`noValue`)}</p>
          </div>
        </div>
        <div>
          <Rl_GroupTitle>Gobierno y clasificación</Rl_GroupTitle>
          <Rl_Ficha
            items={[
              [`Líder de proyecto / Owner`, Rl_dash(g.owner)],
              [`Responsable`, Rl_dash(g.responsible)],
              [`Área responsable`, Rl_dash(g.area)],
              [`Gerente`, Rl_dash(g.manager)],
              [`Sponsor`, Rl_dash(g.sponsor)],
              [`Líder usuario`, Rl_dash(g.userLeader)],
              [`Focal PMO`, Rl_dash(g.pmo)],
              [`Focal Estrategia`, Rl_dash(g.strategy)],
              [`Categoría`, Rl_dash(g.category)],
              [`Tipo de proyecto`, Rl_dash(g.projectType)],
            ]}
          />
          {g.attachments && <p className="mt-2 text-xs break-words text-muted-foreground">{W(`attachmentsTitle`)}: {g.attachments}</p>}
        </div>
      </>
    )
  }
  if (r === 1)
    return (
      <>
        <div className="space-y-2 rounded-xl bg-[#F7F9FC] p-4">
          {rows.domains.map((e) => (
            <div key={e.id} className="flex flex-wrap items-center gap-2 text-sm">
              <Rl_Chip>{Rl_dash(e.domain)}</Rl_Chip>
              <span className="text-muted-foreground">→</span>
              <b className="text-foreground">{Rl_dash(e.capacity)}</b>
              <span className="text-muted-foreground">→</span>
              <Rl_Chip tone="ok">{Rl_dash(e.product)}</Rl_Chip>
            </div>
          ))}
        </div>
        <Rl_Table
          caption="Dominios y capacidades"
          minW={640}
          head={[[`Dominio`], [`Capacidad`], [`Producto`], [`Impacto esperado`]]}
          rows={rows.domains.map((e) => [[Rl_dash(e.domain), <Rl_Main title={Rl_dash(e.capacity)} sub={e.description} />, Rl_dash(e.product), Rl_dash(e.impact)], e.id])}
        />
      </>
    )
  if (r === 2) {
    let by = Object.entries(rows.investment.reduce((e, t) => ((e[t.concept || `Sin concepto`] = (e[t.concept || `Sin concepto`] ?? 0) + (Number(t.amount) || 0)), e), {})).map(
        ([e, t]) => ({ label: e, value: t }),
      ),
      cal = Rl_byCal(e, `investment`)
    return (
      <>
        <Rl_Hero
          value={q(c.totals.investment)}
          caption={`${rows.investment.length} ${rows.investment.length === 1 ? `partida` : `partidas`} · ${[...new Set(rows.investment.map((e) => e.country).filter(Boolean))].join(` · `) || `—`} · ${cal.map((e) => e.label).join(`, `) || `—`}`}
        >
          <Rl_Split items={by} />
          {cal.length > 1 && (
            <div className="mt-3">
              <Rl_Bars items={cal} />
            </div>
          )}
        </Rl_Hero>
        <Rl_Table
          caption="Partidas de inversión"
          head={[[`Concepto`], [`País · Unidad`], [`Monto USD`, !0]]}
          rows={rows.investment.map((e) => [[<Rl_Main title={Rl_dash(e.concept)} sub={e.description} />, [e.country, e.unit].filter(Boolean).join(` · `) || `—`, q(Number(e.amount) || 0)], e.id])}
          total={[`Total`, ``, q(c.totals.investment)]}
        />
      </>
    )
  }
  if (r === 3 || r === 4) {
    let key = r === 3 ? `benefits` : `post`,
      list = rows[key],
      tot = r === 3 ? c.totals.benefits : c.totals.post,
      nz = yrs.filter((e) => sumY(list, e) > 0)
    return (
      <>
        <Rl_Hero
          value={q(tot)}
          caption={
            r === 3
              ? `Años 0–5 · ${g.benefitMode ? W(g.benefitMode === `nonFinancial` ? `nonFinancialBenefits` : `financialBenefits`) : `sin tipo de evaluación`}`
              : `Años 0–5 · ${nz.length ? `promedio ${q(Math.round(tot / nz.length))} por año con gasto` : `sin gasto registrado`}`
          }
          badge={
            r === 3 && c.totals.investment ? (
              <Rl_Chip tone={c.ratio >= 1 ? `ok` : `warn`}>{Rl_n(Math.round(c.ratio * 10) / 10)}× la inversión</Rl_Chip>
            ) : void 0
          }
        >
          <Rl_Bars items={Rl_byCal(e, key)} muted={r === 4} />
        </Rl_Hero>
        <Rl_Table
          caption={r === 3 ? `Beneficios por año` : `OPEX por año`}
          minW={760}
          dense
          firstW="24%"
          head={[[`Registro`], ...yrs.map((t) => [Rl_yearHead(e, t), !0]), [`Total`, !0]]}
          rows={list.map((e) => [
            [
              <Rl_Main
                title={r === 3 ? [e.classification, e.kpi].filter(Boolean).join(` · `) || `—` : Rl_dash(e.concept)}
                sub={
                  (r === 3
                    ? [e.country, e.unit, e.source && `Fuente: ${e.source}`, Rl_num(e.probability) !== null && `Probabilidad ${e.probability}%`]
                    : [e.type, e.country, e.responsible, e.area]
                  )
                    .filter(Boolean)
                    .join(` · `) + (e.description ? ` — ${e.description}` : ``)
                }
              />,
              ...yrs.map((t) => q(Number(e[`y${t}`]) || 0)),
              <b>{q(rowTot(e))}</b>,
            ],
            e.id,
          ])}
          total={[`Total`, ...yrs.map((e) => q(sumY(list, e))), q(tot)]}
        />
        {r === 3 && g.benefitMode === `nonFinancial` && (
          <div>
            <Rl_GroupTitle>{W(`benefitReason`)}</Rl_GroupTitle>
            <p className="text-sm whitespace-pre-wrap text-cs-gris-oscuro">{g.benefitReason || W(`noValue`)}</p>
          </div>
        )}
      </>
    )
  }
  if (r === 5)
    return (
      <>
        <div className={z(`grid gap-3 rounded-xl bg-[#F7F9FC] p-4`, rows.metrics.length > 1 && `md:grid-cols-2`)}>
          {rows.metrics.map((e) => (
            <Rl_Gauge key={e.id} m={e} />
          ))}
        </div>
        <Rl_Table
          caption="Value Metrics"
          minW={760}
          head={[[`Métrica`], [`Unidad`], [`Actual`, !0], [`Meta`, !0], [`Fuente`], [`Validador`], [`Inicio`]]}
          rows={rows.metrics.map((e) => [
            [<Rl_Main title={Rl_dash(e.name)} sub={e.description} />, Rl_dash(e.unit), Rl_dash(e.baseline), Rl_dash(e.target), Rl_dash(e.source), Rl_dash(e.validator), e.start ? Xm(e.start) : `—`],
            e.id,
          ])}
        />
      </>
    )
  if (r === 6) {
    let tasks = rows.deliverables.reduce((t, n) => t + (e.tasks?.[n.id]?.length ?? 0), 0)
    return (
      <>
        <div className="rounded-xl bg-[#F7F9FC] p-4">
          <Rl_Timeline e={e} />
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Rl_Chip>
              {rows.deliverables.length} {rows.deliverables.length === 1 ? `entregable` : `entregables`} · {tasks} {tasks === 1 ? `tarea` : `tareas`}
            </Rl_Chip>
          </div>
        </div>
        <Rl_Table
          caption="Cronograma"
          minW={640}
          firstW="40%"
          head={[[`Entregable / tarea`], [`Responsable`], [`Inicio`], [`Fin`]]}
          rows={rows.deliverables.flatMap((t) => [
            [
              [<Rl_Main title={Rl_dash(t.name)} sub={t.description} />, ``, t.start ? Xm(t.start) : `—`, t.end ? Xm(t.end) : `—`],
              t.id,
            ],
            ...(e.tasks?.[t.id] ?? []).map((e, n) => [
              [
                <span className="block pl-4 text-cs-gris-oscuro">
                  ↳ <span className="font-semibold">{Rl_dash(e.name)}</span>
                  {e.description && <span className="mt-0.5 block pl-3.5 text-[11px] text-muted-foreground">{e.description}</span>}
                </span>,
                Rl_dash(e.owner),
                e.start ? Xm(e.start) : `—`,
                e.end ? Xm(e.end) : `—`,
              ],
              `${t.id}-t${e.id ?? n}`,
              !0,
            ]),
          ])}
        />
      </>
    )
  }
  // Partidas y value metrics (7): montos por entregable separados en inversión, beneficios y gasto post.
  if (r === 7) {
    let met = (t) =>
        e.rows.metrics
          .filter((e) => t.metric?.split(`|`).includes(e.id))
          .map((e) => e.name)
          .join(` · `),
      sum = (k) => rows.deliverables.reduce((e, t) => e + (Number(t[k]) || 0), 0)
    return (
      <>
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F7F9FC] p-4">
          <Rl_Chip tone={c.assignedPct === 100 ? `ok` : `warn`}>Inversión asignada {c.assignedPct}%</Rl_Chip>
          <Rl_Chip>Beneficios asignados {q(sum(`benefit`))}</Rl_Chip>
          <Rl_Chip>Gasto post asignado {q(sum(`post`))}</Rl_Chip>
        </div>
        <Rl_Table
          caption="Partidas y value metrics"
          minW={700}
          firstW="27%"
          head={[[`Entregable`], [`Value Metrics`], [`Inversión`, !0], [`Beneficios`, !0], [`Gasto post`, !0]]}
          rows={rows.deliverables.map((t) => [
            [
              <Rl_Main title={Rl_dash(t.name)} />,
              met(t) || `—`,
              q(Number(t.investment) || 0),
              q(Number(t.benefit) || 0),
              q(Number(t.post) || 0),
            ],
            t.id,
          ])}
          total={[`Total`, ``, `${q(c.assigned)} (${c.assignedPct}%)`, q(sum(`benefit`)), q(sum(`post`))]}
        />
      </>
    )
  }
  let lv = [`Alto`, `Medio`, `Bajo`]
  return (
    <>
      <div className="flex flex-wrap gap-3 rounded-xl bg-[#F7F9FC] p-4">
        {lv.map((t) => {
          let n = rows.risks.filter((e) => e.impact === t).length
          return (
            <div
              key={t}
              className={z(
                `min-w-[120px] flex-1 rounded-lg px-4 py-2.5`,
                !n ? `bg-white text-muted-foreground` : t === `Alto` ? `bg-destructive-surface text-destructive` : t === `Medio` ? `bg-warning-surface text-warning` : `bg-success-surface text-success`,
              )}
            >
              <p className="text-2xl font-bold tabular-nums">{n}</p>
              <p className="text-xs font-semibold">Impacto {t.toLowerCase()}</p>
            </div>
          )
        })}
      </div>
      <Rl_Table
        caption="Riesgos"
        minW={760}
        head={[[`Riesgo`], [`Categoría`], [`Impacto`], [`Plan de mitigación`], [`Vence`]]}
        rows={rows.risks.map((e) => [
          [
            <span className="font-semibold">{Rl_dash(e.name)}</span>,
            Rl_dash(e.category),
            e.impact ? <Rl_Chip tone={e.impact === `Alto` ? `danger` : e.impact === `Medio` ? `warn` : `ok`}>{e.impact}</Rl_Chip> : `—`,
            <span className="text-cs-gris-oscuro">{Rl_dash(e.mitigation)}</span>,
            e.due ? Xm(e.due) : `—`,
          ],
          e.id,
        ])}
      />
    </>
  )
}
// Revisar propuesta es solo informativa: resume lo completado y lo pendiente; las acciones llevan a la pestaña del formulario.
function Rl({ proposal: e, onSection: t, onSend: n }) {
  let r = js(e),
    i = e.status !== `draft`,
    c = Rl_coherence(e)
  return (0, B.jsxs)(`div`, {
    className: `space-y-5`,
    children: [
      // Cabecera de revisión compacta: estado de envío y acción en una fila; indicadores en una franja.
      (0, B.jsxs)(H, {
        className: `overflow-hidden border-t-4 border-t-primary`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-4 bg-info-surface px-5 py-4`,
            children: [
              (0, B.jsx)(`span`, {
                className: z(
                  `flex size-11 shrink-0 items-center justify-center rounded-full`,
                  i ? `bg-white text-primary` : r.length ? `bg-warning-surface text-warning` : `bg-success-surface text-success`,
                ),
                children: (0, B.jsx)(Icon, { name: i ? `info` : r.length ? `alert` : `circle_check`, size: 22, color: `currentColor` }),
              }),
              (0, B.jsxs)(`div`, {
                role: `status`,
                className: `min-w-[240px] flex-1`,
                children: [
                  (0, B.jsx)(`p`, { className: `text-[11px] font-semibold tracking-[0.06em] text-primary uppercase`, children: W(`briefTitle`) }),
                  (0, B.jsx)(`h2`, {
                    className: `text-lg font-bold text-cs-azul-oscuro`,
                    children: i ? W(`proposalReadOnly`) : r.length ? `Faltan ${r.length} ${r.length === 1 ? `dato` : `datos`} por completar` : `Propuesta lista para enviar`,
                  }),
                  (0, B.jsx)(`p`, {
                    className: `mt-0.5 text-sm text-muted-foreground`,
                    children: i
                      ? W(`sentNotice`)
                      : r.length
                        ? `Corrige los pendientes marcados para habilitar el envío.`
                        : `Todas las secciones están completas. Revisa el detalle y envíala a PMO.`,
                  }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: `flex shrink-0 flex-wrap items-center gap-2`,
                children: [
                  (0, B.jsx)(Rm, { proposal: e }),
                  !i &&
                    (0, B.jsx)(V, {
                      className: `shrink-0`,
                      disabled: r.length > 0,
                      onClick: n,
                      children: W(Ms_v2(e) ? `resendProposal` : `sendProposal`),
                    }),
                ],
              }),
            ],
          }),
          (0, B.jsx)(`dl`, {
            className: `flex flex-wrap border-t border-border bg-white`,
            children: [
              [
                `Inversión asignada a entregables`,
                `${c.assignedPct}%`,
                c.assignedPct === 100 ? `text-success` : `text-warning`,
                c.assignedPct === 100 ? `${q(c.assigned)} de ${q(c.totals.investment)}` : `Faltan ${q(c.totals.investment - c.assigned)} por asignar`,
              ],
              [
                `Beneficio / inversión`,
                c.totals.investment ? `${Rl_n(Math.round(c.ratio * 10) / 10)}×` : `—`,
                `text-primary`,
                c.totals.investment ? `US$${Rl_n(Math.round(c.ratio * 10) / 10)} de beneficio por cada US$1 invertido (años 0–5)` : `Sin inversión registrada`,
              ],
            ].map(([e, t, n, r]) =>
              (0, B.jsxs)(
                `div`,
                {
                  className: `min-w-[220px] flex-1 border-r border-border px-5 py-3 last:border-r-0`,
                  children: [
                    (0, B.jsx)(`dt`, { className: `text-[10.5px] font-bold tracking-[0.05em] text-muted-foreground uppercase`, children: e }),
                    (0, B.jsxs)(`dd`, {
                      className: `mt-0.5 flex flex-wrap items-baseline gap-x-2`,
                      children: [
                        (0, B.jsx)(`span`, { className: z(`text-base font-bold tabular-nums`, n), children: t }),
                        (0, B.jsx)(`span`, { className: `text-xs text-muted-foreground`, children: r }),
                      ],
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
          !!r.length &&
            (0, B.jsx)(`ul`, {
              className: `max-h-60 space-y-1.5 overflow-auto border-t border-border bg-white px-5 py-3`,
              children: r.map((e, n) =>
                (0, B.jsx)(
                  `li`,
                  {
                    children: (0, B.jsx)(`button`, {
                      onClick: () => {
                        ;(t(e.section), setTimeout(() => pmoReveal(e.section, e), 120))
                      },
                      className: `text-left text-xs text-destructive underline`,
                      children: [Ml(Ds[e.section].title), ` · `, Ml(e.message)],
                    }),
                  },
                  n,
                ),
              ),
            }),
        ],
      }),
      Ds.map((n, r) => {
        let a = Km[r],
          st = Rl_status(e, r)
        return (0, B.jsxs)(
          H,
          {
            id: `review-section-${r}`,
            tabIndex: -1,
            className: `scroll-mt-5 overflow-hidden outline-none`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-3 border-b border-border bg-info-surface px-5 py-4`,
                children: [
                  (0, B.jsxs)(`div`, {
                    className: `flex items-center gap-3`,
                    children: [
                      (0, B.jsx)(`span`, {
                        className: `rounded-xl bg-primary p-2.5 text-primary-foreground`,
                        children: (0, B.jsx)(a, { size: 20, 'aria-hidden': `true` }),
                      }),
                      // Título y estado en una sola línea, con el mismo ícono del menú lateral.
                      (0, B.jsxs)(`h3`, {
                        className: `flex flex-wrap items-center gap-x-2.5 gap-y-1 text-lg font-bold text-primary`,
                        children: [
                          (0, B.jsxs)(`span`, { children: [r + 1, `. `, Ml(n.title)] }),
                          (0, B.jsx)(Rl_statusIcon, { status: st }),
                          st.kind !== `done` &&
                            (0, B.jsx)(`span`, {
                              className: z(`text-xs font-semibold`, st.kind === `pending` ? `text-warning` : `text-muted-foreground`),
                              children: st.label,
                            }),
                        ],
                      }),
                    ],
                  }),
                  (0, B.jsx)(V, { variant: `ghost`, onClick: () => t(r), children: W(i ? `openProposal` : `editSection`) }),
                ],
              }),
              // Indicadores visuales arriba y tabla consolidada abajo.
              (0, B.jsx)(`div`, { className: `space-y-4 p-5 md:p-6`, children: (0, B.jsx)(Rl_Body, { e: e, r: r }) }),
            ],
          },
          n.key,
        )
      }),
    ],
  })
}
// Vistas del asistente fuera de las secciones (las secciones usan 0…Ds.length-1).
var STEP_REVIEW = 20,
  STEP_BRIEF = 21,
  STEP_FIN = 22
function pmoStep(e) {
  let t = Number(e) || 0
  // Enlaces antiguos: 8 = revisar, 9 = resumen, 10 = análisis financiero.
  return [STEP_REVIEW, STEP_BRIEF, STEP_FIN].includes(t) ? t : t === 8 ? STEP_REVIEW : t === 9 ? STEP_BRIEF : t === 10 ? STEP_FIN : Math.max(0, Math.min(Ds.length - 1, t))
}
function Bl() {
  let [e] = Ki(),
    t = (0, k.useRef)(null),
    [n, r] = (0, k.useState)(0)
  ;(0, k.useLayoutEffect)(() => {
    n && (t.current?.scrollIntoView({ block: `start`, behavior: `instant` }), t.current?.focus({ preventScroll: !0 }))
  }, [n])
  let { role: i, setRole: a, working: o, setWorking: s, save: c, items: l, storageError: u } = Bs(),
    [d, f] = (0, k.useState)(pmoStep(e.get(`step`))),
    [p, m] = (0, k.useState)(!1),
    [h, g] = (0, k.useState)(``),
    { id: _ } = Sr(),
    v = _ && o.id !== _ ? (l.find((e) => e.id === _) ?? o) : o,
    y = (0, k.useRef)({ ...Os(), id: v.id })
  y.current.id !== v.id && (y.current = { ...Os(), id: v.id })
  let b = l.find((e) => e.id === v.id),
    x = b ?? y.current,
    S = Vs(v) === `draft` && JSON.stringify(v) !== JSON.stringify(x),
    C = js(v),
    w = Vs(v) !== `draft` || i !== `creator`,
    T = w ? { ...v, status: `sent` } : v,
    E = Ws(l),
    D = Object.fromEntries([`planning`, `execution`, `implemented`].map((e) => [e, E.filter((t) => t.stage === e).length]))
  function O() {
    k_(STEP_REVIEW)
  }
  function k_(e) {
    ;(e === STEP_REVIEW && m(!0), f(e), g(``), r((e) => e + 1))
  }
  // Enviar pide confirmación con un resumen del caso y explica qué pasa después.
  function ee() {
    if (w || js(v).length) return
    let t = As(v)
    pmoAsk(
      `Se enviará «${v.general.name || W(`untitledProposal`)}» a revisión de PMO.\n\n` +
        `Inversión: ${q(t.investment)}\nBeneficios años 0–5: ${q(t.benefits)}\nOPEX años 0–5: ${q(t.post)}\n\n` +
        `Mientras esté en revisión no podrás editarla. Si PMO solicita ajustes, podrás corregirla y enviarla nuevamente.`,
      () => {
        c(Hs(v, `sent`, Ms_v2(v) ? `workflowHistoryResend` : `workflowHistorySend`, `creator`)) && (g(``), pmoToast(W(`sentProposal`)))
      },
      { title: W(Ms_v2(v) ? `resendProposal` : `sendProposal`), confirmLabel: W(Ms_v2(v) ? `resendProposal` : `sendProposal`) },
    )
  }
  return _ && !l.some((e) => e.id === _)
    ? (0, B.jsx)(Yr, { to: `/proyectos/planificacion`, replace: !0 })
    : (0, B.jsxs)(nl, {
        title: e.get(`from`) === `execution` ? `execution` : `planning`,
        counts: D,
        hideTabs: !0,
        hideDemo: !0,
        crumbLabel: _ ? `Ficha de ${v.general.name || _}` : void 0,
        heading: v.general.name || W(`newProposal`),
        // Bajada según el estado: solo lectura, revisión o edición por etapas.
        subtitle: w
          ? `Propuesta en modo consulta: no se puede editar en su estado actual.`
          : d === STEP_REVIEW
            ? `Verifica que la información esté completa y correcta antes de enviarla a PMO.`
            : W(`proposalIntro`),
        crumbs: [
          e.get(`from`) === `execution`
            ? { label: W(`execution`), to: `/proyectos/cartera-activa` }
            : { label: W(`planning`), to: `/proyectos/planificacion` },
        ],
        back: {
          label: W(e.get(`from`) === `execution` ? `executionOpen` : `backPlanning`),
          to: e.get(`from`) === `execution` ? `/proyectos/cartera-activa/` + v.id : `/proyectos/planificacion`,
        },
        children: [
          (0, B.jsx)(Um, { dirty: S, onSave: () => c(v), onDiscard: () => s(b ?? Os()) }),
          (0, B.jsxs)(`div`, {
            className: `space-y-5 pb-36 sm:pb-24`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex flex-wrap items-start justify-between gap-4`,
                children: [
                  (0, B.jsxs)(`div`, {
                    children: [
                      (0, B.jsx)(Io, {
                        tone: Ms_v2(v) ? `warning` : ({ draft: `neutral`, sent: `purple`, approved: `success`, rejected: `danger`, deleted: `danger` }[Vs(v)] ?? `info`),
                        children: W(
                          Vs(v) === `draft`
                            ? Ms_v2(v)
                              ? `reviewAdmin`
                              : `draftProposal`
                            : Vs(v) === `sent`
                              ? `workflowSent`
                              : Vs(v) === `approved`
                                ? `workflowApproved`
                                : Vs(v) === `rejected`
                                  ? `rejectedAdmin`
                                  : Vs(v) === `deleted`
                                    ? `deletedAdmin`
                                    : `workflowActive`,
                        ),
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`div`, {
                    className: `ml-auto flex flex-wrap items-center gap-3`,
                    children: [
                      (0, B.jsx)(Rm, { proposal: v }),
                      // Compartir (iteración 2): solo el owner de la propuesta o PMO pueden abrir la visualización a otras personas.
                      (i === `pmo` || !v.general.owner || v.general.owner === xs_v2) && (0, B.jsx)(Pm, { proposal: v }),
                      (0, B.jsx)(Hm, { proposal: v }),
                      (0, B.jsxs)(`label`, {
                        className: `flex shrink-0 items-center gap-2 text-xs text-muted-foreground`,
                        children: [
                          W(`roleSimulation`),
                          (0, B.jsxs)(PSelect, {
                            'aria-label': W(`roleSimulation`),
                            value: i,
                            onChange: (e) => a(e.target.value),
                            className: `rounded-lg border border-border bg-white p-2 text-foreground`,
                            children: [
                              (0, B.jsx)(`option`, { value: `creator`, children: W(`creatorRole`) }),
                              (0, B.jsx)(`option`, { value: `pmo`, children: W(`pmoRole`) }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              u && (0, B.jsx)(`p`, { role: `alert`, className: `text-xs text-destructive`, children: W(`storageFailed`) }),
              i === `pmo` && Vs(v) === `draft` && (0, B.jsx)(Alert, { variant: `info`, children: W(`readOnlyRole`) }),
              (0, B.jsx)(zm, { proposal: v }),
              (0, B.jsx)(Vm, { proposal: v, onReview: O }, v.id),
              (0, B.jsx)(`div`, { className: `hidden lg:block`, children: (0, B.jsx)(Nm, { proposal: v }) }),
              (0, B.jsxs)(PDetails, {
                className: `rounded-xl border border-border bg-white p-4 lg:hidden`,
                children: [
                  (0, B.jsx)(PSummary, { className: `cursor-pointer text-sm font-semibold text-primary`, children: W(`financialView`) }),
                  (0, B.jsx)(`div`, { className: `mt-3`, children: (0, B.jsx)(Nm, { proposal: v }) }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: `grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]`,
                children: [
                  (0, B.jsxs)(`nav`, {
                    'aria-label': W(`proposalGuide`),
                    className: `space-y-1 lg:sticky lg:top-5`,
                    children: [
                      (0, B.jsx)(`label`, {
                        className: `block text-xs font-semibold lg:hidden`,
                        htmlFor: `proposal-step`,
                        children: W(`proposalGuide`),
                      }),
                      (0, B.jsxs)(PSelect, {
                        id: `proposal-step`,
                        value: d,
                        onChange: (e) => k_(Number(e.target.value)),
                        className: `mb-3 w-full rounded-lg border border-border bg-white p-3 text-sm lg:hidden`,
                        children: [
                          Ds.map((e, t) => (0, B.jsxs)(`option`, { value: t, children: [t + 1, `. `, Ml(e.title)] }, e.key)),
                          (0, B.jsx)(`option`, { value: STEP_REVIEW, children: W(`reviewProposal`) }),
                          (0, B.jsx)(`option`, { value: STEP_FIN, children: W(`financialAnalysis`) }),
                        ],
                      }),
                      (0, B.jsxs)(`div`, {
                        className: `hidden space-y-1 lg:block`,
                        children: [
                          Ds.map((e, t) =>
                            (0, B.jsxs)(
                              `button`,
                              {
                                onClick: () => k_(t),
                                'aria-current': d === t ? `step` : void 0,
                                className: z(
                                  `flex w-full gap-3 rounded-xl px-4 py-3 text-left text-xs`,
                                  d === t ? `bg-primary text-primary-foreground` : `bg-white hover:bg-background`,
                                ),
                                children: [
                                  (0, B.jsxs)(`span`, { children: [t + 1, `.`] }),
                                  (0, B.jsx)(`span`, {
                                    className: `min-w-0 flex-1`,
                                    children: (0, B.jsx)(`span`, { className: `block font-semibold`, children: Ml(e.title) }),
                                  }),
                                  (0, B.jsx)(`span`, {
                                    className: `flex items-center pt-px`,
                                    children: (0, B.jsx)(Rl_statusIcon, { status: Rl_status(v, t), onDark: d === t }),
                                  }),
                                ],
                              },
                              e.key,
                            ),
                          ),
                          // Revisar propuesta se ve como paso activo cuando se está en la revisión.
                          (0, B.jsx)(V, {
                            className: `mt-3 w-full`,
                            variant: d === STEP_REVIEW ? void 0 : `outline`,
                            'aria-current': d === STEP_REVIEW ? `step` : void 0,
                            onClick: O,
                            children: W(`reviewProposal`),
                          }),
                          (0, B.jsx)(V, {
                            variant: `outline`,
                            className: `mt-2 w-full`,
                            onClick: () => k_(STEP_FIN),
                            children: W(`financialAnalysis`),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`div`, {
                    ref: t,
                    tabIndex: -1,
                    className: `min-w-0 scroll-mt-5 outline-none`,
                    children: [
                      d < STEP_REVIEW
                        ? (0, B.jsx)(
                            Ll,
                            {
                              proposal: T,
                              index: d,
                              update: (e) => {
                                ;(w || s(e), g(``))
                              },
                              showErrors: p,
                              onGeneral: () => k_(0),
                            },
                            d,
                          )
                        : d === STEP_FIN
                          ? (0, B.jsx)(Sl, { proposal: v })
                          : d === STEP_BRIEF
                            ? (0, B.jsx)(kl, { proposal: v })
                            : (0, B.jsx)(Rl, { proposal: T, onSection: k_, onSend: ee }),
                      (d < STEP_REVIEW || !w) &&
                        (0, B.jsxs)(`div`, {
                          'data-proposal-actions': !0,
                          className: `fixed inset-x-0 bottom-0 z-30 flex flex-wrap items-center justify-between gap-2 border-t border-border bg-white px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-lg lg:left-60 lg:px-8 print:hidden`,
                          children: [
                            d < STEP_REVIEW &&
                              (0, B.jsx)(V, {
                                variant: `outline`,
                                disabled: d === 0,
                                onClick: () => k_(d - 1),
                                children: W(`previousSection`),
                              }),
                            (0, B.jsxs)(`div`, {
                              className: `ml-auto flex flex-wrap items-center justify-end gap-2`,
                              children: [
                                !w &&
                                  (0, B.jsx)(V, {
                                    variant: `outline`,
                                    onClick: () => {
                                      c(v) && (g(``), pmoToast(W(`storedLocally`)))
                                    },
                                    children: W(`saveDraft`),
                                  }),
                                d < STEP_REVIEW &&
                                  (0, B.jsx)(V, {
                                    onClick: () => (d === Ds.length - 1 ? O() : k_(d + 1)),
                                    children: W(d === Ds.length - 1 ? `reviewProposal` : `nextSection`),
                                  }),
                                d === STEP_REVIEW &&
                                  !w &&
                                  (0, B.jsx)(V, {
                                    disabled: C.length > 0,
                                    onClick: ee,
                                    children: W(Ms_v2(v) ? `resendProposal` : `sendProposal`),
                                  }),
                              ],
                            }),
                            h &&
                              (0, B.jsx)(`p`, {
                                role: `status`,
                                className: `w-full text-right text-xs font-semibold text-success`,
                                children: h,
                              }),
                          ],
                        }),
                      d >= STEP_REVIEW && w && h && (0, B.jsx)(PmoStatus, { className: `mt-3`, message: h }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
}
var Ym = [
    `planningProposal`,
    `planningState`,
    `planningCondition`,
    `planningClassification`,
    `planningManager`,
    `planningOwner`,
    `planningResponsible`,
    `planningCountry`,
    `planningUnit`,
    `planningStart`,
    `planningEnd`,
    `investment`,
    `planningPost`,
    `planningBenefits`,
    `planningVan`,
    `detail`,
  ],
  Xm = (e) => (e ? e.split(`-`).reverse().join(`/`) : `—`)
// Planificación de proyectos: pestañas de estado, selector Ver en tarjetas / tabla (como Ejercicio de Plan en
// Gestión de gastos), encabezados ordenables, columna Propuesta fija y barra de scroll horizontal visible.
var Zm_cols = {
  planningProposal: (e) => e.title ?? W(e.name),
  planningState: (e) => W(na(e)) ?? ``,
  planningCondition: (e) => W(Zm_condition(e)),
  planningClassification: (e) => e.general?.category ?? ``,
  planningManager: (e) => e.general?.manager ?? ``,
  planningOwner: (e) => e.general?.owner ?? ``,
  planningResponsible: (e) => e.general?.responsible ?? ``,
  planningCountry: (e) => e.general?.countries ?? ``,
  planningUnit: (e) => e.general?.units ?? ``,
  planningStart: (e) => e.general?.start ?? ``,
  planningEnd: (e) => e.general?.end ?? ``,
  investment: (e) => e.approved,
  planningPost: (e) => e.post,
  planningBenefits: (e) => e.benefits,
}
// Condición del proyecto: se modela aparte del estado del flujo. Rechazar da de baja; al reactivar vuelve a su estado previo.
function Zm_condition(e) {
  return e.admin === `rejectedAdmin` ? `conditionDropped` : e.admin === `deletedAdmin` ? `conditionDeleted` : `conditionActive`
}
function Zm_conditionChip({ project: e }) {
  let c = Zm_condition(e)
  return (0, B.jsx)(Io, { tone: c === `conditionActive` ? `success` : c === `conditionDropped` ? `warning` : `danger`, children: W(c) })
}
function Zm_card({ project: e, general: r, adjustments: o, onSelect: t, onAdjustments: i }) {
  let n = e.title ?? W(e.name)
  return (0, B.jsxs)(`div`, {
    className: `flex flex-col rounded-2xl border border-border bg-white p-4 transition-all hover:-translate-y-px hover:border-cs-azul hover:shadow-[0_8px_20px_rgba(6,20,148,0.08)]`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `mb-2.5 min-w-0`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `mb-1 flex items-center text-[11px] font-bold tracking-[0.04em] text-primary tabular-nums`,
            children: [e.id, r?.countries && (0, B.jsx)(`span`, { className: `mx-2.5 text-muted-foreground`, children: `•` }), r?.countries?.split(`|`).join(` · `)],
          }),
          (0, B.jsx)(`button`, {
            type: `button`,
            onClick: () => t(e),
            className: `line-clamp-2 text-left text-[13.5px] leading-snug font-bold tracking-tight text-foreground hover:text-primary hover:underline`,
            children: n,
          }),
          (0, B.jsx)(`div`, {
            className: `mt-0.5 text-[11.5px] text-muted-foreground`,
            children: [r?.category, r?.manager].filter(Boolean).join(` • `) || `—`,
          }),
        ],
      }),
      (0, B.jsx)(`div`, {
        className: `mb-3 flex flex-wrap gap-1.5 self-start`,
        children: [
          o ? (0, B.jsx)(Io, { tone: `warning`, children: W(`planningDraftAdjustments`) }) : (0, B.jsx)(Go, { project: e }),
          Zm_condition(e) !== `conditionActive` && (0, B.jsx)(Zm_conditionChip, { project: e }),
        ],
      }),
      (0, B.jsx)(`div`, {
        className: `flex flex-col gap-1.5 text-xs text-cs-gris-oscuro`,
        children: [
          [`investment`, e.approved, `text-foreground`],
          [`planningPost`, e.post, `text-cs-gris-oscuro`],
          [`planningBenefits`, e.benefits, `text-primary`],
        ].map(([k, v, c]) =>
          (0, B.jsxs)(
            `div`,
            {
              className: `flex items-baseline justify-between`,
              children: [
                (0, B.jsx)(`span`, { children: W(k) }),
                (0, B.jsx)(`b`, { title: q(v), className: `text-[12.5px] font-bold tabular-nums ${c}`, children: nu(v) }),
              ],
            },
            k,
          ),
        ),
      }),
      (0, B.jsx)(`div`, { className: `flex-1` }),
      (0, B.jsxs)(`div`, {
        className: `mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `text-[11.5px] text-muted-foreground`,
            children: [Xm(r?.start), (0, B.jsx)(`span`, { className: `mx-1.5 opacity-50`, children: `→` }), Xm(r?.end)],
          }),
          (0, B.jsxs)(V, {
            variant: `ghost`,
            className: J.action + ` whitespace-nowrap`,
            onClick: () => t(e),
            'aria-label': `${W(`tableViewDetail`)}: ${n}`,
            children: [W(`tableViewDetail`), (0, B.jsx)(uc, { size: 15 })],
          }),
        ],
      }),
    ],
  })
}
function Zm({ projects: e, onSelect: t, onClear: n, header: r, onAdjustments: i, tabs: tb }) {
  let { items: a } = Bs(),
    [vm, svm] = (0, k.useState)(`tabla`),
    info = (p) => a.find((t) => t.id === p.id),
    T = usePmoTable(
      e,
      Object.fromEntries(Object.entries(Zm_cols).map(([k, f]) => [k, (p) => f({ ...p, general: info(p)?.general })])),
    )
  return (0, B.jsxs)(H, {
    id: `portfolio`,
    className: `overflow-hidden`,
    children: [
      r ??
        (0, B.jsx)(Pl_v2, {
          title: W(`proposalsCount`),
          count: e.length,
          actions: (0, B.jsx)(ViewModeToggle, { value: vm, onChange: svm }),
        }),
      tb && (0, B.jsx)(`div`, { className: `px-5`, children: tb }),
      vm === `cards`
        ? e.length > 0 &&
          (0, B.jsx)(`div`, {
            className: `grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3`,
            children: T.rows.map((p) => {
              let g = info(p)
              return (0, B.jsx)(
                Zm_card,
                { project: p, general: g?.general, adjustments: g ? Ms_v2(g) : void 0, onSelect: t, onAdjustments: i },
                p.id,
              )
            }),
          })
        : (0, B.jsx)(`div`, {
            className: `pmo-scroll-x`,
            role: `region`,
            'aria-label': W(`planningTable`),
            tabIndex: 0,
            children: (0, B.jsxs)(`table`, {
              className: `w-full min-w-[2300px] border-separate border-spacing-0 text-left text-xs`,
              children: [
                (0, B.jsx)(`thead`, {
                  children: (0, B.jsx)(`tr`, {
                    children: Ym.map((c, x) =>
                      Zm_cols[c]
                        ? (0, B.jsx)(
                            SortTh,
                            {
                              label: W(c),
                              col: c,
                              sort: T.sort,
                              onSort: T.onSort,
                              // La columna Propuesta queda fija: fondo opaco y borde plano para que el resto pase por detrás.
                              className:
                                x === 0
                                  ? `sticky left-0 z-20 w-64 min-w-64 border-r`
                                  : ``,
                            },
                            c,
                          )
                        : (0, B.jsx)(PTh, { scope: `col`, children: W(c) }, c),
                    ),
                  }),
                }),
                (0, B.jsx)(`tbody`, {
                  children: T.rows.map((e) => {
                    let n = info(e),
                      r = n?.general,
                      o = n ? Ms_v2(n) : void 0,
                      s = [
                        r?.category,
                        r?.manager,
                        r?.owner,
                        r?.responsible,
                        r?.countries?.split(`|`).join(` · `),
                        r?.units?.split(`|`).join(` · `),
                        Xm(r?.start),
                        Xm(r?.end),
                      ]
                    return (0, B.jsxs)(
                      `tr`,
                      {
                        // Toda la fila abre el detalle; los botones internos detienen la propagación.
                        onClick: () => t(e),
                        className: `cursor-pointer align-middle transition-colors hover:bg-[#F5F8FE]` + (o ? ` bg-warning-surface/30` : ``),
                        children: [
                          (0, B.jsxs)(`td`, {
                            className: `sticky left-0 z-10 w-64 min-w-64 border-r border-b border-border bg-white px-5 py-4 align-middle`,
                            children: [
                              (0, B.jsx)(`button`, {
                                onClick: (v) => (v.stopPropagation(), t(e)),
                                className: `text-left text-[12.5px] font-semibold text-primary hover:underline`,
                                children: e.title ?? W(e.name),
                              }),
                              (0, B.jsx)(`p`, { className: J.secondary, children: e.id }),
                            ],
                          }),
                          // Estado: solo el badge; el detalle de los ajustes se consulta dentro de la propuesta.
                          (0, B.jsx)(PTd, {
                            className: `whitespace-nowrap`,
                            children: o
                              ? (0, B.jsx)(Io, { tone: `warning`, children: W(`planningDraftAdjustments`) })
                              : (0, B.jsx)(Go, { project: e }),
                          }),
                          (0, B.jsx)(PTd, { className: `whitespace-nowrap`, children: (0, B.jsx)(Zm_conditionChip, { project: e }) }),
                          s.map((e, t) =>
                            (0, B.jsx)(PTd, { className: (t >= 6 ? `whitespace-nowrap` : `min-w-36`), children: e || `—` }, t),
                          ),
                          [e.approved, e.post, e.benefits].map((e, t) =>
                            (0, B.jsx)(
                              PTd,
                              { title: q(e), className: `whitespace-nowrap text-right font-semibold tabular-nums`, children: nu(e) },
                              t,
                            ),
                          ),
                          (0, B.jsx)(PTd, {
                            className: z(`whitespace-nowrap text-right font-semibold tabular-nums`, n && evalSim(n)?.van < 0 && `text-destructive`),
                            children: n ? evalFmt.van(evalSim(n)) : `—`,
                          }),
                          (0, B.jsx)(PTd, {
                            children: (0, B.jsxs)(V, {
                              variant: `ghost`,
                              className: J.action + ` whitespace-nowrap`,
                              onClick: (v) => (v.stopPropagation(), t(e)),
                              'aria-label': `${W(`tableViewDetail`)}: ${e.title ?? W(e.name)}`,
                              children: [W(`tableViewDetail`), (0, B.jsx)(uc, { size: 15 })],
                            }),
                          }),
                        ],
                      },
                      e.id,
                    )
                  }),
                }),
              ],
            }),
          }),
      !e.length &&
        (0, B.jsxs)(`div`, {
          className: `p-10 text-center`,
          children: [
            (0, B.jsx)(`p`, { className: `mb-4 text-muted-foreground`, children: W(`noMatches`) }),
            (0, B.jsx)(V, { variant: `outline`, onClick: n, children: W(`clear`) }),
          ],
        }),
      (0, B.jsx)(`div`, {
        className: `px-5`,
        children: (0, B.jsx)(PmoPagination, {
          page: T.page,
          totalPages: T.totalPages,
          total: T.total,
          pageSize: T.pageSize,
          onPage: T.setPage,
          itemLabel: `propuestas`,
        }),
      }),
      (0, B.jsx)(`p`, { className: `border-t border-border px-5 py-3 text-[10px] text-muted-foreground`, children: W(`note`) }),
    ],
  })
}
var El = {
  rejected: `rejectedAdmin`,
  draft: `workflowDraft`,
  sent: `workflowSent`,
  approved: `workflowApproved`,
  active: `workflowActive`,
  deleted: `deletedAdmin`,
}
function Hl({ visibleIds: e, showWorking: t = !0, compact: n = !1 }) {
  let { items: r, start: i, setWorking: a, working: o, setRole: s } = Bs(),
    c = vr()
  function l() {
    let e = us_v2.find((e) => e.id === `PMO-0267`),
      t = { ...structuredClone(e), id: crypto.randomUUID(), status: `draft`, general: { ...e.general, name: W(`exampleName`) } }
    ;(s(`creator`), a(t), c(`/proyectos/planificacion/nueva`))
  }
  let u = r.filter((t) => (!t.id.startsWith(`PMO-`) || Vs(t) === `draft`) && (!e || e.includes(t.id))),
    d = js(o)
  return (0, B.jsxs)(H, {
    className: n ? `rounded-none border-0 border-t border-border p-4 shadow-none` : `p-5`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-3`,
        children: [
          !n && (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: W(`yourProposals`) }),
          (0, B.jsxs)(`div`, {
            className: `flex flex-wrap gap-2`,
            children: [
              (0, B.jsx)(V, { variant: `outline`, title: W(`exampleCopyHint`), onClick: l, children: W(`exampleCopy`) }),
              !n &&
                (0, B.jsx)(Button, {
                  asChild: !0,
                  children: (0, B.jsx)(Hi, {
                    to: `/proyectos/planificacion/nueva`,
                    onClick: () => {
                      ;(s(`creator`), i())
                    },
                    children: [(0, B.jsx)(Icon, { name: `plus`, size: 14, color: `currentColor` }), W(`newProposal`)],
                  }),
                }),
            ],
          }),
        ],
      }),
      t &&
        r.some((e) => e.id === o.id) &&
        o.status === `draft` &&
        Object.entries(o.general).some(([e, t]) => e !== `owner` && !!t) &&
        (0, B.jsxs)(Hi, {
          className: `mb-4 block rounded-lg border border-primary/30 bg-info-surface p-3 text-sm font-semibold text-primary`,
          to: `/proyectos/planificacion/nueva?step=` + (d[0]?.section ?? STEP_REVIEW),
          onClick: () => s(`creator`),
          children: [
            W(`resumeDraft`),
            `: `,
            o.general.name || W(`untitledProposal`),
            (0, B.jsx)(`span`, {
              className: `mt-1 block text-xs font-normal`,
              children: d.length ? `${d.length} ${W(`draftPending`)} · ${W(`continuePending`)}` : W(`draftReady`),
            }),
          ],
        }),
      (0, B.jsx)(`div`, {
        className: `grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3`,
        children: u.map((e) => {
          let t = js(e),
            n = Vs(e)
          return (0, B.jsxs)(
            Hi,
            {
              to: `/proyectos/planificacion/propuesta/` + e.id + `?step=` + (n === `draft` ? (t[0]?.section ?? STEP_REVIEW) : STEP_REVIEW),
              onClick: () => a(o.id === e.id ? o : e),
              className: `flex min-w-0 flex-col gap-2 rounded-xl border border-border p-3 hover:border-primary/40 hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`,
              children: [
                (0, B.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px]`,
                  children: [
                    (0, B.jsx)(`span`, { className: `text-muted-foreground`, children: W(El[n]) }),
                    n === `draft` &&
                      (0, B.jsx)(`span`, {
                        className: t.length ? `text-warning` : `text-success`,
                        children: t.length ? `${t.length} ${W(`draftPending`)}` : W(`draftReady`),
                      }),
                  ],
                }),
                (0, B.jsx)(`h3`, {
                  className: `break-words text-sm font-semibold leading-snug`,
                  children: e.general.name || W(`untitledProposal`),
                }),
                (e.general.owner || e.general.country) &&
                  (0, B.jsx)(`p`, {
                    className: `break-words text-xs text-muted-foreground`,
                    children: [e.general.owner, e.general.country].filter(Boolean).join(` · `),
                  }),
                (0, B.jsxs)(`div`, {
                  className: `mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 text-xs`,
                  children: [
                    (0, B.jsx)(`span`, { className: `font-medium tabular-nums`, children: q(As(e).investment) }),
                    (0, B.jsxs)(`span`, {
                      className: `text-primary`,
                      children: [W(n === `draft` && t.length ? `continuePending` : `openProposal`), ` →`],
                    }),
                  ],
                }),
              ],
            },
            e.id,
          )
        }),
      }),
    ],
  })
}
var Ul = { planning: wc, execution: Pc, implemented: Sc }
function Wl({ projects: e }) {
  let { t: n } = Uo(),
    g = vr(),
    h = { planning: `planningSub`, execution: `executionSub`, implemented: `implementedSub` }
  return (0, B.jsx)(`div`, {
    className: `grid gap-4 sm:grid-cols-3`,
    children: Yo.map((r, i) => {
      let a = Ul[r]
      return (0, B.jsx)(
        KpiCard,
        {
          label: `0${i + 1} · ${n(r)}`,
          value: String(e.filter((e) => e.stage === r).length),
          valueSize: `md`,
          icon: (0, B.jsx)(a, { size: 16, className: `text-primary` }),
          iconBg: `#EEF1FB`,
          delta: (0, B.jsx)(`span`, { className: `text-cs-gris-oscuro`, children: n(h[r]) }),
          onClick: () => g(Xo[r]),
        },
        r,
      )
    }),
  })
}
function Gl({
  showCountry: SC = !0,
  showAlerts: e = !0,
  country: t,
  query: n,
  reviewOnly: r,
  onCountry: i,
  onQuery: a,
  onReview: o,
  onClear: s,
  phase: P,
  phases: PS,
  onPhase: OP,
  count: N,
}) {
  let { t: c } = Uo(),
    [O, SO] = (0, k.useState)(!1),
    A = (n ? 1 : 0) + (t.length ? 1 : 0) + (r ? 1 : 0) + (P ? 1 : 0)
  if (!SC)
    return (0, B.jsx)(PmoInlineSearch, {
      value: n,
      onChange: a,
      label: c(`searchShort`),
      toggleLabel: e ? c(`onlyAlerts`) : void 0,
      toggled: r,
      onToggle: o,
      clearLabel: c(`reset`),
      onClear: n || r ? s : void 0,
    })
  return (0, B.jsxs)(`div`, {
    className: `space-y-3`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-3`,
        children: [
          (0, B.jsx)(PmoFilterToggle, { open: O, onToggle: () => SO((v) => !v), activeCount: A }),
          N !== void 0 && (0, B.jsx)(PmoResultCount, { count: N }),
        ],
      }),
      (0, B.jsxs)(PmoFiltersPanel, {
        open: O,
        activeCount: A,
        onClear: s,
        children: [
          (0, B.jsx)(PmoFilterField, {
            label: `Buscar`,
            children: (0, B.jsx)(`input`, {
              className: filterInputClass,
              value: n,
              onChange: (e) => a(e.target.value),
              'aria-label': c(`searchShort`),
              placeholder: c(`searchShort`),
            }),
          }),
          SC &&
            (0, B.jsx)(PmoFilterField, {
              label: c(`filterCountry`),
              children: (0, B.jsx)(MultiSelect, {
                placeholder: c(`all`),
                options: Jo.map((e) => c(e)),
                values: t.map((e) => c(e)),
                onChange: (v) => i(Jo.filter((e) => v.includes(c(e)))),
              }),
            }),
          PS &&
            (0, B.jsx)(PmoFilterField, {
              label: c(`phaseFilter`),
              children: (0, B.jsxs)(PSelect, {
                'aria-label': c(`phaseFilter`),
                value: P,
                onChange: (e) => OP(e.target.value),
                className: `w-full`,
                children: [
                  (0, B.jsx)(`option`, { value: ``, children: c(`allPhases`) }),
                  PS.map((e) => (0, B.jsx)(`option`, { value: e, children: c(e) }, e)),
                ],
              }),
            }),
          e && (0, B.jsx)(PmoSwitchField, { label: c(`onlyAlerts`), checked: r, onChange: () => o() }),
        ],
      }),
    ],
  })
}
function Kl({ stage: e, projects: t, onAttention: n, reviewOnly: r }) {
  let { t: i } = Uo(),
    a = t.reduce((e, t) => e + t.approved, 0),
    o = t.filter((e) => Zo(e)).length,
    s = { planning: `proposalsCount`, execution: `activeProjectsCount`, implemented: `implementedProjectsCount` },
    c = e === `execution` ? `executionAlertsHint` : e === `implemented` ? `implementedAlertsHint` : `generalAlertsHint`
  return (0, B.jsx)(Nl_v2, {
    note: e === `planning` ? void 0 : i(`filteredSummaryHint`),
    indicators: [
      { label: i(e ? s[e] : `portfolioTitle`), value: t.length, icon: Rc, hint: i(`selectionCountHint`) },
      { label: i(`investment`), value: `US$ ${formatCompact(a)}`, icon: Xc, hint: i(`investmentSelectionHint`) },
      e === `planning`
        ? {
            label: i(`sentProposalsCount`),
            value: t.filter((e) => e.admin === `submittedAdmin`).length,
            icon: Kc,
            hint: i(`sentProposalsHint`),
          }
        : {
            label: i(`alertsProjects`),
            value: o,
            icon: bc,
            hint: i(c),
            action: i(r ? `showingAlerts` : `viewAlerts`),
            onClick: n,
            selected: r,
            warning: o > 0,
          },
    ],
  })
}
function ql({ projects: e }) {
  let { t } = Uo(),
    n = e.filter((e) => e.stage !== `planning`),
    r = n.filter((e) => e.sap !== null),
    i = r.reduce((e, t) => e + (t.sap ?? 0), 0),
    a = r.reduce((e, t) => e + t.spent, 0),
    o = r.reduce((e, t) => e + t.committed, 0),
    s = i - a - o
  return (0, B.jsxs)(H, {
    className: `p-5 sm:p-6`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex items-center justify-between gap-2`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: t(`sapSummary`) }),
          (0, B.jsx)(Oc, { size: 17, className: `text-muted-foreground` }),
        ],
      }),
      (0, B.jsx)(`p`, { className: `mt-1 text-[11px] text-muted-foreground`, children: t(`sapSubtitle`) }),
      (0, B.jsxs)(`div`, {
        className: `mt-5 flex items-baseline gap-2`,
        children: [
          (0, B.jsx)(`strong`, {
            className: `text-[30px] font-bold tracking-tight text-cs-azul-oscuro`,
            children: r.length ? `US$ ${formatCompact(i)}` : `—`,
          }),
          (0, B.jsx)(`span`, { className: `text-[10px] text-muted-foreground`, children: t(`sapApproved`) }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        role: `img`,
        'aria-label': `${t(`real`)} ${formatCompact(a)} · ${t(`committed`)} ${formatCompact(o)} · ${t(`available`)} ${formatCompact(s)}`,
        className: `mt-4 flex h-3 overflow-hidden rounded-full bg-chart-track`,
        children: [
          (0, B.jsx)(`div`, { className: `bg-primary`, style: { width: `${i ? (a / i) * 100 : 0}%` } }),
          (0, B.jsx)(`div`, { className: `bg-primary/40`, style: { width: `${i ? (o / i) * 100 : 0}%` } }),
        ],
      }),
      (0, B.jsx)(`dl`, {
        className: `mt-4 grid grid-cols-3 gap-2`,
        children: [
          { label: `real`, value: a },
          { label: `committed`, value: o },
          { label: `available`, value: s },
        ].map(({ label: e, value: n }) =>
          (0, B.jsxs)(
            `div`,
            {
              children: [
                (0, B.jsx)(`dt`, { className: `text-[10px] text-muted-foreground`, children: t(e) }),
                (0, B.jsx)(`dd`, { className: `mt-1 text-sm font-semibold`, children: r.length ? formatCompact(n) : `—` }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, B.jsxs)(`div`, {
        className: `mt-5 flex items-start gap-2 border-t border-border pt-4 text-[10px] leading-relaxed text-muted-foreground`,
        children: [
          (0, B.jsx)(Ic, { size: 14, className: `mt-0.5 shrink-0` }),
          (0, B.jsxs)(`p`, {
            children: [
              t(`coverage`),
              `: `,
              (0, B.jsxs)(`strong`, { children: [r.length, `/`, n.length] }),
              ` `,
              t(`withSap`),
              `.`,
              (0, B.jsx)(`br`, {}),
              t(`financeNotice`),
            ],
          }),
        ],
      }),
    ],
  })
}
function Jl({ projects: e, onSelect: t }) {
  let { t: n } = Uo(),
    r = e.filter((e) => Zo(e))
  return (0, B.jsxs)(H, {
    className: `p-5 sm:p-6`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [
          (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: n(`attentionTitle`) }),
          (0, B.jsx)(`span`, { className: `ml-auto`, children: (0, B.jsx)(Io, { tone: `warning`, children: r.length }) }),
        ],
      }),
      (0, B.jsx)(`p`, { className: `mt-1 text-[11px] text-muted-foreground`, children: n(`attentionDescription`) }),
      (0, B.jsx)(`div`, {
        className: `mt-3 grid gap-x-5 sm:grid-cols-2`,
        children: r.map((e) =>
          (0, B.jsxs)(
            `button`,
            {
              onClick: () => t(e),
              className: `flex items-center gap-3 border-b border-border py-3 text-left hover:bg-surface-hover`,
              children: [
                (0, B.jsx)(bc, { size: 16, className: z(`shrink-0`, e.status === `delayed` ? `text-destructive` : `text-warning`) }),
                (0, B.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, B.jsx)(`p`, { className: `truncate text-xs font-semibold`, children: e.title ?? n(e.name) }),
                    (0, B.jsxs)(`p`, {
                      className: `mt-1 text-[10px] text-muted-foreground`,
                      children: [n(Zo(e)), e.stage === `execution` && e.sap !== null ? ` · ${e.progress}% / ${e.expected}%` : ``],
                    }),
                  ],
                }),
                (0, B.jsx)(uc, { size: 15, className: `shrink-0 text-primary` }),
              ],
            },
            e.id,
          ),
        ),
      }),
      !r.length && (0, B.jsx)(PEmpty, { icon: `circle_check`, title: n(`allClear`), text: `` }),
      (0, B.jsx)(`p`, { className: `mt-4 text-[10px] leading-relaxed text-muted-foreground`, children: n(`healthExplanation`) }),
    ],
  })
}
function Yl({ projects: e, onSelect: t, onClear: n, header: r, tabs: TB }) {
  let { t: i } = Uo(),
    T = usePmoTable(e, {
      project: (e) => e.title ?? i(e.name),
      stage: (e) => i(e.stage),
      progressTitle: (e) => (e.stage === `planning` ? -1 : e.progress),
      investment: (e) => e.approved,
      tracking: (e) => (Zo(e) ? i(Zo(e)) : ``),
    })
  return (0, B.jsxs)(H, {
    id: `portfolio`,
    className: `overflow-hidden`,
    children: [
      r ?? (0, B.jsx)(Pl_v2, { title: i(`portfolioTitle`), count: e.length }),
      TB && (0, B.jsx)(`div`, { className: `px-5`, children: TB }),
      (0, B.jsx)(`div`, {
        className: `overflow-x-auto`,
        role: `region`,
        'aria-label': i(`portfolioTitle`),
        tabIndex: 0,
        children: (0, B.jsxs)(`table`, {
          className: `w-full min-w-[1000px] text-left text-xs`,
          children: [
            (0, B.jsx)(PThead, {
              className: J.header,
              children: (0, B.jsx)(PTr, {
                children: [`project`, `stage`, `progressTitle`, `investment`, `tracking`, `detail`].map((e) =>
                  e === `detail`
                    ? (0, B.jsx)(PTh, { scope: `col`, children: i(e) }, e)
                    : (0, B.jsx)(SortTh, { label: i(e), col: e, sort: T.sort, onSort: T.onSort }, e),
                ),
              }),
            }),
            (0, B.jsx)(`tbody`, {
              className: J.body,
              children: T.rows.map((e) =>
                (0, B.jsxs)(
                  PTr,
                  {
                    className: J.row,
                    children: [
                      (0, B.jsxs)(PTd, {
                        className: `max-w-72 px-5 py-4`,
                        children: [
                          (0, B.jsx)(`button`, {
                            onClick: () => t(e),
                            className: `text-left font-semibold text-primary hover:underline`,
                            children: e.title ?? i(e.name),
                          }),
                          (0, B.jsxs)(`p`, { className: J.secondary, children: [e.id, ` · `, e.owner] }),
                          (0, B.jsxs)(`p`, { className: J.secondary, children: [e.countries.map((e) => i(e)).join(` · `), ` · `, e.unit] }),
                        ],
                      }),
                      (0, B.jsxs)(PTd, {
                        className: `px-5 py-4`,
                        children: [(0, B.jsx)(Go, { project: e }), (0, B.jsx)(`p`, { className: J.secondary, children: i(e.stage) })],
                      }),
                      (0, B.jsx)(PTd, {
                        className: `min-w-44 px-5 py-4`,
                        children:
                          e.stage === `planning`
                            ? (0, B.jsx)(`span`, { className: `text-muted-foreground`, children: `—` })
                            : (0, B.jsxs)(B.Fragment, {
                                children: [
                                  (0, B.jsxs)(`div`, {
                                    className: `flex justify-between gap-3 text-[10px]`,
                                    children: [
                                      (0, B.jsxs)(`strong`, {
                                        className: z(e.progress < e.expected - 10 ? `text-warning` : `text-primary`),
                                        children: [e.progress, `% `, i(`actualProgress`)],
                                      }),
                                      (0, B.jsxs)(`span`, {
                                        className: `text-muted-foreground`,
                                        children: [i(`expected`), ` `, e.expected, `%`],
                                      }),
                                    ],
                                  }),
                                  (0, B.jsx)(ProgressBar, {
                                    className: `mt-2`,
                                    value: e.progress,
                                    marker: e.expected,
                                    variant: e.progress < e.expected - 10 ? `warning` : `info`,
                                  }),
                                  (0, B.jsxs)(`p`, {
                                    className: `mt-2 text-[9px] text-muted-foreground`,
                                    children: [i(`implementation`), `: `, e.implementation, `%`],
                                  }),
                                ],
                              }),
                      }),
                      (0, B.jsxs)(PTd, {
                        className: `whitespace-nowrap px-5 py-4 font-medium`,
                        children: [
                          q(e.approved),
                          (0, B.jsx)(`p`, {
                            className: `mt-1.5 text-[9px] font-normal text-muted-foreground`,
                            children: e.stage === `planning` ? i(`plan`) : e.sap === null ? i(`noSap`) : i(`sapSummary`),
                          }),
                        ],
                      }),
                      (0, B.jsx)(PTd, {
                        className: `max-w-40 px-5 py-4`,
                        children: (0, B.jsx)(`span`, {
                          className: z(`text-[10px] leading-relaxed`, Zo(e) ? `text-warning` : `text-success`),
                          children: Zo(e) ? i(Zo(e)) : i(e.stage === `planning` ? e.admin : `healthy`),
                        }),
                      }),
                      (0, B.jsx)(PTd, {
                        className: `px-5 py-4`,
                        children: (0, B.jsxs)(V, {
                          variant: `ghost`,
                          onClick: () => t(e),
                          'aria-label': `${i(`detail`)}: ${e.title ?? i(e.name)}`,
                          className: J.action,
                          children: [i(`tableViewDetail`), (0, B.jsx)(uc, { size: 15 })],
                        }),
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      }),
      !e.length &&
        (0, B.jsx)(PEmpty, {
          className: `mx-5`,
          icon: `search`,
          title: `Sin resultados`,
          text: i(`noMatches`),
          children: (0, B.jsx)(V, { variant: `outline`, onClick: n, children: i(`clear`) }),
        }),
      (0, B.jsx)(PmoPagination, {
        page: T.page,
        totalPages: T.totalPages,
        total: T.total,
        pageSize: T.pageSize,
        onPage: T.setPage,
        itemLabel: `proyectos`,
      }),
      (0, B.jsx)(`p`, { className: `border-t border-border px-5 py-3 text-[10px] text-muted-foreground`, children: i(`note`) }),
    ],
  })
}
function sh({ project: e }) {
  let { items: t } = Bs(),
    n = t.find((t) => t.id === e.id),
    r = [...(n?.history ?? [])].reverse().filter((e) => e.action === `workflowHistoryChanges`),
    i = n ? Ms_v2(n) : void 0
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      !r.length && (0, B.jsx)(`p`, { className: `text-sm text-muted-foreground`, children: W(`noAdjustmentRequests`) }),
      r.map((e) =>
        (0, B.jsxs)(
          `section`,
          {
            className: `rounded-xl border border-border bg-white p-5`,
            children: [
              (0, B.jsx)(`h3`, {
                className: `text-sm font-bold text-primary`,
                children: W(i?.id === e.id ? `adjustmentsTitle` : `previousAdjustments`),
              }),
              (0, B.jsxs)(`p`, {
                className: `mt-2 text-xs text-muted-foreground`,
                children: [e.actor || `PMO`, ` · `, new Date(e.date).toLocaleString(`es-CL`, { timeZone: `America/Santiago` })],
              }),
              (0, B.jsx)(ClampText, { className: `mt-4 text-sm`, lines: 3, text: e.note || W(`adjustmentsMissing`) }),
            ],
          },
          e.id,
        ),
      ),
    ],
  })
}
var Hp = {
  rejectedAdmin: { explanation: `rejectedExplanation`, diagnosis: `rejectedDiagnosis`, next: `rejectedNext` },
  draft: { explanation: `draftExplanation`, diagnosis: `draftDiagnosis`, next: `draftNext` },
  reviewAdmin: { explanation: `reviewExplanation`, diagnosis: `reviewDiagnosis`, next: `reviewNext` },
  submittedAdmin: { explanation: `submittedExplanation`, diagnosis: `submittedDiagnosis`, next: `submittedNext` },
  approvedAdmin: { explanation: `approvedExplanation`, diagnosis: `approvedDiagnosis`, next: `approvedNext` },
  deletedAdmin: { explanation: `deletedExplanation`, diagnosis: `deletedDiagnosis`, next: `deletedNext` },
  activeAdmin: { explanation: `unknownPlanningExplanation`, diagnosis: `unknownPlanningExplanation`, next: `unknownPlanningNext` },
}
function Up(e) {
  return e.stage === `planning` ? Hp[e.admin] : null
}
function Wp({ project: e }) {
  let { t } = Uo(),
    n = Up(e)
  return (0, B.jsxs)(`div`, {
    className: `space-y-5`,
    children: [
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h3`, { className: `mb-4 text-sm font-bold text-primary`, children: t(`management`) }),
          (0, B.jsx)(`dl`, {
            className: `grid grid-cols-2 gap-4 text-xs`,
            children: [
              { label: `stage`, value: t(e.stage) },
              { label: `phase`, value: e.phase ? t(e.phase) : `—` },
              { label: `adminState`, value: t(e.admin) },
              { label: `businessUnit`, value: e.unit },
              { label: `leader`, value: e.owner },
              { label: `sponsor`, value: e.sponsor },
              { label: `scope`, value: e.countries.map((e) => t(e)).join(`, `) },
              { label: `focus`, value: t(e.focus) },
            ].map(({ label: e, value: n }) =>
              (0, B.jsxs)(
                `div`,
                {
                  children: [
                    (0, B.jsx)(`dt`, { className: `mb-1 text-[10px] text-muted-foreground`, children: t(e) }),
                    (0, B.jsx)(`dd`, { className: `font-medium`, children: n }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      e.stage === `planning`
        ? (0, B.jsxs)(H, {
            className: `p-5`,
            children: [
              (0, B.jsx)(Go, { project: e }),
              (0, B.jsx)(`p`, { className: `mt-3 text-xs leading-relaxed text-muted-foreground`, children: t(n.explanation) }),
            ],
          })
        : (0, B.jsxs)(H, {
            className: `p-5`,
            children: [
              (0, B.jsx)(`h3`, { className: `text-sm font-bold text-primary`, children: t(`progressTitle`) }),
              (0, B.jsx)(`div`, {
                className: `mt-4 grid grid-cols-3 gap-3`,
                children: [
                  { label: `expected`, value: e.expected },
                  { label: `actualProgress`, value: e.progress },
                  { label: `implementation`, value: e.implementation },
                ].map(({ label: n, value: r }) =>
                  (0, B.jsxs)(
                    `div`,
                    {
                      className: `rounded-xl bg-info-surface p-3`,
                      children: [
                        (0, B.jsx)(`p`, { className: `text-[10px] text-muted-foreground`, children: t(n) }),
                        (0, B.jsxs)(`p`, {
                          className: z(
                            `mt-1 text-xl font-bold`,
                            n === `actualProgress` && e.progress < e.expected - 10 ? `text-warning` : `text-primary`,
                          ),
                          children: [r, `%`],
                        }),
                      ],
                    },
                    n,
                  ),
                ),
              }),
              (0, B.jsx)(`p`, { className: `mt-3 text-[10px] leading-relaxed text-muted-foreground`, children: t(`progressExplanation`) }),
            ],
          }),
      (0, B.jsxs)(`div`, {
        children: [
          (0, B.jsx)(`h3`, { className: `text-sm font-bold text-primary`, children: t(`risk`) }),
          (0, B.jsx)(`p`, { className: `mt-2 text-xs leading-relaxed text-muted-foreground`, children: t(n?.diagnosis ?? e.diagnosis) }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `rounded-xl border border-border bg-info-surface p-4`,
        children: [
          (0, B.jsx)(`p`, { className: `text-xs font-semibold text-primary`, children: t(`next`) }),
          (0, B.jsx)(`p`, { className: `mt-2 text-xs leading-relaxed`, children: t(n?.next ?? e.next) }),
        ],
      }),
    ],
  })
}
function Gp({ project: e }) {
  let { t } = Uo()
  return (0, B.jsxs)(`div`, {
    className: `space-y-5`,
    children: [
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h3`, { className: `text-sm font-bold text-primary`, children: t(`investment`) }),
          (0, B.jsxs)(`dl`, {
            className: `mt-4 space-y-3 text-xs`,
            children: [
              [
                { label: `originalInvestment`, value: e.original },
                { label: `currentInvestment`, value: e.approved },
              ].map((e) =>
                (0, B.jsxs)(
                  `div`,
                  {
                    className: `flex justify-between gap-3`,
                    children: [
                      (0, B.jsx)(`dt`, { className: `text-muted-foreground`, children: t(e.label) }),
                      (0, B.jsx)(`dd`, { className: `font-semibold`, children: q(e.value) }),
                    ],
                  },
                  e.label,
                ),
              ),
              (0, B.jsxs)(`div`, {
                className: `flex justify-between border-t border-border pt-3`,
                children: [
                  (0, B.jsx)(`dt`, { children: t(`investmentChange`) }),
                  (0, B.jsx)(`dd`, {
                    className: `font-semibold`,
                    children: e.original > 0 ? `${Math.round((e.approved / e.original - 1) * 100)}%` : `—`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [
              (0, B.jsx)(Oc, { size: 17, className: `text-primary` }),
              (0, B.jsx)(`h3`, { className: `text-sm font-bold text-primary`, children: t(`sapSummary`) }),
            ],
          }),
          e.sap === null
            ? (0, B.jsxs)(Alert, {
                variant: `warning`,
                className: `mt-4`,
                children: [
                  (0, B.jsx)(`p`, {
                    className: `text-xs font-semibold text-warning`,
                    children: t(e.stage === `planning` ? `sapNotApplicable` : `noSap`),
                  }),
                  (0, B.jsx)(`p`, {
                    className: `mt-2 text-xs leading-relaxed text-muted-foreground`,
                    children: t(e.stage === `planning` ? `noExecution` : `noSapBody`),
                  }),
                ],
              })
            : (0, B.jsx)(`dl`, {
                className: `mt-4 grid grid-cols-2 gap-4`,
                children: [
                  { label: `sapApproved`, value: e.sap },
                  { label: `real`, value: e.spent },
                  { label: `committed`, value: e.committed },
                  { label: `available`, value: e.sap - e.spent - e.committed },
                ].map((e) =>
                  (0, B.jsxs)(
                    `div`,
                    {
                      className: `rounded-xl bg-background p-3`,
                      children: [
                        (0, B.jsx)(`dt`, { className: `text-[10px] text-muted-foreground`, children: t(e.label) }),
                        (0, B.jsx)(`dd`, { className: `mt-1 text-sm font-bold text-primary`, children: q(e.value) }),
                      ],
                    },
                    e.label,
                  ),
                ),
              }),
          (0, B.jsxs)(`p`, { className: `mt-4 text-[10px] text-muted-foreground`, children: [t(`sapDemo`), ` · `, t(`forecastDate`)] }),
        ],
      }),
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsxs)(`dl`, {
            className: `space-y-3 text-xs`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex justify-between gap-3`,
                children: [
                  (0, B.jsx)(`dt`, { children: t(`projectedBenefits`) }),
                  (0, B.jsx)(`dd`, { className: `font-semibold`, children: q(e.benefits) }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: `flex justify-between gap-3`,
                children: [
                  (0, B.jsx)(`dt`, { children: t(`postExpenses`) }),
                  (0, B.jsx)(`dd`, { className: `font-semibold`, children: q(e.post) }),
                ],
              }),
            ],
          }),
          (0, B.jsx)(`p`, { className: `mt-3 text-[10px] text-muted-foreground`, children: t(`horizon`) }),
        ],
      }),
      (0, B.jsxs)(`p`, {
        className: `flex items-start gap-2 text-[10px] leading-relaxed text-muted-foreground`,
        children: [(0, B.jsx)(Ic, { size: 15, className: `shrink-0` }), t(`sourceExplanation`)],
      }),
    ],
  })
}
function Kp({ project: e }) {
  let { t } = Uo(),
    { items: n } = Bs(),
    r = n.find((t) => t.id === e.id)
  return (0, B.jsxs)(`div`, {
    className: `space-y-5`,
    children: [
      (0, B.jsxs)(H, {
        className: `p-5`,
        children: [
          (0, B.jsx)(`h3`, { className: `text-sm font-bold text-primary`, children: t(`delivery`) }),
          (0, B.jsx)(`div`, {
            className: `mt-4 space-y-4`,
            children: r?.rows.deliverables.map((e) =>
              (0, B.jsxs)(
                `div`,
                {
                  className: `border-b border-border pb-3`,
                  children: [
                    (0, B.jsx)(`h4`, { className: `text-sm font-semibold`, children: e.name }),
                    (0, B.jsx)(`p`, { className: `mt-1 text-xs`, children: e.description }),
                    (0, B.jsxs)(`p`, {
                      className: `mt-2 text-xs text-muted-foreground`,
                      children: [e.start, ` → `, e.end, ` · `, e.owner],
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
        ],
      }),
      (0, B.jsx)(fl, { projectId: e.id, canReport: e.stage !== `planning` }),
    ],
  })
}
function qp({ project: e }) {
  let { t } = Uo(),
    { items: n } = Bs(),
    r = n.find((t) => t.id === e.id)?.rows.risks ?? []
  return (0, B.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      r.map((n) =>
        (0, B.jsxs)(
          H,
          {
            className: `p-5`,
            children: [
              (0, B.jsxs)(`div`, {
                className: `flex items-center justify-between gap-3`,
                children: [
                  (0, B.jsx)(`h3`, { className: `text-sm font-bold text-primary`, children: n.name }),
                  e.stage !== `planning` &&
                    n.status &&
                    (0, B.jsx)(Io, { tone: n.status === `Cerrado` ? `success` : `warning`, children: n.status }),
                ],
              }),
              (0, B.jsx)(`p`, {
                className: `mt-3 text-xs`,
                children: [n.category, e.stage === `planning` ? null : n.probability, n.impact].filter(Boolean).join(` · `),
              }),
              (0, B.jsx)(`h4`, { className: `mt-5 text-xs font-semibold text-primary`, children: t(`mitigation`) }),
              (0, B.jsx)(`p`, { className: `mt-2 text-xs leading-relaxed`, children: n.mitigation }),
              (0, B.jsxs)(`p`, {
                className: `mt-4 text-xs`,
                children: [
                  e.stage !== `planning` && n.owner && (0, B.jsxs)(B.Fragment, { children: [t(`leader`), `: `, n.owner, ` · `] }),
                  t(`riskDueDate`),
                  `: `,
                  n.due,
                ],
              }),
            ],
          },
          n.id,
        ),
      ),
      !r.length && (0, B.jsx)(PEmpty, { text: t(`emptyRows`) }),
    ],
  })
}
var Jp = [`detailSummary`, `detailFinance`, `detailDelivery`, `detailRisks`, `detailAdjustments`]
function Yp({ project: e, initialSection: t }) {
  let { t: n } = Uo(),
    [r, i] = (0, k.useState)(t)
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(PmoTabs, {
        className: `my-5`,
        label: n(`detailNav`),
        value: r,
        onChange: i,
        options: Jp.map((e) => ({ value: e, label: n(e) })),
      }),
      (0, B.jsx)(`div`, {
        children:
          r === `detailSummary`
            ? (0, B.jsx)(Wp, { project: e })
            : r === `detailFinance`
              ? (0, B.jsx)(Gp, { project: e })
              : r === `detailDelivery`
                ? (0, B.jsx)(Kp, { project: e })
                : r === `detailAdjustments`
                  ? (0, B.jsx)(sh, { project: e })
                  : (0, B.jsx)(qp, { project: e }),
      }),
    ],
  })
}
function Xp({ project: e, onClose: t, initialSection: sec = `detailSummary` }) {
  let { t: n } = Uo()
  return (0, B.jsx)(PmoDrawer, {
    open: !!e,
    onClose: t,
    eyebrow: e ? e.id + ` · ` + n(e.stage) : ``,
    title: e ? (e.title ?? n(e.name)) : ``,
    subtitle: e ? n(`leader`) + `: ` + e.owner + ` · ` + n(`demoCurrency`) : ``,
    // Botón para abrir la ficha completa al pie del drawer, a la derecha.
    footer:
      e &&
      (0, B.jsx)(Button, {
        asChild: !0,
        children: (0, B.jsx)(Hi, {
          to: e.stage === `execution` ? `/proyectos/cartera-activa/` + e.id : `/proyectos/planificacion/propuesta/` + e.id,
          children: n(e.stage === `execution` ? `executionOpen` : `fullProposal`),
        }),
      }),
    children: e && (0, B.jsx)(Yp, { project: e, initialSection: sec }, e.id + sec),
  })
}
function Zp(e) {
  let t =
      `﻿` +
      [
        [
          W(`project`),
          W(`leader`),
          W(`scope`),
          W(`stage`),
          W(`phase`),
          W(`adminState`),
          W(`investment`),
          W(`sapApproved`),
          W(`real`),
          W(`committed`),
          W(`available`),
          W(`expected`),
          W(`actualProgress`),
          W(`implementation`),
          W(`tracking`),
        ],
        ...e.map((e) => [
          e.title ?? W(e.name),
          e.owner,
          e.countries.map((e) => W(e)).join(`, `),
          W(e.stage),
          e.phase ? W(e.phase) : ``,
          W(e.admin),
          e.approved,
          e.sap ?? ``,
          e.sap === null ? `` : e.spent,
          e.sap === null ? `` : e.committed,
          e.sap === null ? `` : e.sap - e.spent - e.committed,
          e.stage === `planning` ? `` : e.expected,
          e.stage === `planning` ? `` : e.progress,
          e.stage === `planning` ? `` : e.implementation,
          Zo(e) ? W(Zo(e)) : W(`healthy`),
        ]),
      ].map((e) => e.map((e) => `"${String(e).replaceAll(`"`, `""`)}"`).join(`;`)).join(`\r
`),
    n = URL.createObjectURL(new Blob([t], { type: `text/csv;charset=utf-8` })),
    r = document.createElement(`a`)
  ;((r.href = n), (r.download = `portafolio-demo-2026.csv`), r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3))
}
function Qp({ stage: e }) {
  let { t } = Uo(),
    { items: n, start: r, setRole: i } = Bs(),
    a = Ws(n),
    [o, s] = (0, k.useState)([]),
    [c, l] = (0, k.useState)(``),
    [u, d] = (0, k.useState)(!1),
    [f, p] = (0, k.useState)(null),
    [m, h] = (0, k.useState)(!1),
    [g, _] = (0, k.useState)(``),
    [v, y] = (0, k.useState)(``),
    [b, x] = (0, k.useState)(`detailSummary`)
  function S(e) {
    ;(x(`detailSummary`), p(e))
  }
  let [C, w] = (0, k.useState)(Fs),
    T = a
      .filter(
        (t) =>
          !e ||
          zs_v2(
            n.find((e) => e.id === t.id),
            C,
            t,
          ),
      )
      .filter(
        (e) =>
          (!g || e.phase === g) &&
          (!o.length || o.some((t) => e.countries.includes(t))) &&
          `${e.title ?? t(e.name)} ${e.owner} ${e.id}`.toLocaleLowerCase().includes(c.toLocaleLowerCase()),
      ),
    E = T.filter((t) => (!e || t.stage === e) && (!v || na(t) === v)),
    D = E.filter((e) => !u || Zo(e)),
    O = Object.fromEntries(Yo.map((e) => [e, a.filter((t) => t.stage === e).length]))
  function k_() {
    ;(w(Fs()), s([]), l(``), d(!1), _(``), y(``))
  }
  return (0, B.jsxs)(nl, {
    title: e ?? `overview`,
    counts: O,
    hideTabs: e === `planning`,
    subtitle: t(e ? { planning: `planningSub`, execution: `executionSub`, implemented: `implementedSub` }[e] : `homeSub`),
    actions: (0, B.jsxs)(B.Fragment, {
      children: [
        (0, B.jsxs)(V, {
          variant: `outline`,
          onClick: () => {
            ;(Zp(D), pmoToast(t(`exported`)))
          },
          children: [(0, B.jsx)(Ac, { size: 15 }), t(`export`)],
        }),
        e === `planning` &&
          (0, B.jsx)(Button, {
            asChild: !0,
            children: (0, B.jsxs)(Hi, {
              to: `/proyectos/planificacion/nueva`,
              onClick: () => {
                ;(i(`creator`), r())
              },
              children: [(0, B.jsx)(Icon, { name: `plus`, size: 14, color: `currentColor` }), t(`newProposal`)],
            }),
          }),
      ],
    }),
    children: [
      (0, B.jsxs)(`div`, {
        className: `space-y-5`,
        children: [
          !e && (0, B.jsx)(`h2`, { className: `text-lg leading-snug font-bold text-primary`, children: t(`heading`) }),
          // Planificación no muestra la barra de contexto (ecosistema, ejercicio, corte y moneda).
          e !== `planning` &&
            (0, B.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground`,
              children: [
                (0, B.jsxs)(`span`, {
                  className: `text-[10.5px] font-bold tracking-[0.08em] uppercase`,
                  children: [t(`workspace`), ` / `, t(`year`)],
                }),
                (0, B.jsxs)(`span`, { className: `flex items-center gap-2`, children: [(0, B.jsx)(mc, { size: 14 }), t(`date`)] }),
                (0, B.jsx)(`span`, { children: t(`demoCurrency`) }),
              ],
            }),
          // Planificación: primero el resumen y bajo él una sola fila con Filtros (izquierda) y búsqueda;
          // las pestañas de estado viven en la tabla de propuestas.
          e === `planning` && (0, B.jsx)(Kl, { stage: e, projects: E, onAttention: () => d((e) => !e), reviewOnly: u }),
          e === `planning`
            ? (0, B.jsx)(`section`, {
                'aria-label': `${t(`filterProjectsOf`)} ${t(e)}`,
                children: (0, B.jsx)(Ml_v2, {
                  toggleFirst: !0,
                  leading: (0, B.jsx)(Gl, {
                    showCountry: !1,
                    showAlerts: !1,
                    country: o,
                    query: c,
                    reviewOnly: u,
                    onCountry: s,
                    onQuery: l,
                    onReview: () => d((e) => !e),
                    onClear: k_,
                  }),
                  stage: e,
                  projects: a.filter((t) => t.stage === e),
                  proposals: n.filter((t) => a.some((n) => n.id === t.id && n.stage === e)),
                  value: C,
                  onChange: w,
                }),
              })
            : (0, B.jsxs)(`section`, {
                'aria-label': e ? `${t(`filterProjectsOf`)} ${t(e)}` : t(`stateFilters`),
                className: e ? `space-y-4 rounded-xl border border-border bg-white p-5` : `space-y-5`,
                children: [
                  e
                    ? (0, B.jsx)(Ml_v2, {
                        leading: (0, B.jsx)($c, { tabStyle: !0, stage: e, projects: T, value: v, onChange: y }),
                        stage: e,
                        projects: a.filter((t) => t.stage === e),
                        proposals: n.filter((t) => a.some((n) => n.id === t.id && n.stage === e)),
                        value: C,
                        onChange: w,
                      })
                    : (0, B.jsx)(Wl, { projects: T }),
                  (0, B.jsx)(Gl, {
                    showCountry: !e,
                    showAlerts: !0,
                    country: o,
                    query: c,
                    reviewOnly: u,
                    onCountry: s,
                    onQuery: l,
                    onReview: () => d((e) => !e),
                    onClear: k_,
                    count: e ? void 0 : D.length,
                    phase: g,
                    onPhase: _,
                    phases: e
                      ? void 0
                      : [`development`, `rollout`, `closing`, `finished`].filter((t) => a.some((n) => (!e || n.stage === e) && n.phase === t)),
                  }),
                ],
              }),
          e !== `planning` && (0, B.jsx)(Kl, { stage: e, projects: E, onAttention: () => d((e) => !e), reviewOnly: u }),
          e !== `planning` &&
            (0, B.jsxs)(`div`, {
              className: `grid gap-5 xl:grid-cols-[1fr_1.45fr]`,
              children: [(0, B.jsx)(ql, { projects: E }), (0, B.jsx)(Jl, { projects: E, onSelect: S })],
            }),
          e === `planning`
            ? (0, B.jsx)(Zm, {
                onAdjustments: (e) => {
                  ;(x(`detailAdjustments`), p(e))
                },
                projects: D,
                onSelect: S,
                onClear: k_,
                tabs: (0, B.jsx)($c, { stage: e, projects: T, value: v, onChange: y }),
              })
            : (0, B.jsx)(Yl, { projects: D, onSelect: S, onClear: k_ }),
          e === `planning` &&
            (0, B.jsxs)(PDetails, {
              className: `rounded-xl border border-border bg-white`,
              children: [
                (0, B.jsx)(PSummary, {
                  className: `cursor-pointer px-4 py-3 text-xs font-semibold text-primary`,
                  children: t(`draftShortcuts`),
                }),
                (0, B.jsx)(Hl, {
                  compact: !0,
                  visibleIds: E.filter((e) => e.admin === `draft` || e.admin === `reviewAdmin`).map((e) => e.id),
                  showWorking: !v || v === `draft`,
                }),
              ],
            }),
        ],
      }),
      (0, B.jsx)(Xp, { initialSection: b, project: f, onClose: () => p(null) }),
    ],
  })
}

export const pmoRoutes = [
  {
    element: (0, B.jsx)(bl, {}),
    children: [
      { index: true, element: (0, B.jsx)(Qp, {}, `overview`) },
      { path: `planificacion`, element: (0, B.jsx)(Qp, { stage: `planning` }, `planning`) },
      { path: `planificacion/nueva`, element: (0, B.jsx)(Bl, {}) },
      { path: `planificacion/propuesta/:id`, element: (0, B.jsx)(Bl, {}) },
      { path: `cartera-activa`, element: (0, B.jsx)(il, {}) },
      { path: `cartera-activa/:id`, element: (0, B.jsx)(_l, {}) },
      { path: `implementados`, element: (0, B.jsx)(Qp, { stage: `implemented` }, `implemented`) },
      { path: `*`, element: (0, B.jsx)(Yr, { to: `/proyectos`, replace: !0 }) },
    ],
  },
]
