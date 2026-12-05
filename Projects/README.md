# GradStudio Projects — reference standard

The reference implementation is [RAG from Scratch](./rag-from-scratch/). It lives here independently of the original timestamp simulator.

## Use this structure for future projects

- `<project-slug>/index.html` — workbench markup with explorer, playback controls, timeline, editor/terminal tabs, action inspector and status bar.
- `<project-slug>/workbench.css` — portable neutral graphite UI, reusable SVG icon styling, sidebar, responsive layout and code colors.
- `<project-slug>/app.js` — interactive bindings; adapt the project identity and terminal prompt.
- `<project-slug>/engine.js` — replay engine; preserve deterministic one-action-per-minute replay and file snapshots.
- `<project-slug>/timeline.js` — project-specific ordered stages and actions; replace content, not the playback behavior.
- `<project-slug>/project/` — complete source files, separate from replay UI.
- `<project-slug>/README.md` — prerequisites, feature scope, stage notes and limitations.
- Add one project entry to `Projects/index.html` when publishing another project.

## UI conventions

- Use the graphite/black palette, thin neutral dividers, consistent stroke-based SVG icons, and clearly labeled controls.
- Keep files and build stages separate; both must be navigable. Preserve the selected stage and highlight the active source line.
- Use the full-width timeline and compact playback toolbar; keep the original jump, copy, download, wrapping, and selected-line functions.
- Use a separate terminal view and contextual action details. The right inspector is hidden on smaller screens; stage and file navigation remain accessible in the mobile drawer.
- Maintain accessible control names, focus indicators, native controls, and keyboard navigation.
- Never present simulated timestamps or terminal output as actual execution evidence.

The reference retains the original RAG timeline, source files, and engine; the new UI is isolated from the legacy shared stylesheet.
