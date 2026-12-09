"use client";
// Client Component: needs useState to remember what the user typed.
import { useState } from "react";
import Link from "next/link";
import type { Project } from "../../lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const text = query.trim().toLowerCase();
  const results = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(text) ||
      p.description.toLowerCase().includes(text)
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        className="mb-6 w-full rounded border bg-white p-2"
      />

      {results.length === 0 ? (
        <p className="text-gray-600">No projects found.</p>
      ) : (
        results.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="mb-4 block rounded border bg-white p-4 hover:border-blue-600"
          >
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="text-gray-700">{project.description}</p>
          </Link>
        ))
      )}
    </div>
  );
}
