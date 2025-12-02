"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";

import { Children, cloneElement, useEffect, useRef, useState } from "react";

function DockItem({
  children,
  className = "",
  onClick,
  mouseX,
  spring,
  baseItemSize,
  magnification,
  distance,
}) {
  const ref = useRef(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseItemSize };
    return val - rect.x - baseItemSize / 2;
  });

  // AJUSTE CLAVE: Reducimos el rango de efecto (distance) y la escala
  // Si distance es pequeño, los vecinos se ven menos afectados.
  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize]
  );
  const size = useSpring(targetSize, spring);

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center 
        bg-background/80  
        text-foreground cursor-pointer ${className}`}
    >
      {/* Pasamos el tamaño al hijo para que el icono pueda escalar si es necesario */}
      {Children.map(children, (child) => cloneElement(child, { isHovered, size }))}
    </motion.div>
  );
}

function DockLabel({ children, className = "", ...rest }) {
  const { isHovered } = rest;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = isHovered.on("change", (latest) => setIsVisible(latest === 1));
    return () => unsubscribe();
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          className={`${className} absolute top-full mt-2 left-1/2 -translate-x-1/2 w-fit whitespace-pre rounded-md 
            border border-border bg-popover px-2 py-0.5 text-xs text-popover-foreground shadow-sm z-50`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockIcon({ children, className = "", size }) {
  // Transformamos el tamaño del contenedor en una escala para el icono
  // Cuando el contenedor crece, el icono crece proporcionalmente (ej: de 1 a 1.2)
  const scale = useTransform(size, [40, 60], [1, 1.2]); // Ajusta estos valores según tu baseItemSize y magnification

  return (
    <motion.div style={{ scale }} className={`flex items-center justify-center ${className}`}>
      {children}
    </motion.div>
  );
}

export default function Dock({
  items,
  className = "",
  // Spring más rígido para movimientos rápidos y cortos
  spring = { mass: 0.1, stiffness: 170, damping: 10 },
  baseItemSize = 45, // Tamaño base un poco más chico
  magnification = 60, // Crecimiento máximo reducido (solo 15px más)
  distance = 80, // Distancia de efecto MUY corta para que no afecte a los vecinos lejanos
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className={`fixed top-6 right-20 z-50 w-1/4 ${className}`}>
      <motion.div
        onMouseMove={({ pageX }) => mouseX.set(pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex justify-evenly items-center gap-3 rounded-2xl  bg-background/50 backdrop-blur-sm px-3  py-2 "
        // Altura fija al contenedor padre pero permitiendo flexbox
        style={{ height: magnification + 10 }}
      >
        {items.map((item, index) => (
          <DockItem
            key={index}
            onClick={item.onClick}
            className={item.className}
            mouseX={mouseX}
            spring={spring}
            distance={distance}
            magnification={magnification}
            baseItemSize={baseItemSize}
          >
            <DockIcon>{item.icon}</DockIcon>

            <DockLabel className={item.labelClassName}>{item.label}</DockLabel>
          </DockItem>
        ))}
      </motion.div>
    </div>
  );
}
