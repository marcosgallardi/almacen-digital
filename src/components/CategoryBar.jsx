
import { categories, offerTiers } from "../data/products";
import "./CategoryBar.css";

export default function CategoryBar({ active, onChange }) {
  return (
    <nav className="categorias" aria-label="Categorías de productos">
      <div className="contenedor categorias__lista">
        <button
          className={`categorias__chip ${active === "todos" ? "activo" : ""}`}
          onClick={() => onChange("todos")}
        >
          Todos
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`categorias__chip ${active === cat.id ? "activo" : ""}`}
            onClick={() => onChange(cat.id)}
          >
            {cat.label}
          </button>
        ))}

        <span className="categorias__separador" aria-hidden="true" />
        <div className="text-ofertas">Ofertas</div>

        {offerTiers.map((tier) => (
          <button
            key={tier.id}
            className={`categorias__chip categorias__chip--oferta ${active === tier.id ? "activo" : ""
              }`}
            onClick={() => onChange(tier.id)}
          >
            {tier.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

