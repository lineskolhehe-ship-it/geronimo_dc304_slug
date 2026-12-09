// lib/projects.ts
// Shared project data (plain data, no React code).
export type Project = {
  id: number;
  name: string;
  description: string;
};

export const projects: Project[] = [
  { id: 1, name: "The BATMAN", description: "Bruce Wayne is batman." },
  { id: 2, name: "Ironman", description: "A geniuns man inside a thin armor." },
  { id: 3, name: "Pirates of the Carribbean", description: "Jack Sparrow's journey." },
];
