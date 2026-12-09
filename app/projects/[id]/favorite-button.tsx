"use client";
// Client Component: needs useState and an onClick handler.
import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className={`rounded px-4 py-2 text-white ${
        isFavorite ? "bg-pink-600" : "bg-blue-500"
      }`}
    >
      {isFavorite ? "★ Favorited" : "☆ Favorite"}
    </button>
  );
}
