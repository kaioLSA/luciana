# Bio Site — Luciana Reis · Personal Organizer

Bio site (link-in-bio) feito em **React + TypeScript (TSX)** com **Vite** e animações **GSAP**,
reproduzindo fielmente o design do Canva.

## Como rodar

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # ambiente de desenvolvimento  → http://localhost:5173
npm run build    # gera a versão de produção na pasta dist/
npm run preview  # pré-visualiza o build de produção
```

## Publicar (deploy)

Depois do `npm run build`, suba a pasta `dist/` em qualquer hospedagem estática
(Vercel, Netlify, GitHub Pages, Hostinger etc.). É só arrastar a pasta `dist`.

## Estrutura

```
biosite/
├─ public/
│  ├─ hero.png        # foto + logo "Luciana Reis" (topo, com fade) — extraído do Canva
│  └─ hero-solid.png  # mesma imagem sem transparência (usada como favicon)
├─ src/
│  ├─ App.tsx         # componente principal + todas as animações GSAP
│  ├─ index.css       # estilos (cores extraídas do design original)
│  └─ main.tsx
└─ index.html
```

## Onde editar

- **Links dos botões:** array `LINKS` no topo de `src/App.tsx`
- **Cores:** variáveis CSS no `:root` em `src/index.css`
  (`--btn` = cor do botão `#b0a799`, `--gold` = dourado do logo, etc.)
- **Foto/logo do topo:** substitua `public/hero.png`

## Animações GSAP incluídas

- Revelação de entrada com `clip-path` + escala no topo (hero)
- Botões entrando em cascata (stagger) com `back.out`
- Brilho dourado (shimmer) varrendo o logo em loop
- Partículas de poeira dourada flutuando (ambiente)
- "Respiração" sutil do brilho de fundo (aura) e do hero
- Parallax com o movimento do mouse (hero, aura e partículas)
- Parallax no scroll (ScrollTrigger)
- Hover dos botões: elevação, escala e varredura de luz
- Feedback de clique (press) com escala
- Respeita `prefers-reduced-motion` (acessibilidade)

## Links configurados

| Botão              | Destino                                  |
| ------------------ | ---------------------------------------- |
| FALE COMIGO        | WhatsApp (`wa.me/5511970190146`)         |
| E-BOOK LAVADORIA   | Hotmart `D98931847Y`                     |
| E-BOOK PASSADORIA  | Hotmart `G98932074C`                     |
| SITE               | https://lucianareisorganizer.com/        |
