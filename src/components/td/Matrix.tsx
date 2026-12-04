'use client'
import { useState } from 'react'
import type { MatrixItem } from '@/lib/td-content'

// Matriz impacto × esforço (ilustrativa). Passe o mouse, toque ou use Tab para escolher um item.

type Props = {
  items: MatrixItem[]
  quadrants: string[]
  axes: string[]
  levels: string[]
  note: string
}

const X0 = 30
const X1 = 352
const Y0 = 8
const Y1 = 300
const MX = (X0 + X1) / 2
const MY = (Y0 + Y1) / 2
const px = (effort: number) => X0 + effort * (X1 - X0)
const py = (impact: number) => Y1 - impact * (Y1 - Y0)

const quadrant = (it: MatrixItem) => (it.impact >= 0.5 ? (it.effort < 0.5 ? 0 : 1) : it.effort < 0.5 ? 2 : 3)
const level = (v: number) => (v < 0.4 ? 0 : v < 0.65 ? 1 : 2)

export default function Matrix({ items, quadrants, axes, levels, note }: Props) {
  const [sel, setSel] = useState(Math.max(0, items.findIndex(i => i.main)))
  const cur = items[sel]

  return (
    <div>
      <svg viewBox="0 0 360 326" className="w-full h-auto" role="group" aria-label={`${axes[1]} × ${axes[0]}`}>
        {/* Quadrantes */}
        <rect x={X0} y={Y0} width={MX - X0} height={MY - Y0} fill="rgba(247,233,33,0.07)" />
        <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="none" stroke="#1e293b" />
        <path d={`M${MX},${Y0} V${Y1} M${X0},${MY} H${X1}`} stroke="#334155" strokeDasharray="4 5" />
        <g fontSize="10.5" fontFamily="var(--font-mono)" letterSpacing="1">
          <text x={X0 + 10} y={Y0 + 18} fill="#f7e921">{quadrants[0].toUpperCase()}</text>
          <text x={X1 - 10} y={Y0 + 18} fill="#64748b" textAnchor="end">{quadrants[1].toUpperCase()}</text>
          <text x={X0 + 10} y={Y1 - 10} fill="#64748b">{quadrants[2].toUpperCase()}</text>
          <text x={X1 - 10} y={Y1 - 10} fill="#64748b" textAnchor="end">{quadrants[3].toUpperCase()}</text>
        </g>

        {/* Eixos */}
        <text x={MX} y="320" fill="#94a3b8" fontSize="11" fontFamily="var(--font-mono)" textAnchor="middle">{axes[0]} →</text>
        <text x="14" y={MY} fill="#94a3b8" fontSize="11" fontFamily="var(--font-mono)" textAnchor="middle" transform={`rotate(-90 14 ${MY})`}>{axes[1]} →</text>

        {/* Oportunidades */}
        {items.map((it, i) => {
          const on = sel === i
          const x = px(it.effort)
          const y = py(it.impact)
          return (
            <g
              key={it.label}
              tabIndex={0}
              role="button"
              aria-label={it.label}
              aria-pressed={on}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => setSel(i)}
              style={{ cursor: 'pointer', outline: 'none' }}
            >
              <circle cx={x} cy={y} r="17" fill="transparent" />
              <circle cx={x} cy={y} r="13" fill="none" stroke="#f7e921" strokeOpacity={on ? 0.55 : 0} style={{ transition: 'stroke-opacity .2s' }} />
              <circle cx={x} cy={y} r="8.5" fill={on || it.main ? '#f7e921' : '#0d121b'} stroke={on || it.main ? '#f7e921' : '#94a3b8'} strokeWidth="1.25" style={{ transition: 'fill .2s, stroke .2s' }} />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={on || it.main ? '#080c14' : '#cbd5e1'} style={{ pointerEvents: 'none' }}>{i + 1}</text>
            </g>
          )
        })}
      </svg>

      {/* Item escolhido */}
      <div className="mt-3 rounded-lg border border-signal/40 bg-signal/[0.05] px-4 py-3" aria-live="polite">
        <p className="font-semibold">{cur.label}</p>
        <p className="font-mono text-[11px] text-white/55 mt-1">
          <span className="text-signal">{quadrants[quadrant(cur)]}</span> · {axes[1]} {levels[level(cur.impact)]} · {axes[0]} {levels[level(cur.effort)]}
        </p>
      </div>

      {/* Lista: mesma seleção, para toque */}
      <ul className="mt-3 grid sm:grid-cols-2 gap-1.5">
        {items.map((it, i) => (
          <li key={it.label}>
            <button
              type="button"
              onClick={() => setSel(i)}
              aria-pressed={sel === i}
              className={`w-full text-left flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${sel === i ? 'bg-white/10 text-white' : 'text-white/55 hover:text-white'}`}
            >
              <span className={`font-mono text-[10px] w-5 h-5 shrink-0 rounded-full flex items-center justify-center ${sel === i || it.main ? 'bg-signal text-black font-bold' : 'border border-white/25 text-white/60'}`}>{i + 1}</span>
              <span className="leading-snug">{it.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="font-mono text-[10px] text-white/30 mt-3">{note}</p>
    </div>
  )
}
