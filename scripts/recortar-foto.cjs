// Tira o fundo branco de uma foto de produto preservando a transparência da renda.
// uso: node recortar.cjs <entrada.png> <saida.webp> [largura]
const sharp = require('sharp')
const [, , entrada, saida, larguraArg] = process.argv
const LARGURA = Number(larguraArg || 1400)

;(async () => {
  const { data, info } = await sharp(entrada).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const out = Buffer.alloc(width * height * 4)
  let x0 = width, y0 = height, x1 = 0, y1 = 0
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    // o tecido é vinho: verde e azul baixos. Quanto mais claro o pixel, mais fundo branco ele tem.
    const m = Math.min(g, b)
    let a = (238 - m) / 158
    a = a < 0 ? 0 : a > 1 ? 1 : a
    if (a < 0.05) a = 0
    if (a > 0) {
      // desfaz a mistura com o branco para a borda não ficar esbranquiçada
      const inv = 1 / a
      out[j] = Math.max(0, Math.min(255, Math.round((r - (1 - a) * 255) * inv)))
      out[j + 1] = Math.max(0, Math.min(255, Math.round((g - (1 - a) * 255) * inv)))
      out[j + 2] = Math.max(0, Math.min(255, Math.round((b - (1 - a) * 255) * inv)))
      if (a > 0.15) {
        const p = j / 4, x = p % width, y = (p - x) / width
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
    out[j + 3] = Math.round(a * 255)
  }
  const pad = 24
  const left = Math.max(0, x0 - pad), top = Math.max(0, y0 - pad)
  const w = Math.min(width, x1 + pad) - left, h = Math.min(height, y1 + pad) - top
  const img = sharp(out, { raw: { width, height, channels: 4 } }).extract({ left, top, width: w, height: h }).resize({ width: LARGURA })
  const r = await img.webp({ quality: 82, alphaQuality: 88, effort: 6 }).toFile(saida)
  console.log(JSON.stringify({ recorte: { left, top, w, h }, saida: { width: r.width, height: r.height, kb: Math.round(r.size / 1024) } }))
})()
