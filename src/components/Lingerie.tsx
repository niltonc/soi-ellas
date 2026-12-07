import type { CSSProperties } from "react";
import sutia from "../assets/lingerie-sutia.webp";
import calcinha from "../assets/lingerie-calcinha.webp";

/**
 * Conjunto de renda vinho em duas fotos com fundo transparente (a renda deixa ver o papel de seda).
 * Cada peça é animada separada: sobe no seu tempo, balança com o scroll, flutua e acompanha o mouse.
 * As poses vêm das variáveis CSS --rise-a / --rise-b / --sway / --px / --py (veja Unboxing.tsx e box.css).
 *
 * Para trocar por uma peça real da coleção: fotografe o conjunto de cima, sobre fundo branco liso, e rode
 *   node scripts/recortar-foto.cjs sua-foto.png src/assets/lingerie-renda.webp 920
 *   node scripts/separar-pecas.cjs src/assets/lingerie-renda.webp src/assets
 * (os scripts precisam do pacote `sharp`: npm install --no-save sharp).
 * O segundo script imprime left/top/width/height de cada peça: copie para .peca--sutia e .peca--calcinha.
 */
const pecas = [
  { nome: "sutia", src: sutia, w: 900, h: 616 },
  { nome: "calcinha", src: calcinha, w: 867, h: 411 },
];

export function Lingerie() {
  return (
    <>
      {pecas.map((p) => (
        <div key={p.nome} className={`peca peca--${p.nome}`}>
          <div className="peca__flutua">
            <img
              className="peca__foto"
              src={p.src}
              width={p.w}
              height={p.h}
              alt=""
              decoding="async"
              draggable={false}
            />
            {/* reflexo de luz que corre só sobre os fios da renda */}
            <div
              className="peca__brilho"
              style={{ "--mascara": `url(${p.src})` } as CSSProperties}
            />
          </div>
        </div>
      ))}
    </>
  );
}
