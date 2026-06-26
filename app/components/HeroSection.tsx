import { FaGithub } from "react-icons/fa";

type HeroSectionProps = {
  title: string;
  subtitle: string;
  description: string;
};

export function HeroSection({ title, subtitle, description }: HeroSectionProps) {
  return (
    <section id="home" className="scroll-mt-28">
      <span className="text-sm uppercase tracking-[0.35em] text-emerald-300/90">{subtitle}</span>
      <h1 className="mt-6 text-5xl font-semibold leading-tight text-white sm:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200/90 md:text-lg">
        {description}
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a
          href="#projetos"
          className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
        >
          Ver projetos
        </a>
        <a
          href="https://github.com/SrGinko/srginko"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:text-emerald-300"
        >
          <FaGithub aria-hidden="true" />
          GitHub
        </a>
      </div>
    </section>
  );
}
