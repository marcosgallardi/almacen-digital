import { ShoppingCart, Store, Search } from "lucide-react";
import { storeConfig } from "../data/config";
import "./Navbar.css";

export default function Navbar({ cartCount, onCartClick, search, onSearchChange }) {
  return (
    <header className="navbar">
      <div className="navbar__franja" />
      <div className="contenedor navbar__contenido">
        <div className="navbar__marca">
          <span className="navbar__marca-icono">
            <Store size={22} strokeWidth={2.2} />
          </span>
          <span className="navbar__marca-texto">{storeConfig.storeName}</span>
        </div>

        <div className="navbar__buscador">
          <Search size={18} strokeWidth={2.2} />
          <input
            type="text"
            placeholder="Buscar productos…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Buscar productos"
          />
        </div>

        <button
          className="navbar__carrito"
          onClick={onCartClick}
          aria-label={`Abrir carrito, ${cartCount} productos`}
        >
          <ShoppingCart size={22} strokeWidth={2.2} />
          {cartCount > 0 && <span className="navbar__carrito-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
