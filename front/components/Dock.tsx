"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";
import React, { Children, cloneElement, useEffect, useRef, useState, ReactNode } from "react";
import type { MotionValue } from "motion/react";
import { Menu, X } from "lucide-react";

interface DockItemData {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
  labelClassName?: string;
}

interface DockProps {
  items: DockItemData[];
  className?: string;
  spring?: { mass: number; stiffness: number; damping: number };
  baseItemSize?: number;
  magnification?: number;
  distance?: number;
}

interface DockItemProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  mouseX: MotionValue<number>;
  spring: { mass: number; stiffness: number; damping: number };
  baseItemSize: number;
  magnification: number;
  distance: number;
}

interface DockLabelProps {
  children: ReactNode;
  className?: string;
  isHovered?: MotionValue<number>;
}

interface DockIconProps {
  children: ReactNode;
  className?: string;
  size?: MotionValue<number>;
}

function DockItem({
  children,
  className = "",
  onClick,
  mouseX,
  spring,
  baseItemSize,
  magnification,
  distance,
}: DockItemProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mouseX, (val: number) => {
    const rect = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: baseItemSize,
    };
    return val - rect.x - baseItemSize / 2;
  });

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
      {Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return cloneElement(child as React.ReactElement<any>, { isHovered, size });
      })}
    </motion.div>
  );
}

function DockLabel({ children, className = "", isHovered }: DockLabelProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHovered) return;

    const unsubscribe = isHovered.on("change", (latest: number) => setIsVisible(latest === 1));
    return () => unsubscribe();
  }, [isHovered]);

  if (!isHovered) {
    return null;
  }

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

function DockIcon({ children, className = "", size }: DockIconProps) {
  const scale = size ? useTransform(size, [40, 60], [1, 1.2]) : undefined;

  return (
    <motion.div
      style={scale ? { scale } : undefined}
      className={`flex items-center justify-center ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function Dock({
  items,
  className = "",
  spring = { mass: 0.1, stiffness: 170, damping: 10 },
  baseItemSize = 45,
  magnification = 60,
  distance = 80,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`fixed top-3 right-10 z-50 ${className}`}>
      {/* DESKTOP */}
      <div className="hidden md:block">
        <motion.div
          onMouseMove={({ pageX }) => mouseX.set(pageX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="flex justify-evenly items-center gap-3 rounded-2xl bg-background/70 backdrop-blur-sm px-5 border py-2"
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

      {/* MOBILE */}
      <div className="md:hidden flex justify-end">
        <motion.button
          onClick={() => setIsOpen((prev) => !prev)}
          className="p-1.5 bg-background/40 backdrop-blur-sm rounded-lg hover:bg-accent/10 transition-all duration-200 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {isOpen ? (
            <X size={22} className="text-foreground/80" />
          ) : (
            <Menu size={22} className="text-foreground/80" />
          )}
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute top-[2.6rem] -right-2"
            >
              <div className="flex flex-col gap-2 items-end bg-background/60 backdrop-blur-sm rounded-xl px-4 py-2 w-40  ">
                {items.map((item, index) => (
                  <motion.button
                    key={item.label}
                    onClick={() => {
                      item.onClick?.();
                      setIsOpen(false);
                    }}
                    initial={{ opacity: 0, y: 10, x: 8 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, y: 5, x: 4 }}
                    transition={{
                      duration: 0.18,
                      delay: index * 0.06,
                    }}
                    className={`
                      group
                      flex items-center gap-3
                      text-sm
                      font-normal
                      text-foreground/80 
                      hover:text-foreground
                      
                      transition-all duration-150
                      ${item.className || ""}
                    `}
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span className="tracking-wide">{item.label}</span>
                    <div className="w-5 h-5 flex items-center justify-center text-foreground/80 ">
                      {item.icon}
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
