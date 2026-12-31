"use client";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import QtyControl from "@/components/QtyControl";
import WishButton from "@/components/WishButton";

export default function BuyBox({ slug }) {
  const { addToCart } = useStore();
  const [qty, setQty] = useState(1);
  return (
    <div className="buybox">
      <QtyControl qty={qty} onChange={(n) => setQty(Math.min(10, Math.max(1, n)))} />
      <button className="btn btn-primary" onClick={() => addToCart(slug, qty)}>Add to bag</button>
      <WishButton slug={slug} />
    </div>
  );
}
