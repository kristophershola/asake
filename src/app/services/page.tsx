import type { Metadata } from "next";
import { SERVICES_PAGE_DATA, SITE_META } from "@/data/site";
import { BlurReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `Services — ${SITE_META.title}`,
  description: SITE_META.description,
};

export default function ServicesPage() {
  return (
    <div className="w-full bg-black text-white">
      {/* 1. Hero Section */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[120px] xl:pt-[140px] pb-[90px] xl:pb-[130px]">
        <h1
          className="relative z-10 type-h1 text-white uppercase leading-[0.95] max-w-[761px]"
          style={{ mixBlendMode: "difference" }}
        >
          WE CREATE,
          <br />
          DESIGN, AND
          <br />
          ELEVATE
          <br />
          BRANDS
        </h1>

        <div className="-mt-[32px] min-[810px]:-mt-[44px] xl:-mt-[54px] w-full max-w-[550px] aspect-[550/536] overflow-hidden bg-black">
          <img
            src={SERVICES_PAGE_DATA.heroImage}
            alt="Services editorial visual"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* 2. Three Numbered Service Sections */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] flex flex-col gap-[96px] xl:gap-[140px] pb-[40px]">
        {SERVICES_PAGE_DATA.sections.map((section) => (
          <div
            key={section.number}
            className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-y-[32px] gap-x-[20px] items-start"
          >
            {/* Col 1: Number */}
            <div className="min-[810px]:col-span-2">
              <BlurReveal>
                <span className="font-display font-bold text-[50px] min-[810px]:text-[88px] xl:text-[130px] leading-[1] tracking-[-0.04em] text-[#6f6f6f]">
                  {section.number}
                </span>
              </BlurReveal>
            </div>

            {/* Col 2: Title + Sub-Services */}
            <div className="min-[810px]:col-span-5 flex flex-col justify-between gap-[36px] min-[810px]:gap-[80px] xl:gap-[110px]">
              <BlurReveal>
                <h3 className="font-display font-bold text-[32px] min-[810px]:text-[38px] xl:text-[44px] leading-[1] tracking-[-0.03em] text-[#b3b3b3] uppercase">
                  {section.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
              </BlurReveal>

              <BlurReveal delay={0.06}>
                <div className="flex flex-col">
                  {section.items.map((item) => (
                    <p
                      key={item}
                      className="font-inter font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#b3b3b3]"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </BlurReveal>
            </div>

            {/* Col 3: Description + Showcase Image */}
            <div className="min-[810px]:col-span-5 flex flex-col gap-[36px] xl:gap-[56px]">
              <BlurReveal delay={0.04}>
                <h3 className="font-display font-bold text-[22px] min-[810px]:text-[26px] xl:text-[30px] leading-[1.15] tracking-[-0.03em] text-[#6f6f6f]">
                  {section.description}
                </h3>
              </BlurReveal>

              <BlurReveal delay={0.08}>
                <div className="w-full aspect-[577.33/318.74] overflow-hidden bg-black">
                  <img
                    src={section.image}
                    alt={section.titleLines.join(" ")}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </BlurReveal>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
