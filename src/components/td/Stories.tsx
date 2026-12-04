'use client'
import { useState } from 'react'
import type { Story } from '@/lib/td-content'

// Backlog de exemplo: user stories com critérios de aceite (Dado / Quando / Então).

type Props = {
  items: Story[]
  kw: string[]
  criteriaTitle: string
  label: string
}

function Kw({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-400 mr-1.5">{children}</span>
}

export default function Stories({ items, kw, criteriaTitle, label }: Props) {
  const [open, setOpen] = useState(0)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">{label}</p>
        <p className="font-mono text-[11px] text-white/30 tabular-nums">{items.length} user stories</p>
      </div>
      <ul className="flex flex-col gap-2">
        {items.map((s, i) => {
          const on = open === i
          return (
            <li key={s.id} className={`rounded-xl border transition-colors ${on ? 'border-signal/50 bg-signal/[0.04]' : 'border-white/10 bg-ink hover:border-white/25'}`}>
              <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="w-full text-left p-4 flex gap-3 items-start">
                <span className={`font-mono text-[11px] pt-[3px] shrink-0 ${on ? 'text-signal' : 'text-white/40'}`}>{s.id}</span>
                <span className="text-sm sm:text-[15px] text-white/85 leading-relaxed flex-1">{s.story}</span>
                <span className={`font-mono text-lg leading-none text-white/40 transition-transform ${on ? 'rotate-45 text-signal' : ''}`} aria-hidden>+</span>
              </button>
              {on && (
                <div className="px-4 pb-4 sm:pl-[3.6rem]">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/35 mb-2">{criteriaTitle}</p>
                  <ul className="flex flex-col gap-1.5">
                    {s.criteria.map((c, j) => (
                      <li key={j} className="rounded-lg border border-white/8 bg-ink px-3 py-2.5 text-sm text-white/70 leading-relaxed">
                        <Kw>{kw[0]}</Kw>{c.given}
                        {c.when && <>, <Kw>{kw[1].toLowerCase()}</Kw>{c.when}</>}
                        , <Kw>{kw[2].toLowerCase()}</Kw>{c.then}.
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
