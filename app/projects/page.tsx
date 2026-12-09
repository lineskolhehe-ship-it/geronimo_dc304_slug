// app/projects/page.tsx  (Server Component)
import { projects } from "../../lib/projects";
import ProjectSearch from "./project-search";

export const metadata = { title: "Projects | Your Name" };

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      {/* The server page reads the data and passes it down as a plain prop */}
      <ProjectSearch projects={projects} />
    </main>
  );
}
