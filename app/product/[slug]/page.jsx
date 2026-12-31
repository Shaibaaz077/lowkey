import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import BuyBox from "./BuyBox";
import { products, getProduct, formatPrice } from "@/lib/products";

// Pre-builds one static page per product.
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.short } : {};
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = [...products]
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  return (
    <div className="wrap section">
      <p className="small muted"><Link href="/shop">Shop</Link> / {product.category}</p>
      <div className="detail">
        <div className="card-media large"><ProductArt product={product} sizes="(max-width: 900px) 100vw, 560px" priority /></div>
        <div>
          <h1>{product.name}</h1>
          <p>{product.short}</p>
          <p className="price big">{formatPrice(product.price)} <span className="muted small">/ {product.size}</span></p>
          <BuyBox key={product.slug} slug={product.slug} />
          <details open><summary>Description</summary><p>{product.details}</p></details>
          <details><summary>Key ingredients</summary><p>{product.ingredients}</p></details>
          <details><summary>How to use</summary><p>{product.use} Patch test before first use.</p></details>
        </div>
      </div>
      <h2>You may also like</h2>
      <div className="grid">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </div>
  );
}
