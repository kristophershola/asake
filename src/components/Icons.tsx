import type { CSSProperties } from "react";

export function ArrowUpRightIcon({
  size = 52,
  className = "",
  style,
}: {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        ...style,
      }}
    >
      <path d="M6 18L18 6" />
      <path d="M8 6H18V16" />
    </svg>
  );
}

export function ScrollTopArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 45 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
      style={{ width: 45, height: 60, flexShrink: 0 }}
    >
      <path d="M22.5 54V8" />
      <path d="M7.5 23L22.5 8L37.5 23" />
    </svg>
  );
}
