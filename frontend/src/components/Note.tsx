import { useRef, useCallback, useState } from "react";
import "./Note.css";
import type { NoteData } from "../types/note";
import { NOTE_COLORS } from "../types/note";

interface NoteProps {
  note: NoteData;
  onPositionChange: (id: string, x: number, y: number) => void;
  onContentChange: (
    id: string,
    updates: Partial<Pick<NoteData, "title" | "content" | "color">>
  ) => void;
  onDelete: (id: string) => void;
}

export default function Note({
  note,
  onPositionChange,
  onContentChange,
  onDelete,
}: NoteProps) {
  const dragOffset = useRef({ x: 0, y: 0 });
  const [isEditing, setIsEditing] = useState(false);

  const colorStyle = NOTE_COLORS[note.color] || NOTE_COLORS.pink;

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      // Don't trigger drag when interacting with input, textarea, or button
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "BUTTON"
      ) {
        return;
      }

      // Only drag on primary (left) button click
      if (e.button !== 0) return;

      // Prevent text selection while dragging
      e.preventDefault();

      dragOffset.current = {
        x: e.clientX - note.x,
        y: e.clientY - note.y,
      };

      const handlePointerMove = (moveEvent: PointerEvent) => {
        const newX = Math.round(moveEvent.clientX - dragOffset.current.x);
        const newY = Math.round(moveEvent.clientY - dragOffset.current.y);
        onPositionChange(note.id, newX, newY);
      };

      const handlePointerUp = () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerUp);
    },
    [note.id, note.x, note.y, onPositionChange]
  );

  return (
    <div
      className={`note ${isEditing ? "is-editing" : ""}`}
      style={{
        left: `${note.x}px`,
        top: `${note.y}px`,
        backgroundColor: colorStyle.background,
        borderColor: colorStyle.border,
        // Custom property for focus ring when editing
        ["--note-focus-ring" as string]: colorStyle.focusRing,
        ["--note-border-color" as string]: colorStyle.border,
      }}
      onPointerDown={handlePointerDown}
      onDoubleClick={() => setIsEditing(true)}
    >
      <div className="note-header">
        {isEditing ? (
          <input
            className="note-title-input"
            value={note.title}
            placeholder="Title..."
            autoFocus
            onChange={(e) =>
              onContentChange(note.id, { title: e.target.value })
            }
          />
        ) : (
          <div className="note-title">{note.title || "Untitled"}</div>
        )}

        <div className="note-actions">
          {isEditing && (
            <button
              type="button"
              className="note-done-btn"
              onClick={() => setIsEditing(false)}
              title="Done editing"
              style={{ color: colorStyle.border }}
            >
              ✓
            </button>
          )}
          <button
            type="button"
            className="note-delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            title="Delete note"
          >
            ×
          </button>
        </div>
      </div>

      {isEditing ? (
        <textarea
          className="note-content-input"
          value={note.content}
          placeholder="Type something..."
          rows={3}
          onChange={(e) =>
            onContentChange(note.id, { content: e.target.value })
          }
        />
      ) : (
        <div className="note-content">
          {note.content ? (
            note.content
          ) : (
            <span className="note-placeholder">Double-click to edit...</span>
          )}
        </div>
      )}
    </div>
  );
}
