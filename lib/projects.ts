// lib/projects.ts
// Shared project data (plain data, no React code).
export type Project = {
  id: number;
  name: string;
  description: string;
};

export const projects: Project[] = [
  { id: 1, name: "Project one", description: "One sentence about it." },
  { id: 2, name: "Project two", description: "One sentence about it." },
  { id: 3, name: "Project three", description: "One sentence about it." },
];
