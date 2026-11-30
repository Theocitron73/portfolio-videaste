import Image from "next/image";
import SocialLinks from "./SocialsLinks";

export default function Contact() {
  return (
    <div id="contact" className="w-full h-full text-white flex flex-col md:flex-row pt-[calc(var(--mobile-top)+0.5rem)] pb-[var(--mobile-nav-h)] md:pt-0 md:pb-0 overflow-hidden relative">

      {/* CÔTÉ GAUCHE : Texte */}
      <div className="z-10 w-full md:w-1/2 flex flex-col justify-center px-[8vw] md:px-[14vw] pt-4 pb-2 md:py-[10vw]">
        <div className="space-y-3 md:space-y-[2vw]">
          <h2 className="text-[10vw] md:text-[5vw] font-black leading-none uppercase">
            Travaillons <br />
            <span className="text-[#3E26FF]">ensemble</span>
          </h2>

          <div className="w-[15vw] h-1 md:h-[0.5vw] bg-[#3E26FF] my-2 md:my-[2vw]" />

          <p className="text-base md:text-[1.5vw] font-medium opacity-90">
            Discutons de vos projets vidéos et donnons vie à vos idées.
          </p>

          <div className="pt-2 md:pt-[4vw] space-y-2 md:space-y-[2vw]">
            <a href="mailto:theo.lebarbier@orange.fr" className="block text-base md:text-[1.2vw] font-bold hover:text-[#3E26FF] transition-colors">
              theo.lebarbier@orange.fr
            </a>
            <a href="tel:+33631841712" className="block text-base md:text-[1.2vw] font-bold hover:text-[#3E26FF] transition-colors">
              06 31 84 17 12
            </a>
          </div>

          {/* Réseaux sociaux : ici sur mobile (sur ordinateur ils restent fixés en bas à droite) */}
          <div className="pt-2">
            <SocialLinks variant="inline" />
          </div>
        </div>
      </div>

      {/* CÔTÉ DROIT : Image — sur mobile elle prend la place restante au lieu de déborder */}
      <div className="w-full md:absolute md:right-0 md:top-0 md:bottom-0 md:w-[50%] flex-1 min-h-0 md:h-full relative">
        {/* PNG d'origine : 9,2 Mo → next/image sert un WebP à la taille affichée.
            L'image est retournée (scale-x-[-1]) : "left" ici = collée à droite à l'écran. */}
        <Image
          src="/images/IMG_3520.png"
          alt="Théo Lebarbier avec sa caméra"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain object-left-bottom scale-x-[-1]"
        />

      </div>
    </div>
  );
}
