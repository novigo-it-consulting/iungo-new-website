# Site iungo · Next.js

Site novo da iungo em React (Next.js 15, App Router) com a biblioteca `@iungo-ui/components`.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Onde fica cada coisa

- `content/site.ts`: todos os textos e os dados dos produtos. Para mudar uma copy, mude aqui.
- `app/`: layout (fonte, metadados) e a página.
- `components/`: uma pasta de seções. Cada componente tem o seu `.module.css`.
- `public/`: imagens e logo.
- `versao-antiga/`: o site estático anterior, só para consulta.

## Pendências

- Logo oficial para fundo claro (hoje a marca é desenhada em código em `components/Wordmark.tsx`).
- Ícone e cor do Tracker na biblioteca (hoje é um quadrado com "T").
- Ícone próprio do Hyper-Personalization (hoje usa o do Behavior).
- Biblioteca só traz Reddit Sans 600; o site carrega 400 a 700 pelo Google Fonts.
