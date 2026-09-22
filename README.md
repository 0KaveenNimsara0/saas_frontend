# Nexora UI

Nexora UI is an open-source React dashboard starter. It provides connected example screens, reusable UI primitives, responsive navigation, charts, theme controls, and realistic mock states without requiring a backend.

> This repository is a frontend demo and starter kit—not a hosted SaaS service. Revenue, users, projects, integrations, AI responses, pricing, and security states shown in the app are sample data.

## What is included

- Dashboard and analytics screens with Recharts examples
- Project, team, and user-management flows
- A simulated AI workspace (no model API calls)
- Pricing, authentication, settings, and error pages
- Reusable buttons, inputs, cards, tables, modals, alerts, tabs, and feedback states
- Light, dark, and configurable accent themes
- Responsive desktop sidebar and mobile navigation
- Command palette navigation with `Ctrl/Cmd + K`

## Stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- React Router 7
- Recharts, Lucide React, and Framer Motion

## Run locally

Requirements: Node.js 20.19 or newer and npm.

```bash
git clone https://github.com/your-username/nexora-ui.git
cd nexora-ui
npm ci
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

## Configuration

All variables are optional for the demo:

```env
VITE_APP_TITLE="Nexora UI"
VITE_APP_VERSION="1.0.0"
VITE_REPOSITORY_URL="https://github.com/your-username/nexora-ui"

```

Set `VITE_REPOSITORY_URL` after publishing. GitHub links stay hidden while it is empty, so the demo does not send visitors to a placeholder repository.

## Quality checks

```bash
npm run lint
npm run build
```

The production build is written to `dist/`.

## Project structure

```text
src/
├── app/            Application entry, providers, and routes
├── components/     Shared UI primitives, navigation, and charts
├── features/       Dashboard features with local components, state, and types
├── layouts/        Public and dashboard shells
├── mocks/          Demo datasets grouped by domain
├── pages/          Marketing pages and the not-found screen
└── lib/            Public configuration and shared utilities
```

## Using this starter in a real product

1. Customize the domain datasets in `src/mocks/` and their consumers in `src/features/`.
2. Replace the demo auth context with your authentication provider.
3. Remove example routes you do not need.
4. Update brand tokens in `src/index.css` and repository metadata in `.env`.
5. Add tests, monitoring, authorization, and security controls appropriate to your deployment.

The UI does not claim backend behavior, compliance, uptime, or production security guarantees.

This repository contains frontend code only. There are no backend services or API stubs. Project list and detail routes share in-memory state through `features/projects/ProjectsContext.tsx`; navigation preserves newly created projects, while refreshing resets the demo. Unknown project IDs show a not-found state.

Keep feature-specific components, hooks, and types beside their feature. Move a component into `components/ui/` only when it is useful across features. Shared imports use the `@/` source alias; local feature imports may be relative. Settings panels live in `features/settings/components/`, and auth routes share `features/auth/components/AuthLayout.tsx`.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow. Please report potential vulnerabilities using the private process described in [SECURITY.md](SECURITY.md), not a public issue.

## License

[MIT](LICENSE) © Nexora UI contributors.

## App identity

`VITE_APP_TITLE` controls the visible app name and browser tab title. `VITE_APP_VERSION` appears in the public footer and defaults to the package.json version when omitted or blank. `VITE_REPOSITORY_URL` controls source links. These values are read in `src/lib/config.ts`.

Restart the development server after editing `.env`; rebuild for production. Vite includes `VITE_` values in public browser assets, so use them only for public configuration. The demo has no API client; an API URL alone will not connect it to a backend.

## Deployment

Run `npm run build` and serve `dist/`. Configure your host to return `index.html` for application routes such as `/projects/1`, so direct links and refreshes work. GitHub Actions runs lint and a production build on pushes and pull requests.
