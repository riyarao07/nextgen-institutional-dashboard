# NextGen HealthTech Academy — Institutional Dashboard

Standalone Next.js prototype for an institution-facing student and programme dashboard.

## Demo scope

- Uses fictional, locally stored demonstration data only.
- No external LMS, API, database, or live student system is connected.
- Nico is a locally simulated assistant that answers questions from the sample dataset.
- Demo sign-in is for prototype review only; it is not production authentication.

## Local development

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Vercel deployment

Import this private GitHub repository into Vercel. Select the Next.js framework preset and keep the root directory as `./`. The build command is `npm run build`; no environment variables are required for the current mock-data prototype.

The original application files are stored as nine compressed text parts under `source-parts/`. The `prepare.mjs` script reconstructs and extracts them before development, lint, and production build commands.

## Important

All displayed student, institution, programme, batch, performance and certification records are fictional. This is a visual and interaction prototype, not a live student-information system. Do not connect real student data or use the demo sign-in for production.
