"use client";
import { useState } from "react";
import Link from "next/link";
import Summary from "@/components/Summary";
import { useStore } from "@/components/StoreProvider";

// name, label, type, validation pattern, error message
const fields = [
  ["name", "Full name", "text", /^.{2,}$/, "Enter your name"],
  ["email", "Email", "email", /^\S+@\S+\.\S+$/, "Enter a valid email"],
  ["phone", "Mobile number", "tel", /^[6-9]\d{9}$/, "Enter a 10-digit mobile number"],
  ["address", "Address", "text", /^.{8,}$/, "Enter your full address"],
  ["city", "City", "text", /^.{2,}$/, "Enter your city"],
  ["pincode", "PIN code", "text", /^\d{6}$/, "Enter a 6-digit PIN code"],
];

export default function CheckoutPage() {
  const { items, clearCart, ready } = useStore();
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    fields.forEach(([key, , , pattern, message]) => {
      if (!pattern.test((form[key] || "").trim())) found[key] = message;
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    setOrderId("LK" + Date.now().toString().slice(-6));
    clearCart();
    window.scrollTo(0, 0);
  };

  if (!ready) return <p className="wrap section">Loading…</p>;
  if (orderId || !items.length)
    return (
      <div className="wrap section empty">
        <h1>{orderId ? "Thank you for your order" : "Your bag is empty"}</h1>
        {orderId && <p>Order {orderId}. This is a demo, so nothing was charged or shipped.</p>}
        <Link href="/shop" className="btn btn-primary">Continue shopping</Link>
      </div>
    );

  return (
    <div className="wrap section">
      <h1>Checkout</h1>
      <div className="split">
        <form className="form" onSubmit={submit} noValidate>
          {fields.map(([key, label, type]) => (
            <label key={key}>
              {label}
              <input type={type} value={form[key] || ""} aria-invalid={!!errors[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              {errors[key] && <span className="error">{errors[key]}</span>}
            </label>
          ))}
          <p className="muted small">Payment: Cash on delivery (demo only).</p>
          <button className="btn btn-primary">Place order</button>
        </form>
        <Summary />
      </div>
    </div>
  );
}
