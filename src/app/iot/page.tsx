import { permanentRedirect } from 'next/navigation'

// /iot era um endereço antigo: os ensaios moram em /lab.
export default function Iot() {
  permanentRedirect('/lab')
}
