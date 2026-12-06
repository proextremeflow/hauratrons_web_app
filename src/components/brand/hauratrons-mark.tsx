import type { CSSProperties } from "react";

type MarkProps = {
  className?: string;
  /** Draw the mark on first paint. Use once per page, in the hero. */
  animated?: boolean;
  /** Decorative by default; pass a title to expose it to assistive tech. */
  title?: string;
};

// Pointy-top hexagon, radius 46, centered in a 100 × 100 box.
const HEXAGON = "M50 4 L89.84 27 L89.84 73 L50 96 L10.16 73 L10.16 27 Z";

/**
 * The Hauratrons mark: two pillars (the "H") held in a hexagon and joined
 * through a single resonance node — independent products, one connection.
 */
export function HauratronsMark({ className, animated = false, title }: MarkProps) {
  const stroke = (i: number): CSSProperties => ({ ["--i" as string]: i });

  return (
    <svg
      viewBox="0 0 100 100"
      className={[animated ? "mark-animated" : "", className].filter(Boolean).join(" ")}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      strokeLinecap="square"
    >
      {title ? <title>{title}</title> : null}
      <path
        className="mark-stroke"
        style={stroke(0)}
        d={HEXAGON}
        pathLength={1}
        stroke="var(--color-ivory)"
        strokeOpacity={0.55}
        strokeWidth={1.4}
        strokeLinejoin="miter"
      />
      <g stroke="var(--color-ivory)" strokeOpacity={0.8} strokeWidth={1.1}>
        <path className="mark-stroke" style={stroke(2)} d="M32 27 L50 50 L68 27" pathLength={1} />
        <path className="mark-stroke" style={stroke(3)} d="M32 73 L50 50 L68 73" pathLength={1} />
      </g>
      <g stroke="var(--color-bronze)" strokeWidth={5.5}>
        <path className="mark-stroke" style={stroke(1)} d="M32 22 L32 78" pathLength={1} />
        <path className="mark-stroke" style={stroke(1)} d="M68 22 L68 78" pathLength={1} />
      </g>
      <path className="mark-node" d="M50 44 L56 50 L50 56 L44 50 Z" fill="var(--color-signal)" />
    </svg>
  );
}
