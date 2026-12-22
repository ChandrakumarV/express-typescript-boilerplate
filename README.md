# Express TypeScript Boilerplate

A minimal, modern **Express.js 5 + TypeScript** starter template for building Node.js backend applications.

## Features

- Express.js 5
- TypeScript
- pnpm package manager
- ESLint for code quality
- Prettier for code formatting
- Environment variables using Node.js native `--env-file`
- Morgan for HTTP request logging
- CORS and Helmet for security

## Prerequisites

- Node.js 26+
- pnpm

## Getting Started

Clone the repository:

```bash
git clone https://github.com/ChandrakumarV/express-typescript-boilerplate.git
cd express-typescript-boilerplate
```

Install dependencies:

```bash
pnpm install
```

Create your environment file:

```bash
cp .env.example .env
```

Start development server:

```bash
pnpm dev
```

## Available Scripts

| Command             | Description                   |
| ------------------- | ----------------------------- |
| `pnpm dev`          | Start development server      |
| `pnpm build`        | Compile TypeScript to `dist/` |
| `pnpm start`        | Start production server       |
| `pnpm typecheck`    | Check TypeScript errors       |
| `pnpm lint`         | Run ESLint                    |
| `pnpm lint:fix`     | Fix ESLint issues             |
| `pnpm format`       | Format code with Prettier     |
| `pnpm format:check` | Check code formatting         |

## Project Structure

```text
.
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── eslint.config.mjs
├── README.md
├── LICENSE
└── src/
    ├── config/
    │   └── env.ts
    ├── routes/
    │   └── health.routes.ts
    └── index.ts
```

## License

This project is licensed under the [MIT License](LICENSE).
