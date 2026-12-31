"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useStore } from "./StoreProvider";

const links = [["/", "Home"], ["/shop", "Shop"], ["/about", "About"], ["/wishlist", "Wishlist"]];

export default function Header() {
  const path = usePathname();
  const { count, wishlist } = useStore();
  return (
    <header className="header">
      <p className="announce">Free shipping on orders above ₹999</p>
      <div className="wrap header-row">
        <Link href="/" className="logo">
          <Image src="/logo.png" alt="LOWKEY" width={130} height={40} priority />
        </Link>
        <nav>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? "active" : ""}>
              {label}{label === "Wishlist" && wishlist.length > 0 && ` (${wishlist.length})`}
            </Link>
          ))}
        </nav>
        <Link href="/cart" className="bag">Bag <span>{count}</span></Link>
      </div>
    </header>
  );
}
