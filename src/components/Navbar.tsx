"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuDrawer } from "./MenuDrawer";

export function Navbar() {
  const pathname = usePathname();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full z-40 flex items-center justify-between px-[22px] min-[810px]:px-[38px] py-[18px]"
        style={{
          mixBlendMode: open ? "normal" : "difference",
          pointerEvents: "none",
        }}
      >
        <Link
          href="/"
          onClick={() => setOpenOnPath(null)}
          className="font-inter font-bold text-[20px] leading-[20px] tracking-[-0.04em] text-white uppercase"
          style={{ pointerEvents: "auto" }}
        >
          ASAKE®
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="asake-menu-drawer"
          onClick={() =>
            setOpenOnPath((prev) => (prev === pathname ? null : pathname))
          }
          className="font-inter font-bold text-[20px] leading-[20px] tracking-[-0.04em] text-white uppercase text-right bg-transparent border-0 p-0"
          style={{ minWidth: "63px", pointerEvents: "auto" }}
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </header>

      <MenuDrawer open={open} onClose={() => setOpenOnPath(null)} />
    </>
  );
}
