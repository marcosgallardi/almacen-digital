import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { storeConfig } from "../data/config";
import "./CartDrawer.css";

function buildWhatsappMessage(cartItems, total) {
  const lineas = cartItems.map(
    (item) => `• ${item.qty}x ${item.name} — $${item.price * item.qty}`
  );
  const mensaje = [
    `¡Hola ${storeConfig.storeName}! 👋 Quiero hacer este pedido:`,
    "",
    ...lineas,
    "",
    `*Total: $${total}*`,
    "",
    "Quedo atento/a, ¡gracias!",
  ].join("\n");
  return encodeURIComponent(mensaje);
}

export default function CartDrawer({ open, onClose, cart, onAdd, onRemove, onDelete }) {
  const items = Object.values(cart);
  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cantidadTotal = items.reduce((acc, item) => acc + item.qty, 0);

  const linkWhatsapp = `https://wa.me/${storeConfig.whatsappNumber}?text=${buildWhatsappMessage(
    items,
    total
  )}`;

  return (
    <>
      <div
        className={`carrito__fondo ${open ? "visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`carrito ${open ? "abierto" : ""}`} aria-label="Carrito de compras">
        <div className="carrito__cabecera">
          <h2>
            <ShoppingBag size={20} strokeWidth={2.2} /> Tu carrito
          </h2>
          <button onClick={onClose} aria-label="Cerrar carrito" className="carrito__cerrar">
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="carrito__vacio">
            <p>Todavía no agregaste productos.</p>
            <span>Elegí algo de las ofertas del día para empezar.</span>
          </div>
        ) : (
          <>
            <ul className="carrito__lista">
              {items.map((item) => (
                <li key={item.id} className="carrito__item">
                  <div className="carrito__item-info">
                    <strong>{item.name}</strong>
                    <span>${item.price} c/u</span>
                  </div>
                  <div className="carrito__item-controles">
                    <button onClick={() => onRemove(item)} aria-label={`Quitar ${item.name}`}>
                      <Minus size={14} strokeWidth={2.5} />
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => onAdd(item)} aria-label={`Agregar ${item.name}`}>
                      <Plus size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                  <button
                    className="carrito__item-borrar"
                    onClick={() => onDelete(item)}
                    aria-label={`Eliminar ${item.name} del carrito`}
                  >
                    <Trash2 size={16} strokeWidth={2} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="carrito__resumen">
              <div className="carrito__resumen-fila">
                <span>{cantidadTotal} producto{cantidadTotal !== 1 ? "s" : ""}</span>
                <span className="carrito__total">${total}</span>
              </div>
              <a
                href={linkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="carrito__whatsapp"
              >
                Finalizar compra por WhatsApp
              </a>
              <p className="carrito__nota">
                Te vamos a redirigir a WhatsApp con el pedido ya armado, listo para enviar.
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
