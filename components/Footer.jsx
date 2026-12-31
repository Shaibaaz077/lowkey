import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Image src="/logo.png" alt="LOWKEY" width={170} height={52} />
          <p>Quiet care. Visible routine.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/shop?category=Cleanser">Cleansers</Link>
          <Link href="/shop?category=Serum">Serums</Link>
          <Link href="/shop?category=Sunscreen">Sunscreen</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/about">About us</Link>
          <Link href="/cart">Your bag</Link>
          <Link href="/wishlist">Wishlist</Link>
        </div>
      </div>
      <p className="wrap small fine">© {new Date().getFullYear()} LOWKEY. Demo store built for a technical evaluation. No real orders or payments.</p>
    </footer>
  );
}
