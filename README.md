# Ñukanchik Coffee · Prototipo de tienda web

Prototipo de demostración en React + Vite para Ñukanchik Coffee (Otavalo, Ecuador).
Bilingüe (ES/EN), con tienda de café, chocolate y granos con envío nacional e internacional,
historias de productores, suscripción de café, Club de fidelidad y un panel del negocio.

> Precios, productores, pedidos y clientes son **datos de ejemplo**. No se realizan cobros:
> todo se guarda en el navegador (localStorage) de quien lo prueba.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
```

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → **Add New → Project** → importa el repositorio.
3. Vercel detecta Vite solo (Build: `npm run build`, Output: `dist`). Pulsa **Deploy**.

También con la CLI: `npm i -g vercel` y luego `vercel` dentro de la carpeta.
El archivo `vercel.json` ya redirige todas las rutas a `index.html` para que funcionen
enlaces directos como `/tienda` o `/club`.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Productos, precios, tamaños | `src/data/products.js` |
| Productores e historias | `src/data/producers.js` |
| Tarifas de envío, suscripción, reglas del Club, WhatsApp | `src/data/config.js` |
| Textos en español e inglés | `src/data/i18n.js` |
| Pedidos/suscripciones/socios de ejemplo del panel | `src/data/seed.js` |
| Colores y estilos | `src/styles.css` (variables al inicio) |
| Fotos | `public/img/` |

## Rutas

`/` inicio · `/tienda` · `/producto/:id` · `/productores` · `/productores/:id` ·
`/suscripcion` · `/club` · `/carrito` · `/pedido/:id` · `/cuenta` · `/visitanos` · `/panel`

En el panel, el botón **Restablecer datos de la demo** deja todo como al inicio.
