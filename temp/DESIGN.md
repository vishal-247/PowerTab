# Design & UI/UX Specification

Documents the current visual design implemented in `frontend/src/App.css`, `frontend/src/components/Note.css`, and `frontend/src/types/note.ts`, plus known UX polish items.

---

## 1. Visual Aesthetic

- **Mood:** Calm, airy, tactile digital workspace with ultra-delicate pastel note cards on a subtle dotted-grid canvas.
- **Canvas Background:**
  - Base color: `#f8fafc` (slate-50 off-white)
  - Dot grid: `radial-gradient(#cbd5e1 1px, transparent 1px)` at `24px × 24px` spacing
- **Typography:**
  - Font stack: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
  - Note title: `15px`, bold (`700`), `#0f172a`, single-line ellipsis in view mode
  - Note title input (edit mode): `14px`, bold (`700`), `#0f172a`
  - Note content: `13px`, line-height `1.5`, `#334155`, `pre-wrap`
  - Empty placeholder: `12px`, italic, `#64748b` (`"Double-click to edit..."`)
  - Toolbar button: `13px`, medium (`500`), `#ffffff` on `#1e293b` (hover `#334155`)

---

## 2. Note Pastel Palette (`NOTE_COLORS`)

New notes cycle sequentially in `NOTE_COLOR_ORDER`:

| Token | Background | Border | Focus Ring |
| :--- | :--- | :--- | :--- |
| `pink` | `#FFF5F8` | `#FBCFE8` | `rgba(251, 207, 232, 0.6)` |
| `blue` | `#F5F9FF` | `#BFDBFE` | `rgba(191, 219, 254, 0.6)` |
| `yellow` | `#FFFDF5` | `#FEF08A` | `rgba(254, 240, 138, 0.6)` |
| `green` | `#F5FDF7` | `#BBF7D0` | `rgba(187, 247, 208, 0.6)` |
| `purple` | `#FAF7FF` | `#E9D5FF` | `rgba(233, 213, 255, 0.6)` |
| `orange` | `#FFF9F5` | `#FED7AA` | `rgba(254, 215, 170, 0.6)` |
| `teal` | `#F4FDFA` | `#CCFBF1` | `rgba(204, 251, 241, 0.6)` |
| `rose` | `#FFF5F6` | `#FFE4E6` | `rgba(255, 228, 230, 0.6)` |

---

## 3. Component Dimensions & Elevation

### Canvas Toolbar (`.canvas-toolbar`)
- Position: `top: 16px; left: 16px; z-index: 100`
- Gap: `8px`
- `+ Add Note` button: padding `8px 16px`, radius `8px`, shadow `0 2px 6px rgba(0, 0, 0, 0.12)`, active press `scale(0.98)`.

### Note Card (`.note`)
- Positioning: `position: absolute` (controlled by inline `left`/`top` in px)
- Width: `240px`; Min-height: `130px`; Padding: `16px`
- Border: `1.5px solid <colorStyle.border>`; Radius: `14px`
- Elevation:
  - Rest: `0 4px 12px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.03)`
  - Hover: `0 8px 20px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)`
  - Editing: `0 0 0 3px var(--note-focus-ring), 0 8px 20px rgba(0, 0, 0, 0.08)`
- Cursors: `grab` (idle), `grabbing` (active), `default` (editing)
- Touch/Selection: `user-select: none; touch-action: none` on card body

### Header Actions (`.note-done-btn`, `.note-delete-btn`)
- Button hit box: `24px × 24px`, radius `6px`, font-size `14px`
- Base color: `#64748b`
- Delete hover: `rgba(239, 68, 68, 0.15)` background, `#ef4444` text
- Done hover: `rgba(0, 0, 0, 0.06)` background

---

## 4. Known UX Issues (From 2026-12-20 Verification)

1. **Low-contrast `✓` done button in edit mode:**  
   `Note.tsx` sets inline `style={{ color: colorStyle.border }}`, overriding the readable `#64748b` from `Note.css` with a very faint pastel hue against a pastel card.  
   *Suggested fix:* Use a darker accessible color (e.g., `#334155`, `#16a34a`, or remove the inline override).
2. **New note spawn overlap:**  
   With 4 initial notes, the 5th note spawns at `x = 100 + (4 % 8) * 30 = 220`, `y = 220`, overlapping existing cards and occluding the `×` button on `Ideas & Projects`.  
   *Suggested fix:* Offset away from existing cards or place near open space / viewport center.
3. **Edit mode exit ergonomics (future polish):**  
   Currently only clicking `✓` exits edit mode. Consider `Escape` key / outside click handling.
