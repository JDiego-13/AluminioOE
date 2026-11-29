import type { Product } from "../types/Product";

const base = import.meta.env.BASE_URL; // resuelve a '/catalogo-aluminio/' en build y dev

export const products: Product[] = [
  {
    id: "puerta-corrediza-01",
    nombre: "Puerta Corrediza Linea Moderna",
    categoria: "puertas",
    colores: ["blanco", "negro", "gris-europa"],
    gama: "intermedio",
    descripcion:
      "Perfil grueso, deslizamiento suave, ideal para accesos amplios a jardín o terraza.",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-corrediza-01-1.jpg`,
        alt: "Puerta corrediza vista frontal",
      },
      {
        type: "image",
        src: `${base}images/puerta-corrediza-01-2.jpg`,
        alt: "Puerta corrediza detalle riel",
      },
    ],
  },
  {
    id: "cancel-bano-templado-01",
    nombre: "Cancelería de Baño Templada",
    categoria: "canceleria",
    colores: ["blanco", "negro"],
    gama: "intermedio",
    descripcion:
      "Cancel de baño corredizo con vidrio templado.",
    media: [
      {
        type: "image",
        src: `${base}images/cancel-bano-templado-01.jpeg`,
        alt: "Cancelería de baño templada",
      },
    ],
  },
  {
    id: "cancel-blanco-sencillo-01.jpeg",
    nombre: "Cancelería de Baño Blanca con Acrilico",
    categoria: "canceleria",
    colores: ["negro", "gris-europa", "blanco"],
    gama: "sencillo",
    descripcion:
      "Cancel para baño con hoja acrilica, diseño a la medida.",
    media: [
      {
        type: "image",
        src: `${base}images/cancel-blanco-sencillo-01.jpeg`,
        alt: "Cancelería de baño blanca con acrílico",
      },
    ],
  },
  {
    id: "domo-01",
    nombre: "Domo Estructural",
    categoria: "domos",
    colores: ["blanco"],
    gama: "elaborado",
    descripcion:
      "Estructura reforzada para grandes claros, ideal para patios centrales.",
    media: [
      {
        type: "image",
        src: `${base}images/domo-01-1.jpg`,
        alt: "Domo estructural instalado",
      },
      {
        type: "video",
        src: `${base}images/domo-01-2.mp4`,
        alt: "Domo estructural en funcionamiento"
      }
    ],
  },
  {
    id: "doble-puerta-negra-01",
    nombre: "Puerta doble",
    categoria: "puertas",
    colores: ["negro", "blanco", "gris-europa", "madera"],
    gama: "intermedio",
    descripcion:
      "Puerta doble con diseño moderno, ideal para acceso principal.",
    media: [
      {
        type: "image",
        src: `${base}images/doble-puerta-negra-01.jpeg`,
        alt: "Puerta doble vista frontal",
      }
    ]  
  },
  {
    id: "puerta-bano-01",
    nombre: "Puerta de baño blanca",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "sencillo",
    descripcion: 
      "Pruerta de baño de color blanca sencilla a la medida del marco",
      media: [
        {
          type: "image",
          src: `${base}images/puerta-bano-01.jpeg`,
          alt: "Puerta de bano blanca"
        }
      ]
  },
  {
    id: "puerta-blanca-01",
    nombre: "puerta blanca diseño moderno",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "intermedio",
    descripcion:
      "Puerta blanca con diseño moderno media luna",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-blanca-01.jpeg`,
        alt: "Puerta media luna"
      }
    ]
  },
  {
    id: "puerta-blanca-cuadros-01",
    nombre: "puerta blanca a cuadros",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "intermedio",
    descripcion:
      "Puerta blanca con cuadros diseño a la medida",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-blanca-cuadros-01.jpeg`,
        alt: "Puerta media luna"
      }
    ]
  },
  {
    id: "puerta-blanca-sencilla-01",
    nombre: "puerta blanca con diseño sencillo",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "sencillo",
    descripcion:
      "Puerta blanca sencilla",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-blanca-sencilla-01.jpeg`,
        alt: "Puerta media luna"
      }
    ]
  },
  {
    id: "puerta-fija-blanca-01",
    nombre: "puerta fija",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "sencillo",
    descripcion:
      "Puerta blanca con fijo color blanca",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-fija-blanca-01.jpeg`,
        alt: "Puerta media luna"
      }
    ]
  },
  {
    id: "puerta-madera-ancha-01",
    nombre: "puerta ancha estilo de madera",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "Puerta de color madera ancha, con pequeños vidros a cuadros/rectangulos",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-madera-ancha-01.jpeg`,
        alt: "Puerta madera ancha"
      }
    ]
  },
  {
    id: "puerta-negra-aluminio-01",
    nombre: "puerta negra moderna",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "Puerta negra con color gris moderna",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-negra-aluminio-01.jpeg`,
        alt: "Puerta madera ancha"
      }
    ]
  },
  {
    id: "puerta-negra-bano-01",
    nombre: "puerta negra con ventana arriba",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "intermedio",
    descripcion:
      "Puerta de color negra con ventana para abrir arriba",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-negra-bano-01.jpeg`,
        alt: "Puerta madera ancha"
      }
    ]
  },
  {
    id: "puerta-negra-principal-01",
    nombre: "puerta ancha estilo moderno con vidrio",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "Puerta ancha color negra con vidrios a los lados, hecha a la medida de forma moderna",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-negra-principal-01.jpeg`,
        alt: "Puerta ancha negra"
      }
    ]
  },
  {
    id: "ventana-blanca-pequena-01",
    nombre: "ventana blanca para baño",
    categoria: "ventanas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "sencillo",
    descripcion:
      "ventana sencilla de color blanca pequeña para baño",
    media: [
      {
        type: "image",
        src: `${base}images/ventana-blanca-pequena-01.jpeg`,
        alt: "Ventana blanca para baño"
      }
    ]
  },
  {
    id: "ventana-negra-cuadros-01",
    nombre: "ventana negra a cuadros",
    categoria: "ventanas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "intermedio",
    descripcion:
      "ventana alta color negra hacia exterior",
    media: [
      {
        type: "image",
        src: `${base}images/ventana-negra-alta-01.jpeg`,
        alt: "ventana alta"
      }
    ]
  },
  {
    id: "puerta-negra-delgada-01",
    nombre: "ventana blanca para baño",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "intermedio",
    descripcion:
      "puerta delgada color negra con vidrios entre la puerta",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-negra-delgada-01.jpeg`,
        alt: "Puerta delgada negra"
      }
    ]
  },
  {
    id: "puerta-blanca-pasillo-01",
    nombre: "puerta blanca para pasillo",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "intermedio",
    descripcion:
      "puerta delgada color blanca para pasillo, estilo moderno",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-blanca-pasillo-01.jpeg`,
        alt: "Puerta delgada negra"
      },
      {
        type: "image",
        src: `${base}images/puerta-blanca-pasillo-02.jpeg`,
        alt: "Puerta delgada negra"
      },
      {
        type: "image",
        src: `${base}images/puerta-blanca-pasillo-03.jpeg`,
        alt: "Puerta delgada negra"
      },
      {
        type: "image",
        src: `${base}images/puerta-blanca-pasillo-04.jpeg`,
        alt: "Puerta delgada negra"
      },
    ]
  },
  {
    id: "puerta-porta-bano-01",
    nombre: "puerta para baño",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "sencillo",
    descripcion:
      "puerta delgada color blanca para baño con toallero ",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-porta-bano-01.jpeg`,
        alt: "Puerta delgada negra"
      },
      {
        type: "image",
        src: `${base}images/puerta-porta-bano-02.jpeg`,
        alt: "Puerta delgada negra"
      },
      {
        type: "image",
        src: `${base}images/puerta-porta-bano-03.jpeg`,
        alt: "Puerta delgada negra"
      },
      {
        type: "image",
        src: `${base}images/puerta-porta-bano-04.jpeg`,
        alt: "Puerta delgada negra"
      },
    ]
  },
  {
    id: "puerta-ancha",
    nombre: "puerta para cochera",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "puerta ancha y resistencte para cochera o principal ",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-gruesa1.jpeg`,
        alt: "Puerta ancha"
      },
      {
        type: "image",
        src: `${base}images/puerta-gruesa2.jpeg`,
        alt: "Puerta ancha"
      },
      {
        type: "image",
        src: `${base}images/puerta-gruesa3.jpeg`,
        alt: "Puerta ancha"
      },
      {
        type: "image",
        src: `${base}images/puerta-gruesa4.jpeg`,
        alt: "Puerta ancha"
      },
      {
        type: "video",
        src: `${base}images/puerta-gruesa5.mp4`,
        alt: "Puerta ancha"
      },
    ]
  },
  {
    id: "ventana-alta",
    nombre: "ventana alta",
    categoria: "ventanas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "ventana alta y resistente para salida a la calle ",
    media: [
      {
        type: "image",
        src: `${base}images/ventana-alta1.jpeg`,
        alt: "Ventana alta"
      },
      {
        type: "image",
        src: `${base}images/ventana-alta2.jpeg`,
        alt: "Ventana alta"
      },
      {
        type: "image",
        src: `${base}images/ventana-alta3.jpeg`,
        alt: "Ventana alta"
      },
    ]
  },
  {
    id: "barandal",
    nombre: "barandal",
    categoria: "barandal",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "barandal resistente para uso exterior ",
    media: [
      {
        type: "image",
        src: `${base}images/barandal1.jpeg`,
        alt: "Barandal"
      },
      {
        type: "image",
        src: `${base}images/barandal2.jpeg`,
        alt: "Barandal"
      },
      {
        type: "image",
        src: `${base}images/barandal3.jpeg`,
        alt: "Barandal"
      },
      {
        type: "image",
        src: `${base}images/barandal4.jpeg`,
        alt: "Barandal"
      },
    ]
  },
  {
    id: "Puerta moderna",
    nombre: "puerta moderna",
    categoria: "puertas",
    colores: ["blanco", "gris-europa", "madera", "negro"],
    gama: "elaborado",
    descripcion:
      "puerta moderna resistente en interiores",
    media: [
      {
        type: "image",
        src: `${base}images/puerta-moderna1.jpeg`,
        alt: "Puerta moderna"
      },
      {
        type: "image",
        src: `${base}images/puerta-moderna2.jpeg`,
        alt: "Puerta moderna"
      },
      {
        type: "image",
        src: `${base}images/puerta-moderna3.jpeg`,
        alt: "Puerta moderna"
      },
      {
        type: "image",
        src: `${base}images/puerta-moderna4.jpeg`,
        alt: "Puerta moderna"
      },
    ]
  },
];
