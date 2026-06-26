"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useProjetos } from "../hooks/useProjetos";
import { ScrollReveal } from "./ScrollReveal";

type Project = {
  nome: string;
  descricao: string;
  emProgresso: boolean;
  imagens: {
    nomeImagem: string;
    url: string;
    descricao: string;
  }[];
  url: string;
};

type ProjectsSectionProps = {
  projects: Project[];
  completedProjects: CompletedProject[];
};

type CompletedProject = {
  nome: string;
  descricao: string;
  imagens: {
    nomeImagem: string;
    url: string;
    descricao: string;
  }[];
  url: string;
};

export function ProjectsSection() {
  const projetosDaApi = useProjetos();
  const featuredProjects = projetosDaApi;

  const projectsTrackRef = useRef<HTMLDivElement | null>(null);
  const completedTrackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrackByItem = (container: HTMLDivElement | null, direction: "left" | "right") => {
    if (!container) {
      return;
    }

    const items = Array.from(container.children) as HTMLElement[];

    if (items.length === 0) {
      return;
    }

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    const currentIndex = items.reduce((closestIndex, item, index) => {
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const closestItem = items[closestIndex];
      const closestCenter = closestItem.offsetLeft + closestItem.offsetWidth / 2;

      return Math.abs(itemCenter - containerCenter) < Math.abs(closestCenter - containerCenter)
        ? index
        : closestIndex;
    }, 0);

    const nextIndex = direction === "left"
      ? Math.max(currentIndex - 1, 0)
      : Math.min(currentIndex + 1, items.length - 1);

    items[nextIndex].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const scrollProjects = (direction: "left" | "right") => {
    scrollTrackByItem(projectsTrackRef.current, direction);
  };

  const scrollCompletedProjects = (direction: "left" | "right") => {
    scrollTrackByItem(completedTrackRef.current, direction);
  };

  return (
    <>
      <ScrollReveal>
        <section id="projetos" className="scroll-mt-28 space-y-8 rounded-4xl border border-white/10 p-8 shadow-[0_0_80px_rgba(255,255,255,0.03)] backdrop-blur-xl sm:p-10">
          <ScrollReveal delay={40}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300/85">Projetos em destaque</p>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                Projetos em <span className="bg-linear-to-r from-emerald-300 via-cyan-300 to-white bg-clip-text text-transparent">
                  Desenvolvimento
                </span>
              </h2>
              <p className="mt-4 mb-25 max-w-2xl text-base leading-8 text-slate-300/85">
                Aqui você pode ver alguns dos meus projetos que considero que foi um grande marco na minha jornada, seja por sua complexidade, aprendizado ou impacto. Cada projeto é uma história de desafios superados e soluções criativas.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute right-6 top-[-50] z-20 flex gap-2">
              <button
                type="button"
                onClick={() => scrollProjects("left")}
                className="rounded-full border border-white/10 bg-black/45 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur-md transition hover:border-emerald-300/40 hover:text-white"
                aria-label="Ver projetos anteriores"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => scrollProjects("right")}
                className="rounded-full border border-white/10 bg-emerald-300/15 px-4 py-2 text-sm font-semibold text-emerald-100 backdrop-blur-md transition hover:border-emerald-300/50 hover:bg-emerald-300/20"
                aria-label="Ver próximos projetos"
              >
                Próximo
              </button>
            </div>

            <div
              ref={projectsTrackRef}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth no-scrollbar"
              style={{
                paddingInline: "calc((100% - min(34rem, 84vw)) / 2)",
                scrollPaddingInline: "calc((100% - min(34rem, 84vw)) / 2)",
                overflowY: "hidden",
              }}
            >
              {featuredProjects.map((project, index) => (
                <ScrollReveal key={`${project.nome}-${index}`} delay={index * 80} className="shrink-0">
                  <ProjectCard project={project} priority={index < 3} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

      </ScrollReveal>

      <ScrollReveal>
        <section className="scroll-mt-28 space-y-8 rounded-4xl border border-white/10 p-8 shadow-[0_0_80px_rgba(255,255,255,0.03)] backdrop-blur-xl sm:p-10">
          <ScrollReveal delay={40}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300/85">Projetos finalizados</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Projeto já Finalizados
              </h2>
              <p className="mt-4 mb-25 max-w-2xl text-base leading-8 text-slate-300/85">
                Projetos que finalizei, mas que as vezes eu atualizo para corrigir bugs e implementar melhorias.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute right-0 top-[-50] z-20 flex gap-2">
              <button
                type="button"
                onClick={() => scrollCompletedProjects("left")}
                className="rounded-full border border-white/10 bg-black/45 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur-md transition hover:border-emerald-300/40 hover:text-white"
                aria-label="Ver projetos finalizados anteriores"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => scrollCompletedProjects("right")}
                className="rounded-full border border-white/10 bg-emerald-300/15 px-4 py-2 text-sm font-semibold text-emerald-100 backdrop-blur-md transition hover:border-emerald-300/50 hover:bg-emerald-300/20"
                aria-label="Ver próximos projetos finalizados"
              >
                Próximo
              </button>
            </div>

            <div
              ref={completedTrackRef}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth no-scrollbar"
              style={{
                paddingInline: "calc((100% - min(34rem, 84vw)) / 2)",
                scrollPaddingInline: "calc((100% - min(34rem, 84vw)) / 2)",
                overflowY: "hidden",
              }}
            >
              {featuredProjects.map((project, index) => (
                <ScrollReveal key={project.nome} delay={index * 80} className="shrink-0">
                  <article
                    className="group min-w-[min(84vw,34rem)] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#081b0c] sm:min-w-lg"
                  >
                    <div className="relative aspect-16/10 overflow-hidden">
                      <Image
                        src={project.imagens[index].url}
                        alt={project.nome}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 84vw, 32rem"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent" />
                      <div className="absolute left-5 top-5 inline-flex rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur-md">

                      </div>
                      <div className="absolute inset-x-5 bottom-5 space-y-3">
                        <h3 className="text-3xl font-semibold text-white sm:text-4xl">
                          {project.nome.split(" ").map((part, partIndex) => (
                            <span key={`${part}-${partIndex}`} className={partIndex === 0 ? "text-emerald-300" : "text-white"}>
                              {partIndex > 0 ? " " : ""}
                              {part}
                            </span>
                          ))}
                        </h3>
                        <p className="max-w-xl text-sm leading-7 text-slate-200/90 sm:text-base line-clamp-3 ">
                          {project.descricao}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}

type ProjectCardProps = {
  project: Project;
  priority: boolean;
};

function ProjectCard({ project, priority }: ProjectCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (project.imagens.length <= 1) {
      return;
    }

    const timerId = window.setInterval(() => {
      setActiveImageIndex((currentIndex) => (currentIndex + 1) % project.imagens.length);
    }, 3500);

    return () => window.clearInterval(timerId);
  }, [project.imagens.length]);

  return (
    <article className="group w-[min(84vw,34rem)] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#06110d]">
      <div className="flex h-full flex-col">
        <div className="relative aspect-16/10 overflow-hidden">
          {project.imagens.map((imagens, imageIndex) => (
            <Image
              key={`${project.nome}-${imageIndex}`}
              src={imagens.url}
              alt={`${project.nome} imagem ${imageIndex + 1}`}
              fill
              className={`object-cover transition-opacity duration-700 ease-out ${imageIndex === activeImageIndex ? "opacity-100" : "opacity-0"
                }`}
              sizes="(max-width: 768px) 84vw, 34rem"
              priority={priority && imageIndex === 0}
            />
          ))}

          <div className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent" />
          <div className="absolute left-5 top-5 inline-flex rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur-md">

          </div>
          <div className="absolute right-5 top-5 inline-flex rounded-full bg-emerald-300/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200 backdrop-blur-sm">
            {project.imagens.length} imagens
          </div>

          <div className="absolute inset-x-5 bottom-5 space-y-3">
            <span className="inline-flex rounded-full bg-emerald-300/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200 backdrop-blur-sm">

            </span>
            <h3 className="text-3xl font-semibold text-white sm:text-4xl">
              {project.nome.split(" ").map((part, partIndex) => (
                <span key={`${part}-${partIndex}`} className={partIndex === 0 ? "text-emerald-300" : "text-white"}>
                  {partIndex > 0 ? " " : ""}
                  {part}
                </span>
              ))}
            </h3>
            <p className="max-w-xl text-sm leading-7 text-slate-200/90 sm:text-base line-clamp-3 ">
              {project.descricao}
            </p>
          </div>

          <div className="absolute bottom-5 right-5 flex gap-2">
            {project.imagens.map((_, dotIndex) => (
              <span
                key={`${project.nome}-dot-${dotIndex}`}
                className={`h-2.5 w-2.5 rounded-full transition ${dotIndex === activeImageIndex ? "bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.75)]" : "bg-white/30"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
