# Project architecture

## Phase 1 foundation

The initial prototype has been preserved on `backup/pre-phase-1-2026-12-29`. Active development is taking place on `development/phase-1-foundations`; changes should be reviewed before merging into `main`.

## Runtime approach

- Browser-first application; no build step is required for the current prototype.
- Keep the entry page small and move presentation and application logic into separate files.
- Keep the current local-save behaviour until a versioned migration layer is introduced.
- Keep data catalogues separate from UI so fictional aircraft and real-world airport data can be expanded independently.
- Use small, testable domain functions for finance, route planning and flight simulation.
- Treat all values currently in the prototype as placeholder balancing values, not validated aviation economics.

## Planned structure

- `index.html` — application shell and navigation.
- `styles.css` — responsive design and visual tokens.
- `app.js` — current application behaviour (first extraction from the prototype).
- `data/` — airport, aircraft and scenario catalogues as they are introduced.
- `core/` — save versioning, state validation and simulation rules as they are introduced.\n- `data/` — regional world definitions, fictional aircraft catalogues and, later, real-world airport data.
- `docs/` — design decisions, implementation roadmap and testing notes.

## Engineering rules

1. Do not silently discard existing saves; introduce explicit schema versions and migrations.
2. Validate user input before it reaches game state.
3. Render user-provided text as text, not interpolated HTML.
4. Keep game calculations deterministic where practical so they can be tested.
5. Keep the UI usable on narrow mobile screens and respect safe-area insets.
6. Do not introduce real aircraft manufacturers/models: the confirmed game catalogue uses fictional manufacturers and aircraft with realistic performance.
7. Do not claim cloud saving or multiplayer until a backend exists.
