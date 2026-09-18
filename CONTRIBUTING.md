# Contributing to Nexora UI

Thank you for your interest in contributing to Nexora UI! We are dedicated to creating a world-class, production-ready SaaS starter for developers and startups.

## Development Workflow

1. Fork and clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Verify types and production bundling before creating a pull request:
   ```bash
   npm run build
   ```

## Code Guidelines

- **TypeScript First:** Ensure all components, hooks, and datasets include strict typing without `any`.
- **Theme Variables:** Never hardcode colors directly in components. Use standard Tailwind CSS theme variables (e.g. `bg-card`, `text-foreground`, `border-border`, `text-primary`).
- **Accessible & Semantic:** Follow WAI-ARIA standards and ensure keyboard navigation works cleanly (`Tab`, `Escape`, `Enter`).
- **Icons:** Use `lucide-react` icons. Do not use raw emojis for UI controls.
