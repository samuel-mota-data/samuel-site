// Endereço antigo: a página agora é /transformacao (página completa, no layout do site).
// O deploy não apaga arquivos no servidor, então este arquivo fica só para redirecionar.
export function GET() {
  return new Response(null, { status: 308, headers: { Location: '/transformacao' } })
}
