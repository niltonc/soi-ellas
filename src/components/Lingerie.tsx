import foto from '../assets/lingerie-renda.webp'

/**
 * Conjunto de renda vinho, em foto com fundo transparente: a renda deixa ver o papel de seda por baixo.
 *
 * Para trocar por uma peça real da coleção: fotografe de cima, sobre fundo branco liso, e rode
 *   node scripts/recortar-foto.cjs sua-foto.png src/assets/lingerie-renda.webp 920
 * (o script precisa do pacote `sharp`: npm install --no-save sharp).
 * Se a proporção mudar, ajuste width/height abaixo e `aspect-ratio` de .lingerie em box.css.
 */
export function Lingerie() {
  return (
    <img
      className="lingerie__art"
      src={foto}
      width={920}
      height={1090}
      alt="Conjunto de sutiã e calcinha de renda vinho com lacinhos de cetim"
      decoding="async"
      draggable={false}
    />
  )
}
