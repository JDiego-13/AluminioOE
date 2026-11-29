# Catálogo Olegario Espinoza

Catálogo web de puertas, ventanas, cancelería, domos, alacenas y cocinas integrales de aluminio, para que los clientes vean los trabajos realizados y cotilen por WhatsApp.

🔗 **Sitio:** https://jdiego-13.github.io/AluminioOE/

## Características

- Catálogo con filtro por categoría
- Tarjetas con rotación automática de fotos (crossfade)
- Modal de detalle con slider de fotos y videos
- Botón de cotización directo a WhatsApp
- Tema claro / oscuro
- Descarga del catálogo en PDF con marca de agua
- Diseño responsive (celular y escritorio)

## Tecnologías

- React + TypeScript + Vite
- Framer Motion (animaciones)
- jsPDF (generación del PDF)
- GitHub Pages (hosting)

## Instalación y desarrollo

```bash
npm install
npm run dev
```

El sitio abre en `http://localhost:5173/AluminioOE/`.

## Estructura del proyecto

```
public/
  images/          ← fotos de los trabajos
  videos/          ← videos de los trabajos
  logoOE.png       ← logo
src/
  components/      ← Navbar, Hero, ProductCard, ProductGrid, ProductModal, Footer...
  data/
    products.ts    ← catálogo de productos
    config.ts      ← nombre del negocio y número de WhatsApp
  types/Product.ts ← tipos de datos
  utils/generateCatalogPDF.ts ← generador del PDF
```

## Cómo agregar un producto

1. Pon las fotos en `public/images/` (o videos en `public/videos/`).
2. Agrega un objeto nuevo al arreglo en `src/data/products.ts`:

```ts
{
  id: "puerta-ejemplo-01",
  nombre: "Nombre del producto",
  categoria: "puertas", // puertas | ventanas | canceleria | domos | alacenas | cocinas-integrales
  colores: ["blanco", "negro"], // blanco | negro | madera | gris-europa
  gama: "intermedio", // sencillo | intermedio | elaborado
  descripcion: "Descripción corta del trabajo.",
  media: [
    { type: "image", src: `${base}images/puerta-ejemplo-01-1.jpg`, alt: "Descripción de la foto" },
    { type: "video", src: `${base}videos/puerta-ejemplo-01.mp4`, alt: "Descripción del video" },
  ],
},
```

> Optimiza las fotos antes de subirlas (idealmente menos de 500 KB cada una).

## Configuración del negocio

Edita `src/data/config.ts` para cambiar el nombre y el número de WhatsApp (con código de país, sin `+` ni espacios):

```ts
export const CONTACT = {
  whatsappNumber: "+52 3318502906",
  nombreNegocio: "Olegario Espinoza",
};
```

## Publicar cambios

```bash
# 1. Guardar el código en GitHub
git add .
git commit -m "Describe tu cambio"
git push

# 2. Publicar el sitio en GitHub Pages
npm run deploy
```

> El `base` en `vite.config.ts` debe coincidir exactamente con el nombre del repositorio (`/AluminioOE/`).