// Método de cada ensaio: estudo → hipótese → dado → protocolo → resultado.
// Regra: o resultado diz se bateu ou não com o publicado. Sem dado real, diz que falta.

export type Verdict = 'ok' | 'no' | 'wait'
export type Step = { k: string; v: string; href?: string }
export type Method = { steps: Step[]; results: { verdict: Verdict; v: string }[] }

export const METHOD: Record<'split' | 'coldroom', Method> = {
  split: {
    steps: [
      {
        k: 'Artigo',
        v: 'de Oliveira et al., Data 2024 · split medido em laboratório (UFPB)',
        href: 'https://doi.org/10.3390/data9090106',
      },
      { k: 'Hipótese', v: 'Cada falha muda a corrente do compressor de um jeito que a física prevê.' },
      { k: 'Dado', v: 'Corrente e tensão medidas em 8 condições, dataset público.' },
      { k: 'Protocolo', v: 'Calibra com 3 falhas simples. Testa 5 que o modelo nunca viu.' },
    ],
    results: [
      { verdict: 'ok', v: 'Falhas duplas: erro de 0,6 a 6,3 pontos percentuais.' },
      { verdict: 'no', v: 'Filtro 50%: previsto −2%, medido +3%. Não se separa só pela corrente.' },
    ],
  },
  coldroom: {
    steps: [
      { k: 'Fonte', v: 'Manuais públicos de controladores: limites e atrasos dos alarmes.' },
      { k: 'Hipótese', v: 'Um digital twin saudável, no mesmo clima, avisa dias antes do alarme.' },
      { k: 'Dado', v: 'Simulação minuto a minuto, 60 dias.' },
      { k: 'Protocolo', v: 'Injeta falhas lentas e compara o 1º alerta com o 1º alarme.' },
    ],
    results: [{ verdict: 'wait', v: 'Ainda sem câmara real para comparar. Premissas a ajustar com dado de campo.' }],
  },
}
