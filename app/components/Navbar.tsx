"use client";

import Link from "next/link";
import type { IconType } from "react-icons";
import { FaChevronDown, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { useEffect, useRef, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type NavbarProps = {
  items: NavItem[];
  contactMethods: ContactMethod[];
};

type ContactMethod = {
  label: string;
  href: string;
  description: string;
  icon: string;
};

const contactIcons: Record<string, IconType> = {
  whatsapp: FaWhatsapp,
  email: FiMail,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
};

export function Navbar({ items, contactMethods }: NavbarProps) {
  const [activeHref, setActiveHref] = useState(items[0]?.href ?? "#home");
  const [isContactMenuOpen, setIsContactMenuOpen] = useState(false);
  const contactMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionIds = items
      .map((item) => item.href.startsWith("#") ? item.href.slice(1) : item.href)
      .filter(Boolean);

    const sections = sectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((firstEntry, secondEntry) => secondEntry.intersectionRatio - firstEntry.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveHref(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.15, 0.3, 0.5, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!contactMenuRef.current?.contains(event.target as Node)) {
        setIsContactMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsContactMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/65 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="#home" className="flex items-center gap-3 text-white">
          <span className="font-semibold tracking-wide">Monteiro</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/75 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "page" : undefined}
              className={`border-b-2 pb-1 transition-colors hover:text-white ${
                activeHref === item.href
                  ? "border-emerald-300 text-white"
                  : "border-transparent text-white/75"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="relative" ref={contactMenuRef}>
          <button
            type="button"
            onClick={() => setIsContactMenuOpen((currentValue) => !currentValue)}
            aria-haspopup="menu"
            aria-expanded={isContactMenuOpen}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300"
          >
            Contato
            <FaChevronDown className={`text-xs transition-transform ${isContactMenuOpen ? "rotate-180" : ""}`} />
          </button>

          {isContactMenuOpen ? (
            <div className="absolute right-0 top-[calc(100%+0.75rem)] z-40 w-[18rem] overflow-hidden rounded-3xl border border-white/10 bg-[#000000] shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <div className="border-b border-white/10 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-300/90">Fale comigo</p>
                <p className="mt-1 text-xs text-slate-400">Escolha o canal mais rápido.</p>
              </div>

              <div className="p-2">
                {contactMethods.map((method) => {
                  const Icon = contactIcons[method.icon];

                  return (
                    <a
                      key={method.label}
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={method.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-start gap-3 rounded-2xl px-3 py-3 transition hover:bg-white/5"
                      onClick={() => setIsContactMenuOpen(false)}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg text-emerald-200 transition group-hover:text-white">
                        {Icon ? <Icon aria-hidden="true" /> : null}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white">{method.label}</span>
                        <span className="mt-1 block text-xs leading-5 text-slate-400">{method.description}</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
