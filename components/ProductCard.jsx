"use client";
import Link from "next/link";
import ProductArt from "./ProductArt";
import WishButton from "./WishButton";
import { useStore } from "./StoreProvider";
import { formatPrice } from "@/lib/products";

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  return (
    <article className="card">
      <div className="card-media">
        <Link href={`/product/${product.slug}`}><ProductArt product={product} /></Link>
        {product.bestseller && <span className="badge">Bestseller</span>}
        <WishButton slug={product.slug} />
      </div>
      <p className="muted small">{product.category}</p>
      <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
      <p className="price">{formatPrice(product.price)}</p>
      <button className="btn btn-outline" onClick={() => addToCart(product.slug)}>Add to bag</button>
    </article>
  );
}
