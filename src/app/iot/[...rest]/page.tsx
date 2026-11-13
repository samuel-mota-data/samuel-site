import { permanentRedirect } from 'next/navigation'

// /iot/lab/split → /lab/split; qualquer outro /iot/... → /lab.
export default function IotRest({ params }: { params: { rest: string[] } }) {
  const r = params.rest
  if (r[0] === 'lab' && (r[1] === 'split' || r[1] === 'camara-fria')) permanentRedirect(`/lab/${r[1]}`)
  permanentRedirect('/lab')
}
