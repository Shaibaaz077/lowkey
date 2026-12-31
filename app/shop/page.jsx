import { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  // Suspense is required because ShopClient reads the URL with useSearchParams.
  return (
    <Suspense fallback={<p className="wrap section">Loading products…</p>}>
      <ShopClient />
    </Suspense>
  );
}
