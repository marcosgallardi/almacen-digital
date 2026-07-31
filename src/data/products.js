// Catálogo de ejemplo. Reemplazá nombres, precios e íconos por los tuyos.
// "icon" usa nombres de lucide-react (https://lucide.dev/icons)
export const categories = [
  { id: "almacen", label: "Almacén" },
  { id: "bebidas", label: "Bebidas" },
  { id: "lacteos", label: "Lácteos" },
  { id: "limpieza", label: "Limpieza" },
  { id: "fiambres", label: "Fiambres" },
];

// Franjas de descuento para los filtros de "oferta".
// El id siempre va como "oferta-<numero>". Podés agregar más franjas
// (ej: 20, 40) simplemente sumando otro objeto a este array.
export const offerTiers = [
  { id: "oferta-30", label: "-30%", discount: 30 },
  { id: "oferta-20", label: "-20%", discount: 20 },
];

export const products = [
  {
    id: 1,
    name: "Aceite Girasol 1.5L",
    category: "almacen",
    price: 2450,
    oldPrice: 2900,
    unit: "un.",
    image: "../src/assets/images/aceitecocinero.jpg",
    discount: 30,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 2,
    name: "Fideos Tallarín 500g",
    category: "almacen",
    price: 980,
    unit: "un.",
    image: "../src/assets/images/aceitenatura.jpg",
    discount: 30,   // ← esto lo hace aparecer en el filtro "-30%"

  },
  {
    id: 3,
    name: "Arroz Largo Fino 1kg",
    category: "almacen",
    price: 1350,
    oldPrice: 1600,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 30,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 4,
    name: "Yerba Mate 1kg",
    category: "almacen",
    price: 3200,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 30,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 5,
    name: "Gaseosa Cola 2.25L",
    category: "bebidas",
    price: 1890,
    oldPrice: 2200,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 20,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 6,
    name: "Agua Mineral 2L",
    category: "bebidas",
    price: 750,
    unit: "un.",
    image: "GlassWater",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 7,
    name: "Cerveza Lata 473ml",
    category: "bebidas",
    price: 1100,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 8,
    name: "Leche Entera 1L",
    category: "lacteos",
    price: 900,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 9,
    name: "Queso Cremoso 300g",
    category: "lacteos",
    price: 2650,
    oldPrice: 3100,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 10,
    name: "Yogur Bebible 1L",
    category: "lacteos",
    price: 1450,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 11,
    name: "Detergente 750ml",
    category: "limpieza",
    price: 1600,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 12,
    name: "Papel Higiénico x4",
    category: "limpieza",
    price: 2100,
    oldPrice: 2500,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 13,
    name: "Jamón Cocido 200g",
    category: "fiambres",
    price: 2300,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
  {
    id: 14,
    name: "Salame 200g",
    category: "fiambres",
    price: 2800,
    oldPrice: 3300,
    unit: "un.",
    image: "../assets/images/aceitecocinero.jpg",
    discount: 0,   // ← esto lo hace aparecer en el filtro "-30%"
  },
];
