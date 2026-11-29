"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { NAV_ITEMS, SOCIAL_ITEMS, SITE_META } from "@/data/site";

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MenuDrawer({ open, onClose }: MenuDrawerProps) {
  const [focusedNav, setFocusedNav] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const activeFocusedNav = open ? focusedNav : null;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFocusedNav(null);
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleNavigate = () => {
    setFocusedNav(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="asake-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-30 select-none"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.8)",
          }}
        >
          {/* Solid black panel matching Framer drawer top cover so underlying hero copy never bleeds through */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[76vh] bg-black pointer-events-none"
          />

          {/* Desktop & Tablet Layout (>= 810px) */}
          <div className="hidden min-[810px]:block relative z-10 w-full h-full">
            <div
              className="absolute flex flex-col justify-between"
              style={{
                left: "38px",
                top: "52px",
                height: "min(560px, calc(76vh - 80px))",
              }}
            >
              <nav aria-label="Social links" className="flex flex-col gap-[2px]">
                {SOCIAL_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-inter text-[16px] leading-[1.35] tracking-[-0.02em] text-[#6f6f6f] hover:text-white transition-colors duration-200 w-fit"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <p
                className="font-inter text-[16px] leading-[1.2] tracking-[-0.02em] uppercase text-[#6f6f6f]"
                style={{ maxWidth: "280px" }}
              >
                {SITE_META.taglineUpper}
              </p>
            </div>

            <nav
              aria-label="Primary navigation"
              className="menu-nav-list absolute flex flex-col"
              style={{
                left: "45.3%",
                top: "52px",
              }}
            >
              {NAV_ITEMS.map((item, idx) => {
                const isDimmedByFocus =
                  activeFocusedNav !== null && activeFocusedNav !== item.label;
                return (
                  <motion.div
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduced ? undefined : { opacity: 0, y: -12 }}
                    transition={{
                      duration: 0.36,
                      delay: reduced ? 0 : idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={handleNavigate}
                      onFocus={() => setFocusedNav(item.label)}
                      onBlur={() => setFocusedNav(null)}
                      className="menu-nav-link font-display font-bold uppercase block tracking-[-0.04em] leading-[0.98] text-[72px] xl:text-[94px]"
                      style={{
                        color: isDimmedByFocus ? "#6f6f6f" : "#ffffff",
                      }}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          {/* Mobile Layout (<= 809px) */}
          <div className="min-[810px]:hidden relative z-10 flex flex-col justify-start w-full h-full px-[22px] pt-[84px] pb-8 overflow-y-auto">
            <nav aria-label="Primary navigation" className="menu-nav-list flex flex-col">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: reduced ? 0 : idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={handleNavigate}
                    className="menu-nav-link font-display font-bold uppercase block text-[54px] leading-[0.98] tracking-[-0.04em] text-white active:text-[#fd2e02]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <nav aria-label="Social links" className="flex flex-col gap-[2px] mt-10">
              {SOCIAL_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-[16px] leading-[1.35] tracking-[-0.02em] text-[#6f6f6f] hover:text-white transition-colors w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <p
              className="font-inter text-[16px] leading-[1.2] tracking-[-0.02em] uppercase text-[#b3b3b3] mt-8"
              style={{ maxWidth: "280px" }}
            >
              {SITE_META.taglineUpper}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
