import Link from "next/link";
import {
  HERO_IMAGES,
  HOME_IMAGES,
  PROJECTS,
  SITE_META,
} from "@/data/site";
import { Preloader } from "@/components/Preloader";
import { HomeWorkCard } from "@/components/WorkCard";
import {
  BlurReveal,
  ScrollScalePortrait,
} from "@/components/MotionPrimitives";
import { ServicesSection } from "@/components/ServicesSection";
import { ArrowUpRightIcon } from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      <Preloader />

      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[100dvh] min-h-[680px] max-h-[1080px] overflow-hidden flex flex-col justify-between px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[110px] min-[810px]:pt-[120px] xl:pt-[142px] pb-[16px] xl:pb-[18px] bg-black">
        <picture className="absolute inset-0 w-full h-full pointer-events-none">
          <source media="(max-width: 809px)" srcSet={HERO_IMAGES.mobile} />
          <img
            src={HERO_IMAGES.desktop}
            alt="ASAKE Studio Hero Portrait"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </picture>

        {/* Top Row: Discipline Stack + Tagline (swaps sides cleanly between Desktop and Tablet/Mobile) */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-between xl:flex-row xl:items-start xl:justify-between">
          {/* Discipline Stack: left on Desktop >=1200, right on <=1199 */}
          <div className="type-caps text-white text-right self-end xl:text-left xl:self-start">
            <div>STRATEGY</div>
            <div>BRANDING</div>
            <div>WEB DESIGN</div>
          </div>

          {/* Tagline: left on <=1199, offset right on Desktop >=1200 */}
          <p className="font-inter font-bold text-[15px] min-[810px]:text-[16px] leading-[1.18] tracking-[-0.02em] uppercase text-white max-w-[265px] self-start xl:mt-[105px] xl:mr-[230px] mb-[24px] xl:mb-0">
            {SITE_META.taglineUpper}
          </p>
        </div>

        {/* Bottom Giant ASAKE® Wordmark */}
        <div
          className="relative z-10 w-full wordmark-wrap"
          style={{ mixBlendMode: "difference" }}
        >
          <h1 className="wordmark-hero text-white">ASAKE®</h1>
        </div>
      </section>

      {/* 2. WORKS SHOWCASE */}
      <section className="w-full bg-black text-white">
        <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[56px] xl:pt-[62px] pb-[44px] xl:pb-[63px] flex items-baseline justify-between">
          <BlurReveal>
            <h2 className="type-h1 text-white uppercase">WORKS</h2>
          </BlurReveal>
          <BlurReveal delay={0.08}>
            <span className="font-display font-bold text-[24px] min-[810px]:text-[36px] xl:text-[48px] leading-none tracking-[-0.03em] text-white">
              ‘24 - 2025
            </span>
          </BlurReveal>
        </div>

        <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] grid grid-cols-1 min-[810px]:grid-cols-2 gap-[20px]">
          {PROJECTS.map((project, idx) => (
            <HomeWorkCard
              key={project.slug}
              project={project}
              delay={idx % 2 === 1 ? 0.08 : 0}
            />
          ))}
        </div>

        <div className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] py-[64px] xl:py-[83px] flex items-center justify-between">
          <BlurReveal>
            <Link
              href="/works"
              className="sweep-link type-h2 text-white inline-block"
            >
              View All Projects
              <span className="sweep-link-bar" />
            </Link>
          </BlurReveal>
          <BlurReveal delay={0.08}>
            <span className="type-h2 text-white">+ 47</span>
          </BlurReveal>
        </div>
      </section>

      {/* 3. RED MANIFESTO SECTION */}
      <section className="w-full bg-[#fd2e02] px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[32px] min-[810px]:pt-[64px] xl:pt-[82px] pb-[32px] min-[810px]:pb-[40px] xl:pb-[46px] flex flex-col gap-[48px] min-[810px]:gap-[64px] xl:gap-[78px]">
        {/* Top Header Row */}
        <div className="relative flex items-start justify-between gap-2">
          <span className="font-inter font-bold text-[14px] min-[810px]:text-[20px] xl:text-[24px] leading-none tracking-[-0.02em] text-black uppercase shrink-0">
            DESIGN
          </span>

          <h2
            className="type-mega uppercase text-center max-w-[860px] mx-auto relative z-[2]"
            style={{
              color: "#fd2e02",
              mixBlendMode: "difference",
            }}
          >
            DESIGNING THE FUTURE OF YOUR BRAND
          </h2>

          <span className="font-inter font-bold text-[14px] min-[810px]:text-[20px] xl:text-[24px] leading-none tracking-[-0.02em] text-black uppercase shrink-0 text-right">
            AGENCY
          </span>
        </div>

        {/* Bottom 2-Column Copy + Centered Editorial Plate */}
        <div className="flex flex-col min-[810px]:flex-row items-center min-[810px]:items-end justify-between gap-[32px]">
          <p className="type-caps text-black max-w-[265px] self-start min-[810px]:self-end">
            WE CREATE BRANDS, WEBSITES, AND EXPERIENCES BUILT TO GROW WITH YOUR
            VISION.
          </p>

          <div className="w-[207px] min-[810px]:w-[260px] xl:w-[359px] aspect-[359/367] overflow-hidden shrink-0">
            <img
              src={HOME_IMAGES.manifestoPlate}
              alt="Monochrome editorial portrait"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="type-caps text-black max-w-[265px] self-end text-right">
            THOUGHTFUL DESIGN AND STRATEGY THAT HELP YOUR BRAND STAND OUT AND
            STAY RELEVANT.
          </p>
        </div>
      </section>

      {/* 4. (STUDIO) STATEMENT & SCROLL-SCALED PORTRAIT */}
      <section className="w-full bg-black text-white px-[20px] min-[810px]:px-[32px] xl:px-[112px] pt-[72px] xl:pt-[96px] pb-[90px] xl:pb-[130px] overflow-x-clip">
        <div className="relative z-10 flex flex-col-reverse min-[810px]:flex-row items-start justify-between gap-[24px]">
          <BlurReveal>
            <h2
              className="type-h1 text-white uppercase max-w-[740px]"
              style={{ mixBlendMode: "difference" }}
            >
              CRAFTING BRANDS THAT STAND THE TEST OF TIME
            </h2>
          </BlurReveal>
          <span className="type-caps text-white shrink-0">(STUDIO)</span>
        </div>

        {/* Scroll-scaling Editorial Portrait */}
        <div className="relative z-[1] w-[350px] min-[810px]:w-[600px] xl:w-[740px] max-w-full mx-auto mt-[28px] min-[810px]:-mt-[24px]">
          <ScrollScalePortrait
            src={HOME_IMAGES.studioPortrait}
            alt="Asake Studio editorial portrait"
          />
        </div>

        {/* Overlapping Right Studio Statement & About Us Link */}
        <div className="relative z-10 ml-auto w-full min-[810px]:w-[600px] mt-[36px] min-[810px]:-mt-[200px] xl:-mt-[290px] flex flex-col gap-[28px] xl:gap-[36px]">
          <BlurReveal>
            <h2
              className="type-h2 text-white uppercase"
              style={{ mixBlendMode: "difference" }}
            >
              A CREATIVE STUDIO FOCUSED ON BUILDING IMPACTFUL BRANDS
            </h2>
          </BlurReveal>

          <BlurReveal delay={0.08}>
            <p
              className="type-lead text-white max-w-[540px]"
              style={{ mixBlendMode: "difference" }}
            >
              We are a design studio creating meaningful brands and digital
              experiences that connect, engage, and leave a lasting impact.
            </p>
          </BlurReveal>

          <BlurReveal delay={0.12}>
            <Link
              href="/studio"
              className="sweep-link type-cta text-white inline-block"
            >
              About Us
              <span className="sweep-link-bar" />
            </Link>
          </BlurReveal>
        </div>
      </section>

      {/* 5. SERVICES INTERACTIVE SECTION */}
      <ServicesSection />

      {/* 6. BOTTOM CTA SECTION */}
      <section className="w-full bg-black text-white px-[20px] min-[810px]:px-[32px] xl:px-[40px] py-[64px] xl:py-[110px] flex flex-col min-[810px]:flex-row items-start min-[810px]:items-end justify-between gap-[48px]">
        <div className="max-w-[540px] flex flex-col gap-[32px] xl:gap-[48px]">
          <BlurReveal>
            <h2 className="type-h1 text-white uppercase">
              BUILD A BRAND THAT STANDS OUT
            </h2>
          </BlurReveal>
          <BlurReveal delay={0.08}>
            <p className="font-inter font-normal text-[20px] min-[810px]:text-[24px] leading-[24px] tracking-[-0.03em] text-white max-w-[230px]">
              Turning bold ideas into memorable brand experiences.
            </p>
          </BlurReveal>
        </div>

        <BlurReveal delay={0.1}>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-[18px] xl:gap-[23px] text-white pb-1"
            style={{ mixBlendMode: "difference" }}
          >
            <span className="type-cta uppercase text-left leading-[0.95]">
              <span className="block">START A</span>
              <span className="block">PROJECT</span>
            </span>
            <ArrowUpRightIcon className="w-[34px] h-[34px] min-[810px]:w-[45px] min-[810px]:h-[45px] xl:w-[52px] xl:h-[52px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </BlurReveal>
      </section>
    </>
  );
}
