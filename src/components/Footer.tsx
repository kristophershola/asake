"use client";

import Link from "next/link";
import { NAV_ITEMS, SOCIAL_ITEMS } from "@/data/site";
import { ScrollTopArrowIcon } from "./Icons";
import { useSmoothScroll } from "./SmoothScroll";

export function Footer() {
  const { scrollToTop } = useSmoothScroll();

  return (
    <footer className="w-full bg-black text-white pt-[72px] min-[810px]:pt-[88px] xl:pt-[110px]">
      {/* Top row: Nav, Social, Scroll-to-top Arrow */}
      <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] flex items-start justify-between">
        <div className="flex flex-row gap-[64px] min-[810px]:gap-[140px] xl:gap-[220px]">
          {/* Nav Column */}
          <div className="flex flex-col gap-[24px]">
            <span className="type-footer-nav text-[#6f6f6f]">Nav</span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-[2px]">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="type-footer-nav text-white hover:text-[#b3b3b3] transition-colors duration-200 w-fit"
                >
                  {item.footerLabel}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Column */}
          <div className="flex flex-col gap-[24px]">
            <span className="type-footer-nav text-[#6f6f6f]">Social</span>
            <nav aria-label="Social media" className="flex flex-col gap-[2px]">
              {SOCIAL_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-footer-nav text-white hover:text-[#b3b3b3] transition-colors duration-200 w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Scroll to top button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="text-white hover:opacity-75 transition-opacity bg-transparent border-0 p-0 mt-1"
        >
          <ScrollTopArrowIcon />
        </button>
      </div>

      {/* Giant ASAKE® Wordmark */}
      <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[90px] xl:pt-[150px]">
        <div className="wordmark-wrap" style={{ mixBlendMode: "difference" }}>
          <p className="wordmark-footer text-white">ASAKE®</p>
        </div>
      </div>

      {/* Bottom Copyright & Credits */}
      <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[24px] pb-[28px] flex flex-col min-[810px]:flex-row items-start min-[810px]:items-center justify-between gap-2 font-inter font-normal text-[16px] min-[810px]:text-[20px] leading-[20px] tracking-[-0.04em] text-[#6f6f6f]">
        <p>© 2026 All rights reserved</p>
        <p>
          Design by{" "}
          <a
            href="https://x.com/47thegreat_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6f6f6f] hover:text-white transition-colors"
          >
            Akin
          </a>{" "}
          and{" "}
          <a
            href="https://x.com/edmccueweb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6f6f6f] hover:text-white transition-colors"
          >
            Ed
          </a>
        </p>
      </div>
    </footer>
  );
}
