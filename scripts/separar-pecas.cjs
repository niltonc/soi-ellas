// Separa o conjunto em duas imagens (sutiã e calcinha) pelo vão entre as peças.
const sharp = require('sharp')
;(async () => {
  const src = process.argv[2], destino = process.argv[3]
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const linha = new Array(H).fill(0)
  for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 40) s++; linha[y] = s }
  // maior sequência de linhas vazias no miolo da imagem
  let melhor = [0, 0], ini = -1
  for (let y = Math.floor(H * 0.3); y < Math.floor(H * 0.85); y++) {
    if (linha[y] <= 2) { if (ini < 0) ini = y } else if (ini >= 0) { if (y - ini > melhor[1] - melhor[0]) melhor = [ini, y]; ini = -1 }
  }
  const corte = Math.round((melhor[0] + melhor[1]) / 2)
  const caixa = (y0, y1) => { let x0 = W, x1 = 0, a = y1, b = y0
    for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < a) a = y; if (y > b) b = y }
    const p = 6; return { left: Math.max(0, x0 - p), top: Math.max(y0, a - p), right: Math.min(W, x1 + p), bottom: Math.min(y1, b + p) } }
  const out = {}
  for (const [nome, y0, y1] of [['sutia', 0, corte], ['calcinha', corte, H]]) {
    const c = caixa(y0, y1)
    const r = await sharp(src).extract({ left: c.left, top: c.top, width: c.right - c.left, height: c.bottom - c.top }).webp({ quality: 82, alphaQuality: 88, effort: 6 }).toFile(`${destino}/lingerie-${nome}.webp`)
    out[nome] = { ...c, w: r.width, h: r.height, kb: Math.round(r.size / 1024),
      css: { left: +(100 * c.left / W).toFixed(2), top: +(100 * c.top / H).toFixed(2), width: +(100 * (c.right - c.left) / W).toFixed(2), height: +(100 * (c.bottom - c.top) / H).toFixed(2) } }
  }
  console.log(JSON.stringify({ W, H, vao: melhor, corte, ...out }, null, 1))
})()
