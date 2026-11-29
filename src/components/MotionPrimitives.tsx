"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";

export function BlurReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: Math.min(y, 20), filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function ScrollWord({
  word,
  progress,
  start,
  end,
  isLast,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  isLast: boolean;
}) {
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <>
      <motion.span
        style={{
          display: "inline-block",
          opacity,
          willChange: "opacity",
        }}
      >
        {word}
      </motion.span>
      {!isLast ? " " : ""}
    </>
  );
}

export function ScrollOpacityWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.48"],
  });

  const words = text.split(" ");

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.5 / words.length);
        return (
          <ScrollWord
            key={`${idx}-${word}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
            isLast={idx === words.length - 1}
          />
        );
      })}
    </p>
  );
}

function ScrollChar({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <motion.span
      style={{
        display: "inline-block",
        opacity,
        willChange: "opacity",
      }}
    >
      {char}
    </motion.span>
  );
}

export function ScrollOpacityChars({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.45"],
  });

  if (reduced) {
    return <h2 className={className}>{text}</h2>;
  }

  const words = text.split(" ");
  const totalChars = text.replace(/\s+/g, "").length;
  let runningIdx = 0;

  return (
    <h2 ref={ref} className={className}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        return (
          <span key={`${wIdx}-${word}`}>
            <span style={{ whiteSpace: "nowrap", display: "inline-block" }}>
              {chars.map((ch, cIdx) => {
                const start = runningIdx / totalChars;
                const end = Math.min(1, start + 4 / totalChars);
                runningIdx += 1;
                return (
                  <ScrollChar
                    key={`${wIdx}-${cIdx}-${ch}`}
                    char={ch}
                    progress={scrollYProgress}
                    start={start}
                    end={end}
                  />
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </h2>
  );
}

export function ScrollScalePortrait({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 1.24, 1.4]);

  return (
    <div ref={ref} className={className} style={{ overflow: "visible" }}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          objectFit: "cover",
          scale: reduced ? 1 : scale,
          transformOrigin: "center center",
          willChange: "transform",
        }}
      />
    </div>
  );
}
