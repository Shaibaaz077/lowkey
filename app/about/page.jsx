import Link from "next/link";

export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="wrap section about">
      <h1>Good care does not need to shout.</h1>
      <p>LOWKEY is a skincare and beauty label built around short routines and clear labels.</p>
      <p>Every product page lists key ingredients and how to use them, so you can choose with confidence.</p>
      <Link href="/shop" className="btn btn-primary">See the collection</Link>
    </div>
  );
}
