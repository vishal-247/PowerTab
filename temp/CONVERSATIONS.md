# Conversations & Decision Log

Tracks key discussions, architectural decisions, and session outcomes for **PowerTab**.

---

## Session — 2026-12-20

### 1. Project Restructure (`frontend/` & `backend/`)
- **Request:** Split the project into separate `frontend/` and `backend/` folders and move respective files into them.
- **Discovery:** The repository contained no backend code (`project_overview.md` specifies a local-first MVP with no backend).
- **Decisions Made:**
  1. Create an empty `backend/` folder with a placeholder [`README.md`](../backend/README.md) (no extra dependencies or starter server added yet).
  2. Make `frontend/` fully standalone by moving `src/`, `public/`, `dist/`, `node_modules/`, `index.html`, `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `tsconfig*.json`, and `eslint.config.js` into it.
  3. Keep `.gitignore`, `README.md`, and `project_overview.md` at the repository root.
- **Outcome:** Build (`tsc -b && vite build`) and lint (`eslint .`) passed via `npm --prefix frontend`.

### 2. Documentation Tooling (Context7)
- **Request:** Find and install Context7 for up-to-date library/framework documentation.
- **Outcome:** `antigravity-plugins-partners/plugin/context7` plugin installed and enabled.

### 3. Frontend Verification
- **Request:** Verify the restructured frontend works end-to-end.
- **Checks Run:** Started Vite dev server at `http://127.0.0.1:5173/` and verified in the browser:
  - Initial render, dotted-grid canvas, 4 initial notes, no console errors.
  - Create (`+ Add Note`), drag reposition (`+150, +100`), double-click edit + save (`✓`), delete (`×`).
- **Issues Found (not yet fixed):**
  - Newly added note spawns at `(220, 220)`, overlapping existing cards.
  - Edit-mode `✓` button uses pastel `colorStyle.border` as text color, causing low contrast.

### 4. Documentation Bootstrap (`temp/`)
- **Request:** Create a `temp/` folder with Markdown documentation covering conversations, PRD, TRD, flow diagrams, design, schema, implementation, progress tracker, and AI rules.
- **Outcome:** Created the 9 core docs inside `temp/`.

---

## Decision Template

```markdown
## Session — YYYY-MM-DD

### Topic
- **Context:** Why this came up
- **Decision:** What was chosen (and why)
- **Alternatives Considered:** Briefly note rejected options
- **Follow-ups:** Next actions or open questions
```
