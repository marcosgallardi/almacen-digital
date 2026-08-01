import { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { storeConfig } from "../data/config";
import "./CartDrawer.css";

const DATOS_INICIALES = { nombre: "", direccion: "", horario: "", observaciones: "" };

function buildWhatsappMessage(cartItems, total, datos) {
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
    `*Nombre:* ${datos.nombre}`,
    `*Dirección:* ${datos.direccion}`,
    datos.horario ? `*Horario preferido:* ${datos.horario}` : null,
    datos.observaciones ? `*Observaciones:* ${datos.observaciones}` : null,
    "",
    "Quedo atento/a, ¡gracias!",
  ]
    .filter((linea) => linea !== null)
    .join("\n");
  return encodeURIComponent(mensaje);
}

export default function CartDrawer({
  open,
  onClose,
  cart,
  onAdd,
  onRemove,
  onDelete,
  onCheckout,
  pedidoEnviado,
}) {
  const [datos, setDatos] = useState(DATOS_INICIALES);
  const [faltaCompletar, setFaltaCompletar] = useState(false);

  const items = Object.values(cart);
  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cantidadTotal = items.reduce((acc, item) => acc + item.qty, 0);

  const datosCompletos = datos.nombre.trim() !== "" && datos.direccion.trim() !== "";

  const linkWhatsapp = `https://wa.me/${storeConfig.whatsappNumber}?text=${buildWhatsappMessage(
    items,
    total,
    datos
  )}`;

  function actualizarCampo(campo, valor) {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    if (faltaCompletar) setFaltaCompletar(false);
  }

  function manejarClickWhatsapp(e) {
    if (!datosCompletos) {
      e.preventDefault();
      setFaltaCompletar(true);
      return;
    }
    onCheckout();
    setDatos(DATOS_INICIALES);
  }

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
            {pedidoEnviado ? (
              <>
                <p>¡Pedido enviado! 🎉</p>
                <span>Revisá WhatsApp y confirmá el envío del mensaje.</span>
              </>
            ) : (
              <>
                <p>Todavía no agregaste productos.</p>
                <span>Elegí algo de las ofertas del día para empezar.</span>
              </>
            )}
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

            <div className="carrito__datos">
              <h3>Datos para la entrega</h3>
              <label className="carrito__campo">
                <span>
                  Nombre <em>*</em>
                </span>
                <input
                  type="text"
                  value={datos.nombre}
                  onChange={(e) => actualizarCampo("nombre", e.target.value)}
                  placeholder="Tu nombre"
                />
              </label>
              <label className="carrito__campo">
                <span>
                  Dirección <em>*</em>
                </span>
                <input
                  type="text"
                  value={datos.direccion}
                  onChange={(e) => actualizarCampo("direccion", e.target.value)}
                  placeholder="Calle, número, piso/depto"
                />
              </label>
              <label className="carrito__campo">
                <span>Horario preferido</span>
                <input
                  type="text"
                  value={datos.horario}
                  onChange={(e) => actualizarCampo("horario", e.target.value)}
                  placeholder="Ej: hoy de 18 a 20hs"
                />
              </label>
              <label className="carrito__campo">
                <span>Observaciones</span>
                <textarea
                  value={datos.observaciones}
                  onChange={(e) => actualizarCampo("observaciones", e.target.value)}
                  placeholder="Ej: timbre no funciona, dejar en portería"
                  rows={2}
                />
              </label>
              {faltaCompletar && (
                <p className="carrito__campo-error">
                  Completá nombre y dirección para poder enviar el pedido.
                </p>
              )}
            </div>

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
                onClick={manejarClickWhatsapp}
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