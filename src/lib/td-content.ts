// Conteúdo da página /transformacao (PT e EN).
// Mesma regra do site: nada de marca, cliente ou tela real. Exemplos e visualizações são ilustrativos.

export type Lang = 'pt' | 'en'
export type Criterion = { given: string; when?: string; then: string }
export type Story = { id: string; story: string; criteria: Criterion[] }
export type MatrixItem = { label: string; impact: number; effort: number; main?: boolean }

export const td = {
  pt: {
    nav: { method: 'Método', role: 'Função', cases: 'Casos', cv: 'Experiência', contact: 'Contato' },
    hero: {
      kicker: 'Transformação digital com IA · Produto · Agilidade',
      title: ['Do processo de negócio', 'ao valor medido.'],
      lead: 'Faço a ponte entre as áreas de negócio e o time de desenvolvimento: mapeio o processo com quem opera, priorizo por impacto e esforço, escrevo o backlog e acompanho a entrega até o número aparecer.',
      path: ['processo', 'oportunidade', 'backlog', 'entrega', 'valor'],
      ctaMethod: 'Ver o método',
      ctaAuto: 'Projetos de automação',
      ctaContact: 'Falar comigo',
    },
    twin: {
      hud: 'processo · faturamento',
      sim: 'simulação',
      modes: ['Hoje', 'Com IA'],
      lanes: ['Pessoa', 'Sistema'],
      start: ['E-mail com PDF', 'entrada'],
      asis: [['Abre o e-mail', 'manual'], ['Lê o PDF', 'manual'], ['Digita no Excel', 'manual']],
      tobe: [['Captura o anexo', 'Power Automate'], ['IA lê o PDF', 'OCR com IA'], ['Preenche o Excel', 'sem digitação']],
      end: ['Faturamento', 'saída'],
      gain: ['+16 h', 'por semana de volta', 'para a equipe'],
      manual: 'trabalho manual',
      precision: '99% de precisão',
      hint: 'alterne para ver o antes e o depois',
      aria: 'Mapa do processo de faturamento: hoje, uma pessoa abre o e-mail, lê o PDF e digita no Excel; com IA, o fluxo captura o anexo, lê o PDF e preenche o Excel',
    },
    summary: {
      title: 'Em uma frase',
      text: 'Especialista de produto que também constrói: fui Product Owner de uma plataforma IoT do zero à produção e fundei uma empresa de automação e IA que atendeu dezenas de clientes.',
      facts: [
        ['99%', 'de precisão no faturamento automatizado com IA'],
        ['16 h', 'por semana devolvidas à equipe de um cliente'],
        ['0 → 1', 'plataforma IoT do zero à produção, como Product Owner'],
        ['MIT', 'Data Science & Machine Learning'],
      ],
    },
    method: {
      kicker: 'Método · caso real',
      title: 'Cinco passos, um caso de verdade',
      lead: 'O faturamento de um escritório de contabilidade, do levantamento ao resultado medido.',
      confidential: 'Caso e números reais. O mapa, a matriz e as histórias são exemplos montados para esta página, sem dados do cliente.',
      steps: [
        { tag: 'Mapear', title: 'Entender o processo com quem opera', text: 'Antes de falar de tecnologia, sento com a área e desenho a situação atual e a futura: quem faz, em que sistema e onde o tempo vai embora.' },
        { tag: 'Priorizar', title: 'Escolher por impacto e esforço', text: 'Nem tudo vale automatizar. Coloco cada oportunidade na matriz e começo pelo que devolve mais horas com menos esforço.' },
        { tag: 'Backlog', title: 'Escrever histórias que o time consegue entregar', text: 'Cada necessidade vira user story com critério de aceite claro. O time sabe o que construir e a área sabe o que vai receber.' },
        { tag: 'Entregar', title: 'Ciclos curtos, validados com quem usa', text: 'Entrego por marcos. A cada entrega o usuário valida, e o retorno dele volta para o backlog.' },
        { tag: 'Medir', title: 'Só conta quando o número aparece', text: 'Entrega feita não é resultado. Meço o que mudou para a área e levo o número para quem decide.' },
      ],
      sheet: {
        title: 'Ficha do processo',
        rows: [
          ['Processo', 'Faturamento'],
          ['Entrada', 'PDF que chega por e-mail'],
          ['Saída', 'Planilha Excel preenchida'],
          ['Dor', 'Horas de digitação toda semana'],
          ['Oportunidade', 'IA lê o PDF e preenche a planilha'],
        ],
        back: 'ver o antes e o depois',
      },
      matrix: {
        axes: ['esforço', 'impacto'],
        quadrants: ['Fazer primeiro', 'Planejar', 'Encaixar', 'Evitar'],
        levels: ['baixo', 'médio', 'alto'],
        note: 'Automações que já entreguei. Posições ilustrativas.',
        items: [
          { label: 'Faturamento: PDF → Excel', impact: 0.84, effort: 0.22, main: true },
          { label: 'Agendamento pelo WhatsApp', impact: 0.7, effort: 0.36 },
          { label: 'Qualificação de leads para o CRM', impact: 0.6, effort: 0.44 },
          { label: 'Vendas com PIX no WhatsApp', impact: 0.78, effort: 0.68 },
          { label: 'Cotação de viagem com multiagente', impact: 0.72, effort: 0.86 },
          { label: 'Login por código no WhatsApp', impact: 0.34, effort: 0.28 },
        ] as MatrixItem[],
      },
      stories: {
        label: 'Exemplo de backlog',
        criteriaTitle: 'Critérios de aceite',
        kw: ['Dado', 'Quando', 'Então'],
        items: [
          {
            id: 'US-01',
            story: 'Como analista do faturamento, quero que o PDF que chega por e-mail seja capturado sozinho, para não abrir e salvar anexo por anexo.',
            criteria: [
              { given: 'um e-mail com PDF na caixa do faturamento', when: 'ele chega', then: 'o fluxo salva o anexo sem ação manual' },
              { given: 'um e-mail sem anexo', then: 'nada é criado e o e-mail segue na caixa' },
            ],
          },
          {
            id: 'US-02',
            story: 'Como analista do faturamento, quero que a IA leia o PDF e preencha a planilha, para parar de digitar os dados à mão.',
            criteria: [
              { given: 'um PDF legível', when: 'o fluxo roda', then: 'cada campo vai para a coluna certa do Excel' },
              { given: 'um PDF que a IA não consegue ler', then: 'a linha fica marcada para conferência manual' },
            ],
          },
          {
            id: 'US-03',
            story: 'Como dono do escritório, quero ver a precisão da leitura e as horas economizadas, para decidir onde automatizar em seguida.',
            criteria: [
              { given: 'uma amostra conferida à mão', when: 'comparo com a leitura da IA', then: 'a precisão fica registrada' },
              { given: 'um mês de uso', then: 'as horas semanais de antes e depois ficam lado a lado' },
            ],
          },
        ] as Story[],
      },
      deliver: {
        cycle: ['Planejar', 'Construir', 'Validar', 'Ajustar'],
        center: 'ciclo curto',
        bullets: ['Entrega por marcos, combinada com a área', 'Tratamento de erro, retentativas e monitoramento antes de liberar', 'Documentação de cada entrega'],
      },
      measure: {
        stats: [
          { to: 99, suffix: '%', label: 'de precisão na leitura dos documentos' },
          { to: 16, suffix: ' h', label: 'por semana devolvidas à equipe' },
        ],
        note: 'Em agentes de IA, a medida é a qualidade: um agente validador dá nota de 1 a 10 a cada conversa.',
      },
    },
    role: {
      kicker: 'A função',
      title: 'O que a função pede e o que eu já fiz',
      items: [
        ['Mapeamento de processos', 'Levanto o processo com quem opera e desenho a situação atual e a futura. Foi assim no faturamento de uma contabilidade e nas automações que entreguei a dezenas de clientes.'],
        ['Descoberta e MVP', 'Discovery com a área, o menor escopo que já entrega valor e entrega por marcos. Na plataforma IoT, o canal único de ingestão veio antes de qualquer função nova.'],
        ['Product ownership', 'Visão, roadmap, backlog priorizado, user stories e critérios de aceite de uma plataforma multi-tenant, do zero à produção.'],
        ['Cadência e ferramentas', 'Ciclos curtos com validação de quem usa. Curso de Gestão Ágil 2.0; Trello, Notion e ClickUp no dia a dia; automações integradas a Jira e Trello.'],
        ['Gestão de stakeholders', 'Comercial, suporte, operação, rede e segurança na mesma conversa, além de fabricantes e fornecedores. Inglês avançado para times de outros países.'],
        ['Mensuração de valor', 'Horas economizadas, precisão e qualidade a cada entrega: 99% e 16 horas por semana no faturamento; nota de 1 a 10 por conversa em agentes de IA.'],
      ],
    },
    cases: {
      kicker: 'Casos',
      title: 'Problema, o que fiz, resultado',
      labels: ['Problema', 'O que fiz', 'Resultado'],
      items: [
        {
          tag: 'Automação com IA',
          title: 'Faturamento de contabilidade',
          rows: ['PDFs chegavam por e-mail e os dados iam para o Excel à mão.', 'Fluxo em Power Automate com OCR com IA, do e-mail à planilha.', '99% de precisão e 16 horas por semana de volta.'],
        },
        {
          tag: 'Produto',
          title: 'Plataforma IoT multi-tenant',
          rows: ['Sensores de vários fabricantes, cada um com seu formato e sua rede.', 'Como Product Owner, priorizei um canal único de ingestão antes de novas funções.', '8 famílias de sensores de 4 fabricantes em produção, com alertas por WhatsApp e e-mail.'],
        },
        {
          tag: 'Qualidade de IA',
          title: 'Agente de IA para turismo',
          rows: ['O agente se perdia quando o cliente mudava a ordem das informações.', 'Agente validador com nota de 1 a 10 e conversas simuladas para achar o padrão.', 'Erro mais comum corrigido: confundir "janeiro" com "Rio de Janeiro".'],
        },
      ],
      moreTitle: 'Para ir mais fundo',
      more: [
        { href: '/automacao', tag: 'Automação', title: 'n8n e agentes de IA', text: 'Sete projetos, com a arquitetura e as ferramentas de cada um.' },
        { href: '/', tag: 'Produto · IoT', title: 'Plataforma e digital twin', text: 'O caso de produto em detalhe, do sensor ao 3D.' },
        { href: '/lab', tag: 'Ensaios', title: 'Manutenção preditiva', text: 'Do artigo publicado ao ensaio repetível.' },
      ],
    },
    cv: {
      title: 'Experiência',
      jobs: [
        {
          org: 'Unifique',
          role: 'Especialista de Produto IoT (Product Owner)',
          period: 'dez 2025 — nov 2026',
          bullets: [
            'Visão, roadmap, backlog, user stories e critérios de aceite de uma plataforma multi-tenant, do zero à produção.',
            'Ponte entre fabricantes, rede, segurança, suporte, operação e comercial.',
            'Priorização por valor: o canal único de ingestão reduziu o esforço de cada nova integração.',
          ],
        },
        {
          org: 'Integrai · SIMIA',
          role: 'Fundador · Automação, IA e IoT',
          period: 'mai 2023 — atual',
          bullets: [
            'Do processo à entrega para dezenas de clientes: levantamento com a área, proposta por marcos e resultado medido.',
            'Automação do faturamento de uma contabilidade com Power Automate e OCR com IA: 99% de precisão e 16 horas por semana.',
            'Agentes de IA no WhatsApp para vendas, agendamento e qualificação de leads.',
          ],
        },
        {
          org: 'fuse IoT',
          role: 'Desenvolvedor de Software · IoT',
          period: 'mar 2024 — jul 2025',
          bullets: ['Dashboards, alarmes e relatórios por cliente em ambiente multi-tenant.'],
        },
        {
          org: 'Marinha do Brasil',
          role: 'Técnico em Elétrica · Supervisor Técnico',
          period: '2014 — 2024',
          bullets: ['Manutenção de painéis elétricos e motores; supervisão técnica de equipes.'],
        },
      ],
    },
    skills: {
      title: 'Competências',
      groups: [
        ['Produto e agilidade', ['Backlog e priorização', 'User stories', 'Critérios de aceite', 'Roadmap e MVP', 'Validação com usuários', 'Trello · Notion · ClickUp']],
        ['IA e automação', ['Agentes de IA e LLMs', 'RAG', 'OCR com IA', 'Power Automate', 'n8n', 'APIs REST', 'Python']],
        ['Dados e valor', ['SQL', 'Power BI', 'Python', 'Indicadores de resultado', 'Dashboards']],
      ] as [string, string[]][],
    },
    education: {
      title: 'Formação',
      items: [
        'MIT Professional Education — Data Science & Machine Learning (2023)',
        'Gestão Ágil 2.0 — MindMaster (2024)',
        'DataTech Florida — Data Science and AI in Action (2025)',
        'Tecnólogo em Internet das Coisas — Cruzeiro do Sul (cursando)',
        'Técnico em Eletrotécnica — ETEJK',
      ],
      langTitle: 'Idiomas',
      langs: ['Português — nativo', 'Inglês — avançado'],
    },
    contact: { title: 'Vamos conversar', text: 'Me conte qual processo vocês querem transformar primeiro.' },
    footer: 'Visualizações e exemplos são ilustrativos. Nenhum dado real de cliente é exibido.',
  },

  en: {
    nav: { method: 'Method', role: 'Role', cases: 'Cases', cv: 'Experience', contact: 'Contact' },
    hero: {
      kicker: 'Digital transformation with AI · Product · Agile',
      title: ['From the business process', 'to measured value.'],
      lead: 'I bridge business areas and the development team: I map the process with the people who run it, prioritize by impact and effort, write the backlog and follow the delivery until the number shows up.',
      path: ['process', 'opportunity', 'backlog', 'delivery', 'value'],
      ctaMethod: 'See the method',
      ctaAuto: 'Automation projects',
      ctaContact: 'Get in touch',
    },
    twin: {
      hud: 'process · invoicing',
      sim: 'simulation',
      modes: ['Today', 'With AI'],
      lanes: ['Person', 'System'],
      start: ['E-mail with PDF', 'input'],
      asis: [['Opens the e-mail', 'manual'], ['Reads the PDF', 'manual'], ['Types into Excel', 'manual']],
      tobe: [['Captures the file', 'Power Automate'], ['AI reads the PDF', 'AI-powered OCR'], ['Fills in Excel', 'no typing']],
      end: ['Invoicing', 'output'],
      gain: ['+16 h', 'per week back', 'to the team'],
      manual: 'manual work',
      precision: '99% accuracy',
      hint: 'toggle to see before and after',
      aria: 'Invoicing process map: today a person opens the e-mail, reads the PDF and types into Excel; with AI the flow captures the attachment, reads the PDF and fills in Excel',
    },
    summary: {
      title: 'In one sentence',
      text: 'A product specialist who also builds: I was Product Owner of an IoT platform from zero to production and founded an automation and AI company that served dozens of clients.',
      facts: [
        ['99%', 'accuracy in AI-automated invoicing'],
        ['16 h', 'per week given back to a client team'],
        ['0 → 1', 'IoT platform from zero to production, as Product Owner'],
        ['MIT', 'Data Science & Machine Learning'],
      ],
    },
    method: {
      kicker: 'Method · real case',
      title: 'Five steps, one real case',
      lead: 'Invoicing at an accounting firm, from discovery to measured result.',
      confidential: 'Real case and real numbers. The map, the matrix and the stories are examples built for this page, with no client data.',
      steps: [
        { tag: 'Map', title: 'Understand the process with the people who run it', text: 'Before talking about technology, I sit with the team and draw the current and the future state: who does what, in which system and where the time goes.' },
        { tag: 'Prioritize', title: 'Choose by impact and effort', text: 'Not everything is worth automating. I place each opportunity on the matrix and start with what gives back the most hours for the least effort.' },
        { tag: 'Backlog', title: 'Write stories the team can deliver', text: 'Each need becomes a user story with clear acceptance criteria. The team knows what to build and the business knows what it will get.' },
        { tag: 'Deliver', title: 'Short cycles, validated by the people who use it', text: 'I deliver in milestones. At each delivery the user validates, and the feedback goes back into the backlog.' },
        { tag: 'Measure', title: 'It only counts when the number shows up', text: 'A delivery is not a result. I measure what changed for the team and take the number to whoever decides.' },
      ],
      sheet: {
        title: 'Process sheet',
        rows: [
          ['Process', 'Invoicing'],
          ['Input', 'PDF arriving by e-mail'],
          ['Output', 'Filled Excel spreadsheet'],
          ['Pain', 'Hours of typing every week'],
          ['Opportunity', 'AI reads the PDF and fills the spreadsheet'],
        ],
        back: 'see before and after',
      },
      matrix: {
        axes: ['effort', 'impact'],
        quadrants: ['Do first', 'Plan', 'Fit in', 'Avoid'],
        levels: ['low', 'medium', 'high'],
        note: 'Automations I have delivered. Positions are illustrative.',
        items: [
          { label: 'Invoicing: PDF → Excel', impact: 0.84, effort: 0.22, main: true },
          { label: 'Scheduling on WhatsApp', impact: 0.7, effort: 0.36 },
          { label: 'Lead qualification into the CRM', impact: 0.6, effort: 0.44 },
          { label: 'Sales with PIX on WhatsApp', impact: 0.78, effort: 0.68 },
          { label: 'Multi-agent travel quotes', impact: 0.72, effort: 0.86 },
          { label: 'Code login on WhatsApp', impact: 0.34, effort: 0.28 },
        ] as MatrixItem[],
      },
      stories: {
        label: 'Backlog example',
        criteriaTitle: 'Acceptance criteria',
        kw: ['Given', 'When', 'Then'],
        items: [
          {
            id: 'US-01',
            story: 'As an invoicing analyst, I want the PDF that arrives by e-mail to be captured automatically, so I stop opening and saving attachments one by one.',
            criteria: [
              { given: 'an e-mail with a PDF in the invoicing inbox', when: 'it arrives', then: 'the flow saves the attachment with no manual action' },
              { given: 'an e-mail with no attachment', then: 'nothing is created and the e-mail stays in the inbox' },
            ],
          },
          {
            id: 'US-02',
            story: 'As an invoicing analyst, I want AI to read the PDF and fill the spreadsheet, so I stop typing the data by hand.',
            criteria: [
              { given: 'a readable PDF', when: 'the flow runs', then: 'each field lands in the right Excel column' },
              { given: 'a PDF the AI cannot read', then: 'the row is flagged for manual review' },
            ],
          },
          {
            id: 'US-03',
            story: 'As the firm owner, I want to see the reading accuracy and the hours saved, so I can decide where to automate next.',
            criteria: [
              { given: 'a sample checked by hand', when: 'I compare it with the AI reading', then: 'the accuracy is recorded' },
              { given: 'one month of use', then: 'weekly hours before and after sit side by side' },
            ],
          },
        ] as Story[],
      },
      deliver: {
        cycle: ['Plan', 'Build', 'Validate', 'Adjust'],
        center: 'short cycle',
        bullets: ['Delivery in milestones, agreed with the business area', 'Error handling, retries and monitoring before go-live', 'Documentation for every delivery'],
      },
      measure: {
        stats: [
          { to: 99, suffix: '%', label: 'accuracy reading the documents' },
          { to: 16, suffix: ' h', label: 'per week given back to the team' },
        ],
        note: 'For AI agents the measure is quality: a validator agent scores every conversation from 1 to 10.',
      },
    },
    role: {
      kicker: 'The role',
      title: 'What the role asks for and what I have done',
      items: [
        ['Process mapping', 'I map the process with the people who run it and draw the current and the future state. That is how I approached invoicing at an accounting firm and the automations I delivered to dozens of clients.'],
        ['Discovery and MVP', 'Discovery with the business area, the smallest scope that already delivers value, and delivery in milestones. On the IoT platform, the single ingestion channel came before any new feature.'],
        ['Product ownership', 'Vision, roadmap, prioritized backlog, user stories and acceptance criteria for a multi-tenant platform, from zero to production.'],
        ['Cadence and tools', 'Short cycles validated by the people who use the product. Agile Management 2.0 course; Trello, Notion and ClickUp day to day; automations integrated with Jira and Trello.'],
        ['Stakeholder management', 'Sales, support, operations, network and security in the same conversation, plus manufacturers and suppliers. Advanced English for teams in other countries.'],
        ['Measuring value', 'Hours saved, accuracy and quality at every delivery: 99% and 16 hours per week in invoicing; a 1 to 10 score per conversation for AI agents.'],
      ],
    },
    cases: {
      kicker: 'Cases',
      title: 'Problem, what I did, result',
      labels: ['Problem', 'What I did', 'Result'],
      items: [
        {
          tag: 'Automation with AI',
          title: 'Accounting firm invoicing',
          rows: ['PDFs arrived by e-mail and the data went into Excel by hand.', 'A Power Automate flow with AI-powered OCR, from the e-mail to the spreadsheet.', '99% accuracy and 16 hours per week given back.'],
        },
        {
          tag: 'Product',
          title: 'Multi-tenant IoT platform',
          rows: ['Sensors from several manufacturers, each with its own format and network.', 'As Product Owner, I prioritized a single ingestion channel before new features.', '8 sensor families from 4 manufacturers in production, with alerts by WhatsApp and e-mail.'],
        },
        {
          tag: 'AI quality',
          title: 'AI agent for a travel agency',
          rows: ['The agent got lost when the customer changed the order of the information.', 'A validator agent scoring 1 to 10, plus simulated conversations to find the pattern.', 'Most common error fixed: mixing up "janeiro" (January) and "Rio de Janeiro".'],
        },
      ],
      moreTitle: 'To go deeper',
      more: [
        { href: '/automacao', tag: 'Automation', title: 'n8n and AI agents', text: 'Seven projects, with the architecture and tools of each one (in Portuguese).' },
        { href: '/', tag: 'Product · IoT', title: 'Platform and digital twin', text: 'The product case in detail, from the sensor to 3D.' },
        { href: '/lab', tag: 'Experiments', title: 'Predictive maintenance', text: 'From the published paper to the repeatable experiment.' },
      ],
    },
    cv: {
      title: 'Experience',
      jobs: [
        {
          org: 'Unifique',
          role: 'IoT Product Specialist (Product Owner)',
          period: 'Dec 2025 — Nov 2026',
          bullets: [
            'Vision, roadmap, backlog, user stories and acceptance criteria for a multi-tenant platform, from zero to production.',
            'Bridge between manufacturers, network, security, support, operations and sales.',
            'Value-based prioritization: the single ingestion channel cut the effort of each new integration.',
          ],
        },
        {
          org: 'Integrai · SIMIA',
          role: 'Founder · Automation, AI and IoT',
          period: 'May 2023 — present',
          bullets: [
            'From process to delivery for dozens of clients: discovery with the business area, milestone-based proposals and measured results.',
            'Automated invoicing for an accounting firm with Power Automate and AI-powered OCR: 99% accuracy and 16 hours per week.',
            'AI agents on WhatsApp for sales, scheduling and lead qualification.',
          ],
        },
        {
          org: 'fuse IoT',
          role: 'Software Developer · IoT',
          period: 'Mar 2024 — Jul 2025',
          bullets: ['Dashboards, alarms and reports per client in a multi-tenant environment.'],
        },
        {
          org: 'Brazilian Navy',
          role: 'Electrical Technician · Technical Supervisor',
          period: '2014 — 2024',
          bullets: ['Maintenance of electrical panels and motors; technical supervision of teams.'],
        },
      ],
    },
    skills: {
      title: 'Skills',
      groups: [
        ['Product and agile', ['Backlog and prioritization', 'User stories', 'Acceptance criteria', 'Roadmap and MVP', 'User validation', 'Trello · Notion · ClickUp']],
        ['AI and automation', ['AI agents and LLMs', 'RAG', 'AI-powered OCR', 'Power Automate', 'n8n', 'REST APIs', 'Python']],
        ['Data and value', ['SQL', 'Power BI', 'Python', 'Outcome metrics', 'Dashboards']],
      ] as [string, string[]][],
    },
    education: {
      title: 'Education',
      items: [
        'MIT Professional Education — Data Science & Machine Learning (2023)',
        'Agile Management 2.0 — MindMaster (2024)',
        'DataTech Florida — Data Science and AI in Action (2025)',
        'Technologist degree in Internet of Things — Cruzeiro do Sul (in progress)',
        'Electrotechnics Technician — ETEJK',
      ],
      langTitle: 'Languages',
      langs: ['Portuguese — native', 'English — advanced'],
    },
    contact: { title: "Let's talk", text: 'Tell me which process you want to transform first.' },
    footer: 'Visuals and examples are illustrative. No real client data is shown.',
  },
}
