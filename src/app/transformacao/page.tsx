import type { Metadata } from 'next'
import TdApp from '@/components/td/TdApp'

export const metadata: Metadata = {
  title: 'Samuel Mota · Transformação digital com IA, produto e agilidade',
  description:
    'Do processo de negócio ao valor medido: mapeamento de processos, priorização, backlog com user stories e automação com IA. Caso real com 99% de precisão e 16 horas por semana devolvidas.',
  alternates: { canonical: '/transformacao' },
  openGraph: {
    title: 'Samuel Mota · Transformação digital com IA',
    description: 'Do processo de negócio ao valor medido: processos, produto e automação com IA.',
    url: '/transformacao',
    images: ['/samuel.png'],
  },
}

export default function Page() {
  return <TdApp />
}
