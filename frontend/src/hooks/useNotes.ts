import { useState, useCallback } from "react";
import type { NoteData } from "../types/note";
import { NOTE_COLOR_ORDER } from "../types/note";

const INITIAL_NOTES: NoteData[] = [
  {
    id: "note-1",
    title: "Welcome to PowerTab",
    content: "An infinite digital canvas for your thoughts. Drag me around!",
    x: 80,
    y: 80,
    color: "pink",
  },
  {
    id: "note-2",
    title: "Second Brain",
    content: "Spatial notes allow you to organize ideas naturally.",
    x: 360,
    y: 100,
    color: "blue",
  },
  {
    id: "note-3",
    title: "Ideas & Projects",
    content: "Group related tasks together and visualize your workflow.",
    x: 120,
    y: 280,
    color: "yellow",
  },
  {
    id: "note-4",
    title: "Daily Focus",
    content: "Prioritize what matters most today without rigid lists.",
    x: 400,
    y: 300,
    color: "green",
  },
];

export function useNotes() {
  const [notes, setNotes] = useState<NoteData[]>(INITIAL_NOTES);

  const addNote = useCallback(() => {
    // Offset slightly based on existing count so new notes don't completely overlap
    const offset = (notes.length % 8) * 30;
    // Cycle through colors sequentially for new notes
    const color = NOTE_COLOR_ORDER[notes.length % NOTE_COLOR_ORDER.length];

    const newNote: NoteData = {
      id: crypto.randomUUID(),
      title: "New Note",
      content: "",
      x: 100 + offset,
      y: 100 + offset,
      color,
    };
    setNotes((prev) => [...prev, newNote]);
  }, [notes.length]);

  const updateNotePosition = useCallback(
    (id: string, x: number, y: number) => {
      setNotes((prev) =>
        prev.map((note) => (note.id === id ? { ...note, x, y } : note))
      );
    },
    []
  );

  const updateNoteContent = useCallback(
    (
      id: string,
      updates: Partial<Pick<NoteData, "title" | "content" | "color">>
    ) => {
      setNotes((prev) =>
        prev.map((note) => (note.id === id ? { ...note, ...updates } : note))
      );
    },
    []
  );

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  return {
    notes,
    addNote,
    updateNotePosition,
    updateNoteContent,
    deleteNote,
  };
}
