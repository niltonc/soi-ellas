import type { SVGProps } from 'react'
import { LOGOS } from './logo-paths'

type Versao = keyof typeof LOGOS

type Props = Omit<SVGProps<SVGSVGElement>, 'viewBox'> & {
  /** principal: nome + coração + assinatura · nome: sem assinatura · monograma: e + coração */
  versao?: Versao
  /** Texto lido por leitores de tela. Deixe vazio quando o logo for só decoração. */
  titulo?: string
}

/**
 * Logo oficial da ellas, direto dos mestres do kit. Uma cor só: herda `color` do CSS.
 * O desenho não é alterado — apenas posicionado e redimensionado por igual.
 */
export function Logo({ versao = 'principal', titulo, ...rest }: Props) {
  const { viewBox, paths } = LOGOS[versao]
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="currentColor"
      role={titulo ? 'img' : undefined}
      aria-label={titulo || undefined}
      aria-hidden={titulo ? undefined : true}
      {...rest}
    >
      {paths.map((p) => (
        <path key={p.id} fillRule="evenodd" d={p.d} />
      ))}
    </svg>
  )
}
