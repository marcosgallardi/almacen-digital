import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryBar from "./components/CategoryBar";
import ProductGrid from "./components/ProductGrid";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { products } from "./data/products";

export default function App() {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [categoria, setCategoria] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [pedidoEnviado, setPedidoEnviado] = useState(false);

  const productosFiltrados = useMemo(() => {
    return products.filter((p) => {
      const coincideCategoria =
        categoria === "todos"
          ? true
          : categoria.startsWith("oferta-")
            ? p.discount === Number(categoria.split("-")[1])
            : p.category === categoria;
      const coincideBusqueda = p.name.toLowerCase().includes(busqueda.toLowerCase());
      return coincideCategoria && coincideBusqueda;
    });
  }, [categoria, busqueda]);

  const cantidadCarrito = Object.values(cart).reduce((acc, item) => acc + item.qty, 0);

  function agregarProducto(product) {
    setPedidoEnviado(false);
    setCart((prev) => {
      const actual = prev[product.id];
      return {
        ...prev,
        [product.id]: {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: actual ? actual.qty + 1 : 1,
        },
      };
    });
  }

  function quitarProducto(product) {
    setCart((prev) => {
      const actual = prev[product.id];
      if (!actual) return prev;
      if (actual.qty <= 1) {
        const { [product.id]: _omitido, ...resto } = prev;
        return resto;
      }
      return {
        ...prev,
        [product.id]: { ...actual, qty: actual.qty - 1 },
      };
    });
  }

  function eliminarProducto(product) {
    setCart((prev) => {
      const { [product.id]: _omitido, ...resto } = prev;
      return resto;
    });
  }

  function finalizarPedido() {
    setCart({});
    setCartOpen(false);
    setPedidoEnviado(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <Navbar
        cartCount={cantidadCarrito}
        onCartClick={() => setCartOpen(true)}
        search={busqueda}
        onSearchChange={setBusqueda}
      />
      <Hero />
      <CategoryBar active={categoria} onChange={setCategoria} />
      <ProductGrid
        products={productosFiltrados}
        cart={cart}
        onAdd={agregarProducto}
        onRemove={quitarProducto}
      />
      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onAdd={agregarProducto}
        onRemove={quitarProducto}
        onDelete={eliminarProducto}
        onCheckout={finalizarPedido}
        pedidoEnviado={pedidoEnviado}
      />
    </>
  );
}