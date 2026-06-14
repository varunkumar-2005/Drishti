import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageHero({ eyebrow, title, description, action }: PageHeroProps) {
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap">
      <div>
        {eyebrow && <div className="text-[11px] uppercase tracking-[0.16em] text-primary font-semibold mb-2">{eyebrow}</div>}
        <h1 className="font-display font-bold text-[28px] tracking-tight leading-tight">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1 max-w-3xl">{description}</p>
      </div>
      {action}
    </div>
  );
}
