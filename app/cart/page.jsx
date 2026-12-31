"use client";
import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import QtyControl from "@/components/QtyControl";
import Summary from "@/components/Summary";
import { useStore } from "@/components/StoreProvider";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, setQty, ready } = useStore();
  if (!ready) return <p className="wrap section">Loading your bag…</p>;
  if (!items.length)
    return (
      <div className="wrap section empty">
        <h1>Your bag is empty</h1>
        <Link href="/shop" className="btn btn-primary">Start shopping</Link>
      </div>
    );

  return (
    <div className="wrap section">
      <h1>Your bag</h1>
      <div className="split">
        <ul className="lines">
          {items.map(({ product, qty }) => (
            <li key={product.slug}>
              <div className="thumb"><ProductArt product={product} sizes="90px" /></div>
              <div>
                <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
                <p className="muted small">{product.size} · {formatPrice(product.price)}</p>
                <QtyControl qty={qty} onChange={(n) => setQty(product.slug, n)} />
              </div>
              <div className="line-end">
                <strong>{formatPrice(product.price * qty)}</strong>
                <button className="link" onClick={() => setQty(product.slug, 0)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
        <Summary><Link href="/checkout" className="btn btn-primary">Checkout</Link></Summary>
      </div>
    </div>
  );
}
