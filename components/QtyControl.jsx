export default function QtyControl({ qty, onChange }) {
  return (
    <div className="qty">
      <button onClick={() => onChange(qty - 1)} aria-label="Decrease quantity">−</button>
      <span>{qty}</span>
      <button onClick={() => onChange(qty + 1)} aria-label="Increase quantity">+</button>
    </div>
  );
}
