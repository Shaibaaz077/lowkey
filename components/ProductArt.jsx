import Image from "next/image";

// Product photo from public/products/<slug>.webp
// `sizes` lets the browser download only the width it needs.
export default function ProductArt({ product, sizes = "(max-width: 900px) 50vw, 280px", priority = false }) {
  return (
    <Image
      src={`/products/${product.slug}.webp`}
      alt={`LOWKEY ${product.name}, ${product.size}`}
      width={800}
      height={1040}
      sizes={sizes}
      priority={priority}
      className="art"
    />
  );
}
