import { METHOD, type Verdict } from '@/lib/lab/method'

const VERDICT: Record<Verdict, { label: string; cls: string; icon: string }> = {
  ok: { label: 'Bateu', cls: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300', icon: '✓' },
  no: { label: 'Não bateu', cls: 'border-red-400/40 bg-red-400/10 text-red-300', icon: '✕' },
  wait: { label: 'Em aberto', cls: 'border-amber-400/40 bg-amber-400/10 text-amber-300', icon: '…' },
}

/** Faixa estudo → hipótese → dado → protocolo → resultado. `compact` para os cartões do índice. */
export default function MethodStrip({ id, compact = false }: { id: keyof typeof METHOD; compact?: boolean }) {
  const m = METHOD[id]
  return (
    <ol
      className={`grid gap-2 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-5'}`}
      aria-label="Método do ensaio"
    >
      {m.steps.map((s, i) => (
        <li key={s.k} className="relative rounded-lg border border-white/10 bg-panel px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-signal/80">
            {String(i + 1).padStart(2, '0')} · {s.k}
          </p>
          <p className={`mt-1 text-white/70 leading-snug ${compact ? 'text-xs' : 'text-sm'}`}>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-white/25 hover:text-signal">
                {s.v} ↗
              </a>
            ) : (
              s.v
            )}
          </p>
        </li>
      ))}
      <li className="flex flex-col gap-2">
        {m.results.map(r => {
          const v = VERDICT[r.verdict]
          return (
            <div key={r.v} className={`rounded-lg border px-3 py-2.5 ${v.cls}`}>
              <p className="font-mono text-[10px] uppercase tracking-widest">
                05 · Resultado · {v.icon} {v.label}
              </p>
              <p className={`mt-1 leading-snug ${compact ? 'text-xs' : 'text-sm'}`}>{r.v}</p>
            </div>
          )
        })}
      </li>
    </ol>
  )
}
