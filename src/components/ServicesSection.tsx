"use client";

import { useState } from "react";
import { HOME_SERVICES } from "@/data/site";
import { BlurReveal } from "./MotionPrimitives";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full bg-black text-white pt-[48px] xl:pt-[80px] pb-[90px] xl:pb-[140px]">
      {/* Giant SERVICES Wordmark */}
      <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px]">
        <BlurReveal y={20}>
          <div className="wordmark-wrap">
            <h2 className="wordmark-services text-white">SERVICES</h2>
          </div>
        </BlurReveal>
      </div>

      {/* Left Sticky Preview Image + Right Interactive List */}
      <div className="px-[20px] min-[810px]:px-[32px] xl:px-[112px] pt-[56px] xl:pt-[90px] flex flex-col min-[810px]:flex-row items-start justify-between gap-[40px] xl:gap-[80px]">
        {/* Preview Image Box */}
        <div className="w-[260px] min-[810px]:w-[295px] h-[330px] min-[810px]:h-[378px] shrink-0 relative overflow-hidden bg-black min-[810px]:sticky min-[810px]:top-[120px]">
          {HOME_SERVICES.map((service, idx) => (
            <img
              key={service.index}
              src={service.image}
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: activeIndex === idx ? 1 : 0,
                zIndex: activeIndex === idx ? 2 : 1,
                transition: "opacity 0.25s ease",
              }}
            />
          ))}
        </div>

        {/* 5 Service Rows */}
        <div className="flex-1 flex flex-col items-start min-[810px]:pl-[32px] xl:pl-[96px]">
          {HOME_SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx;
            return (
              <BlurReveal key={service.index} delay={idx * 0.03} y={16}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="flex items-start gap-[14px] min-[810px]:gap-[20px] xl:gap-[26px] pl-[8px] min-[810px]:pl-[12px] xl:pl-[16px] pt-[8px] min-[810px]:pt-[10px] pb-[12px] min-[810px]:pb-[16px] xl:pb-[20px] border-b border-[#6f6f6f] bg-transparent border-t-0 border-l-0 border-r-0 text-left w-fit"
                >
                  <span
                    className="type-h2 uppercase"
                    style={{
                      color: isActive ? "#ffffff" : "#6f6f6f",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {service.title}
                  </span>
                  <span
                    className="font-inter font-medium text-[14px] leading-none tracking-[0.02em] pt-[4px] min-[810px]:pt-[6px]"
                    style={{
                      color: isActive ? "#ffffff" : "#6f6f6f",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {service.index}
                  </span>
                </button>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
