# One Medical System

An offline-first desktop application for managing the daily workflow of medical clinics and diagnostic centers.

The system provides an integrated solution for:

- Patient registration
- Appointment scheduling
- Medical consultations
- Laboratory tests
- Radiology services
- Doctors and specialties management
- Reception operations
- Billing and invoices
- Accounting
- Inventory
- Payroll
- Reports

The goal is to simplify reception operations, reduce manual work, and organize all patient-related activities in one place.

## Technology Stack

- [Electron](https://www.electronjs.org/) — desktop runtime
- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) — renderer
- [Vite](https://vite.dev/) + [vite-plugin-electron](https://github.com/electron-vite/vite-plugin-electron) — build tooling
- [SQLite](https://www.sqlite.org/) via [libSQL](https://github.com/tursodatabase/libsql-client-ts) +
  [Drizzle ORM](https://orm.drizzle.team/) — local database
- [electron-builder](https://www.electron.build/) — packaging and distribution
- [electron-updater](https://www.electron.build/auto-update) — automatic updates
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [React Router](https://reactrouter.com/) — routing
- [i18next](https://www.i18next.com/) — internationalization

## Getting Started

### Prerequisites

- Node.js 20+
- [Yarn](https://yarnpkg.com/) (Berry — v4)

### Install

```bash
yarn install
```

### Development

```bash
yarn dev
```

Starts the Vite dev server and launches the Electron app with hot reload.

### Database

```bash
yarn database:generate   # Generate Drizzle migrations from the schema
yarn database:migrate    # Apply pending migrations
yarn database:reset      # Reset the database (destructive)
yarn database:studio     # Open Drizzle Studio
```

### Build & Package

```bash
yarn build
```

Builds the renderer and packages the desktop application with `electron-builder`.

### Other Scripts

| Command                | Description                           |
| ---------------------- | ------------------------------------- |
| `yarn preview`         | Preview the production renderer build |
| `yarn lint`            | Run ESLint                            |
| `yarn format`          | Format code with oxfmt                |
| `yarn test`            | Run Vitest tests                      |
| `yarn storybook`       | Start Storybook                       |
| `yarn build:storybook` | Build Storybook                       |
| `yarn e2e:test`        | Run Playwright e2e tests              |
| `yarn e2e:open`        | Open Playwright UI runner             |
| `yarn doctor`          | Run React Doctor                      |

## Project Structure

```
src/
├── app/               # Renderer entry point (React application)
├── native/            # Electron main process
│   ├── bootstrap.ts   # Main process entry
│   ├── preload.ts     # Secure preload bridge
│   ├── modules/       # Main process modules (window, storage, security, ...)
│   ├── handlers/      # Main process event handlers
│   ├── ipc/           # IPC wiring
│   └── config/        # Main process configuration
├── database/          # Database schema and migrations
└── tools/             # Cross-cutting utilities
tools/                 # Development and shared tools
documentation/         # Project documentation
.agents/skills/        # AI agent skills
```

## Architecture

- Renderer and main process are strictly separated.
- All main process communication flows through a minimal, validated IPC layer.
- The renderer never accesses SQLite directly.
- Business logic lives in the main process / services, not in React components.

## Documentation

Detailed documentation lives in the [`documentation/`](documentation/) folder:

- [Features](documentation/features/)
- [Architecture](documentation/architecture/)
- [Security](documentation/security/)
- [Automated Testing](documentation/automated-testing/)
- [Agile Development](documentation/agile-development/)
- [Code Quality](documentation/code-quality/)
- [Code Reviews](documentation/code-reviews/)
- [Source Control](documentation/source-control/)
- [GitHub](documentation/github/)
- [Theme & Design](documentation/theme-design/)

## License

MIT
