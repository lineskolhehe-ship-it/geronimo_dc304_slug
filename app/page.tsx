// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-4 text-4xl font-bold">Hello, my name is Liza Gil</h1>
      <p className="mb-6 text-lg text-gray-700">
        I miss LizQuen. I hope they do a comeback.
      </p>
      <Link
        href="/projects"
        className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        See my projects
      </Link>
    </main>
  );
}
