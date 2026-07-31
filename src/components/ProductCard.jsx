import * as Icons from "lucide-react";
import { Plus, Minus } from "lucide-react";
import "./ProductCard.css";

export default function ProductCard({ product, qty, onAdd, onRemove }) {

  const hasOffer = Boolean(product.oldPrice);

  return (
    <article className="producto">
      {hasOffer && <span className="producto__sticker">OFERTA</span>}
      
        <img className="image-card" src={product.image} alt={product.name} />
      
      <h3 className="producto__nombre">{product.name}</h3>
      <div className="producto__precios">
        {hasOffer && <span className="producto__precio-anterior">${product.oldPrice}</span>}
        <span className="producto__precio">${product.price}</span>
        <span className="producto__unidad">/ {product.unit}</span>
      </div>

      {qty > 0 ? (
        <div className="producto__stepper">
          <button onClick={onRemove} aria-label={`Quitar ${product.name}`}>
            <Minus size={16} strokeWidth={2.5} />
          </button>
          <span className="producto__stepper-cant">{qty}</span>
          <button onClick={onAdd} aria-label={`Agregar otra unidad de ${product.name}`}>
            <Plus size={16} strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <button className="producto__agregar" onClick={onAdd}>
          Agregar
        </button>
      )}
    </article>
  );
}
