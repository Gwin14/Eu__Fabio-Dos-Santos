# fabiosantos.dev.br

Portfólio de Fábio Santos: React 19 + Vite + TypeScript, pré-renderizado no build (o HTML sai completo, bom para SEO).

## Rodar

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera dist/ já com o HTML pré-renderizado
npm run preview   # serve dist/ em http://localhost:4173
```

Publique a pasta `dist/` (Vercel, Netlify ou GitHub Pages). Na Vercel: framework "Vite", output `dist`.

## Como está organizado

- `src/Page.tsx` – todo o conteúdo e as seções (nav, hero, Omnicat, sites, apps, Windows, ferramentas, experiência, rodapé).
- `src/fragments.ts` – as janelas de interface (caixa de entrada do Omnicat, trechos reais do Hikari e do Lutra) e o diagrama das ferramentas.
- `src/CopyEmail.tsx` – botão que copia o email, com as transições *icon swap* e *text swap* do transitions.dev.
- `src/components/rb/` – componentes do React Bits: `Silk` (fundo WebGL do hero), `DecryptedText` (nomes dos repositórios), `CountUp` (54 repositórios) e `SpotlightCard` (luz que segue o cursor nos sites).
- `public/assets/` – o kit da Taste Skill (grid, tipografia, botões, movimentos, momentos de scroll, diagramas e ícones).
- `public/shots/` – screenshots dos projetos publicados.
- `scripts/prerender.mjs` – injeta o HTML do React no `dist/index.html`.

## Atualizar

- Novo projeto: adicione um item em `sites` ou `tabs` em `src/Page.tsx` e coloque o screenshot em `public/shots/`.
- Imagem de compartilhamento: `public/share.jpg` (1200x630) é usada pelo LinkedIn e WhatsApp.
