"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

let introShownThisLoad = false;

export function Preloader() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"wordmark" | "exit" | "done">(() =>
    introShownThisLoad ? "done" : "wordmark"
  );

  useEffect(() => {
    if (reduced || introShownThisLoad) {
      introShownThisLoad = true;
      return;
    }

    introShownThisLoad = true;

    const t1 = window.setTimeout(() => {
      setPhase("exit");
    }, 680);

    const t2 = window.setTimeout(() => {
      setPhase("done");
    }, 1350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduced]);

  if (reduced || phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: phase === "exit" ? "-100%" : "0%" }}
        transition={{
          duration: 0.65,
          ease: [0.76, 0, 0.24, 1],
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 60,
          backgroundColor: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          willChange: "transform",
        }}
      >
        <motion.span
          initial={{ opacity: 0, filter: "blur(14px)", y: 12 }}
          animate={
            phase === "wordmark"
              ? { opacity: 1, filter: "blur(0px)", y: 0 }
              : { opacity: 0, filter: "blur(10px)", y: -180 }
          }
          transition={{
            duration: phase === "wordmark" ? 0.42 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "42px",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: "1em",
            color: "#ffffff",
            mixBlendMode: "difference",
            userSelect: "none",
            willChange: "transform, opacity, filter",
          }}
        >
          ASAKE®
        </motion.span>
      </motion.div>
    </AnimatePresence>
  );
}
