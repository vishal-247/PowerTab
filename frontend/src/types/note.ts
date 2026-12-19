export type NoteColor =
  | "pink"
  | "blue"
  | "yellow"
  | "green"
  | "purple"
  | "orange"
  | "teal"
  | "rose";

export interface NoteColorStyle {
  background: string;
  border: string;
  focusRing: string;
}

export const NOTE_COLORS: Record<NoteColor, NoteColorStyle> = {
  pink: {
    background: "#FFF5F8", // ultra delicate pastel
    border: "#FBCFE8",     // very light pink border
    focusRing: "rgba(251, 207, 232, 0.6)",
  },
  blue: {
    background: "#F5F9FF", // ultra delicate pastel
    border: "#BFDBFE",     // very light blue border
    focusRing: "rgba(191, 219, 254, 0.6)",
  },
  yellow: {
    background: "#FFFDF5", // ultra delicate pastel
    border: "#FEF08A",     // very light yellow border
    focusRing: "rgba(254, 240, 138, 0.6)",
  },
  green: {
    background: "#F5FDF7", // ultra delicate pastel
    border: "#BBF7D0",     // very light green border
    focusRing: "rgba(187, 247, 208, 0.6)",
  },
  purple: {
    background: "#FAF7FF", // ultra delicate pastel
    border: "#E9D5FF",     // very light purple border
    focusRing: "rgba(233, 213, 255, 0.6)",
  },
  orange: {
    background: "#FFF9F5", // ultra delicate pastel
    border: "#FED7AA",     // very light peach/orange border
    focusRing: "rgba(254, 215, 170, 0.6)",
  },
  teal: {
    background: "#F4FDFA", // ultra delicate pastel
    border: "#CCFBF1",     // very light teal border
    focusRing: "rgba(204, 251, 241, 0.6)",
  },
  rose: {
    background: "#FFF5F6", // ultra delicate pastel
    border: "#FFE4E6",     // very light rose border
    focusRing: "rgba(255, 228, 230, 0.6)",
  },
};

export const NOTE_COLOR_ORDER: NoteColor[] = [
  "pink",
  "blue",
  "yellow",
  "green",
  "purple",
  "orange",
  "teal",
  "rose",
];

export interface NoteData {
  id: string;
  title: string;
  content: string;
  x: number;
  y: number;
  color: NoteColor;
}
