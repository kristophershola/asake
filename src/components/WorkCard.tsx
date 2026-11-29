"use client";

import Link from "next/link";
import type { ProjectItem } from "@/data/site";
import { BlurReveal } from "./MotionPrimitives";

export function HomeWorkCard({
  project,
  delay = 0,
}: {
  project: ProjectItem;
  delay?: number;
}) {
  return (
    <BlurReveal delay={delay} y={32}>
      <Link
        href={`/works/${project.slug}`}
        data-cursor="project"
        className="work-card group relative block w-full h-[400px] xl:h-[597px] overflow-hidden bg-black"
      >
        <img
          src={project.heroImage}
          alt={project.title}
          loading="lazy"
          className="work-card-img w-full h-full object-cover"
        />

        {/* Subtle dark hover scrim */}
        <div className="work-card-overlay absolute inset-0 bg-black pointer-events-none" />

        {/* Slide-in Title + Category on hover (always visible on <=809px mobile) */}
        <div
          className="work-card-meta flex items-center justify-between px-[20px] py-[18px] pointer-events-none"
          style={{ mixBlendMode: "difference" }}
        >
          <span className="font-display font-bold text-[24px] leading-[24px] tracking-[-0.03em] text-white uppercase">
            {project.title}
          </span>
          <span className="font-inter font-bold text-[20px] leading-[20px] tracking-[-0.02em] text-white uppercase">
            {project.category}
          </span>
        </div>
      </Link>
    </BlurReveal>
  );
}

export function MoreProjectCard({
  project,
  delay = 0,
}: {
  project: ProjectItem;
  delay?: number;
}) {
  return (
    <BlurReveal delay={delay} y={24}>
      <Link
        href={`/works/${project.slug}`}
        data-cursor="project"
        className="group block w-full"
      >
        <div className="relative w-full h-[380px] min-[810px]:h-[480px] xl:h-[722px] overflow-hidden bg-black">
          <img
            src={project.heroImage}
            alt={project.title}
            loading="lazy"
            className="work-card-img w-full h-full object-cover group-hover:scale-[1.03] group-hover:blur-[6px] transition-all duration-500"
          />
        </div>
        <div className="flex items-baseline justify-between pt-[16px]">
          <h3 className="font-display font-bold text-[36px] min-[810px]:text-[44px] leading-[1.05] tracking-[-0.03em] text-white uppercase">
            {project.title}
          </h3>
          <span className="font-display font-bold text-[24px] min-[810px]:text-[32px] leading-[1] tracking-[-0.03em] text-[#6f6f6f]">
            {project.year}
          </span>
        </div>
      </Link>
    </BlurReveal>
  );
}
