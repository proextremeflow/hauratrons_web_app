"use client";

import { useEffect, useSyncExternalStore } from "react";
import { chooseStyle, currentStyle, defaultStyle, themeColors, visualStyles, watchStyle, type VisualStyle } from "@/lib/visual-style";

export type StyleLabels = { group: string } & Record<VisualStyle, string>;

/**
 * Choice of the three looks. `compact` shows the swatches alone (the names stay
 * available to assistive technology and as tooltips).
 */
export function StyleSwitch({ labels, compact = false }: { labels: StyleLabels; compact?: boolean }) {
  const active = useSyncExternalStore(watchStyle, currentStyle, () => defaultStyle);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[active]);
  }, [active]);

  return (
    <div role="group" aria-label={labels.group} className={compact ? "flex" : "style-choice"}>
      {visualStyles.map((style) => (
        <button
          key={style}
          type="button"
          aria-pressed={active === style}
          aria-label={compact ? labels[style] : undefined}
          title={compact ? labels[style] : undefined}
          className={compact ? "style-dot" : "style-option"}
          onClick={() => chooseStyle(style)}
        >
          <span aria-hidden className="style-swatch" data-swatch={style} />
          {compact ? null : labels[style]}
        </button>
      ))}
    </div>
  );
}
