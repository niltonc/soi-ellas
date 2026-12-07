/**
 * Conjunto de lingerie desenhado em vetor, nos tons da marca:
 * cetim Rubi sobre Vinho Elegante, renda e acabamentos em Blush.
 * O brilho do cetim acompanha a variável CSS --sheen (0 → 1), ligada ao scroll.
 */
export function Lingerie() {
  return (
    <svg
      className="lingerie__art"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 300"
      role="img"
      aria-label="Conjunto de lingerie em cetim vinho com renda rosé"
    >
      <defs>
        <linearGradient id="lg-cetim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A62B3B" />
          <stop offset=".38" stopColor="#8F212E" />
          <stop offset=".78" stopColor="#6B0F22" />
          <stop offset="1" stopColor="#520A19" />
        </linearGradient>
        <linearGradient id="lg-cetim-inv" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A62B3B" />
          <stop offset=".38" stopColor="#8F212E" />
          <stop offset=".78" stopColor="#6B0F22" />
          <stop offset="1" stopColor="#520A19" />
        </linearGradient>
        <linearGradient id="lg-brilho" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F8F6F4" stopOpacity="0" />
          <stop offset=".5" stopColor="#F8F6F4" stopOpacity=".24" />
          <stop offset="1" stopColor="#F8F6F4" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="lg-volume" cx=".46" cy=".6" r=".52">
          <stop offset="0" stopColor="#C8485B" stopOpacity=".6" />
          <stop offset=".7" stopColor="#C8485B" stopOpacity="0" />
        </radialGradient>

        {/* renda: tule fino com pequenas flores */}
        <pattern id="lg-renda" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="8" height="8" fill="#5E0E1F" />
          <g fill="none" stroke="#E6BBBB" strokeLinecap="round">
            <path d="M0 0L8 8M8 0L0 8" strokeWidth=".22" opacity=".55" />
            <path
              d="M4 2.5c.9-1.3 2.1-.1 0 1.5c-2.1-1.6-.9-2.8 0-1.5ZM4 5.5c.9 1.3 2.1.1 0-1.5c-2.1 1.6-.9 2.8 0 1.5ZM2.5 4c-1.3-.9-.1-2.1 1.5 0c-1.6 2.1-2.8.9-1.5 0ZM5.5 4c1.3-.9.1-2.1-1.5 0c1.6 2.1 2.8.9 1.5 0Z"
              strokeWidth=".42"
            />
            <circle cx="0" cy="0" r=".7" strokeWidth=".4" />
            <circle cx="8" cy="0" r=".7" strokeWidth=".4" />
            <circle cx="0" cy="8" r=".7" strokeWidth=".4" />
            <circle cx="8" cy="8" r=".7" strokeWidth=".4" />
          </g>
        </pattern>

        {/* Formas-base, reaproveitadas para pintar, recortar e iluminar */}
        <path id="lg-bojo" d="M128 46 C146 78 178 112 197 142 C164 164 104 162 70 126 C86 100 112 70 128 46 Z" />
        <path id="lg-bojo-renda" d="M128 46 C146 78 178 112 197 142 C192 147 187 150 181 152 C166 124 138 96 112 72 C117 63 123 54 128 46 Z" />
        <path id="lg-renda-borda" d="M181 152 C166 124 138 96 112 72" />
        <path id="lg-decote" d="M128 48 C146 79 178 112 196 140" />
        <path id="lg-asa" d="M88 99 C72 105 53 103 35 92 L35 109 C50 122 60 127 74 131 Z" />
        <path
          id="lg-calcinha"
          d="M104 196 C150 206 250 206 296 196 C296 206 294 214 290 222 C254 230 228 252 221 284 C212 288 188 288 179 284 C172 252 146 230 110 222 C106 214 104 206 104 196 Z"
        />
        <path id="lg-cos" d="M104 196 C150 206 250 206 296 196 L294 210 C250 220 150 220 106 210 Z" />
        <path id="lg-laco" d="M0 0 C-9 -9 -19 -7 -19 0 C-19 7 -9 9 0 0 C9 -9 19 -7 19 0 C19 7 9 9 0 0 Z" />

        <clipPath id="lg-recorte-sutia">
          <use href="#lg-bojo" />
          <use href="#lg-bojo" transform="translate(400 0) scale(-1 1)" />
          <use href="#lg-asa" />
          <use href="#lg-asa" transform="translate(400 0) scale(-1 1)" />
        </clipPath>
        <clipPath id="lg-recorte-calcinha">
          <use href="#lg-calcinha" />
        </clipPath>
      </defs>

      {/* ——— Sutiã ——— */}
      <g>
        {/* alças */}
        <path
          d="M128 48 C118 20 152 7 200 9 C248 7 282 20 272 48"
          fill="none"
          stroke="#6B0F22"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M128 48 C118 20 152 7 200 9 C248 7 282 20 272 48"
          fill="none"
          stroke="#A62B3B"
          strokeWidth=".9"
          strokeLinecap="round"
          opacity=".7"
        />
        {/* reguladores */}
        <g fill="none" stroke="#C59A9A" strokeWidth="1.5">
          <rect x="158" y="7.4" width="9" height="6.4" rx="1.6" transform="rotate(-8 162 10)" />
          <rect x="233" y="7.4" width="9" height="6.4" rx="1.6" transform="rotate(8 238 10)" />
        </g>

        {/* asas laterais */}
        <use href="#lg-asa" fill="url(#lg-cetim)" />
        <use href="#lg-asa" fill="url(#lg-cetim-inv)" transform="translate(400 0) scale(-1 1)" />

        {/* bojos em cetim */}
        <use href="#lg-bojo" fill="url(#lg-cetim)" />
        <use href="#lg-bojo" fill="url(#lg-cetim-inv)" transform="translate(400 0) scale(-1 1)" />

        <use href="#lg-bojo" fill="url(#lg-volume)" />
        <use href="#lg-bojo" fill="url(#lg-volume)" transform="translate(400 0) scale(-1 1)" />

        {/* brilho do cetim, que desliza com o scroll (fica por baixo da renda) */}
        <g clipPath="url(#lg-recorte-sutia)">
          <rect className="lingerie__sheen" x="-35" y="-80" width="70" height="460" fill="url(#lg-brilho)" />
        </g>

        {/* faixa de renda no decote */}
        <use href="#lg-bojo-renda" fill="url(#lg-renda)" />
        <use href="#lg-bojo-renda" fill="url(#lg-renda)" transform="translate(400 0) scale(-1 1)" />
        <g fill="none" stroke="#E6BBBB" strokeWidth="2.4" strokeLinecap="round" strokeDasharray=".1 3.7">
          <use href="#lg-renda-borda" />
          <use href="#lg-renda-borda" transform="translate(400 0) scale(-1 1)" />
        </g>

        {/* pences */}
        <g fill="none" stroke="#520A19" strokeWidth=".9" opacity=".55" strokeLinecap="round">
          <path d="M132 158 C130 138 128 120 124 104" />
          <path d="M268 158 C270 138 272 120 276 104" />
        </g>

        {/* base: elástico + bico de renda */}
        <path
          id="lg-base"
          d="M36 108 C50 121 60 126 71 129 C104 164 164 166 200 146 C236 166 296 164 329 129 C340 126 350 121 364 108"
          fill="none"
          stroke="#6B0F22"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M39 115 C52 126 62 131 71 134 C104 169 164 171 200 151 C236 171 296 169 329 134 C338 131 348 126 361 115"
          fill="none"
          stroke="#E6BBBB"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeDasharray=".1 4.5"
        />
        <path
          d="M36 108 C50 121 60 126 71 129 C104 164 164 166 200 146 C236 166 296 164 329 129 C340 126 350 121 364 108"
          fill="none"
          stroke="#E6BBBB"
          strokeWidth=".7"
          strokeDasharray="2.4 2.4"
          opacity=".7"
        />

        {/* bico de renda no decote */}
        <g fill="none" stroke="#E6BBBB" strokeLinecap="round">
          <use href="#lg-decote" strokeWidth="3.2" strokeDasharray=".1 4.3" />
          <use href="#lg-decote" strokeWidth="3.2" strokeDasharray=".1 4.3" transform="translate(400 0) scale(-1 1)" />
          <use href="#lg-decote" strokeWidth=".8" opacity=".8" />
          <use href="#lg-decote" strokeWidth=".8" opacity=".8" transform="translate(400 0) scale(-1 1)" />
        </g>

        {/* argolas */}
        <g fill="none" stroke="#C59A9A" strokeWidth="1.6">
          <circle cx="128" cy="47" r="4.2" />
          <circle cx="272" cy="47" r="4.2" />
        </g>

        {/* laço central */}
        <g transform="translate(200 147) scale(.62)">
          <use href="#lg-laco" fill="#E6BBBB" />
          <path d="M-2 3 L-9 20 M2 3 L9 20" stroke="#E6BBBB" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse rx="3.6" ry="4.6" fill="#EFDAD4" />
        </g>
      </g>

      {/* ——— Calcinha ——— */}
      <g>
        <use href="#lg-calcinha" fill="url(#lg-cetim)" />
        <g clipPath="url(#lg-recorte-calcinha)">
          <rect className="lingerie__sheen lingerie__sheen--calcinha" x="-35" y="-80" width="70" height="460" fill="url(#lg-brilho)" />
        </g>
        {/* cós de renda */}
        <use href="#lg-cos" fill="url(#lg-renda)" />
        <path
          d="M106 211 C150 221 250 221 294 211"
          fill="none"
          stroke="#E6BBBB"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeDasharray=".1 4.4"
        />
        <path d="M104 196 C150 206 250 206 296 196" fill="none" stroke="#E6BBBB" strokeWidth=".8" opacity=".8" />
        {/* acabamento das cavas */}
        <g fill="none" stroke="#E6BBBB" strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 3.6" opacity=".85">
          <path d="M288 224 C253 232 229 253 222 283" />
          <path d="M112 224 C147 232 171 253 178 283" />
        </g>
        {/* forro */}
        <path d="M180 270 C192 265 208 265 220 270" fill="none" stroke="#520A19" strokeWidth=".9" opacity=".5" />
        {/* laço */}
        <g transform="translate(200 205) scale(.5)">
          <use href="#lg-laco" fill="#E6BBBB" />
          <path d="M-2 3 L-8 18 M2 3 L8 18" stroke="#E6BBBB" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse rx="3.6" ry="4.6" fill="#EFDAD4" />
        </g>
      </g>
    </svg>
  )
}
