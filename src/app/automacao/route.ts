// Página de apresentação (automação com n8n e IA), servida como HTML próprio, fora do layout do site.
const HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Samuel Mota · Automação</title>
<meta name="description" content="Automações com n8n e agentes de IA no WhatsApp que vendem, agendam e atendem. Samuel Mota, fundador da Integrai · SIMIA.">
<meta property="og:url" content="https://samuel.simia.digital/automacao">
<link rel="canonical" href="https://samuel.simia.digital/automacao">
<meta property="og:type" content="website">
<meta property="og:title" content="Samuel Mota · Automação com n8n e IA">
<meta property="og:description" content="Agentes de IA no WhatsApp, integrações e automações de ponta a ponta. Veja os projetos.">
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
  <span class="kicker">Integrai · SIMIA · Automação e IA</span>
  <h1>Automações com <span>n8n</span> e agentes de IA que <span>vendem, agendam e atendem</span> pelo WhatsApp.</h1>
  <p class="lead">Sou Samuel Mota. Entro no processo da empresa, acho o trabalho manual que trava a operação e entrego o fluxo funcionando, com tratamento de erro, monitoramento e a equipe treinada.</p>
  <div class="cta">
    <a class="btn primary" href="https://wa.me/5521969847330">💬 Falar no WhatsApp</a>
    <a class="btn ghost" href="https://www.linkedin.com/in/samuel--mota">LinkedIn</a>
    <a class="btn ghost" href="mailto:samuelmota124@gmail.com">E-mail</a>
  </div>
  <div class="stats">
    <div class="stat"><b>Dezenas</b><small>de clientes B2B atendidos pela minha empresa</small></div>
    <div class="stat"><b>Meta Tech Provider</b><small>integrações homologadas com a WhatsApp Business API</small></div>
    <div class="stat"><b>n8n self-hosted</b><small>com tratamento de erro, retentativas e monitoramento</small></div>
    <div class="stat"><b class="hl">99% · 16 h/semana</b><small>precisão e horas poupadas no faturamento de uma contabilidade (Power Automate + IA)</small></div>
  </div>
</header>

<section>
  <h2>Como um agente meu funciona</h2>
  <p class="sec-sub">Exemplo real de arquitetura: o cliente manda mensagem e o fluxo resolve sozinho, ou passa para uma pessoa.</p>
  <div class="flow" role="img" aria-label="Fluxo: mensagem no WhatsApp, entende a intenção, agente de IA consulta base e sistemas, executa a ação, valida e responde, ou passa para humano">
    <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13">
      <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
      <g style="color:var(--muted)" stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#a)">
        <path d="M150 80 H190"/><path d="M330 80 H370"/><path d="M530 80 H570"/><path d="M710 80 H750"/>
        <path d="M450 112 V150"/>
      </g>
      <g>
        <rect x="10" y="45" width="140" height="70" rx="12" fill="var(--brand-2)" stroke="var(--brand)"/>
        <text x="80" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">WhatsApp</text>
        <text x="80" y="96" text-anchor="middle" fill="var(--muted)">texto ou áudio</text>

        <rect x="190" y="45" width="140" height="70" rx="12" fill="var(--card)" stroke="var(--line)"/>
        <text x="260" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Entende</text>
        <text x="260" y="96" text-anchor="middle" fill="var(--muted)">classifica intenção</text>

        <rect x="370" y="45" width="160" height="70" rx="12" fill="var(--card)" stroke="var(--brand)" stroke-width="2"/>
        <text x="450" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Agente de IA</text>
        <text x="450" y="96" text-anchor="middle" fill="var(--muted)">memória + base (RAG)</text>

        <rect x="570" y="45" width="140" height="70" rx="12" fill="var(--card)" stroke="var(--line)"/>
        <text x="640" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Executa</text>
        <text x="640" y="96" text-anchor="middle" fill="var(--muted)">PIX · agenda · CRM</text>

        <rect x="750" y="45" width="140" height="70" rx="12" fill="var(--brand-2)" stroke="var(--brand)"/>
        <text x="820" y="76" text-anchor="middle" fill="var(--ink)" font-weight="700">Responde</text>
        <text x="820" y="96" text-anchor="middle" fill="var(--muted)">humanizado</text>

        <rect x="340" y="150" width="220" height="56" rx="12" fill="var(--card)" stroke="var(--accent)" stroke-dasharray="5 4"/>
        <text x="450" y="174" text-anchor="middle" fill="var(--ink)" font-weight="700">Fugiu do previsto?</text>
        <text x="450" y="193" text-anchor="middle" fill="var(--muted)">passa para um atendente</text>
      </g>
    </svg>
  </div>
</section>

<section>
  <h2>Projetos com n8n</h2>
  <p class="sec-sub">Fluxos que construí e coloquei em uso para clientes e para produtos próprios.</p>
  <div class="grid">

    <article class="case">
      <div class="ico">🛒</div>
      <h3>Agente que vende pelo WhatsApp com PIX</h3>
      <p>Atende, tira dúvidas, fecha a venda e gera o PIX sem ninguém da equipe.</p>
      <ul>
        <li>Classifica a intenção e humaniza as respostas</li>
        <li>Responde em áudio quando faz sentido</li>
        <li>Botão liga/desliga do bot e repescagem de conversas paradas</li>
      </ul>
      <div class="tags"><span class="tag">n8n</span><span class="tag">Evolution API</span><span class="tag">OpenAI</span><span class="tag">ElevenLabs</span><span class="tag">Redis</span><span class="tag">Supabase</span></div>
    </article>

    <article class="case">
      <div class="ico">✈️</div>
      <h3>Multiagente para agência de viagens</h3>
      <p>Faz a cotação da viagem do primeiro contato até o fechamento.</p>
      <ul>
        <li>Memória de longo prazo de cada cliente</li>
        <li>Agente validador dá nota de 1 a 10 a cada conversa</li>
        <li>Com isso achei e corrigi o erro mais comum: "janeiro" × "Rio de Janeiro"</li>
      </ul>
      <div class="tags"><span class="tag">n8n</span><span class="tag">Agentes OpenAI</span><span class="tag">Redis</span><span class="tag">Supabase</span><span class="tag">Gmail</span></div>
    </article>

    <article class="case">
      <div class="ico">📅</div>
      <h3>Agendamento com IA</h3>
      <p>O cliente marca, remarca e tira dúvidas pelo WhatsApp, e a agenda se atualiza sozinha.</p>
      <ul>
        <li>Clínica odontológica, com base de conhecimento da própria clínica</li>
        <li>Inscrições em evento esportivo, com resposta em áudio</li>
        <li>Integração com Google Calendar</li>
      </ul>
      <div class="tags"><span class="tag">n8n</span><span class="tag">Google Calendar</span><span class="tag">RAG</span><span class="tag">ElevenLabs</span></div>
    </article>

    <article class="case">
      <div class="ico">🎓</div>
      <h3>Operação completa de escola online</h3>
      <p>Vendas, pagamentos, CRM e atendimento conectados em uma única malha de automações.</p>
      <ul>
        <li>Pagamentos: Hotmart, Guru, Pagar.me, Stripe e Asaas</li>
        <li>Agentes de atendimento, inclusive em espanhol para a América Latina</li>
        <li>Filas de mensagens para aguentar volume</li>
      </ul>
      <div class="tags"><span class="tag">n8n</span><span class="tag">WhatsApp API oficial</span><span class="tag">Kommo</span><span class="tag">RabbitMQ</span><span class="tag">Supabase</span><span class="tag">Brevo</span></div>
    </article>

    <article class="case">
      <div class="ico">🎯</div>
      <h3>Leads qualificados direto no CRM</h3>
      <p>Captura contatos, a IA separa quem tem perfil e o lead já chega organizado para o comercial.</p>
      <ul>
        <li>Leads do Instagram qualificados para o CRM</li>
        <li>Prospecção B2B: perfis do LinkedIn classificados por IA, enviados ao Pipedrive com e-mail personalizado</li>
      </ul>
      <div class="tags"><span class="tag">n8n</span><span class="tag">OpenAI</span><span class="tag">Pipedrive</span><span class="tag">Instagram Graph API</span></div>
    </article>

    <article class="case">
      <div class="ico">🔐</div>
      <h3>Login por código no WhatsApp</h3>
      <p>Cadastro e acesso com código enviado pelo WhatsApp oficial, sem senha.</p>
      <ul>
        <li>Integração direta com a Graph API da Meta</li>
        <li>Base para os agentes saberem quem é o cliente</li>
      </ul>
      <div class="tags"><span class="tag">n8n</span><span class="tag">WhatsApp Cloud API</span><span class="tag">Webhook</span><span class="tag">MySQL</span></div>
    </article>

    <article class="case">
      <div class="ico">🖼️</div>
      <h3>IntegrAImagem (produto próprio)</h3>
      <p>A pessoa manda a foto do produto no WhatsApp e recebe um post pronto, com o fundo trocado por IA.</p>
      <div class="tags"><span class="tag">n8n</span><span class="tag">WhatsApp Cloud API</span><span class="tag">OpenAI</span><span class="tag">Photoroom</span><span class="tag">AWS S3</span></div>
    </article>

  </div>
</section>

<section>
  <h2>Como eu trabalho</h2>
  <p class="sec-sub">Do problema ao resultado medido.</p>
  <div class="steps">
    <div class="step"><b>Diagnóstico</b><span>Entendo a rotina e acho onde está o retrabalho antes de propor qualquer coisa.</span></div>
    <div class="step"><b>Fluxo</b><span>Desenho e construo a automação ou o agente, integrando os sistemas por API.</span></div>
    <div class="step"><b>Teste</b><span>Testo com casos reais e corrijo os erros mais comuns antes de liberar.</span></div>
    <div class="step"><b>Operação</b><span>Logs, alertas e retentativas, e a equipe treinada para usar no dia a dia.</span></div>
  </div>
</section>

<section>
  <h2>Ferramentas</h2>
  <div class="stack">
    <span>n8n</span><span>WhatsApp Cloud API</span><span>Evolution API</span><span>OpenAI</span><span>RAG</span><span>Supabase</span><span>Redis</span><span>MySQL</span><span>PostgreSQL</span><span>Google Calendar</span><span>Kommo</span><span>Pipedrive</span><span>Hotmart</span><span>Asaas</span><span>Stripe</span><span>Power Automate</span><span>Python</span><span>Docker</span>
  </div>
</section>

<section>
  <h2>Sobre mim</h2>
  <div class="about">
    <p style="margin:0">Fundador da Integrai · SIMIA, empresa de automação e IA. Também desenvolvo em Python/Django e já coloquei em produção uma plataforma de monitoramento IoT com alertas por WhatsApp. Formação em Data Science &amp; Machine Learning pelo MIT (2023). Antes da tecnologia, 10 anos na Marinha como técnico em elétrica e supervisor de equipes.</p>
  </div>
</section>

<div class="end">
  <h2>Vamos conversar?</h2>
  <p>Me conte o processo que mais toma tempo na sua empresa.</p>
  <a class="btn" href="https://wa.me/5521969847330">💬 Chamar no WhatsApp</a>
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
