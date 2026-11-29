import Link from "next/link";

export default function NotFound() {
  return (
    <section className="w-full min-h-[60vh] bg-black text-white px-[20px] min-[810px]:px-[40px] pt-[140px] pb-[100px] flex flex-col min-[810px]:flex-row items-start gap-[32px] min-[810px]:gap-[120px] xl:gap-[229px]">
      <span className="font-inter font-bold text-[20px] leading-[30px] tracking-[-0.02em] text-white">
        404
      </span>

      <div className="flex flex-col gap-[40px] xl:gap-[64px]">
        <h1 className="type-h1 text-white uppercase leading-[0.95]">
          PAGE
          <br />
          NOT FOUND
        </h1>

        <div>
          <Link href="/" className="sweep-link type-cta text-white inline-block">
            Go Back Home
            <span className="sweep-link-bar" />
          </Link>
        </div>
      </div>
    </section>
  );
}
