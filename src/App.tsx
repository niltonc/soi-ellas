import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'
import { Logo } from './brand/Logo'
import { Unboxing } from './components/Unboxing'
import { site } from './site.config'

const ANO = new Date().getFullYear()

export default function App() {
  const parado = useReducedMotion() ?? false

  return (
    <>
      {/* Scroll suave. Fica desligado para quem pede menos movimento no sistema. */}
      {!parado && <ReactLenis root options={{ lerp: 0.09, wheelMultiplier: 0.9 }} />}

      <header className="topo">
        <Logo versao="monograma" titulo="ellas" className="topo__logo" />
      </header>

      <main>
        <Unboxing />
      </main>

      <footer className="rodape">
        <Logo versao="nome" titulo="ellas" className="rodape__logo" />
        <p>{site.categorias}.</p>
        <p className="rodape__legal">© {ANO} ellas. Todos os direitos reservados.</p>
      </footer>
    </>
  )
}
