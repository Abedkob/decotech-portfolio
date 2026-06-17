import type { CSSProperties } from "react";

type LogoProps = {
  /** "mark" = D-in-frame only (icon/avatar). "lockup" = mark + Decotech wordmark. */
  variant?: "mark" | "lockup";
  /** On "lockup", sets the wordmark font-size (mark scales with it), e.g. "text-2xl".
   *  On "mark", sets the icon box, e.g. "h-9 w-9". */
  className?: string;
};

const markPaths = (
  <>
    <path d="M6 15V6H15" strokeWidth={2.2} />
    <path d="M33 42H42V33" strokeWidth={2.2} />
    <path d="M18 14H25A10 10 0 0 1 25 34H18Z" strokeWidth={2.9} />
  </>
);

export function Logo({ variant = "lockup", className }: LogoProps) {
  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="miter"
        role="img"
        aria-label="Decotech"
        className={className}
      >
        {markPaths}
      </svg>
    );
  }

  const wrap: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5em",
    color: "currentColor",
    lineHeight: 1,
  };
  const word: CSSProperties = {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    letterSpacing: "-0.025em",
    fontSize: "1em",
  };

  return (
    <span className={className} style={wrap}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="miter"
        aria-hidden="true"
        style={{ height: "1.15em", width: "1.15em", flex: "none" }}
      >
        {markPaths}
      </svg>
      <span style={word}>Decotech</span>
    </span>
  );
}
