"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useCursor } from "./CursorContext";

export function CustomCursor() {
  const { variant, setVariant } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springConfig = { stiffness: 650, damping: 42, mass: 0.35 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkEnabled = () => {
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const desktopOrTablet = window.innerWidth >= 810;
      const nextEnabled = finePointer && desktopOrTablet;
      setEnabled(nextEnabled);
      if (nextEnabled) {
        document.body.classList.add("has-custom-cursor");
      } else {
        document.body.classList.remove("has-custom-cursor");
      }
    };

    checkEnabled();
    window.addEventListener("resize", checkEnabled);
    return () => {
      window.removeEventListener("resize", checkEnabled);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const updateHitFromPoint = (clientX: number, clientY: number) => {
      const el = document.elementFromPoint(clientX, clientY);
      const isProject = Boolean(el?.closest('[data-cursor="project"]'));
      setVariant(isProject ? "project" : "default");
    };

    const handlePointerMove = (e: PointerEvent) => {
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isProject = Boolean(target?.closest('[data-cursor="project"]'));
      setVariant(isProject ? "project" : "default");
    };

    const handleScroll = () => {
      const pos = lastPointerRef.current;
      if (!pos) return;
      updateHitFromPoint(pos.x, pos.y);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setVariant("default");
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [enabled, mouseX, mouseY, setVariant]);

  if (!enabled) return null;

  const isProject = variant === "project";

  return (
    <motion.div
      aria-hidden="true"
      data-asake-cursor="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        zIndex: 9999,
        pointerEvents: "none",
        mixBlendMode: isProject ? "normal" : "difference",
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: isProject ? 162 : 26,
          height: isProject ? 162 : 26,
          backgroundColor: isProject ? "rgba(0, 0, 0, 0.1)" : "rgba(0, 0, 0, 0)",
        }}
        transition={{
          type: "spring",
          stiffness: 380,
          damping: 30,
          mass: 0.6,
        }}
        style={{
          border: "3px solid #ffffff",
          borderRadius: "9999px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          willChange: "width, height",
        }}
      >
        <AnimatePresence mode="wait">
          {isProject && (
            <motion.div
              key="view-project-label"
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.65 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: 700,
                lineHeight: "22px",
                letterSpacing: "-0.03em",
                color: "#ffffff",
                textAlign: "center",
                userSelect: "none",
                whiteSpace: "nowrap",
                pointerEvents: "none",
              }}
            >
              <span>VIEW</span>
              <span>PROJECT</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
