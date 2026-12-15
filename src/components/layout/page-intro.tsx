import type { ReactNode } from "react";

type PageIntroProps = {
  title: string;
  lead: ReactNode;
  children?: ReactNode;
};

/** Opening block of every inner page. */
export function PageIntro({ title, lead, children }: PageIntroProps) {
  return (
    <section className="shell border-b border-line pb-14 pt-20 md:pt-28">
      <h1 className="type-display text-[clamp(1.75rem,8.7vw,3rem)] md:text-7xl">{title}</h1>
      <div className="prose-measure mt-8 text-lg text-ivory-soft">{lead}</div>
      {children}
    </section>
  );
}
