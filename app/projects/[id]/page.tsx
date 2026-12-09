// app/projects/[id]/page.tsx  (Server Component)
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));

  if (!project) notFound();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/projects" className="text-blue-600 hover:underline">
        ← Back to projects
      </Link>
      <h1 className="mb-2 mt-4 text-3xl font-bold">{project.name}</h1>
      <p className="mb-6 text-gray-700">{project.description}</p>
      <FavoriteButton />
    </main>
  );
}
