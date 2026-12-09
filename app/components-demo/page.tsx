import LikeButton from "./like-button";

export default function Page() {
    console.log("Rendering server component");
    return (
        <main className="p-8">
            <h1 className="text-2x1 font-bold">Server vs Client Component</h1>
            <div className="nt-4">
              <LikeButton />
            </div>
        </main>
    )
}