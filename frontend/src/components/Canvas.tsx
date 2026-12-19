import Note from "./Note";
import type { NoteData } from "../types/note";

interface CanvasProps {
  notes: NoteData[];
  onPositionChange: (id: string, x: number, y: number) => void;
  onContentChange: (
    id: string,
    updates: Partial<Pick<NoteData, "title" | "content" | "color">>
  ) => void;
  onDeleteNote: (id: string) => void;
  onAddNote: () => void;
}

export default function Canvas({
  notes,
  onPositionChange,
  onContentChange,
  onDeleteNote,
  onAddNote,
}: CanvasProps) {
  return (
    <div className="canvas">
      <div className="canvas-toolbar">
        <button
          type="button"
          className="canvas-add-btn"
          onClick={onAddNote}
          title="Create a new note"
        >
          + Add Note
        </button>
      </div>

      <div className="canvas-workspace">
        {notes.map((note) => (
          <Note
            key={note.id}
            note={note}
            onPositionChange={onPositionChange}
            onContentChange={onContentChange}
            onDelete={onDeleteNote}
          />
        ))}
      </div>
    </div>
  );
}
