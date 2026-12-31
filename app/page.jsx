import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import { products, categories, getProduct } from "@/lib/products";

const routine = [
  ["01", "Cleanse", "Start fresh with a gentle facewash.", "Cleanser"],
  ["02", "Treat", "Pick one serum for your skin goal.", "Serum"],
  ["03", "Moisturise", "Seal in comfort and hydration.", "Moisturiser"],
  ["04", "Protect", "Finish every morning with SPF.", "Sunscreen"],
];

export default function Home() {
  const hero = ["gentle-gel-facewash", "vitamin-c-serum", "daily-cloud-moisturiser"].map(getProduct);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Skincare that speaks softly.</h1>
            <p>Simple, everyday formulas for a routine you will actually keep.</p>
            <div className="actions">
              <Link href="/shop" className="btn btn-light">Shop the collection</Link>
              <Link href="/shop?category=Serum" className="btn btn-ghost">Explore serums</Link>
            </div>
          </div>
          <div className="hero-art">{hero.map((p) => <ProductArt key={p.slug} product={p} sizes="(max-width: 900px) 33vw, 200px" priority />)}</div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Shop by category</h2>
        <div className="chips">
          {categories.map((c) => (
            <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className="chip">{c}</Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Bestsellers</h2>
          <Link href="/shop" className="link">View all</Link>
        </div>
        <div className="grid">
          {products.filter((p) => p.bestseller).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="routine">
        <div className="wrap section">
          <h2>Your four-step routine</h2>
          <ol className="steps">
            {routine.map(([n, title, text, category]) => (
              <li key={n}>
                <span className="num">{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href={`/shop?category=${category}`} className="link">Shop {category.toLowerCase()}</Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
