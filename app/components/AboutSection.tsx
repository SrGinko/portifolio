import type { IconType } from "react-icons";
import { SiElectron, SiNextdotjs, SiNodedotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import { ScrollReveal } from "./ScrollReveal";

type CurrentTech = {
  name: string;
  icon: string;
  description: string;
};

type AboutSectionProps = {
  about: string[];
  currentTechs: CurrentTech[];
};

const techIcons: Record<string, IconType> = {
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  electron: SiElectron,
};

export function AboutSection({ about, currentTechs }: AboutSectionProps) {
  return (
    <ScrollReveal>
      <section id="sobre" className="scroll-mt-28 grid gap-6 rounded-[2rem] border border-white/10 bg-gray p-8 shadow-[0_0_80px_rgba(255,255,255,0.03)] backdrop-blur-xl xl:grid-cols-[1.05fr_0.95fr] sm:p-10">
        <ScrollReveal delay={40}>
          <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-7">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/90">Sobre mim</p>
            <h2 className="text-4xl font-semibold text-white">Construo soluções com foco em produto e clareza técnica.</h2>
            <div className="space-y-4 text-sm leading-7 text-slate-200/90 sm:text-base">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="space-y-5 rounded-3xl border border-emerald-400/10 bg-emerald-500/5 p-6 sm:p-7">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/90">Tecnologias atuais</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {currentTechs.map((tech, index) => {
                const Icon = techIcons[tech.icon];

                return (
                  <ScrollReveal key={tech.name} delay={index * 70}>
                    <article className="group rounded-3xl border border-white/10 bg-black/20 p-4 transition hover:border-emerald-300/35 hover:bg-black/30">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl text-emerald-200 transition group-hover:scale-105 group-hover:text-white">
                          {Icon ? <Icon aria-hidden="true" /> : <span>{tech.name.slice(0, 1)}</span>}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-white">{tech.name}</h3>
                          <p className="mt-1 text-sm leading-6 text-slate-300/85">{tech.description}</p>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </ScrollReveal>
  );
}