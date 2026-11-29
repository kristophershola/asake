import type { Metadata } from "next";
import { SITE_META, STUDIO_DATA } from "@/data/site";
import {
  BlurReveal,
  ScrollOpacityChars,
  ScrollOpacityWords,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `Studio — ${SITE_META.title}`,
  description: SITE_META.description,
};

export default function StudioPage() {
  return (
    <div className="w-full bg-black text-white">
      {/* 1. Hero Statement + Portrait */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[120px] xl:pt-[140px] flex flex-col items-center">
        <h1
          className="relative z-10 type-h1 text-white uppercase text-center leading-[0.94] -mb-[38px] min-[810px]:-mb-[68px] xl:-mb-[84px]"
          style={{ mixBlendMode: "difference" }}
        >
          WE CREATE
          <br />
          WITH
          <br />
          PURPOSE.
        </h1>

        <div className="w-[334px] min-[810px]:w-[440px] xl:w-[550px] max-w-full aspect-[550/536] overflow-hidden bg-black">
          <img
            src={STUDIO_DATA.centerImage}
            alt="ASAKE Studio creative portrait"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* 2. Primary Intro Copy */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[112px] pt-[96px] xl:pt-[140px] pb-[72px] xl:pb-[100px]">
        <div className="max-w-[780px]">
          <ScrollOpacityWords
            text={STUDIO_DATA.introParagraph}
            className="type-h3-lg text-white"
          />
        </div>
      </section>

      {/* 3. Two Portraits + Secondary Copy */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[112px] pb-[96px] xl:pb-[140px]">
        <div className="max-w-[1000px] mx-auto flex flex-col min-[810px]:flex-row items-start justify-between gap-[40px]">
          <BlurReveal className="flex items-start gap-[20px] shrink-0">
            <div className="w-[155px] min-[810px]:w-[170px] h-[194px] min-[810px]:h-[213px] overflow-hidden bg-black">
              <img
                src={STUDIO_DATA.smallLeftImage}
                alt="Editorial detail"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-[155px] min-[810px]:w-[170px] h-[194px] min-[810px]:h-[213px] overflow-hidden bg-black">
              <img
                src={STUDIO_DATA.smallRightImage}
                alt="Studio portrait"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </BlurReveal>

          <div className="w-full min-[810px]:max-w-[440px]">
            <ScrollOpacityWords
              text={STUDIO_DATA.secondaryParagraph}
              className="font-display font-bold text-[24px] min-[810px]:text-[28px] xl:text-[32px] leading-[1.15] tracking-[-0.03em] text-white"
            />
          </div>
        </div>
      </section>

      {/* 4. Centered Character-Reveal Statement */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] py-[72px] xl:py-[110px]">
        <ScrollOpacityChars
          text={STUDIO_DATA.statement}
          className="type-h1 text-white uppercase text-center max-w-[1050px] mx-auto leading-[0.98]"
        />
      </section>

      {/* 5. Full-Bleed B&W Portrait Backdrop */}
      <section className="w-full h-[360px] min-[810px]:h-[560px] xl:h-[780px] overflow-hidden bg-black">
        <img
          src={STUDIO_DATA.clientsBackdrop}
          alt="Selected clients editorial portrait"
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
      </section>

      {/* 6. SELECTED CLIENTS */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[112px] py-[80px] xl:py-[130px] flex flex-col min-[810px]:flex-row items-start justify-between gap-[32px]">
        <BlurReveal>
          <span className="type-caps text-white">SELECTED CLIENTS</span>
        </BlurReveal>

        <div className="w-full min-[810px]:w-[600px] flex flex-col">
          {STUDIO_DATA.clients.map((client, idx) => (
            <BlurReveal key={client} delay={idx * 0.03} y={16}>
              <h3 className="type-h3-lg text-[#6f6f6f]">{client}</h3>
            </BlurReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
