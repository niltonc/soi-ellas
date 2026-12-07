# ellas — soie & soi · página "em breve"

Página de apresentação da loja: um "bem-vinda" e, conforme a pessoa rola a página, a caixa da marca
abre e revela um conjunto de lingerie nos tons de vinho e rosé.

Feita com React 19, Vite 8 e TypeScript. As animações usam [Motion](https://motion.dev) ligado ao
scroll, e o scroll suave é do [Lenis](https://lenis.darkroom.engineering). A caixa é 3D só com CSS,
e a lingerie é uma foto de renda com fundo transparente (WebP, cerca de 240 KB).

## Rodar

```bash
npm install
```

```bash
npm run dev
```

Para gerar a versão de publicação (pasta `dist/`):

```bash
npm run build
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Links de Instagram, WhatsApp e e-mail (aparecem no fim, quando preenchidos) | `src/site.config.ts` |
| Textos de cada etapa e o roteiro do scroll | `src/components/Unboxing.tsx` |
| Foto da lingerie (e como trocar por uma peça real) | `src/components/Lingerie.tsx` |
| Caixa 3D (medidas, cores das faces, papel de seda) | `src/styles/box.css` |
| Cores, tipografia e layout da página | `src/styles/base.css` |

## Marca

Logo, cores e ícones vêm do kit de identidade (repo `logo`), sem alteração no desenho:

- `src/assets/brand/` — os SVGs mestres. Se o logo mudar, copie os novos para cá e rode
  `node scripts/gerar-logo.mjs`.
- Paleta: Vinho Profundo `#3A0A14`, Vinho Elegante `#6B0F22`, Rubi Cetim `#8F212E`, Blush `#E6BBBB`,
  Rosé Seda `#EFDAD4`.
- A caixa segue a embalagem do kit: tampa Vinho Profundo com o logo em Rosé Seda, fundo Vinho
  Elegante, papel de seda Rosé. Em telas pequenas a tampa usa a versão "nome", como o guia pede
  quando a assinatura cursiva ficaria ilegível.
- Títulos em Fraunces (serifa de alto contraste, leve), textos em Jost. O guia sugere Cormorant ou
  Playfair; a Cormorant foi descartada porque desenha o circunflexo de "você" alto demais.

Quem usa o sistema com "reduzir movimento" ligado vê a caixa já aberta, sem a animação.
# soi-ellas
