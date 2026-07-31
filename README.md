# Almacén Digital — Landing con pedido por WhatsApp

Landing page en React (Vite) para un almacén, sin backend ni base de datos.
El cliente arma un carrito y al confirmar se abre WhatsApp con el pedido
ya redactado, listo para enviar al WhatsApp Business del negocio.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí la URL que te muestre la terminal (por defecto http://localhost:5173).

## Lo primero que tenés que cambiar

**`src/data/config.js`**
- `whatsappNumber`: tu número de WhatsApp Business en formato internacional,
  sin "+", espacios ni guiones (ej: `5492324123456`).
- `storeName`, `address`, `hours`: datos de tu negocio.

**`src/data/products.js`**
- Reemplazá el catálogo de ejemplo por tus productos reales.
- Cada producto tiene `name`, `category`, `price`, `unit` y opcionalmente
  `oldPrice` (si tiene precio anterior, se muestra el sticker "OFERTA").
- `icon` es el nombre de un ícono de lucide.dev/icons (así no dependés de
  fotos ni de un backend para las imágenes). Si más adelante querés fotos
  reales de producto, se puede cambiar `ProductCard.jsx` para usar
  `<img src={product.image} />` en vez del ícono.

## Estructura del proyecto

```
src/
  components/
    Navbar.jsx       barra superior con buscador y carrito
    Hero.jsx          banner "Ofertas del día"
    CategoryBar.jsx   filtro por categoría
    ProductGrid.jsx   grilla de productos
    ProductCard.jsx   card individual (estilo cartelito de precio)
    CartDrawer.jsx    panel lateral del carrito + botón de WhatsApp
    Footer.jsx
  data/
    products.js       catálogo (editar acá)
    config.js          nombre, número de WhatsApp, horarios
  App.jsx              estado del carrito y filtros
```

## Cómo funciona el pedido por WhatsApp

En `CartDrawer.jsx`, la función `buildWhatsappMessage` arma un texto con
cada producto, cantidad y el total, y lo mete en un link
`https://wa.me/<numero>?text=<mensaje>`. Al tocar "Finalizar compra por
WhatsApp" se abre WhatsApp (web o app) con ese mensaje precargado — la
persona solo tiene que apretar enviar.

## Deploy

Al no tener backend, se puede publicar gratis en Vercel, Netlify o
GitHub Pages:

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para subir a cualquiera de esos
servicios (o simplemente arrastrarla a Netlify Drop).
