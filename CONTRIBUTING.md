# Contributing to Nexora UI

Thank you for contributing to Nexora UI. The project aims to be a practical, understandable React dashboard starter with honest demo states and reusable components.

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
   npm run lint
   npm run build
   ```

Keep pull requests focused, describe the user-facing change, and include screenshots for visual changes.

## Code Guidelines

- **TypeScript First:** Ensure all components, hooks, and datasets include strict typing without `any`.
- **Theme Variables:** Never hardcode colors directly in components. Use standard Tailwind CSS theme variables (e.g. `bg-card`, `text-foreground`, `border-border`, `text-primary`).
- **Accessible & Semantic:** Follow WAI-ARIA standards and ensure keyboard navigation works cleanly (`Tab`, `Escape`, `Enter`).
- **Icons:** Use `lucide-react` icons. Do not use raw emojis for UI controls.
