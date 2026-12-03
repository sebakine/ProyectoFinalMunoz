# Grano & Tueste · Proyecto Final React

E-commerce de café de especialidad, cafeteras y accesorios. Es una **Single Page Application** hecha con **React + Vite**. Usa **Firebase Firestore** como base de datos para los productos y las órdenes de compra.

Autor: **Muñoz**

🔗 **Demo online:** https://proyecto-final-munoz.vercel.app

## Funcionalidades

- **Catálogo dinámico**: los productos se leen de la colección `products` de Firestore.
- **Filtro por categoría**: café en grano, café molido, cafeteras y accesorios (`/category/:categoryId`).
- **Detalle de producto** (`/item/:itemId`) con selector de cantidad (`ItemCount`).
  - No deja bajar de 1 unidad ni superar el stock disponible, descontando lo que ya está en el carrito.
  - Se oculta después de agregar el producto y muestra los botones "Terminar compra" y "Seguir comprando".
  - Si el producto no tiene stock, muestra **"Producto sin stock"**.
- **Carrito global con Context** (`CartContext`): agregar, quitar, vaciar y calcular el total de unidades y de precio.
- **CartWidget** en la NavBar con el total de unidades del carrito.
- **Carrito** (`/cart`) con productos, cantidades, subtotales y total. Si está vacío, muestra un mensaje.
- **Checkout** (`/checkout`) con formulario validado: nombre, teléfono, email y confirmación de email.
  - Genera un documento en la colección `orders` de Firestore con el comprador, los ítems, el total y la fecha.
  - Descuenta el stock con un `writeBatch`. Si algún producto ya no tiene stock suficiente, avisa y no genera la orden.
  - Al terminar, muestra al usuario el **ID de la orden**.
- **Renderizado condicional**: loaders, carrito vacío, producto sin stock, producto inexistente, errores y página 404.
- La navegación es 100 % SPA con React Router: no recarga la página.

## Tecnologías

- React 19 con hooks: `useState`, `useEffect`, `useContext` y el hook propio `useCart`.
- React Router 7
- Firebase 13 (Firestore)
- Vite
- CSS propio por componente (sin librerías de estilos)

## Estructura de carpetas

```
src/
├── components/
│   ├── NavBar/              # Barra de navegación con categorías
│   ├── CartWidget/          # Ícono del carrito con total de unidades
│   ├── ItemListContainer/   # Contenedor: consulta productos a Firestore
│   ├── ItemList/            # Presentación: grilla de productos
│   ├── Item/                # Tarjeta de producto
│   ├── ItemDetailContainer/ # Contenedor: consulta un producto por id
│   ├── ItemDetail/          # Presentación: detalle del producto
│   ├── ItemCount/           # Selector de cantidad con validaciones
│   ├── Cart/                # Vista del carrito
│   ├── CartItem/            # Fila de producto en el carrito
│   ├── CheckoutForm/        # Formulario de compra y generación de orden
│   ├── Loader/              # Indicador de carga
│   ├── Message/             # Mensajes de estado vacío o de error
│   ├── NotFound/            # Página 404
│   └── Footer/
├── context/
│   ├── CartContext.js       # createContext del carrito
│   └── CartProvider.jsx     # Estado y funciones del carrito
├── hooks/useCart.js         # Hook para consumir el contexto
├── firebase/config.js       # Inicialización de Firebase
├── services/firestore.js    # Consultas: productos, producto por id, crear orden
├── data/categories.js       # Listado de categorías
└── utils/formatPrice.js     # Formato de moneda (ARS)
scripts/
├── products.json            # Catálogo inicial
└── seed.js                  # Carga el catálogo en Firestore
```

## Instalación y uso

1. Clonar el repositorio e instalar las dependencias:

   ```bash
   git clone <url-del-repositorio>
   cd ProyectoFinalMunoz
   npm install
   ```

2. Crear un archivo `.env` en la raíz, copiando `.env.example`, y completar las credenciales del proyecto de Firebase:

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

3. (Solo la primera vez) Cargar los productos en Firestore:

   ```bash
   npm run seed
   ```

4. Levantar la app en modo desarrollo:

   ```bash
   npm run dev
   ```

## Firestore

| Colección  | Campos |
|------------|--------|
| `products` | `title`, `description`, `price`, `stock`, `category`, `image`, `origin`, `weight` |
| `orders`   | `buyer { name, phone, email }`, `items [{ id, title, price, quantity }]`, `total`, `date`, `status` |

## Scripts

| Comando           | Descripción                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Servidor de desarrollo               |
| `npm run build`   | Build de producción                  |
| `npm run preview` | Previsualiza el build                |
| `npm run lint`    | Linter (oxlint)                      |
| `npm run seed`    | Carga los productos en Firestore     |
