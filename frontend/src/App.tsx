import "./App.css";
import Canvas from "./components/Canvas";
import { useNotes } from "./hooks/useNotes";

function App() {
  const { notes, addNote, updateNotePosition, updateNoteContent, deleteNote } =
    useNotes();

  return (
    <div className="app">
      <Canvas
        notes={notes}
        onPositionChange={updateNotePosition}
        onContentChange={updateNoteContent}
        onDeleteNote={deleteNote}
        onAddNote={addNote}
      />
    </div>
  );
}

export default App;