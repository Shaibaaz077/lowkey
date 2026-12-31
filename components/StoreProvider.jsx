"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { getProduct } from "@/lib/products";

// Global cart + wishlist state, saved in localStorage so it survives refresh.
const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState({}); // { slug: quantity }
  const [wishlist, setWishlist] = useState([]); // [slug]
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");

  // Load once on the client (localStorage does not exist on the server).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("lowkey-store")) || {};
      setCart(saved.cart || {});
      setWishlist(saved.wishlist || []);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("lowkey-store", JSON.stringify({ cart, wishlist }));
    } catch {}
  }, [cart, wishlist, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (slug, qty = 1) => {
    setCart((c) => ({ ...c, [slug]: Math.min(10, (c[slug] || 0) + qty) }));
    setToast(`${getProduct(slug).name} added to bag`);
  };

  const setQty = (slug, qty) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[slug];
      else next[slug] = Math.min(10, qty);
      return next;
    });

  const clearCart = () => setCart({});

  const toggleWishlist = (slug) =>
    setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));

  // Derived values: calculated from state, not stored separately.
  const items = Object.entries(cart)
    .map(([slug, qty]) => ({ product: getProduct(slug), qty }))
    .filter((i) => i.product);
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;

  return (
    <StoreContext.Provider
      value={{ items, count, subtotal, shipping, total: subtotal + shipping, wishlist, ready, addToCart, setQty, clearCart, toggleWishlist }}
    >
      {children}
      <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}</div>
    </StoreContext.Provider>
  );
}
