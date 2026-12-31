"use client";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { products } from "@/lib/products";

export default function WishlistPage() {
  const { wishlist, ready } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.slug));
  return (
    <div className="wrap section">
      <h1>Wishlist</h1>
      {!ready ? <p>Loading…</p> : saved.length ? (
        <div className="grid">{saved.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <div className="empty">
          <p>Nothing saved yet. Tap the heart on any product.</p>
          <Link href="/shop" className="btn btn-primary">Browse products</Link>
        </div>
      )}
    </div>
  );
}
