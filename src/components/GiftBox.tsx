import { Logo } from '../brand/Logo'
import { Lingerie } from './Lingerie'

/**
 * A caixa do kit ellas, montada em 3D só com CSS:
 * tampa Vinho Profundo com o logo em Rosé Seda, fundo Vinho Elegante, papel de seda Rosé por dentro.
 *
 * Não tem estado próprio. Toda a pose vem de variáveis CSS definidas no elemento .scene
 * (veja Unboxing.tsx): câmera, tampa, abas do papel e a subida da lingerie.
 */
export function GiftBox() {
  return (
    <div className="box" aria-hidden="true">
      <div className="box__shadow" />

      <div className="base">
        <div className="base__floor" />
        <div className="wall wall--back" />
        <div className="wall wall--left" />
        <div className="wall wall--right" />
        <div className="wall wall--front" />

        <div className="bed" />
        <div className="lingerie-shadow" />
        <div className="lingerie">
          <Lingerie />
        </div>

        <div className="flap flap--left">
          <div className="flap__tip" />
        </div>
        <div className="flap flap--right">
          <div className="flap__tip">
            <div className="seal">
              <Logo versao="monograma" />
            </div>
          </div>
        </div>
      </div>

      <div className="lid">
        <div className="lid__skirt lid__skirt--back" />
        <div className="lid__skirt lid__skirt--left" />
        <div className="lid__skirt lid__skirt--right" />
        <div className="lid__skirt lid__skirt--front" />
        <div className="lid__top">
          {/* Em telas pequenas a assinatura cursiva some: o guia manda trocar pela versão "nome". */}
          <Logo versao="principal" className="lid__logo lid__logo--principal" />
          <Logo versao="nome" className="lid__logo lid__logo--nome" />
        </div>
      </div>
    </div>
  )
}
