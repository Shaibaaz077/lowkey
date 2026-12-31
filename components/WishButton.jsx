"use client";
import { useStore } from "./StoreProvider";

export default function WishButton({ slug }) {
  const { wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(slug);
  return (
    <button className="wish" onClick={() => toggleWishlist(slug)} aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}>
      {saved ? "♥" : "♡"}
    </button>
  );
}
