'use client'
import { useEffect, useState } from 'react'

// Mapa do processo (recriação): situação atual × futura, em duas raias.
// As bolinhas são documentos atravessando o processo: devagar no manual, rápido com IA.

type Props = {
  hud: string
  sim: string
  modes: string[]
  lanes: string[]
  start: string[]
  asis: string[][]
  tobe: string[][]
  end: string[]
  gain: string[]
  manual: string
  precision: string
  hint: string
  aria: string
}

type Mode = 'asis' | 'tobe'

const W = 420
const H = 500
const NW = 172
const NH = 52
const LX = 20
const RX = 228
const LC = LX + NW / 2
const RC = RX + NW / 2
const YS = 46
const YN = [142, 228, 314]
const YE = 418
const EX = W / 2 - NW / 2
const BOTTOM = YN[2] + NH

const PATH_ASIS = `M${RC},${YS + NH} C${RC},${YS + NH + 34} ${LC},${YN[0] - 34} ${LC},${YN[0]} L${LC},${BOTTOM} C${LC},${BOTTOM + 34} ${W / 2},${YE - 34} ${W / 2},${YE}`
const PATH_TOBE = `M${RC},${YS + NH} L${RC},${BOTTOM} C${RC},${BOTTOM + 34} ${W / 2},${YE - 34} ${W / 2},${YE}`

const ROSE = '#fb7185'
const SIGNAL = '#f7e921'
const GREEN = '#34d399'

function Node({ x, y, title, sub, stroke, subColor, opacity = 1, dashed = false }: {
  x: number
  y: number
  title: string
  sub: string
  stroke: string
  subColor: string
  opacity?: number
  dashed?: boolean
}) {
  return (
    <g opacity={opacity} style={{ transition: 'opacity .5s' }}>
      <rect x={x} y={y} width={NW} height={NH} rx="10" fill="#0d121b" stroke={stroke} strokeWidth="1.25" strokeDasharray={dashed ? '4 4' : undefined} style={{ transition: 'stroke .5s' }} />
      <text x={x + 14} y={y + 22} fill="#f8fafc" fontSize="14.5" fontWeight="600">{title}</text>
      <text x={x + 14} y={y + 40} fill={subColor} fontSize="11" fontFamily="var(--font-mono)" style={{ transition: 'fill .5s' }}>{sub}</text>
    </g>
  )
}

export default function ProcessTwin(p: Props) {
  const [mode, setMode] = useState<Mode>('asis')
  const [auto, setAuto] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true)
      setAuto(false)
      setMode('tobe')
    }
  }, [])

  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => setMode(m => (m === 'asis' ? 'tobe' : 'asis')), 5500)
    return () => window.clearInterval(id)
  }, [auto])

  const pick = (m: Mode) => {
    setAuto(false)
    setMode(m)
  }

  const on = mode === 'tobe'
  const n = on ? 5 : 3
  const dur = on ? 2.8 : 10

  return (
    <div id="mapa" className="w-full max-w-[470px] mx-auto lg:mr-0 scroll-mt-20">
      <div className="flex items-center justify-between font-mono text-[11px] text-white/55 mb-2 px-1">
        <span className="flex items-center gap-2">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
            <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
          </span>
          {p.hud}
        </span>
        <span className="text-[10px] uppercase tracking-widest text-white/35 border border-white/10 rounded px-1.5 py-0.5">{p.sim}</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={p.aria}>
        {/* Raias */}
        <rect x="8" y="8" width="196" height="396" rx="14" fill={on ? 'rgba(255,255,255,0.012)' : 'rgba(251,113,133,0.035)'} stroke={on ? 'rgba(255,255,255,0.07)' : 'rgba(251,113,133,0.35)'} style={{ transition: 'all .5s' }} />
        <rect x="216" y="8" width="196" height="396" rx="14" fill={on ? 'rgba(247,233,33,0.035)' : 'rgba(255,255,255,0.012)'} stroke={on ? 'rgba(247,233,33,0.4)' : 'rgba(255,255,255,0.07)'} style={{ transition: 'all .5s' }} />

        {/* Cabeçalho das raias */}
        <g fill="none" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round">
          <circle cx="27" cy="22" r="3.2" />
          <path d="M21,33 a6,6 0 0 1 12,0" />
          <rect x="229" y="19" width="12" height="12" rx="2.5" />
          <path d="M233,25 h4" />
        </g>
        <text x="42" y="31" fill="#94a3b8" fontSize="11" fontFamily="var(--font-mono)" letterSpacing="2">{p.lanes[0].toUpperCase()}</text>
        <text x="250" y="31" fill="#94a3b8" fontSize="11" fontFamily="var(--font-mono)" letterSpacing="2">{p.lanes[1].toUpperCase()}</text>

        {/* Caminhos */}
        <path id="td-asis" d={PATH_ASIS} fill="none" stroke={on ? '#1e293b' : '#64748b'} strokeWidth="1.5" strokeDasharray="5 5" opacity={on ? 0.5 : 1} style={{ transition: 'all .5s' }} />
        <path id="td-tobe" d={PATH_TOBE} fill="none" stroke={on ? SIGNAL : '#1e293b'} strokeWidth={on ? 1.75 : 1.25} opacity={on ? 0.9 : 0.6} style={{ transition: 'all .5s' }} />

        {/* Documentos em trânsito */}
        {!reduced && (
          <g key={mode}>
            {Array.from({ length: n }, (_, i) => (
              <circle key={i} r={on ? 3.5 : 4.5} fill={on ? GREEN : ROSE}>
                <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`-${((i * dur) / n).toFixed(2)}s`}>
                  <mpath href={on ? '#td-tobe' : '#td-asis'} />
                </animateMotion>
              </circle>
            ))}
          </g>
        )}

        {/* Entrada */}
        <Node x={RX} y={YS} title={p.start[0]} sub={p.start[1]} stroke="#475569" subColor="#64748b" />

        {/* Hoje: passos manuais */}
        {p.asis.map(([title, sub], i) => (
          <Node key={title} x={LX} y={YN[i]} title={title} sub={sub} stroke={on ? '#1e293b' : ROSE} subColor={ROSE} opacity={on ? 0 : 1} />
        ))}

        {/* Com IA: passos automáticos */}
        {p.tobe.map(([title, sub], i) => (
          <Node key={title} x={RX} y={YN[i]} title={title} sub={sub} stroke={on ? SIGNAL : '#334155'} subColor={on ? SIGNAL : '#64748b'} opacity={on ? 1 : 0.3} dashed={!on} />
        ))}

        {/* Ganho: aparece na raia da pessoa quando a IA assume */}
        <g opacity={on ? 1 : 0} style={{ transition: 'opacity .6s' }} aria-hidden={!on}>
          <text x={LC} y="246" textAnchor="middle" fill={SIGNAL} fontSize="46" fontWeight="700" fontFamily="var(--font-display)">{p.gain[0]}</text>
          <text x={LC} y="274" textAnchor="middle" fill="#cbd5e1" fontSize="13">{p.gain[1]}</text>
          <text x={LC} y="292" textAnchor="middle" fill="#cbd5e1" fontSize="13">{p.gain[2]}</text>
        </g>

        {/* Saída */}
        <Node x={EX} y={YE} title={p.end[0]} sub={p.end[1]} stroke={on ? GREEN : '#475569'} subColor="#64748b" />
        <g style={{ transition: 'opacity .5s' }}>
          <circle cx={W / 2 - 62} cy="487" r="3" fill={on ? GREEN : ROSE} />
          <text x={W / 2 - 52} y="491" fill={on ? GREEN : ROSE} fontSize="11.5" fontFamily="var(--font-mono)">{on ? p.precision : p.manual}</text>
        </g>
      </svg>

      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <div className="flex shrink-0 rounded-lg border border-white/10 p-0.5 font-mono text-xs" role="group" aria-label={p.hint}>
          {(['asis', 'tobe'] as Mode[]).map((m, i) => (
            <button
              key={m}
              type="button"
              onClick={() => pick(m)}
              aria-pressed={mode === m}
              className={`px-4 py-2 rounded-md whitespace-nowrap transition-colors ${mode === m ? (m === 'tobe' ? 'bg-signal text-black font-semibold' : 'bg-white/15 text-white font-semibold') : 'text-white/50 hover:text-white'}`}
            >
              {p.modes[i]}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-white/30 text-right leading-tight">{p.hint}</span>
      </div>
    </div>
  )
}
