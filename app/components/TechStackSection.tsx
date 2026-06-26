"use client";

import { ScrollReveal } from "./ScrollReveal";

type TechArea = {
  category: string;
  items: string[];
};

type TechStackSectionProps = {
  areas: TechArea[];
  focusItems: string[];
};

export function TechStackSection({ areas, focusItems }: TechStackSectionProps) {
  return (
    <ScrollReveal>
      <section id="stack" className="scroll-mt-28 space-y-7 rounded-[2rem] border border-white/10 bg-gray p-8 shadow-[0_0_80px_rgba(255,255,255,0.03)] backdrop-blur-xl sm:p-10">
        <ScrollReveal delay={40}>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/90">Tech Workspace</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">Stack & Tecnologias</h3>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2">
          {areas.map((area, index) => (
            <ScrollReveal key={area.category} delay={index * 90}>
              <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-lg font-semibold text-white">{area.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {area.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={140}>
          <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/5 p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/90">Current Focus</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-200/90">
              {focusItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </section>
    </ScrollReveal>
  );
}
