"use client";

import { motion } from "framer-motion";
import { House, Clapperboard, Images, CircleUserRound, Wrench, Send, type LucideIcon } from "lucide-react";

// label : menu latéral (ordinateur) — short : barre du bas (mobile), assez court pour 6 onglets sur 360 px
// Icônes Lucide (trait fin, arrondi) : plus modernes que les pictos pleins Font Awesome, et cohérentes
// avec celles déjà utilisées dans À propos et Compétences.
const SECTIONS: { id: string; label: string; short: string; Icon: LucideIcon }[] = [
  { id: "hero", label: "ACCUEIL", short: "Accueil", Icon: House },
  { id: "portfolio", label: "RÉALISATIONS", short: "Vidéos", Icon: Clapperboard },
  { id: "photos", label: "PHOTOGRAPHIES", short: "Photos", Icon: Images },
  { id: "Apropos", label: "À PROPOS", short: "Profil", Icon: CircleUserRound },
  { id: "competences", label: "COMPÉTENCES", short: "Skills", Icon: Wrench },
  { id: "contact", label: "CONTACT", short: "Contact", Icon: Send },
];

export default function SidebarMenu({ currentIndex, onNavigate }: { currentIndex: number, onNavigate: (index: number) => void }) {
  return (
    <>
      {/* MENU MOBILE : barre d'onglets en bas, à portée de pouce (hauteur = --mobile-nav-h dans globals.css) */}
      <nav
        aria-label="Sections"
        className="fixed bottom-0 left-0 w-full z-50 md:hidden h-[var(--mobile-nav-h)] px-1.5 bg-[#18181b]/85 backdrop-blur-lg border-t border-white/[0.06] grid grid-cols-6"
      >
        {SECTIONS.map((section, index) => {
          const isActive = currentIndex === index;
          return (
            <button
              key={section.id}
              onClick={() => onNavigate(index)}
              aria-label={section.label}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${isActive ? "text-white" : "text-white/45 active:text-white/80"}`}
            >
              <span className="relative flex items-center justify-center w-12 h-7">
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#3E26FF] shadow-[0_4px_14px_-4px_rgba(62,38,255,0.9)]"
                  />
                )}
                <section.Icon
                  aria-hidden="true"
                  size={19}
                  strokeWidth={isActive ? 2.25 : 1.75}
                  className={`relative transition-transform duration-300 ${isActive ? "scale-105" : ""}`}
                />
              </span>
              <span className={`text-[10.5px] leading-none tracking-tight ${isActive ? "font-semibold" : "font-medium"}`}>
                {section.short}
              </span>
            </button>
          );
        })}
      </nav>

      {/* MENU DESKTOP : Texte latéral */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-6 font-sans">
        {SECTIONS.map((section, index) => {
          const isActive = currentIndex === index;
          return (
            <button
              key={section.id}
              onClick={() => onNavigate(index)}
              className="group flex items-center gap-4 text-left cursor-pointer bg-transparent border-none outline-none"
            >
              <span className={`h-[2px] transition-all duration-300 ${isActive ? "w-8 bg-[#3E26FF]" : "w-4 bg-white/30 group-hover:w-6 group-hover:bg-white/70"}`} />
              <span className={`text-xs tracking-widest font-medium transition-all duration-300 ${isActive ? "text-white opacity-100" : "text-white/40 group-hover:text-white/80"}`}>
                {section.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}