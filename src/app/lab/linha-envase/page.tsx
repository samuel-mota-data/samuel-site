import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Linha de envase · Lab · Samuel Mota',
  description:
    'Node-RED lê as máquinas e calcula o OEE, o Grafana Live transmite em tempo real e um widget custom do Grafana desenha a linha com alarme de parada. Dados simulados.',
}

const BASE = '/lab/linha-envase'

const PASSOS = [
  { t: 'Máquinas', d: 'Enchedora, Rotuladora e Paletizadora. Velocidade e estado, como viriam de um CLP por OPC-UA.' },
  { t: 'Node-RED', d: 'Lê a cada 1 s e calcula disponibilidade, performance, qualidade e OEE numa janela de 120 s.' },
  { t: 'Grafana Live', d: 'Recebe por HTTP em line protocol e empurra para o navegador por WebSocket.' },
  { t: 'Widget custom', d: 'Plugin de painel próprio: linha animada, anel de OEE, estado de cada máquina e tempo de parada.' },
]

const ESTADOS = [
  { n: 'RODANDO', c: '#22c55e' },
  { n: 'LENTA', c: '#f59e0b' },
  { n: 'PARADA · alarme com cronômetro', c: '#ef4444' },
]

function Code({ children }: { children: string }) {
  return (
    <pre className="rounded-xl border border-white/10 bg-black/40 p-4 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-white/80">
      {children}
    </pre>
  )
}

function Tag({ children }: { children: string }) {
  return <span className="px-2 py-0.5 rounded border border-white/10 font-mono text-[11px] text-white/60">{children}</span>
}

export default function Page() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <nav className="border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between">
          <a href="/" className="font-display font-bold tracking-tight text-lg">
            Samuel Mota<span className="text-signal">.</span>
          </a>
          <a href="/lab" className="font-mono text-xs text-white/50 hover:text-signal transition-colors">← /lab</a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-16">
        <header>
          <p className="font-mono text-[11px] sm:text-xs text-signal uppercase tracking-[0.22em] mb-3">
            Indústria · Dados de produção · dados simulados
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] max-w-3xl">
            Linha de envase ao vivo
          </h1>
          <p className="mt-4 text-white/65 max-w-2xl">
            Do sensor ao painel em <b className="text-white">1 segundo</b>. O Node-RED lê as máquinas e calcula o OEE, o Grafana Live
            transmite sem banco no meio, e um <b className="text-white">widget de painel que eu escrevi</b> desenha a linha andando, com
            alarme de parada.
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {['Node-RED 5', 'Grafana 13', 'Grafana Live', 'Plugin de painel (React)', 'OEE'].map(t => <Tag key={t}>{t}</Tag>)}
          </div>
        </header>

        <section>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black">
            <video
              src={`${BASE}/demo.mp4`}
              poster={`${BASE}/poster.jpg`}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="block w-full h-auto"
            />
          </div>
          <p className="mt-3 font-mono text-xs text-white/50 max-w-3xl">
            Em cima, o fluxo no Node-RED com o valor de cada etapa. Embaixo, o dashboard no Grafana. Quando a Rotuladora para, os dois
            ficam vermelhos no mesmo segundo e o OEE cai.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">O caminho do dado</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PASSOS.map((p, i) => (
              <li key={p.t} className="rounded-2xl border border-white/10 bg-panel p-5">
                <span className="font-mono text-xs text-signal">{i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-bold">{p.t}</h3>
                <p className="mt-1 text-sm text-white/60">{p.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Node-RED: coleta e cálculo</h2>
          <img
            src={`${BASE}/nodered.png`}
            alt="Fluxo no Node-RED: ciclo de 1 segundo, leitura das máquinas, cálculo do OEE, line protocol, POST para o Grafana e alarme de parada"
            className="w-full rounded-xl border border-white/10"
          />
          <ul className="space-y-2 text-white/70 max-w-3xl list-disc pl-5">
            <li>Cada nó mostra o próprio valor ao vivo: velocidades, OEE = D × P × Q, bytes enviados e a resposta 200 do Grafana.</li>
            <li>Uma saída separada dispara o alarme de parada só na mudança de estado, sem repetir a cada segundo.</li>
            <li>Num projeto real, o primeiro nó vira um cliente OPC-UA ou Modbus apontando para o CLP. O resto do fluxo não muda.</li>
          </ul>
          <Code>{`// nó "Calcula OEE": janela móvel de 120 amostras
const disp = rodou / n;                                  // tempo rodando ÷ tempo total
const perf = Math.min(1, prod / ((NOM / 60) * rodou));   // produzido ÷ ideal
const qual = (prod - ref) / prod;                        // boas ÷ produzidas
const oee  = disp * perf * qual;`}</Code>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Grafana Live: tempo real sem banco</h2>
          <p className="text-white/70 max-w-3xl">
            O Node-RED faz um <code className="font-mono text-signal">POST /api/live/push/linha</code> por segundo. O Grafana publica no
            canal <code className="font-mono text-signal">stream/linha/maquinas</code> e todos os painéis inscritos atualizam na hora.
            Para histórico, o mesmo fluxo grava em paralelo num banco de séries temporais.
          </p>
          <Code>{`# uma linha por segundo, 14 campos
maquinas env_vel=488.2,env_st=2,rot_vel=0,rot_st=0,pal_vel=0,pal_st=1,
         oee=0.672,disp=0.78,perf=0.88,qual=0.98,total=2024,refugo=39,parada_seg=8,...`}</Code>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">O widget custom</h2>
          <p className="text-white/70 max-w-3xl">
            Plugin de painel do Grafana escrito do zero, em JavaScript com o React que o próprio Grafana fornece. Sem etapa de build:
            dois arquivos, <code className="font-mono text-signal">plugin.json</code> e{' '}
            <code className="font-mono text-signal">module.js</code>. Ele lê o último valor de cada campo que chega pelo Live e desenha:
          </p>
          <div className="flex flex-wrap gap-2">
            {ESTADOS.map(e => (
              <span key={e.n} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-panel font-mono text-xs">
                <i className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: e.c }} />
                {e.n}
              </span>
            ))}
          </div>
          <ul className="space-y-2 text-white/70 max-w-3xl list-disc pl-5">
            <li>Anel de OEE com faixas: verde a partir de 85%, amarelo de 65% a 85%, vermelho abaixo.</li>
            <li>Garrafas andando na esteira no ritmo real da linha. Se uma máquina para, a esteira para.</li>
            <li>Produção do turno, refugo e ritmo em garrafas por minuto.</li>
          </ul>
          <Code>{`// module.js (trecho)
define(['react', '@grafana/data'], function (React, gdata) {
  function Painel(props) {
    var oee = ultimo(props.data.series, 'oee', 0);
    // ... máquinas, esteira, alarme
  }
  return { plugin: new gdata.PanelPlugin(Painel) };
});`}</Code>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">O OEE do quadro do alarme</h2>
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-white/10 bg-panel p-6 font-display text-2xl font-bold"
            role="img"
            aria-label="OEE 67% igual a disponibilidade 78% vezes performance 88% vezes qualidade 98%"
          >
            {[
              ['78%', 'Disponib.'],
              ['88%', 'Performance'],
              ['98%', 'Qualidade'],
            ].map(([v, l], i) => (
              <span key={l} className="flex items-center gap-4">
                <span className="flex flex-col items-center gap-1">
                  {v}
                  <small className="font-mono text-[10px] font-normal uppercase tracking-widest text-white/45">{l}</small>
                </span>
                <span className="text-white/35 font-normal">{i < 2 ? '×' : '='}</span>
              </span>
            ))}
            <span className="flex flex-col items-center gap-1 text-signal">
              67%
              <small className="font-mono text-[10px] font-normal uppercase tracking-widest text-white/45">OEE</small>
            </span>
          </div>
          <p className="text-white/65 max-w-3xl">
            Alguns segundos de parada derrubam a disponibilidade, e o OEE cai junto. O painel deixa isso visível para a operação na
            hora, e não no relatório do dia seguinte.
          </p>
        </section>

        <section className="space-y-6 border-t border-white/5 pt-14">
          <p className="font-mono text-[11px] sm:text-xs text-white/40 uppercase tracking-[0.22em]">Antes disso · 2024</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Com CLP, OPC-UA e MQTT</h2>
          <p className="text-white/70 max-w-3xl">
            Num treinamento de Indústria 4.0, montei a mesma ideia ponta a ponta com um CLP simulado no CODESYS. O Node-RED lia e
            escrevia as tags do CLP por <b className="text-white">OPC-UA</b>, publicava em <b className="text-white">MQTT</b> num Unified
            Namespace (<code className="font-mono text-signal">SITE01/PLANTA01/CLP/DEVICE01</code>), gravava no SQL Server e mandava o
            OEE para o Power BI em streaming.
          </p>
          <img
            src={`${BASE}/uns.png`}
            alt="Projeto de 2024: tela do CLP no CODESYS com OEE, fluxo de escrita no CLP via OPC-UA, fluxo de leitura publicando em MQTT e painel de rastreio de produção"
            className="w-full rounded-xl border border-white/10"
          />
          <a
            href="https://github.com/samuel-mota-data/samuel-mota-data/blob/main/MQTT.ipynb"
            className="inline-block font-mono text-sm text-signal hover:underline"
          >
            Ver o projeto no GitHub →
          </a>
        </section>

        <footer className="border-t border-white/5 pt-6 font-mono text-xs text-white/40">
          Dados simulados para demonstração. Stack rodando localmente: Node-RED 5.0 e Grafana 13.3 com plugin próprio.
        </footer>
      </main>
    </div>
  )
}
