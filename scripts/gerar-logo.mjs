// Gera src/brand/logo-paths.ts a partir dos mestres do kit (src/assets/brand/*.svg).
// Rode quando o desenho do logo mudar no repo do logo:  node scripts/gerar-logo.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const origem = new URL('../src/assets/brand/', import.meta.url)
const destino = new URL('../src/brand/logo-paths.ts', import.meta.url)
const versoes = {
  principal: 'ellas-logo-principal.svg',
  nome: 'ellas-logo-nome.svg',
  monograma: 'ellas-monograma.svg',
}

const logos = {}
for (const [versao, arquivo] of Object.entries(versoes)) {
  const svg = readFileSync(new URL(arquivo, origem), 'utf8')
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1]
  const paths = [...svg.matchAll(/<path id="([^"]+)"[^>]*\sd="([^"]+)"/g)].map((m) => ({ id: m[1], d: m[2] }))
  logos[versao] = { viewBox, paths }
}

writeFileSync(
  destino,
  '// Gerado a partir de src/assets/brand/*.svg (mestres do kit ellas). Não edite os desenhos à mão.\n' +
    `export const LOGOS = ${JSON.stringify(logos, null, 1)} as const\n`,
)
console.log('logo-paths.ts atualizado:', Object.keys(logos).join(', '))
