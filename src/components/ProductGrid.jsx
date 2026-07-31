import ProductCard from "./ProductCard";
import "./ProductGrid.css";

export default function ProductGrid({ products, cart, onAdd, onRemove }) {
  if (products.length === 0) {
    return (
      <div className="contenedor">
        <p className="grilla__vacio">No encontramos productos con ese criterio.</p>
      </div>
    );
  }

  return (
    <section className="contenedor grilla">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          qty={cart[product.id]?.qty || 0}
          onAdd={() => onAdd(product)}
          onRemove={() => onRemove(product)}
        />
      ))}
    </section>
  );
}
