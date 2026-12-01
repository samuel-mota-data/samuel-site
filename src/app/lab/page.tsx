import type { Metadata } from 'next'
import MethodStrip from '@/components/lab/MethodStrip'

export const metadata: Metadata = {
  title: 'Ensaios · Lab · Samuel Mota',
  description:
    'Ensaios de manutenção preditiva com digital twins de refrigeração: do artigo publicado à hipótese, ao dado, ao protocolo e ao resultado, dizendo se bateu ou não.',
}

type Project = { href: string; title: string; text: string; tags: string[]; method?: 'split' | 'coldroom' }

const PREDICTIVE: Project[] = [
  {
    href: '/lab/split',
    title: 'Split 18.000 BTU',
    text: 'Falhas de condensador, filtro, capacitor e vazamento vistas só pela corrente.',
    tags: ['R410A', 'motor PSC', 'dataset UFPB', '3D'],
    method: 'split',
  },
  {
    href: '/lab/camara-fria',
    title: 'Câmara fria',
    text: 'Alarme do controlador × alerta preditivo, degelo por demanda e recarga na hora certa.',
    tags: ['R404A', 'degelo', 'alarmes', '3D'],
    method: 'coldroom',
  },
]

const INDUSTRY: Project[] = [
  {
    href: '/lab/linha-envase',
    title: 'Do CLP ao Grafana: linha de envase ao vivo',
    text: 'OPC-UA e Modbus crus, timestamp na borda, contador com rollover, microparadas, OEE por tempo, InfluxDB com buffer e Grafana ao vivo, em Docker.',
    tags: ['Node-RED', 'InfluxDB', 'Grafana Live', 'OEE'],
  },
]

const OTHER: Project[] = [
  {
    href: '/lab/kaggle/squares-in-squares',
    title: 'Squares in Squares',
    text: 'Empacotar n quadrados unitários no menor quadrado, n = 1 a 1000. Cada técnica testada vira log.',
    tags: ['otimização', 'geometria', 'Kaggle'],
  },
]

const STEPS = ['Artigo', 'Hipótese', 'Dado', 'Protocolo', 'Resultado']

function Card({ p }: { p: Project }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-panel p-6 flex flex-col">
      <a href={p.href} className="group">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-signal">ativo</span>
          <span className="font-mono text-xs text-white/50 group-hover:text-signal transition-colors">abrir →</span>
        </div>
        <h3 className="font-display text-2xl font-bold group-hover:text-signal transition-colors">{p.title}</h3>
        <p className="mt-2 text-sm text-white/60">{p.text}</p>
      </a>
      {p.method && (
        <div className="mt-5">
          <MethodStrip id={p.method} compact />
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.tags.map(t => (
          <span key={t} className="px-2 py-0.5 rounded border border-white/10 font-mono text-[11px] text-white/55">{t}</span>
        ))}
      </div>
    </article>
  )
}

export default function LabIndex() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <nav className="border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between">
          <a href="/" className="font-display font-bold tracking-tight text-lg">
            Samuel Mota<span className="text-signal">.</span>
          </a>
          <a href="/" className="font-mono text-xs text-white/50 hover:text-signal transition-colors">← início · /lab</a>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-20">
        <section>
          <p className="font-mono text-[11px] sm:text-xs text-signal uppercase tracking-[0.22em] mb-3">Ensaios · Manutenção preditiva</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] max-w-3xl">
            Do artigo ao ensaio repetível
          </h1>
          <p className="mt-4 text-white/60 max-w-2xl">
            Sem bancada física: cada ensaio é digital, com dados públicos ou simulação, e diz se bateu ou não com o publicado.
          </p>
          <ol className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs" aria-label="Método">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md border border-white/15 text-white/75">{s}</span>
                {i < STEPS.length - 1 && <span className="text-white/25" aria-hidden>→</span>}
              </li>
            ))}
          </ol>
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {PREDICTIVE.map(p => <Card key={p.href} p={p} />)}
          </div>
        </section>

        <section className="border-t border-white/5 pt-14">
          <p className="font-mono text-[11px] sm:text-xs text-signal uppercase tracking-[0.22em] mb-3">Indústria · Dados de produção</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Do CLP ao painel</h2>
          <p className="mt-3 text-white/55 max-w-2xl text-sm">Coleta, cálculo de OEE e visualização em tempo real, com as ferramentas do chão de fábrica.</p>
          <div className="mt-8 grid md:grid-cols-2 gap-5">
            {INDUSTRY.map(p => <Card key={p.href} p={p} />)}
          </div>
        </section>

        <section className="border-t border-white/5 pt-14">
          <p className="font-mono text-[11px] sm:text-xs text-white/40 uppercase tracking-[0.22em] mb-3">À parte · Otimização</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Kaggle</h2>
          <p className="mt-3 text-white/55 max-w-2xl text-sm">Fora da manutenção preditiva: problemas abertos com placar público.</p>
          <div className="mt-8 grid md:grid-cols-2 gap-5">
            {OTHER.map(p => <Card key={p.href} p={p} />)}
          </div>
        </section>
      </main>
    </div>
  )
}
