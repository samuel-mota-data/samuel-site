'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import ProcessTwin from '@/components/td/ProcessTwin'
import Matrix from '@/components/td/Matrix'
import Stories from '@/components/td/Stories'
import { td, type Lang } from '@/lib/td-content'

const CONTACT = {
  whatsapp: 'https://wa.me/5521969847330',
  email: 'samuelmota124@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samuel--mota',
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] sm:text-xs text-signal uppercase tracking-[0.22em] mb-4">{children}</p>
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05]">{children}</h2>
}

// Número que sobe de 0 até o valor quando entra na tela.
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [v, setV] = useState(to)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        let t0 = 0
        const tick = (now: number) => {
          if (!t0) t0 = now
          const p = Math.min(1, Math.max(0, (now - t0) / 1300))
          setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        setV(0)
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])

  return <span ref={ref} className="tabular-nums">{v}{suffix}</span>
}

// Ciclo de entrega: quatro paradas e um ponto dando a volta.
function Cycle({ labels, center }: { labels: string[]; center: string }) {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const cx = 165
  const cy = 112
  const r = 70
  const pts = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]]
  const anchors = ['middle', 'start', 'middle', 'end'] as const
  const off = [[0, -17], [17, 4.5], [0, 29], [-17, 4.5]]

  return (
    <svg viewBox="0 0 330 224" className="w-full max-w-[340px] h-auto mx-auto" role="img" aria-label={labels.join(' → ')}>
      <path id="td-cycle" d={`M${cx},${cy - r} A${r},${r} 0 1 1 ${cx - 0.01},${cy - r}`} fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      {!reduced && (
        <circle r="4.5" fill="#f7e921">
          <animateMotion dur="7s" repeatCount="indefinite">
            <mpath href="#td-cycle" />
          </animateMotion>
        </circle>
      )}
      {pts.map(([x, y], i) => (
        <g key={labels[i]}>
          <circle cx={x} cy={y} r="10" fill="#0d121b" stroke="#f7e921" strokeOpacity="0.6" />
          <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9.5" fill="#f7e921" fontFamily="var(--font-mono)">{i + 1}</text>
          <text x={x + off[i][0]} y={y + off[i][1]} textAnchor={anchors[i]} fontSize="13.5" fontWeight="600" fill="#e2e8f0">{labels[i]}</text>
        </g>
      ))}
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="var(--font-mono)">{center}</text>
    </svg>
  )
}

export default function TdApp() {
  const [lang, setLang] = useState<Lang>('pt')

  useEffect(() => {
    // ?lang=en (ou pt) no endereço tem prioridade: serve para mandar o link já no idioma certo.
    let pick: string | null = null
    try { pick = new URLSearchParams(window.location.search).get('lang') } catch {}
    if (pick !== 'pt' && pick !== 'en') {
      try { pick = localStorage.getItem('lang') } catch {}
    }
    if (pick === 'pt' || pick === 'en') setLang(pick)
    else if (!navigator.language.toLowerCase().startsWith('pt')) setLang('en')
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])

  const t = td[lang]
  const m = t.method

  const artifact = (i: number) => {
    if (i === 0) {
      return (
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35 mb-2">{m.sheet.title}</p>
          <dl>
            {m.sheet.rows.map(([k, v], idx) => (
              <div key={k} className="grid grid-cols-[104px_1fr] sm:grid-cols-[130px_1fr] gap-3 py-3 border-b border-white/8 last:border-b-0">
                <dt className="font-mono text-xs text-white/40 pt-0.5">{k}</dt>
                <dd className={idx === m.sheet.rows.length - 1 ? 'text-signal font-medium' : 'text-white/80'}>{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#mapa" className="inline-block mt-3 font-mono text-xs text-white/45 hover:text-signal transition-colors">↑ {m.sheet.back}</a>
        </div>
      )
    }
    if (i === 1) return <Matrix {...m.matrix} />
    if (i === 2) return <Stories {...m.stories} />
    if (i === 3) {
      return (
        <div className="flex flex-col gap-5">
          <Cycle labels={m.deliver.cycle} center={m.deliver.center} />
          <ul className="flex flex-col gap-3 border-t border-white/8 pt-5">
            {m.deliver.bullets.map(b => (
              <li key={b} className="text-sm text-white/65 leading-relaxed flex gap-3">
                <span className="text-signal/80 select-none" aria-hidden>—</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
    return (
      <div>
        <div className="grid grid-cols-2 gap-3">
          {m.measure.stats.map(s => (
            <div key={s.label} className="rounded-xl border border-white/8 bg-ink p-5">
              <p className="font-display text-5xl sm:text-6xl font-bold text-signal leading-none"><CountUp to={s.to} suffix={s.suffix} /></p>
              <p className="text-sm text-white/55 leading-snug mt-3">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/55 leading-relaxed flex gap-3">
          <span className="font-mono text-xs text-signal/90 pt-0.5 shrink-0">1–10</span>
          <span>{m.measure.note}</span>
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ink text-white overflow-x-clip">

      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="/" className="font-display font-bold tracking-tight text-lg">
            Samuel Mota<span className="text-signal">.</span>
          </a>
          <div className="hidden md:flex gap-7 text-sm text-white/55">
            <a href="#metodo" className="hover:text-white transition-colors">{t.nav.method}</a>
            <a href="#funcao" className="hover:text-white transition-colors">{t.nav.role}</a>
            <a href="#casos" className="hover:text-white transition-colors">{t.nav.cases}</a>
            <a href="#experiencia" className="hover:text-white transition-colors">{t.nav.cv}</a>
            <a href="#contato" className="hover:text-white transition-colors">{t.nav.contact}</a>
          </div>
          <div className="flex rounded-lg border border-white/10 p-0.5 font-mono text-xs" role="group" aria-label="Idioma / Language">
            {(['pt', 'en'] as Lang[]).map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-2.5 py-1 rounded-md uppercase transition-colors ${lang === l ? 'bg-signal text-black' : 'text-white/50 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header id="topo" className="relative blueprint">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink pointer-events-none" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-28 sm:pt-32 pb-16 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-8 items-center min-h-[92vh]">
          <div>
            <Kicker>{t.hero.kicker}</Kicker>
            <h1 className="font-display text-[2.5rem] leading-[1.03] sm:text-6xl lg:text-[4rem] font-bold tracking-tight mb-7">
              {t.hero.title[0]}<br />
              <span className="text-signal">{t.hero.title[1]}</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-xl mb-8">{t.hero.lead}</p>

            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs text-white/45 mb-10">
              {t.hero.path.map((p, i) => (
                <li key={p} className="flex items-center gap-2">
                  <span className={i === t.hero.path.length - 1 ? 'text-signal' : ''}>{p}</span>
                  {i < t.hero.path.length - 1 && <span className="text-white/20" aria-hidden>→</span>}
                </li>
              ))}
            </ol>

            <div className="flex gap-3 flex-wrap">
              <a href="#metodo" className="px-6 py-3 bg-signal text-black font-semibold rounded-lg hover:bg-signal/90 transition-colors">{t.hero.ctaMethod}</a>
              <a href="/automacao" className="px-6 py-3 border border-signal/50 text-signal rounded-lg hover:border-signal hover:bg-signal/10 transition-colors">{t.hero.ctaAuto} →</a>
              <a href="#contato" className="px-6 py-3 border border-white/15 text-white/80 rounded-lg hover:border-white/35 hover:text-white transition-colors">{t.hero.ctaContact}</a>
            </div>
          </div>

          <ProcessTwin {...t.twin} />
        </div>
      </header>

      {/* Resumo */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-24">
        <div className="grid md:grid-cols-[auto_1fr] gap-8 items-center rounded-2xl border border-white/8 bg-white/[0.02] p-6 sm:p-8">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            <Image src="/samuel.png" alt="Samuel Mota" width={112} height={112} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35 mb-2">{t.summary.title}</p>
            <p className="text-lg sm:text-xl text-white/75 leading-relaxed">{t.summary.text}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
          {t.summary.facts.map(([num, label]) => (
            <div key={label} className="rounded-xl border border-white/8 bg-white/[0.02] p-5">
              <p className="font-display text-3xl sm:text-4xl font-bold text-signal mb-1">{num}</p>
              <p className="text-sm text-white/50 leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Método: um caso real em cinco passos */}
      <section id="metodo" className="max-w-6xl mx-auto px-4 sm:px-8 pb-28 scroll-mt-20">
        <Kicker>{m.kicker}</Kicker>
        <SectionTitle>{m.title}</SectionTitle>
        <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-3xl mt-6">{m.lead}</p>
        <p className="mt-5 inline-flex items-start gap-2 text-xs text-white/40 border border-white/8 rounded-lg px-3 py-2 max-w-3xl">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-px shrink-0" aria-hidden><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          {m.confidential}
        </p>

        <ol className="mt-10">
          {m.steps.map((s, i) => (
            <li key={s.tag} id={`passo-${i + 1}`} className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-6 lg:gap-14 items-start py-10 sm:py-14 border-t border-white/8 scroll-mt-16">
              <div className="lg:sticky lg:top-24">
                <p className="font-mono text-xs text-signal/90 tabular-nums mb-3 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-signal/50 text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <span className="uppercase tracking-[0.2em]">{s.tag}</span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">{s.title}</h3>
                <p className="text-white/60 leading-relaxed mt-3 max-w-md">{s.text}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-panel p-5 sm:p-6 min-w-0">{artifact(i)}</div>
            </li>
          ))}
        </ol>
      </section>

      {/* A função × o que já fiz */}
      <section id="funcao" className="max-w-6xl mx-auto px-4 sm:px-8 pb-28 scroll-mt-20">
        <Kicker>{t.role.kicker}</Kicker>
        <SectionTitle>{t.role.title}</SectionTitle>
        <div className="mt-10 grid md:grid-cols-2 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/8">
          {t.role.items.map(([title, text], i) => (
            <div key={title} className="bg-ink p-6 sm:p-7 flex gap-5">
              <span className="font-mono text-xs text-signal/80 pt-1 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="font-semibold mb-1.5">{title}</p>
                <p className="text-sm text-white/50 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Casos */}
      <section id="casos" className="max-w-6xl mx-auto px-4 sm:px-8 pb-28 scroll-mt-20">
        <Kicker>{t.cases.kicker}</Kicker>
        <SectionTitle>{t.cases.title}</SectionTitle>
        <div className="mt-10 grid lg:grid-cols-3 gap-3">
          {t.cases.items.map(c => (
            <article key={c.title} className="rounded-2xl border border-white/10 bg-panel p-6 flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-widest text-signal/80 mb-2">{c.tag}</p>
              <h3 className="font-display text-xl font-semibold mb-5">{c.title}</h3>
              <dl className="flex flex-col gap-4 flex-1">
                {c.rows.map((row, i) => (
                  <div key={row} className={i === 2 ? 'mt-auto rounded-lg border border-signal/40 bg-signal/[0.05] px-3.5 py-3' : ''}>
                    <dt className={`font-mono text-[10px] uppercase tracking-widest mb-1 ${i === 2 ? 'text-signal' : 'text-white/35'}`}>{t.cases.labels[i]}</dt>
                    <dd className={`text-sm leading-relaxed ${i === 2 ? 'text-white font-medium' : 'text-white/60'}`}>{row}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35 mb-4">{t.cases.moreTitle}</p>
          <div className="grid md:grid-cols-3 gap-3">
            {t.cases.more.map(p => (
              <a key={p.href} href={p.href} className="group rounded-xl border border-white/10 bg-panel p-5 hover:border-signal/60 transition-colors">
                <p className="font-mono text-[10px] uppercase tracking-widest text-signal/80 mb-2">{p.tag}</p>
                <p className="font-display text-xl font-semibold flex items-center justify-between gap-2">
                  {p.title}
                  <span className="font-mono text-sm text-white/40 group-hover:text-signal transition-colors" aria-hidden>→</span>
                </p>
                <p className="text-sm text-white/50 leading-snug mt-1.5">{p.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Experiência */}
      <section id="experiencia" className="max-w-6xl mx-auto px-4 sm:px-8 pb-28 scroll-mt-20">
        <SectionTitle>{t.cv.title}</SectionTitle>
        <ol className="mt-10 relative border-l border-white/10 ml-1.5">
          {t.cv.jobs.map((j, i) => (
            <li key={j.org} className="pl-7 sm:pl-10 pb-12 last:pb-0 relative">
              <span className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 ${i === 0 ? 'bg-signal border-signal' : 'bg-ink border-white/30'}`} aria-hidden />
              <div className="grid md:grid-cols-[220px_1fr] gap-2 md:gap-10">
                <div>
                  <p className="font-mono text-xs text-white/40 tabular-nums">{j.period}</p>
                  <p className="font-display text-xl font-semibold mt-1">{j.org}</p>
                </div>
                <div>
                  <p className="text-signal/90 font-medium mb-3">{j.role}</p>
                  <ul className="flex flex-col gap-2">
                    {j.bullets.map(b => (
                      <li key={b} className="text-white/60 leading-relaxed flex gap-3">
                        <span className="text-white/25 select-none" aria-hidden>—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Competências e formação */}
      <section id="competencias" className="max-w-6xl mx-auto px-4 sm:px-8 pb-28 scroll-mt-20">
        <SectionTitle>{t.skills.title}</SectionTitle>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {t.skills.groups.map(([group, items]) => (
            <div key={group} className="rounded-xl border border-white/8 bg-white/[0.02] p-6">
              <p className="font-display font-semibold text-lg mb-4">{group}</p>
              <ul className="flex flex-wrap gap-1.5">
                {items.map(s => (
                  <li key={s} className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 text-white/60">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-3 grid md:grid-cols-[2fr_1fr] gap-3">
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-6">
            <p className="font-display font-semibold text-lg mb-4">{t.education.title}</p>
            <ul className="flex flex-col gap-2 text-white/60">
              {t.education.items.map(e => <li key={e}>{e}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-6">
            <p className="font-display font-semibold text-lg mb-4">{t.education.langTitle}</p>
            <ul className="flex flex-col gap-2 text-white/60">
              {t.education.langs.map(e => <li key={e}>{e}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="relative blueprint scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink pointer-events-none" aria-hidden />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-8 py-28 text-center">
          <SectionTitle>{t.contact.title}<span className="text-signal">.</span></SectionTitle>
          <p className="text-lg text-white/55 mt-6 mb-10">{t.contact.text}</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-signal text-black font-semibold rounded-lg hover:bg-signal/90 transition-colors">LinkedIn</a>
            <a href={`mailto:${CONTACT.email}`} className="px-6 py-3 border border-white/15 text-white/80 rounded-lg hover:border-white/35 hover:text-white transition-colors">E-mail</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-white/15 text-white/80 rounded-lg hover:border-white/35 hover:text-white transition-colors">WhatsApp</a>
          </div>
          <p className="font-mono text-xs text-white/35 mt-8">{CONTACT.email}</p>
        </div>
      </section>

      <footer className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row gap-2 sm:items-center justify-between text-xs text-white/30">
          <span>© 2026 Samuel Mota</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </div>
  )
}
