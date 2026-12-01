import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Do CLP ao Grafana: o caminho real do dado · Lab · Samuel Mota',
  description:
    'Linha de envase com 3 máquinas (OPC-UA e Modbus): payload cru, timestamp na borda, contador com rollover, estado e microparadas, OEE por tempo, InfluxDB com buffer store-and-forward e Grafana ao vivo. JavaScript puro no Node-RED, rodando em Docker.',
  openGraph: {
    title: 'Do CLP ao Grafana: o caminho real do dado numa linha de envase',
    description: 'Linha de envase simulada com OPC-UA e Modbus: Node-RED, InfluxDB e Grafana ao vivo, com o código de cada nó.',
    url: '/lab/linha-envase',
    type: 'article',
    images: [{ url: '/lab/linha-envase/og.jpg', width: 1200, height: 630, alt: 'Painel Grafana da linha de envase com OEE e estado das máquinas' }],
  },
}

const BASE = '/lab/linha-envase'
const GRAFANA = 'https://samuel.simia.digital/grafana/d/linha-envase/linha-de-envase-campo?orgId=1&kiosk&refresh=10s'
const NODERED = 'https://samuel.simia.digital/nodered/'

function Code({ children, title }: { children: string; title?: string }) {
  return (
    <figure className="rounded-xl border border-white/10 bg-black/40 overflow-hidden">
      {title && <figcaption className="px-4 py-2 border-b border-white/10 font-mono text-[11px] text-white/45">{title}</figcaption>}
      <pre className="p-4 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-white/80 [font-variant-ligatures:none]">{children}</pre>
    </figure>
  )
}

function Tag({ children }: { children: string }) {
  return <span className="px-2 py-0.5 rounded border border-white/10 font-mono text-[11px] text-white/60">{children}</span>
}

function C({ children }: { children: string }) {
  return <code className="font-mono text-[0.92em] text-signal">{children}</code>
}

function Etapa({ n, titulo, problema, children }: { n: number; titulo: string; problema: string; children: React.ReactNode }) {
  return (
    <section className="space-y-5 border-t border-white/5 pt-12" id={`etapa-${n}`}>
      <p className="font-mono text-[11px] sm:text-xs text-signal uppercase tracking-[0.22em]">Etapa {n}</p>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{titulo}</h2>
      <p className="rounded-lg border-l-2 border-red-400/70 bg-red-400/5 px-4 py-3 text-white/80 max-w-3xl">
        <b className="text-red-300">Problema de campo · </b>
        {problema}
      </p>
      {children}
    </section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-white/70 max-w-3xl leading-relaxed">{children}</p>
}

function Lista({ itens }: { itens: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 text-white/70 max-w-3xl list-disc pl-5 leading-relaxed">
      {itens.map((x, i) => <li key={i}>{x}</li>)}
    </ul>
  )
}

const CAMADAS = [
  { t: 'Borda', s: 'gateway na fábrica', d: 'Lê os CLPs (OPC-UA e Modbus) e carimba o tempo no momento da leitura.', c: 'border-white/15' },
  { t: 'Central', s: 'Node-RED, JavaScript puro', d: 'Normaliza, ordena, transforma contador em produção, calcula estado e OEE.', c: 'border-signal/50' },
  { t: 'Série temporal', s: 'InfluxDB 2', d: 'Fila em disco, lote a cada 5 s, timestamp em nanossegundos, retenção de 7 dias.', c: 'border-sky-400/50' },
  { t: 'Painel', s: 'Grafana 13', d: 'Histórico pelo banco e tela ao vivo pelo Grafana Live, com um widget próprio.', c: 'border-emerald-400/50' },
]

const MAPA = [
  ['HR0', 'palavra de status', 'bit0 rodando · bit1 falha · bit2 sem material · bit3 bloqueada'],
  ['HR1', 'velocidade × 10', 'INT16 · 4832 = 483,2 garrafas/min'],
  ['HR2', 'contador total', 'UINT16 na Rotuladora (dá a volta em 65535)'],
  ['HR2–HR3', 'contador total', 'UINT32 na Paletizadora, palavras em ordem CDAB'],
  ['HR3/HR4', 'contador de refugo', 'UINT16'],
  ['HR4/HR5', 'código de falha', '101 sensor de rótulo · 205 falta de cola'],
]

const ESTADOS = [
  ['sem dados', '#475569', 'leitura falhou: não conta como rodando nem parado'],
  ['rodando', '#22c55e', 'bit0 = 1'],
  ['falha', '#ef4444', 'bit1 = 1, com código do CLP'],
  ['bloqueada', '#f97316', 'saída cheia: a máquina da frente parou (causa externa)'],
  ['sem material', '#eab308', 'entrada vazia: a máquina de trás parou (causa externa)'],
  ['parada', '#a855f7', 'sem bit de falha: microparada ou parada sem motivo'],
]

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

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-14">
        <header>
          <p className="font-mono text-[11px] sm:text-xs text-signal uppercase tracking-[0.22em] mb-3">
            Indústria · Dados de produção · CLPs simulados, fluxo real
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] max-w-4xl">
            Do CLP ao Grafana: o caminho real do dado numa linha de envase
          </h1>
          <p className="mt-5 text-lg text-white/70 max-w-3xl leading-relaxed">
            O painel é a última parte. Antes dele, o dado precisa chegar certo: o CLP manda a velocidade num registrador, multiplicada
            por 10. O contador dá a volta no 65535. O relógio do CLP está adiantado. A rede entrega leitura fora
            de ordem. O banco cai bem na hora da troca de turno.
          </p>
          <p className="mt-3 text-white/70 max-w-3xl leading-relaxed">
            Montei uma linha com três máquinas e tratei cada um desses problemas em <b className="text-white">JavaScript puro, dentro
            dos nós do Node-RED</b>. Está rodando agora, em Docker: o painel e o fluxo abaixo são ao vivo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={GRAFANA} target="_blank" rel="noreferrer"
              className="rounded-xl bg-signal text-ink px-5 py-3 text-sm font-semibold hover:opacity-90">
              Abrir o painel ao vivo ↗
            </a>
            <a href={NODERED} target="_blank" rel="noreferrer"
              className="rounded-xl border border-signal/60 text-signal px-5 py-3 text-sm font-medium hover:bg-signal/10">
              Ver o fluxo no Node-RED (somente leitura) ↗
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {['OPC-UA', 'Modbus TCP', 'Node-RED 5', 'InfluxDB 2 · Flux', 'Grafana 13 · Live', 'Docker', 'OEE'].map(t => <Tag key={t}>{t}</Tag>)}
          </div>
        </header>

        <section className="space-y-3">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black">
            <iframe
              src={GRAFANA}
              title="Painel da linha de envase no Grafana, ao vivo"
              loading="lazy"
              className="hidden md:block w-full h-[900px]"
            />
            <a href={GRAFANA} target="_blank" rel="noreferrer" className="md:hidden block">
              <img
                src={`${BASE}/painel-campo.png`}
                alt="Painel da linha de envase: widget com OEE e as três máquinas, estado de cada máquina, Pareto de paradas, OEE, velocidade, últimas paradas e qualidade do dado"
                className="block w-full h-auto"
              />
            </a>
          </div>
          <p className="font-mono text-xs text-white/50 max-w-3xl">
            Painel ao vivo. Em cima, o widget que eu escrevi (Grafana Live, 1 atualização por segundo). Embaixo, o histórico vindo do
            InfluxDB: estado de cada máquina, Pareto de paradas, OEE, velocidade, últimas paradas e a qualidade do próprio dado.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">A arquitetura</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAMADAS.map((c, i) => (
              <li key={c.t} className={`rounded-2xl border ${c.c} bg-panel p-5`}>
                <span className="font-mono text-xs text-signal">{i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-bold">{c.t}</h3>
                <p className="font-mono text-[11px] text-white/45">{c.s}</p>
                <p className="mt-2 text-sm text-white/65">{c.d}</p>
              </li>
            ))}
          </ol>
          <P>
            A linha: <b className="text-white">Enchedora</b> (CLP com OPC-UA), <b className="text-white">Rotuladora</b> e{' '}
            <b className="text-white">Paletizadora</b> (CLPs com Modbus TCP). A Rotuladora é o gargalo, com o menor ritmo ideal: 520
            garrafas/min. Quando ela para, a Enchedora enche a esteira e bloqueia, e a Paletizadora fica sem garrafa. Igual numa linha de verdade.
          </P>
          <img
            src={`${BASE}/fluxo-campo.png`}
            alt="Fluxo no Node-RED: borda com leitura dos CLPs, central com normaliza, timestamp e ordem, contador, estado, OEE e line protocol, fila em disco para o InfluxDB e envio ao Grafana Live"
            className="w-full rounded-xl border border-white/10"
          />
          <p className="font-mono text-xs text-white/50 max-w-3xl">
            O fluxo de verdade, com o status de cada nó: registradores crus, rollover do contador, amostras fora de ordem, fila do buffer
            e as respostas 204 do InfluxDB e 200 do Grafana.
          </p>
        </section>

        <Etapa n={1} titulo="O payload cru" problema="O CLP não fala a língua do painel. Modbus entrega uma lista de números sem nome e sem horário; OPC-UA entrega item com statusCode e o horário do relógio do CLP.">
          <P>É isso que chega da Rotuladora a cada segundo, um Read Holding Registers (função 3) de 6 registradores:</P>
          <Code title="msg.payload · Modbus TCP · unit 2 · HR 0..5">{`[ 1, 4832, 65306, 913, 0, 1 ]
//  │   │     │      │   │  └ modo automático
//  │   │     │      │   └ código de falha (0 = sem falha)
//  │   │     │      └ contador de refugo
//  │   │     └ contador total (UINT16)
//  │   └ velocidade × 10  → 483,2 garrafas/min
//  └ palavra de status    → bit0 = rodando`}</Code>
          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl text-sm border-collapse">
              <thead>
                <tr className="text-left font-mono text-[11px] uppercase tracking-wider text-white/45">
                  <th className="py-2 pr-4">Registrador</th><th className="py-2 pr-4">O que é</th><th className="py-2">Detalhe</th>
                </tr>
              </thead>
              <tbody>
                {MAPA.map(([r, o, d]) => (
                  <tr key={r + d} className="border-t border-white/5">
                    <td className="py-2 pr-4 font-mono text-signal whitespace-nowrap">{r}</td>
                    <td className="py-2 pr-4 text-white/80">{o}</td>
                    <td className="py-2 text-white/60">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>E da Enchedora, por OPC-UA, cada tag vem com qualidade e dois horários:</P>
          <Code title="msg.payload · OPC-UA · um item">{`{
  "nodeId": "ns=3;s=\\"Enchedora\\".\\"Velocidade\\"",
  "value": { "dataType": "Float", "value": 498.3 },
  "statusCode": "Good",
  "sourceTimestamp": "2026-12-01T18:30:04.200Z",   // relógio do CLP
  "serverTimestamp": "2026-12-01T18:30:01.000Z"    // relógio do servidor OPC
}`}</Code>
          <P>
            Sem o mapa de registradores (que vem do programador do CLP ou do manual da máquina), esses números não querem dizer nada. É
            o primeiro documento que eu peço num projeto.
          </P>
        </Etapa>

        <Etapa n={2} titulo="Normalizar: todo mundo no mesmo esquema" problema="Cada fabricante e cada protocolo chega de um jeito. Bits empacotados, escala, número com sinal, contador de 32 bits dividido em duas palavras na ordem trocada.">
          <P>
            O nó <C>Normaliza payload</C> transforma qualquer origem num objeto só:{' '}
            <C>{'{ maquina, ts, rodando, falha, vel, cont_bruto, qualidade, avisos[] }'}</C>. Daqui para frente, nenhum nó sabe se veio de
            Modbus ou de OPC-UA.
          </P>
          <Code title="nó function · Normaliza payload (trecho)">{`const word = hr[0];
out.rodando      = (word & 0b0001) !== 0;   // bit0
out.falha        = (word & 0b0010) !== 0;   // bit1
out.sem_material = (word & 0b0100) !== 0;   // bit2
out.bloqueada    = (word & 0b1000) !== 0;   // bit3

// INT16 com sinal: acima de 32767 é negativo (complemento de 2)
const int16 = v => (v > 32767 ? v - 65536 : v);
out.vel = int16(hr[1]) / 10;                 // escala x10 no CLP

// Paletizadora: UINT32 em 2 registradores, ordem CDAB (palavra baixa primeiro)
out.cont_bruto = (hr[3] * 65536) + hr[2];`}</Code>
          <Lista itens={[
            <>A ordem das palavras (ABCD, CDAB, BADC…) muda de fabricante para fabricante. Errar aqui dá um contador que pula milhões de garrafas de uma leitura para outra.</>,
            <>No OPC-UA, só <C>Good</C> é confiável. Um <C>UncertainLastUsableValue</C> entra no banco, mas marcado como qualidade &quot;incerta&quot;.</>,
            <>Falha de comunicação (<C>ETIMEDOUT</C>) vira amostra com qualidade &quot;ruim&quot;. Zero no lugar dela diria que a máquina parou.</>,
          ]} />
        </Etapa>

        <Etapa n={3} titulo="Timestamp: carimbar na borda, no momento da leitura" problema="Modbus não manda horário. O relógio do CLP da Enchedora está 3,2 s adiantado. E entre a fábrica e o servidor, a rede às vezes entrega uma leitura 2,6 s atrasada, depois da seguinte.">
          <P>Três regras que eu sigo:</P>
          <Lista itens={[
            <><b className="text-white">O horário é o da leitura.</b> O gateway carimba <C>ts_borda</C> no momento em que leu o CLP. Se o servidor carimbar na chegada, todo atraso de rede vira distorção no gráfico.</>,
            <><b className="text-white">sourceTimestamp só se o relógio for confiável.</b> Se o horário do CLP difere da borda em mais de 2 s, fica o da borda e o desvio vai para o banco. No painel, o card &quot;Desvio do relógio do CLP&quot; mostra 3,2 s. É o aviso para alguém configurar o NTP do CLP.</>,
            <><b className="text-white">Amostra fora de ordem vai só para o banco.</b> Entra com o horário original (série temporal aceita) e fica fora do contador e do estado.</>,
          ]} />
          <Code title="nó function · Timestamp e ordem (trecho)">{`if (p.ts <= ultimo) {                       // chegou depois de uma mais nova
  p.atrasada_ms = ultimo - p.ts;
  return [null, msg];                        // saída 2: só banco, sem KPI
}
const dt = ultimo ? p.ts - ultimo : 1000;
if (dt > 2500) p.avisos.push('buraco:' + (dt / 1000).toFixed(1) + 's');

// nanossegundos para o line protocol: BigInt evita perder precisão
// (ms × 1.000.000 passa de 2^53 e o Number do JavaScript arredonda)
p.ts_ns = (BigInt(p.ts) * 1000000n).toString();`}</Code>
          <P>
            O detalhe do <C>BigInt</C> parece bobo até você ver pontos do mesmo segundo sobrescrevendo uns aos outros no banco, porque o
            timestamp perdeu os últimos dígitos no arredondamento.
          </P>
        </Etapa>

        <Etapa n={4} titulo="Contador acumulado → produção do intervalo" problema="O CLP manda o total de garrafas desde sempre. E esse total dá a volta: no UINT16, depois de 65535 vem 0. Também zera quando trocam o CLP ou alguém aperta o reset.">
          <Code title="nó function · Contador → delta">{`function delta(atual, anterior, bits, maxPorIntervalo) {
  const mod = 2 ** bits;
  const d = ((atual - anterior) % mod + mod) % mod;   // trata a volta pelo zero
  if (atual < anterior && d <= maxPorIntervalo) return { d, ev: 'rollover' };
  if (d > maxPorIntervalo) return { d: 0, ev: 'reset_contador' };  // salto impossível
  return { d, ev: null };
}
// limite físico: 900 garrafas/min, com folga de 2× para o intervalo
const max = Math.ceil((900 / 60) * (p.dt_ms / 1000) * 2) + 5;`}</Code>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl">
            {[
              ['65532 → 4', '8 garrafas', 'rollover: (4 − 65532 + 65536) mod 65536'],
              ['40210 → 3', 'reset', 'daria 25329 em 1 s: fisicamente impossível'],
              ['timeout', '0 garrafas', 'sem dado não se inventa produção'],
            ].map(([a, b, c]) => (
              <div key={a} className="rounded-xl border border-white/10 bg-panel p-4">
                <p className="font-mono text-signal">{a}</p>
                <p className="mt-1 font-display text-xl font-bold">{b}</p>
                <p className="mt-1 text-xs text-white/50">{c}</p>
              </div>
            ))}
          </div>
          <P>
            Sem esse tratamento, a cada pouco mais de 2 horas de Rotuladora rodando o painel mostraria uma produção negativa de 65 mil garrafas, ou um pico absurdo que estraga
            a média do turno inteiro.
          </P>
        </Etapa>

        <Etapa n={5} titulo="Estado da máquina e paradas" problema="Quatro bits podem estar ligados ao mesmo tempo, e o painel precisa de um estado só. E parada de 4 segundos se resolve com ajuste fino; parada de 20 minutos, com manutenção.">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 max-w-4xl">
            {ESTADOS.map(([n, c, d], i) => (
              <div key={n} className="flex items-start gap-3 rounded-lg border border-white/10 bg-panel px-3 py-2.5">
                <i className="mt-1 inline-block w-3 h-3 rounded-sm flex-none" style={{ background: c }} />
                <div>
                  <p className="font-mono text-xs text-white/90">{i} · {n}</p>
                  <p className="text-xs text-white/50">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <Code title="nó function · Estado e paradas (trecho)">{`// prioridade: falha ganha de tudo
if (p.qualidade === 'ruim') e = 'sem_dados';
else if (p.falha) e = 'falha';
else if (p.bloqueada) e = 'bloqueada';
else if (p.sem_material) e = 'sem_material';
else if (p.rodando) e = 'rodando';
else e = 'parada';

// mudou de estado: fecha o anterior como EVENTO, carimbado no início
evento = {
  maquina, estado: ant.estado, inicio: ant.desde, fim: p.ts, duracao_s,
  classe: dur <= MICRO_S ? 'microparada' : 'parada',
  causa: ['bloqueada', 'sem_material'].includes(ant.estado) ? 'externa' : 'propria',
  cod_falha: ant.cod, motivo: FALHAS[ant.cod]      // 205 → "falta de cola"
};`}</Code>
          <Lista itens={[
            <><b className="text-white">Causa própria × externa.</b> A Enchedora bloqueada está esperando a Rotuladora. Sem essa separação, a manutenção corre para a máquina errada.</>,
            <><b className="text-white">Microparada.</b> Na demo, até 10 s. Em fábrica costuma ficar entre 2 e 5 minutos. Elas não aparecem no apontamento manual do operador, mas somadas costumam ser a maior perda do turno.</>,
            <><b className="text-white">Evento é uma medida própria no banco.</b> Assim o Pareto de paradas e a tabela de últimas paradas viram consultas simples.</>,
          ]} />
        </Etapa>

        <Etapa n={6} titulo="OEE calculado pelo tempo" problema="Contar amostras supõe que todas chegaram, a cada 1 s certinho. Na prática há buracos e timeouts. E qual máquina define o OEE da linha?">
          <Code title="nó function · OEE por tempo (janela móvel de 15 min)">{`const dtSeg = Math.min(p.dt_ms || 1000, 2000) / 1000;   // buraco não vira tempo rodando
jan.push({ ts: p.ts, dt: dtSeg, com_dado, rodando, prod: p.prod, ref: p.refugo });
while (jan[0].ts < p.ts - JANELA_MS) jan.shift();

for (const x of jan) {
  total += x.dt;
  if (!x.com_dado) continue;                // sem dado sai do cálculo
  planejado += x.dt;
  if (x.rodando) rodando += x.dt;
  prod += x.prod; ref += x.ref;
}
const disp = rodando / planejado;                              // Disponibilidade
const perf = Math.min(1, prod / ((IDEAL / 60) * rodando));     // Performance
const qual = (prod - ref) / prod;                              // Qualidade
p.oee = disp * perf * qual;
p.cobertura = planejado / total;   // quanto da janela tem dado confiável`}</Code>
          <Lista itens={[
            <><b className="text-white">Cobertura.</b> Um OEE de 82% com 60% de cobertura não vale o mesmo que 82% com 99%. O painel mostra os dois lado a lado.</>,
            <><b className="text-white">OEE da linha = OEE do gargalo.</b> A Rotuladora dita o ritmo; medir na Paletizadora esconderia a perda, porque ela aparece como &quot;sem material&quot;.</>,
            <><b className="text-white">Refugo pior logo depois da parada.</b> O simulador aumenta o refugo nos 5 s após cada retomada, como acontece com cola e rótulo esfriando. A qualidade cai junto.</>,
          ]} />
        </Etapa>

        <Etapa n={7} titulo="Série temporal: line protocol e buffer store-and-forward" problema="O banco pode cair, a VPN pode cair, o servidor pode reiniciar. A linha de produção não para por causa disso, e o dado do período tem que aparecer depois, no horário certo.">
          <P>Cada amostra vira uma linha de line protocol, no formato exato que o fluxo gera:</P>
          <Code title="line protocol · medida, tags, campos, timestamp em ns">{`maquina,linha=L1,maquina=rotuladora,protocolo=modbus,qualidade=boa vel=480,cont_bruto=1702i,estado=1i,prod=8i,refugo=1i,oee=0.5763,disp=0.619,perf=0.9576,qual=0.9722,cobertura=1 1796126800000000000

evento,linha=L1,maquina=rotuladora,estado=falha,classe=parada,causa=propria duracao_s=22,cod_falha=205i,motivo="falta de cola" 1796126401000000000`}</Code>
          <Lista itens={[
            <><b className="text-white">Tag é o que você filtra</b> (linha, máquina, protocolo, qualidade): poucos valores possíveis. <b className="text-white">Campo é o que você mede.</b> Colocar o contador como tag cria uma série nova por valor e derruba o banco (cardinalidade).</>,
            <>Inteiro leva o sufixo <C>i</C>, texto vai entre aspas, espaço e vírgula em tag precisam de escape. Um erro desses e o lote inteiro volta com HTTP 400.</>,
          ]} />
          <Code title="nó function · Buffer store-and-forward (trecho)">{`let fila  = flow.get('fila', 'disco') || [];   // contexto em DISCO: sobrevive a reinício
let emVoo = flow.get('em_voo', 'disco') || 0;

if (msg.topic === 'resposta') {
  if (msg.statusCode === 204) fila = fila.slice(emVoo);   // só apaga depois do 204
  emVoo = 0;
} else if (msg.topic === 'tick' && !emVoo && fila.length) {  // a cada 5 s
  emVoo = Math.min(5000, fila.length);
  node.send({ payload: fila.slice(0, emVoo).join('\\n'),
              headers: { Authorization: 'Token ' + env.get('INFLUX_TOKEN') } });
}`}</Code>
          <Lista itens={[
            <>Se o InfluxDB ficar uma hora fora, a fila cresce e depois esvazia em lotes de 5.000, cada ponto com o horário original. O gráfico fica completo, sem buraco.</>,
            <>Se o lote foi gravado mas a resposta se perdeu, ele é reenviado. Não duplica: no InfluxDB, o mesmo ponto (medida + tags + timestamp) sobrescreve o anterior. A escrita é idempotente.</>,
            <>Dois tokens: o Node-RED só <b className="text-white">escreve</b> no bucket, o Grafana só <b className="text-white">lê</b>. Nenhum dos dois tem o token de admin.</>,
          ]} />
        </Etapa>

        <Etapa n={8} titulo="Grafana: histórico pelo banco, tempo real pelo Live" problema="Consultar o banco a cada segundo para 50 telas na fábrica pesa. E o operador precisa ver a parada no segundo em que ela acontece.">
          <P>Duas vias saindo do mesmo fluxo:</P>
          <Lista itens={[
            <><b className="text-white">Ao vivo:</b> um nó junta o último estado das 3 máquinas e faz <C>POST /api/live/push/linha</C> por segundo, com token de service account. O Grafana empurra por WebSocket para todas as telas abertas. Sem banco no meio.</>,
            <><b className="text-white">Histórico:</b> consultas Flux no InfluxDB para o estado de cada máquina, o Pareto de paradas, o OEE e a tabela de eventos.</>,
          ]} />
          <Code title="Flux · Pareto de paradas (segundos perdidos por máquina e estado)">{`from(bucket: "linha_envase") |> range(start: v.timeRangeStart, stop: v.timeRangeStop)
  |> filter(fn: (r) => r._measurement == "evento" and r.classe != "operacao" and r._field == "duracao_s")
  |> map(fn: (r) => ({r with motivo: strings.substring(v: r.maquina, start: 0, end: 3) + " · " + r.estado}))
  |> group(columns: ["motivo"]) |> sum()
  |> group() |> sort(columns: ["_value"], desc: true) |> limit(n: 6)`}</Code>
          <P>
            O widget do topo é um plugin de painel que eu escrevi do zero, sem etapa de build: <C>plugin.json</C> e <C>module.js</C>{' '}
            usando o React que o próprio Grafana fornece. Ele desenha a linha com as garrafas andando no ritmo real, o anel de OEE e o
            alarme com código e motivo da falha (&quot;Rotuladora · F205 falta de cola · 0:12&quot;).
          </P>
          <P>
            Os quatro cards de baixo medem a <b className="text-white">qualidade do próprio dado</b>: cobertura, desvio do relógio do CLP,
            amostras fora de ordem e leituras sem comunicação. Em projeto real, é isso que evita a reunião em que ninguém confia no número do painel.
          </P>
        </Etapa>

        <section className="space-y-5 border-t border-white/5 pt-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">O que muda numa fábrica de verdade</h2>
          <div className="overflow-x-auto">
            <table className="w-full max-w-4xl text-sm border-collapse">
              <thead>
                <tr className="text-left font-mono text-[11px] uppercase tracking-wider text-white/45">
                  <th className="py-2 pr-4">Aqui (demo)</th><th className="py-2">Em campo</th>
                </tr>
              </thead>
              <tbody className="text-white/75">
                {[
                  ['Nó simulador dos CLPs', 'Nós Modbus-Read e OPC UA Client apontando para os CLPs. O resto do fluxo não muda.'],
                  ['Borda e central no mesmo Node-RED', 'Gateway na fábrica publicando em MQTT (ou Sparkplug B) e central consumindo.'],
                  ['Relógio do CLP desajustado', 'NTP configurado nos CLPs; o card de desvio vira alarme.'],
                  ['Microparada até 10 s', 'Limite combinado com a produção, normalmente 2 a 5 minutos.'],
                  ['Turno = desde que o container subiu', 'Calendário de turnos e paradas planejadas fora do tempo planejado.'],
                  ['Motivo vindo do código do CLP', 'Mais o apontamento do operador para as paradas sem código.'],
                ].map(([a, b]) => (
                  <tr key={a} className="border-t border-white/5">
                    <td className="py-2.5 pr-4 text-white/55">{a}</td>
                    <td className="py-2.5">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>
            Tudo roda num <C>docker compose</C> com três serviços (Node-RED 5, InfluxDB 2.7 e Grafana 13), presos em{' '}
            <C>127.0.0.1</C>. Só o painel e o fluxo saem para a internet, pelo nginx, em modo somente leitura. A pilha inteira usa menos de 300 MB de memória.
          </P>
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
          CLPs simulados; leitura, tratamento, banco e painel são o fluxo de produção. Node-RED 5.0, InfluxDB 2.7 e Grafana 13.0 em
          Docker, com plugin de painel próprio.
        </footer>
      </main>
    </div>
  )
}
