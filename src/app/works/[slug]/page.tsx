import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, SITE_META, getProjectBySlug } from "@/data/site";
import { BlurReveal, ScrollOpacityWords } from "@/components/MotionPrimitives";
import { MoreProjectCard } from "@/components/WorkCard";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: SITE_META.title };
  }
  return {
    title: `${project.title} — ${SITE_META.title}`,
    description: project.challenge,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const related = project.moreProjects
    .map((relSlug) => getProjectBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article className="w-full bg-black text-white">
      {/* 1. Full-bleed Project Hero */}
      <section className="relative w-full h-[760px] min-[810px]:h-[810px] xl:h-[900px] overflow-hidden bg-black">
        <img
          src={project.heroImage}
          alt={project.title}
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute bottom-[20px] min-[810px]:bottom-[28px] right-[20px] min-[810px]:right-[32px] xl:right-[40px] pointer-events-none"
          style={{ mixBlendMode: "difference" }}
        >
          <h1 className="type-h1 text-white uppercase">{project.title}</h1>
        </div>
      </section>

      {/* 2. Deliverables & Challenge */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[56px] xl:pt-[80px] pb-[64px] xl:pb-[96px] flex flex-col min-[810px]:flex-row items-start justify-between gap-[40px]">
        <div className="min-[810px]:w-[36%] flex flex-col gap-[24px]">
          <span className="type-caps text-white">DELIVERABLES</span>
          <div className="flex flex-col gap-[4px]">
            {project.deliverables.map((item) => (
              <h3
                key={item}
                className="font-display font-bold text-[24px] min-[810px]:text-[28px] xl:text-[32px] leading-[1.15] tracking-[-0.03em] text-[#6f6f6f]"
              >
                {item}
              </h3>
            ))}
          </div>
        </div>

        <div className="min-[810px]:w-[48%] xl:w-[645px]">
          <ScrollOpacityWords
            text={project.challenge}
            className="font-display font-bold text-[24px] min-[810px]:text-[28px] xl:text-[32px] leading-[1.18] tracking-[-0.03em] text-white"
          />
        </div>
      </section>

      {/* 3. Editorial Image Gallery */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] flex flex-col gap-[20px]">
        {/* Banner 1 */}
        <BlurReveal y={24}>
          <div className="w-full aspect-[2240/1200] overflow-hidden bg-black">
            <img
              src={project.gallery.banner1}
              alt={`${project.title} presentation 1`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </BlurReveal>

        {/* Solution + Side Portrait */}
        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-[20px] items-start">
          <div className="py-[16px] min-[810px]:py-[24px] pr-0 min-[810px]:pr-[24px]">
            <ScrollOpacityWords
              text={project.solution}
              className="font-display font-bold text-[24px] min-[810px]:text-[28px] xl:text-[32px] leading-[1.18] tracking-[-0.03em] text-white"
            />
          </div>
          <BlurReveal y={24}>
            <div className="w-full h-[360px] min-[810px]:h-[480px] xl:h-[600px] overflow-hidden bg-black">
              <img
                src={project.gallery.besideSolution}
                alt={`${project.title} detail`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </BlurReveal>
        </div>

        {/* Banner 2 */}
        <BlurReveal y={24}>
          <div className="w-full aspect-[2240/1200] overflow-hidden bg-black">
            <img
              src={project.gallery.banner2}
              alt={`${project.title} presentation 2`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </BlurReveal>

        {/* Side-by-Side Pair */}
        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-[20px]">
          <BlurReveal y={24}>
            <div className="w-full aspect-[1100/1200] overflow-hidden bg-black">
              <img
                src={project.gallery.pairLeft}
                alt={`${project.title} gallery left`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </BlurReveal>
          <BlurReveal delay={0.08} y={24}>
            <div className="w-full aspect-[1100/1200] overflow-hidden bg-black">
              <img
                src={project.gallery.pairRight}
                alt={`${project.title} gallery right`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </BlurReveal>
        </div>
      </section>

      {/* 4. MORE PROJECTS */}
      <section className="px-[20px] min-[810px]:px-[32px] xl:px-[40px] pt-[96px] xl:pt-[140px] pb-[40px]">
        <div className="flex justify-start min-[810px]:justify-end mb-[48px] xl:mb-[64px]">
          <BlurReveal className="w-full min-[810px]:w-1/2 min-[810px]:pl-[10px]">
            <h2 className="type-h1 text-white uppercase leading-[0.96]">
              MORE
              <br />
              PROJECTS
            </h2>
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-[20px]">
          {related.map((item, idx) => (
            <MoreProjectCard
              key={item.slug}
              project={item}
              delay={idx === 1 ? 0.08 : 0}
            />
          ))}
        </div>
      </section>
    </article>
  );
}
