import type { Metadata } from "next";
import { CONTACT_DATA, SITE_META } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { BlurReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `Contact — ${SITE_META.title}`,
  description: SITE_META.description,
};

export default function ContactPage() {
  return (
    <div className="w-full bg-black text-white">
      {/* 1. Editorial Photo Hero + Email / Location */}
      <section className="relative w-full min-h-[680px] min-[810px]:min-h-[780px] xl:min-h-[900px] flex items-end px-[20px] min-[810px]:px-[28px] xl:px-[37px] pt-[140px] pb-[56px] xl:pb-[84px] overflow-hidden bg-black">
        <img
          src={CONTACT_DATA.heroImage}
          alt="Contact ASAKE Studio"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
        />

        <div className="relative z-10 w-full flex flex-col gap-[48px] xl:gap-[64px]">
          <div className="flex flex-col min-[810px]:flex-row items-start gap-[16px] min-[810px]:gap-[40px]">
            <span className="min-[810px]:w-[245px] shrink-0 type-caps text-white">
              EMAIL
            </span>
            <a
              href="mailto:akinanded@gmail.com"
              className="type-h1 text-white uppercase break-all"
              style={{ mixBlendMode: "difference" }}
            >
              <span className="block">{CONTACT_DATA.emailLine1}</span>
              <span className="block">{CONTACT_DATA.emailLine2}</span>
            </a>
          </div>

          <div className="flex flex-col min-[810px]:flex-row items-start gap-[16px] min-[810px]:gap-[40px]">
            <span className="min-[810px]:w-[245px] shrink-0 type-caps text-white">
              LOCATION
            </span>
            <p
              className="type-h3-lg text-white uppercase"
              style={{ mixBlendMode: "difference" }}
            >
              <span className="block">{CONTACT_DATA.locationLine1}</span>
              <span className="block">{CONTACT_DATA.locationLine2}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. START A PROJECT Form */}
      <section className="px-[20px] min-[810px]:px-[28px] xl:px-[37px] pt-[72px] xl:pt-[110px] pb-[40px]">
        <BlurReveal>
          <h2 className="font-display font-bold text-[28px] min-[810px]:text-[32px] leading-[1.1] tracking-[-0.03em] text-white uppercase mb-[32px]">
            START A PROJECT
          </h2>
        </BlurReveal>

        <ContactForm />
      </section>
    </div>
  );
}
