import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "../types/Product";

const gamaLabel: Record<Product["gama"], string> = {
  sencillo: "Diseño sencillo",
  intermedio: "Diseño intermedio",
  elaborado: "Diseño elaborado",
};

const colorLabel: Record<Product["colores"][number], string> = {
  blanco: "Blanco",
  negro: "Negro",
  madera: "Color madera",
  "gris-europa": "Gris europa",
};

interface Props {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: Props) {
  const fotos = product.media.filter((m) => m.type === "image");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (fotos.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % fotos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [fotos.length]);

  const actual = fotos[index];
  const cover = product.media[0]; // fallback si no hay fotos (ej. solo video)

  return (
    <motion.div
      className="product-card"
      onClick={onClick}
      whileHover={{ y: -6, boxShadow: '0 12px 24px rgba(0,0,0,0.25)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="product-card__media">
        {actual ? (
          <AnimatePresence mode="sync">
            <motion.img
              key={actual.src}
              src={actual.src}
              alt={actual.alt}
              loading="lazy"
              className="product-card__media-img"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </AnimatePresence>
        ) : cover.type === "video" ? (
          <video src={cover.src} muted loop autoPlay playsInline />
        ) : null}

        <span className="product-card__badge">{gamaLabel[product.gama]}</span>
      </div>

      <div className="product-card__body">
        <h3>{product.nombre}</h3>
        <p className="product-card__desc">{product.descripcion}</p>

        <div className="product-card__colores">
          {product.colores.map((c) => (
            <span key={c} className="product-card__color-tag">
              {colorLabel[c]}
            </span>
          ))}
        </div>

        <span className="product-card__cta-hint">Ver detalles →</span>
      </div>
    </motion.div>
  );
}