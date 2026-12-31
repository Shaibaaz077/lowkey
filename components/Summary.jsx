"use client";
import { useStore } from "./StoreProvider";
import { formatPrice } from "@/lib/products";

export default function Summary({ children }) {
  const { subtotal, shipping, total } = useStore();
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <p><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
      <p><span>Shipping</span><span>{shipping ? formatPrice(shipping) : "Free"}</span></p>
      <p className="total"><span>Total</span><span>{formatPrice(total)}</span></p>
      {children}
    </aside>
  );
}
