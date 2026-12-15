/**
 * The three looks of the portal. The choice is the `data-style` attribute of
 * `<html>`; `globals.css` holds the colours and the artwork of each look. Each
 * has its own movement in the air: sparks, birds or rain.
 */
export const visualStyles = ["cinema", "heaven", "limbo"] as const;
export type VisualStyle = (typeof visualStyles)[number];

export const defaultStyle: VisualStyle = "cinema";
export const STYLE_STORAGE_KEY = "hauratrons.style";

/** Colour of the browser's own bars; the same values as `--color-obsidian`. */
export const themeColors: Record<VisualStyle, string> = {
  cinema: "#09090b",
  heaven: "#f5f9fd",
  limbo: "#363b3d",
};

export function isVisualStyle(value: unknown): value is VisualStyle {
  return visualStyles.some((style) => style === value);
}

/**
 * Runs in the document head, before the first paint, so a returning visitor
 * never sees the default look flash by. Pages are static: the server cannot
 * know the choice.
 */
export const restoreStyleScript = `try{var s=localStorage.getItem(${JSON.stringify(STYLE_STORAGE_KEY)});if(${JSON.stringify(visualStyles)}.indexOf(s)>=0)document.documentElement.dataset.style=s}catch(e){}`;

export function currentStyle(): VisualStyle {
  const value = document.documentElement.dataset.style;
  return isVisualStyle(value) ? value : defaultStyle;
}

export function chooseStyle(style: VisualStyle) {
  document.documentElement.dataset.style = style;
  try {
    localStorage.setItem(STYLE_STORAGE_KEY, style);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
}

/** Calls back whenever the look changes, whichever switch changed it. */
export function watchStyle(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-style"] });
  return () => observer.disconnect();
}
