import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS, SITE_META, WORKS_HERO_IMAGE } from "@/data/site";
import { BlurReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `Works — ${SITE_META.title}`,
  description: SITE_META.description,
};

export default function WorksPage() {
  return (
    <div className="w-full bg-black text-white">
      {/* Full-bleed Works Hero */}
      <section className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden flex flex-col justify-between items-center px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[76px] pb-[44px]">
        <img
          src={WORKS_HERO_IMAGE}
          alt="Selected Works Hero"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        <div
          className="relative z-10 text-center flex flex-col items-center"
          style={{ mixBlendMode: "difference" }}
        >
          <h1 className="type-h1 text-white uppercase leading-[0.94]">
            SELECTED
            <br />
            WORKS
          </h1>
          <p className="font-display font-bold text-[28px] min-[810px]:text-[38px] xl:text-[48px] leading-none tracking-[-0.03em] text-white mt-3">
            ‘24 - 2025
          </p>
        </div>

        <p className="relative z-10 font-inter font-normal text-[18px] min-[810px]:text-[20px] leading-[1.2] tracking-[-0.03em] text-white text-center max-w-[330px]">
          A curated collection of projects that reflect our approach to
          thoughtful, impactful design.
        </p>
      </section>

      {/* Stacked Full-Width Showcase Cards */}
      <section className="px-[20px] min-[810px]:px-[60px] xl:px-[135px] pt-[72px] xl:pt-[110px] pb-[40px] flex flex-col gap-[64px] xl:gap-[90px]">
        {PROJECTS.map((project, idx) => (
          <BlurReveal key={project.slug} delay={idx === 0 ? 0 : 0.04} y={28}>
            <Link
              href={`/works/${project.slug}`}
              data-cursor="project"
              className="group block w-full"
            >
              <div className="relative w-full h-[380px] min-[810px]:h-[464px] xl:h-[780px] overflow-hidden bg-black">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="work-card-img w-full h-full object-cover group-hover:scale-[1.03] group-hover:blur-[6px] transition-all duration-500"
                />
              </div>
              <div className="flex items-baseline justify-between pt-[18px]">
                <h2 className="type-h1 text-white uppercase">
                  {project.title}
                </h2>
                <span className="font-display font-bold text-[24px] min-[810px]:text-[32px] xl:text-[44px] leading-none tracking-[-0.03em] text-white">
                  {project.year}
                </span>
              </div>
            </Link>
          </BlurReveal>
        ))}
      </section>
    </div>
  );
}
