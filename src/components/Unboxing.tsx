import { useEffect, useRef, useState } from "react";
import {
  motion,
  easeInOut,
  easeOut,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { contatos } from "../site.config";
import { GiftBox } from "./GiftBox";

/**
 * Roteiro do scroll (0 → 1 ao longo da seção):
 *  0.00  caixa fechada, vista de lado · "Bem-vinda"
 *  0.06  a câmera sobe e a caixa gira de frente
 *  0.26  a tampa levanta e vai se apoiar atrás da caixa
 *  0.52  o papel de seda abre
 *  0.68  a lingerie sobe da caixa: primeiro o sutiã, logo depois a calcinha
 *  0.82  "Em breve, abriremos"
 */
const suave = { ease: easeInOut };

function useCaption(
  p: MotionValue<number>,
  entra: [number, number] | null,
  sai: [number, number] | null,
) {
  const pontos: number[] = [];
  const opac: number[] = [];
  const desloc: number[] = [];
  if (entra) {
    pontos.push(entra[0], entra[1]);
    opac.push(0, 1);
    desloc.push(28, 0);
  } else {
    pontos.push(0);
    opac.push(1);
    desloc.push(0);
  }
  if (sai) {
    pontos.push(sai[0], sai[1]);
    opac.push(1, 0);
    desloc.push(0, -28);
  }
  const opacity = useTransform(p, pontos, opac);
  const y = useTransform(p, pontos, desloc, { ease: easeOut });
  const visibility = useTransform(opacity, (o) =>
    o < 0.01 ? "hidden" : "visible",
  );
  return { opacity, y, visibility } as MotionStyle;
}

export function Unboxing() {
  const ref = useRef<HTMLElement>(null);
  const parado = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const fim = useMotionValue(1);
  // Com "reduzir movimento" ligado, a cena já aparece aberta e não acompanha o scroll.
  const p = parado ? fim : scrollYProgress;

  // câmera
  const camRx = useTransform(p, [0.04, 0.34, 0.78], [60, 48, 42], suave);
  const camRz = useTransform(p, [0.04, 0.34, 0.7], [-28, -10, 0], suave);
  const camS = useTransform(p, [0.04, 0.34, 0.9], [0.92, 0.96, 0.8], suave);
  const camY = useTransform(
    p,
    [0.04, 0.34, 0.56, 0.9],
    [0.02, 0.08, 0.3, 0.34],
    suave,
  );

  // tampa (em unidades da largura da caixa, e graus)
  const lidZ = useTransform(
    p,
    [0.26, 0.36, 0.45, 0.54],
    [0, 0.34, 0.27, 0.125],
    suave,
  );
  const lidY = useTransform(
    p,
    [0.26, 0.36, 0.45, 0.54],
    [0, 0, -0.36, -0.74],
    suave,
  );
  const lidR = useTransform(
    p,
    [0.26, 0.36, 0.45, 0.54],
    [0, -7, -36, -68],
    suave,
  );

  // papel de seda: a aba direita (a do lacre) abre primeiro
  const flapR = useTransform(p, [0.52, 0.66], [0, 1], suave);
  const flapL = useTransform(p, [0.56, 0.7], [0, 1], suave);

  // lingerie: cada peça sobe no seu tempo, com mola — passa um pouco do ponto e assenta, como tecido
  const mola = { stiffness: 70, damping: 8, mass: 0.7 };
  const riseA = useSpring(useTransform(p, [0.68, 0.86], [0, 1], suave), mola);
  const riseB = useSpring(useTransform(p, [0.73, 0.91], [0, 1], suave), mola);
  const sutia = useTransform(riseA, (v) => Math.max(0, v));
  const calcinha = useTransform(riseB, (v) => Math.max(0, v));

  // balanço: o tecido atrasa em relação ao scroll e oscila até parar
  const velocidade = useVelocity(scrollYProgress);
  const sway = useSpring(
    useTransform(velocidade, [-0.5, 0, 0.5], [9, 0, -9], { clamp: true }),
    { stiffness: 55, damping: 6, mass: 0.8 },
  );

  // o mouse inclina as peças (só em telas com mouse)
  const alvoX = useMotionValue(0);
  const alvoY = useMotionValue(0);
  const px = useSpring(alvoX, { stiffness: 60, damping: 14 });
  const py = useSpring(alvoY, { stiffness: 60, damping: 14 });
  useEffect(() => {
    if (parado) return;
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      alvoX.set((e.clientX / window.innerWidth) * 2 - 1);
      alvoY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, [parado, alvoX, alvoY]);

  // a flutuação contínua só liga depois que a lingerie sai da caixa
  const [solta, setSolta] = useState(false);
  useMotionValueEvent(sutia, "change", (v) => setSolta(v > 0.04));

  // luz que sai da caixa quando ela abre
  const glow = useTransform(p, [0.3, 0.56, 0.9], [0, 0.55, 1]);

  const cena = {
    "--cam-rx": camRx,
    "--cam-rz": camRz,
    "--cam-s": camS,
    "--cam-y": camY,
    "--lid-z": lidZ,
    "--lid-y": lidY,
    "--lid-r": lidR,
    "--flap-r": flapR,
    "--flap-l": flapL,
    "--rise": sutia,
    "--rise-a": sutia,
    "--rise-b": calcinha,
    "--sway": sway,
    "--px": px,
    "--py": py,
    "--glow": glow,
  } as unknown as MotionStyle;

  const capA = useCaption(p, null, [0.09, 0.16]);
  const capB = useCaption(p, [0.2, 0.27], [0.42, 0.49]);
  const capC = useCaption(p, [0.52, 0.59], [0.7, 0.77]);
  const capD = useCaption(p, [0.82, 0.9], null);
  const dica = useTransform(p, [0, 0.05], [1, 0]);

  const links = contatos();

  return (
    <section
      ref={ref}
      className={parado ? "unboxing is-static" : "unboxing"}
      aria-label="Abertura da caixa"
    >
      <div className="stage">
        <motion.div
          className={solta ? "scene is-solta" : "scene"}
          style={cena}
        >
          <div className="scene__glow" />
          <GiftBox />
        </motion.div>

        <div className="captions">
          <motion.div className="caption caption--abertura" style={capA}>
            <h1>Bem-vinda à ellas.</h1>
            <p>
              Lingerie para você se sentir linda num dia comum, e não só nos
              especiais. A loja abre em breve
              {parado
                ? ", e a primeira caixa já está aberta aqui ao lado."
                : ". Enquanto isso, a primeira caixa é sua: role a página e abra."}
            </p>
          </motion.div>

          <motion.div className="caption" style={capB}>
            <h2>Soie &amp; soi: seda e si mesma.</h2>
            <p>
              Renda macia, que abraça sem apertar, e um caimento que valoriza o
              seu corpo do jeito que ele é. É isso que soie &amp; soi quer
              dizer: a seda, e você.
            </p>
          </motion.div>

          <motion.div className="caption" style={capC}>
            <h2>Um presente de você para você.</h2>
            <p>
              É assim que a sua peça chega: dobrada com cuidado. Porque abrir a
              caixa também faz parte do prazer.
            </p>
          </motion.div>

          <motion.div className="caption caption--final" style={capD}>
            <h2>Em breve, abriremos.</h2>
            <p>
              Estamos nos últimos ajustes para receber você. A próxima caixa a
              ser aberta pode ser a sua.
            </p>
            {links.length > 0 && (
              <ul className="contatos">
                {links.map((c) => (
                  <li key={c.href}>
                    <a href={c.href} target="_blank" rel="noreferrer">
                      {c.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>

        <motion.p className="dica" style={{ opacity: dica }} aria-hidden="true">
          Role para abrir
          <span className="dica__fio" />
        </motion.p>
      </div>
    </section>
  );
}
