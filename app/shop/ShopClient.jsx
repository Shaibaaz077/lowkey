"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/products";

export default function ShopClient() {
  const router = useRouter();
  const category = useSearchParams().get("category") || "All";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const q = query.trim().toLowerCase();
  const list = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => `${p.name} ${p.ingredients}`.toLowerCase().includes(q))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return Number(!!b.bestseller) - Number(!!a.bestseller);
    });

  const pick = (c) =>
    router.replace(c === "All" ? "/shop" : `/shop?category=${encodeURIComponent(c)}`, { scroll: false });

  return (
    <section className="wrap section">
      <h1>Shop all</h1>
      <div className="toolbar">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products or ingredients" aria-label="Search products" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <div className="chips">
        {["All", ...categories].map((c) => (
          <button key={c} className={`chip ${c === category ? "selected" : ""}`} onClick={() => pick(c)}>{c}</button>
        ))}
      </div>
      <p className="muted small">{list.length} products</p>
      {list.length ? (
        <div className="grid">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <p className="empty">No products match “{query}”. Try another word.</p>
      )}
    </section>
  );
}
