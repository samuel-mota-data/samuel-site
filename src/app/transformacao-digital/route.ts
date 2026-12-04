// Página de apresentação (transformação digital com IA, produto e agilidade), servida como HTML próprio, fora do layout do site.
const HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Samuel Mota · Transformação digital com IA, produto e agilidade</title>
<meta name="description" content="Do processo de negócio ao resultado medido: mapeamento de processos, backlog de produto e automação com IA.">
<meta property="og:url" content="https://samuel.simia.digital/transformacao-digital">
<link rel="canonical" href="https://samuel.simia.digital/transformacao-digital">
<meta property="og:type" content="website">
<meta property="og:title" content="Samuel Mota · Transformação digital com IA">
<meta property="og:description" content="Do processo de negócio ao resultado medido: processos, produto e automação com IA.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#f6f8fb; --card:#ffffff; --ink:#0f1b2d; --muted:#5b6b80; --line:#dde5ee;
  --brand:#0e7c66; --brand-2:#e7f5f1; --accent:#ff6a3d; --chip:#eef2f7;
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){
    --bg:#0b1220; --card:#121b2c; --ink:#e8eef7; --muted:#9aabc2; --line:#22304a;
    --brand:#3fd1ad; --brand-2:#123a33; --accent:#ff8a63; --chip:#1a2639;
  }
}
:root[data-theme="dark"]{
  --bg:#0b1220; --card:#121b2c; --ink:#e8eef7; --muted:#9aabc2; --line:#22304a;
  --brand:#3fd1ad; --brand-2:#123a33; --accent:#ff8a63; --chip:#1a2639;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,system-ui,Segoe UI,Arial,sans-serif;line-height:1.5}
.wrap{max-width:980px;margin:0 auto;padding:0 16px}
a{color:var(--brand)}
header{padding:48px 0 24px}
.kicker{display:inline-block;background:var(--brand-2);color:var(--brand);font-weight:600;font-size:13px;padding:4px 10px;border-radius:99px}
h1{font-size:clamp(28px,6vw,46px);line-height:1.1;margin:14px 0 10px;font-weight:800}
h1 span{color:var(--brand)}
.lead{font-size:clamp(16px,2.4vw,19px);color:var(--muted);max-width:680px;margin:0}
.cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:12px;font-weight:600;text-decoration:none}
.btn.primary{background:var(--brand);color:#fff}
.btn.ghost{border:1.5px solid var(--line);color:var(--ink);background:var(--card)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:28px 0 8px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}
.stat b{display:block;font-size:22px;font-weight:800}
.stat small{color:var(--muted);font-size:13px}
h2{font-size:24px;margin:44px 0 6px;font-weight:800}
.sec-sub{color:var(--muted);margin:0 0 18px}
.flow{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;overflow-x:auto}
.flow svg{display:block;min-width:640px;width:100%;height:auto}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.case{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:8px}
.case .ico{width:40px;height:40px;border-radius:10px;background:var(--brand-2);display:grid;place-items:center;font-size:20px}
.case h3{margin:2px 0 0;font-size:17px}
.case p{margin:0;color:var(--muted);font-size:14.5px}
.case ul{margin:0;padding-left:18px;font-size:14px}
.case li{margin:2px 0}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px}
.tag{background:var(--chip);color:var(--ink);font-size:12px;padding:3px 8px;border-radius:6px}
.hl{color:var(--accent);font-weight:600}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;counter-reset:s}
.step{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;position:relative}
.step::before{counter-increment:s;content:counter(s);position:absolute;top:14px;right:14px;width:26px;height:26px;border-radius:50%;background:var(--brand);color:#fff;font-weight:800;font-size:13px;display:grid;place-items:center}
.step b{display:block;margin-bottom:4px;padding-right:30px}
.step span{color:var(--muted);font-size:14px}
.stack{display:flex;flex-wrap:wrap;gap:8px}
.stack span{background:var(--card);border:1px solid var(--line);padding:6px 10px;border-radius:8px;font-size:13.5px;font-weight:600}
.about{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px}
footer{padding:40px 0 56px;color:var(--muted);font-size:14px}
.end{background:var(--brand);color:#fff;border-radius:18px;padding:24px;margin-top:44px}
.end h2{margin:0 0 6px;color:#fff}
.end p{margin:0 0 14px;opacity:.9}
.end .btn{background:#fff;color:#0e7c66}
:root[data-theme="dark"] .btn.primary,:root[data-theme="dark"] .end{color:#04221b}
:root[data-theme="dark"] .end h2{color:#04221b}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .btn.primary,:root:not([data-theme="light"]) .end,:root:not([data-theme="light"]) .end h2{color:#04221b}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <span class="kicker">Transformação digital com IA · Produto e agilidade</span>
  <h1>Do <span>processo de negócio</span> ao <span>resultado medido</span>, com IA no meio do caminho.</h1>
  <p class="lead">Sou Samuel Mota. Faço a ponte entre as áreas de negócio e o time de desenvolvimento: levanto o processo com quem opera, priorizo por impacto e esforço, escrevo o backlog e acompanho a entrega até o número aparecer.</p>
  <div class="cta">
    <a class="btn primary" href="https://www.linkedin.com/in/samuel--mota">LinkedIn</a>
    <a class="btn ghost" href="mailto:samuelmota124@gmail.com">E-mail</a>
    <a class="btn ghost" href="https://wa.me/5521969847330">WhatsApp</a>
  </div>
  <div class="stats">
    <div class="stat"><b class="hl">99% · 16 h/semana</b><small>precisão e horas poupadas no faturamento de uma contabilidade (Power Automate + IA)</small></div>
    <div class="stat"><b>Do zero à produção</b><small>Product Owner de uma plataforma IoT multi-tenant</small></div>
    <div class="stat"><b>8 famílias · 4 fabricantes</b><small>de sensores integrados por um canal único</small></div>
    <div class="stat"><b>Dezenas</b><small>de clientes B2B atendidos pela minha empresa de automação e IA</small></div>
  </div>
</header>

<section>
  <h2>Como eu conduzo uma frente</h2>
  <p class="sec-sub">O mesmo caminho em todo projeto, e ele recomeça a cada entrega.</p>
  <div class="flow" role="img" aria-label="Fluxo: processo como é hoje, oportunidade priorizada por impacto e esforço, backlog com histórias e critérios de aceite, entrega validada com o usuário, valor medido; o retorno do usuário volta para o backlog">
    <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13">
      <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
      <g style="color:var(--muted)" stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#a)"><path d="M160 80 H192"/><path d="M342 80 H374"/><path d="M524 80 H556"/><path d="M706 80 H738"/><path d="M813 115 V178 H449 V123"/></g>
      <g><rect x="10" y="45" width="150" height="70" rx="12" fill="var(--brand-2)" stroke="var(--brand)"/><text x="85" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Processo</text><text x="85" y="96" text-anchor="middle" fill="var(--muted)">como é hoje</text><rect x="192" y="45" width="150" height="70" rx="12" fill="var(--card)" stroke="var(--line)"/><text x="267" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Oportunidade</text><text x="267" y="96" text-anchor="middle" fill="var(--muted)">impacto × esforço</text><rect x="374" y="45" width="150" height="70" rx="12" fill="var(--card)" stroke="var(--line)"/><text x="449" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Backlog</text><text x="449" y="96" text-anchor="middle" fill="var(--muted)">histórias e aceite</text><rect x="556" y="45" width="150" height="70" rx="12" fill="var(--card)" stroke="var(--line)"/><text x="631" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Entrega</text><text x="631" y="96" text-anchor="middle" fill="var(--muted)">validada com usuário</text><rect x="738" y="45" width="150" height="70" rx="12" fill="var(--brand-2)" stroke="var(--brand)"/><text x="813" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Valor</text><text x="813" y="96" text-anchor="middle" fill="var(--muted)">horas, precisão, adoção</text>
        <rect x="520" y="160" width="220" height="36" rx="10" fill="var(--card)" stroke="var(--accent)" stroke-dasharray="5 4"/>
        <text x="630" y="183" text-anchor="middle" fill="var(--ink)" font-weight="700">retorno do usuário</text>
      </g>
    </svg>
  </div>
</section>

<section>
  <h2>O que eu entrego nessa função</h2>
  <p class="sec-sub">Seis frentes, cada uma com um caso real.</p>
  <div class="grid"><article class="case"><div class="ico">🗺️</div><h3>Mapeamento de processos</h3><p>Sento com quem opera, desenho como o processo é hoje e como deve ficar.</p><ul><li>Faturamento de uma contabilidade: PDF chegava por e-mail e era digitado à mão no Excel</li><li>Mapeei o passo a passo e achei onde a IA resolvia</li><li>Escolho o que automatizar por impacto e esforço</li></ul><div class="tags"><span class="tag">Processo atual e futuro</span><span class="tag">Priorização</span></div></article><article class="case"><div class="ico">🧭</div><h3>Descoberta e MVP</h3><p>Antes de construir, defino com a área o menor escopo que já entrega valor.</p><ul><li>Discovery com a área e proposta de entrega por marcos</li><li>Na plataforma IoT, priorizei o canal único de ingestão antes de novas funções</li><li>Isso reduziu o esforço de cada nova integração</li></ul><div class="tags"><span class="tag">MVP</span><span class="tag">Roadmap</span><span class="tag">Escopo</span></div></article><article class="case"><div class="ico">📋</div><h3>Product Owner</h3><p>Dono do backlog de uma plataforma multi-tenant, do zero à produção.</p><ul><li>Visão de produto, roadmap e backlog priorizado</li><li>User stories com critérios de aceite</li><li>Validação das entregas com os usuários</li></ul><div class="tags"><span class="tag">Backlog</span><span class="tag">User stories</span><span class="tag">Critérios de aceite</span></div></article><article class="case"><div class="ico">🤝</div><h3>Ponte entre áreas</h3><p>Traduzo a necessidade do negócio em requisito claro para o time de desenvolvimento.</p><ul><li>Comercial, suporte, operação, rede e segurança na mesma conversa</li><li>Fabricantes e fornecedores externos</li><li>Inglês avançado para reuniões com outros países</li></ul><div class="tags"><span class="tag">Stakeholders</span><span class="tag">Requisitos</span><span class="tag">Inglês</span></div></article><article class="case"><div class="ico">📏</div><h3>Valor medido</h3><p>Entrega só conta quando o número aparece.</p><ul><li>99% de precisão e 16 horas por semana economizadas no faturamento</li><li>Agente validador que dá nota de 1 a 10 a cada conversa de um agente de IA</li><li>Analisei só as notas baixas e corrigi o erro mais comum</li></ul><div class="tags"><span class="tag">Horas economizadas</span><span class="tag">Precisão</span><span class="tag">Qualidade</span></div></article><article class="case"><div class="ico">🤖</div><h3>Automação com IA</h3><p>Mão na massa: sei o que a IA faz bem porque eu mesmo construo.</p><ul><li>Agentes de IA no WhatsApp: vendas, agendamento e qualificação de leads</li><li>Fluxos com tratamento de erro, retentativas e monitoramento</li><li>Integrações por API com CRMs, Jira e Trello</li></ul><div class="tags"><span class="tag">Agentes e LLMs</span><span class="tag">n8n</span><span class="tag">Power Automate</span><span class="tag">RAG</span></div></article></div>
</section>

<section>
  <h2>Casos</h2>
  <p class="sec-sub">Problema, o que fiz e o resultado.</p>
  <div class="steps">
    <div class="step"><b>Faturamento de contabilidade</b><span>A equipe digitava no Excel os dados de PDFs que chegavam por e-mail. Automatizei com Power Automate e OCR com IA. Resultado: 99% de precisão e 16 horas por semana de volta para a equipe.</span></div>
    <div class="step"><b>Plataforma IoT</b><span>Uma operadora de telecom precisava de uma plataforma única para sensores de vários fabricantes. Como Product Owner, levei do zero à produção, com alertas por WhatsApp e e-mail e fatura mensal por unidade.</span></div>
    <div class="step"><b>Agente de IA para turismo</b><span>O agente errava quando o cliente mudava a ordem das informações. Criei um agente validador com nota de 1 a 10, simulei conversas e corrigi o erro mais comum: confundir "janeiro" com "Rio de Janeiro".</span></div>
    <div class="step"><b>Projetos de automação</b><span>Sete projetos com n8n e agentes de IA, com a arquitetura de cada um. <a href="/automacao">Ver a página de automação →</a></span></div>
  </div>
</section>

<section>
  <h2>Ferramentas</h2>
  <div class="stack">
    <span>Backlog e user stories</span><span>Trello</span><span>Notion</span><span>ClickUp</span><span>Integração com Jira</span><span>Power Automate</span><span>n8n</span><span>Agentes de IA</span><span>RAG</span><span>OCR com IA</span><span>APIs REST</span><span>Python</span><span>SQL</span><span>Power BI</span>
  </div>
</section>

<section>
  <h2>Sobre mim</h2>
  <div class="about">
    <p style="margin:0">Especialista em desenvolvimento de produto e fundador de uma empresa de automação e IA. Formação em Data Science &amp; Machine Learning pelo MIT (2023) e curso de Gestão Ágil 2.0 (2024). Inglês avançado. Antes da tecnologia, 10 anos na Marinha como técnico em elétrica e supervisor de equipes.</p>
  </div>
</section>

<div class="end">
  <h2>Vamos conversar?</h2>
  <p>Me conte qual processo vocês querem transformar primeiro.</p>
  <a class="btn" href="https://www.linkedin.com/in/samuel--mota">Chamar no LinkedIn</a>
</div>

<footer>Samuel Aguiar da Mota · samuelmota124@gmail.com · <a href="https://samuel.simia.digital">samuel.simia.digital</a></footer>
</div>
</body>
</html>
`;

export const dynamic = 'force-static'

export function GET() {
  return new Response(HTML, { headers: { 'content-type': 'text/html; charset=utf-8' } })
}
