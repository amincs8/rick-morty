# Rick and Morty

A Nuxt 4 application scaffold for a Rick and Morty project. The repository currently contains the base application setup and a placeholder home page.

## Tech stack

- [Nuxt 4](https://nuxt.com/)
- [Vue 3](https://vuejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Bun](https://bun.sh/) for dependency and script management
- [oxlint](https://oxc.rs/docs/guide/usage/linter.html) for linting
- [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) for formatting
- [Husky](https://typicode.github.io/husky/) and Commitlint for Git hooks and conventional commits

## Prerequisites

- Bun 1.5

Verify the tools are installed:

```sh
bun --version
```

## Getting started

Install dependencies:

```sh
bun install
```

Start the development server:

```sh
bun run dev
```

Nuxt will print the local URL in the terminal (normally `http://localhost:3000`).

## Available scripts

| Command             | Description                             |
| ------------------- | --------------------------------------- |
| `bun run dev`       | Start the Nuxt development server       |
| `bun run build`     | Create a production build               |
| `bun run preview`   | Preview the production build locally    |
| `bun run generate`  | Generate a statically prerendered build |
| `bun run lint`      | Run oxlint                              |
| `bun run lint:fix`  | Run oxlint and apply fixes              |
| `bun run fmt`       | Format the project with oxfmt           |
| `bun run fmt:check` | Check formatting without changing files |

## Production build

Build the application:

```sh
bun run build
```

Preview the resulting production build:

```sh
bun run preview
```

For static generation:

```sh
bun run generate
```

## Project structure

```text
app/
  app.vue          # Nuxt application shell
  pages/           # Placeholder pages
public/            # Static assets served from the site root
nuxt.config.ts     # Nuxt configuration
package.json       # Dependencies and project scripts
bun.lock           # Bun dependency lockfile
commitlint.config.js
```

## Development notes

- Application route components live in `app/pages/`.
- Static files in `public/` are available at the root URL.
- Nuxt DevTools are enabled in `nuxt.config.ts`.

## Code quality

Run the formatter check and linter before submitting changes:

```sh
bun run fmt:check
bun run lint
```

To format or lint with automatic fixes:

```sh
bun run fmt
bun run lint:fix
```
