This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Stile del portfolio

- `app/globals.css` contiene la palette di riferimento, i colori per ruolo, la scala tipografica e le spaziature. `layout-grid`, `project-grid`, `type-display` ed `editorial-cta` riusano le stesse variabili in qualsiasi pagina.
- La griglia desktop ha sei colonne, con margini e gap di 16 px. I progetti occupano due colonne con gap di 16 px. Su mobile entrambe le griglie passano a una colonna. Il rapporto delle card è 936 × 650.
- Il layout carica `public/fonts/PPNeueMontreal-Regular.woff2` con `next/font/local`. La variabile `--font-portfolio` alimenta la tipografia globale.
- Per aggiungere una copertina, salva l'immagine in `public/projects/<slug>/cover.webp` e passa `cover={{ src: "/projects/<slug>/cover.webp", alt: "Descrizione della foto" }}` a `ProjectCard`. La card gestisce categoria, anno e titolo come testo HTML.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
