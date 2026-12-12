import type { ReactNode } from "react";

/** Renders a text with one `<link>...</link>` part, so translators decide where the link falls. */
export function richText(text: string, link: (label: string) => ReactNode): ReactNode {
  const match = /^([\s\S]*?)<link>([\s\S]*?)<\/link>([\s\S]*)$/.exec(text);
  if (!match) return text;
  return (
    <>
      {match[1]}
      {link(match[2])}
      {match[3]}
    </>
  );
}
