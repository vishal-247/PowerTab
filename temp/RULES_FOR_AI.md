# Rules for AI Assistants

Mandatory working rules for any AI coding agent contributing to **PowerTab**. Derived from [`project_overview.md`](../project_overview.md) and repo conventions.

---

## 1. Product & Architecture Rules

1. **Stay faithful to the Infinite Canvas:** Never steer PowerTab into a static list, folder tree, or generic dashboard clone.
2. **Local-first by default:** Do not introduce backend servers, accounts, external APIs, or telemetry unless the user explicitly asks to move into that phase.
3. **No invented requirements:** Follow the roadmap in `project_overview.md` and `temp/PRD.md`. Ask before adding unrequested features, libraries, or abstractions.
4. **Respect folder boundaries:**
   - All frontend code, configs, `package.json`, and `node_modules/` live inside `frontend/`.
   - `backend/` is currently a placeholder — do not scaffold a backend unless explicitly requested.
   - Do not create duplicate configs at the repo root.

---

## 2. Engineering & Code Quality Rules

1. **Understand before editing:** Always inspect the relevant files and current `git status` before proposing or making changes.
2. **Small, incremental changes:** Keep edits minimal, scoped to the task, and easy to review. Never refactor unrelated working code just to tidy up.
3. **Preserve existing functionality:** Never break drag, create, edit, delete, or build/lint to implement a new feature.
4. **Follow TypeScript strict settings (`frontend/tsconfig.app.json`):**
   - Use `import type` for type-only imports (`verbatimModuleSyntax: true`).
   - Avoid enums and parameter properties (`erasableSyntaxOnly: true`).
   - Keep zero unused locals, unused parameters, and implicit fallthroughs.
5. **Use Context7 for up-to-date docs:** Before writing code against new/updated libraries or frameworks (React 19, Vite 8, Tailwind CSS, Zustand, Chrome MV3, etc.), query Context7 rather than guessing older APIs.
6. **Clean event & memory lifecycle:** Any `window`/`document` listener added (e.g., drag listeners) must always be removed cleanly on completion, cancel, or unmount.
7. **Coordinate discipline (Phase 2+):** Always distinguish World Coordinates `(x, y)` from Screen Coordinates `(sx, sy)` when adding pan/zoom.

---

## 3. Verification & Safety Rules

1. **Verify every code change:** Run `build` and `lint` in `frontend/` after edits:
   ```bash
   cd frontend
   pnpm build
   pnpm lint
   ```
   *(If `pnpm` is blocked by the environment, use `npm --prefix frontend run build` and `npm --prefix frontend run lint`.)*
2. **Verify UI changes live** when changing layout, drag behavior, editing UX, or styles — check console errors and actual interactions.
3. **Never touch git history or commit unasked:** Do not stage, commit, reset, or force-push unless explicitly asked by the user. Note the existing uncommitted work on `feature/notes`.
4. **No secrets or fake data leaks:** Never hardcode API keys or credentials.

---

## 4. Communication & Documentation Rules

1. **Educational transparency:** Briefly explain *what* changed, *why* it changed, *which* files were touched, and *how* data flows.
2. **Keep `temp/` docs honest & current:** Update `PROGRESS_TRACKER.md` and `CONVERSATIONS.md` when milestones complete or key decisions change. Clearly mark planned/proposed items vs. implemented facts.
3. **Ask when ambiguous:** If a requirement affects architecture, dependencies, or UX behavior with multiple valid options, ask briefly before coding.
