"use client";

import { FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import { SiMalt } from 'react-icons/si';

const LINKS = [
  { href: "https://www.linkedin.com/in/th%C3%A9o-lebarbier-572365171/", label: "LinkedIn", Icon: FaLinkedin, desktopSize: "md:text-[28px]" },
  { href: "https://www.instagram.com/theo_lbrbr/", label: "Instagram", Icon: FaInstagram, desktopSize: "md:text-[28px]" },
  { href: "https://www.youtube.com/channel/UC7cqMiB8nVETlifIJHQhfSQ", label: "YouTube", Icon: FaYoutube, desktopSize: "md:text-[28px]" },
  { href: "https://www.malt.fr/profile/theolebarbier?overview", label: "Malt", Icon: SiMalt, desktopSize: "md:text-[40px]" },
];

/**
 * - "floating" : colonne fixe en bas à droite, uniquement sur ordinateur
 *   (sur mobile elle recouvrait le contenu de chaque section).
 * - "inline" : rangée d'icônes intégrée à la section Contact, uniquement sur mobile.
 */
export default function SocialLinks({ variant = "floating" }: { variant?: "floating" | "inline" }) {
  const containerClass =
    variant === "floating"
      ? "fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-4 items-center"
      : "flex md:hidden flex-row gap-3 items-center";

  return (
    <div className={containerClass}>
      {LINKS.map(({ href, label, Icon, desktopSize }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={
            variant === "floating"
              ? "text-white/50 hover:text-[#3E26FF] transition-all duration-300 hover:scale-110"
              : "flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.06] border border-white/10 text-white/80 active:bg-[#3E26FF] active:text-white transition-colors"
          }
        >
          {/* Le logo Malt est un mot-symbole très large : il lui faut plus de place pour rester lisible */}
          <Icon className={variant === "floating" ? `text-2xl ${desktopSize}` : label === "Malt" ? "text-[30px]" : "text-xl"} />
        </a>
      ))}
    </div>
  );
}
