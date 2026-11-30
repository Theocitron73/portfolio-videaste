"use client";
import Image from "next/image";

const PARCOURS = [
  "EXPÉRIENCE EN TANT QUE FREELANCE",
  "3 ANS D'EXPÉRIENCE DANS UNE AGENCE DE VIDÉO",
  "1 DUT ET 1 LICENCE PROFESSIONNELLE ACQUIS",
];

export default function HeroHeader() {
  return (
    <div id="hero" className="relative flex flex-col h-full pt-[var(--mobile-top)] md:pt-15 px-4 md:px-8 pb-[calc(var(--mobile-nav-h)+0.75rem)] md:pb-5 lg:pb-10 overflow-hidden">

      {/* GRAND ÉCRAN : la photo est en fond, centrée en bas, entre le showreel (à gauche) et le parcours (à droite) */}
      <div className="absolute inset-0 z-5 pointer-events-none hidden lg:flex justify-center items-end">
        <div className="relative w-full max-w-[100vw] h-[85%]">
          <Image
            src="/images/IMG_3470.png"
            alt="Théo Lebarbier"
            fill
            sizes="100vw"
            className="object-contain object-bottom"
            preload
          />
        </div>
      </div>

      {/* 1. TITRES : Ajustés pour mobile (taille réduite) et PC (taille fixe) */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-2 md:space-y-4">
        <h1 className="font-bold text-white leading-tight" style={{ fontSize: "clamp(1.8rem, 6vw, 5rem)" }}>
          Je suis Théo Lebarbier
        </h1>
        <h2 className="font-semibold text-[#3E26FF] leading-snug text-[5vw] md:text-[clamp(1.5rem,2vw,2.5rem)]">
          Bienvenue sur le portfolio de votre futur
        </h2>
        <h3 className="font-extrabold text-[#3E26FF] tracking-wider uppercase leading-none text-lg md:text-[clamp(2rem,4vw,4rem)]">
          Cadreur / Monteur / Motion Designer
        </h3>
      </div>

      {/* 2. CONTENU : en colonne (showreel → photo → parcours) sur mobile/tablette, en 3 colonnes sur grand écran */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 lg:items-center mt-5 md:mt-8 lg:mt-10">

        {/* Showreel : centré sur mobile, décalé à gauche sur grand écran */}
        <div className="shrink-0 w-full max-w-2xl mx-auto lg:mx-0 lg:ml-40 aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 border-[#3E26FF] bg-black">
          <iframe
            className="w-full h-full block"
            style={{ borderRadius: 'inherit' }}
            src="https://www.youtube.com/embed/Sv3aQdKA9zs?autoplay=0&rel=0"
            title="Showreel Théo Lebarbier"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* MOBILE / TABLETTE : la photo prend la place restante entre le showreel et le parcours.
            Sur grand écran, cette colonne reste vide (la photo est en fond, juste derrière). */}
        {/* min-h faible : sur les écrans courts, c'est la photo qui rétrécit, jamais le parcours qui est coupé */}
        <div className="relative flex-1 min-h-16 lg:min-h-0 lg:flex-none lg:h-full lg:invisible -mb-4 md:-mb-6">
          <Image
            src="/images/IMG_3470.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 1px, 100vw"
            className="object-contain object-bottom lg:hidden"
            preload
          />
          {/* Fondu en bas de la photo pour qu'elle se fonde dans le fond, au-dessus du parcours */}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#18181b] to-transparent lg:hidden" />
        </div>

        {/* Parcours */}
        <div className="relative shrink-0 flex flex-col space-y-2.5 md:space-y-8 px-2 md:px-0">
          {PARCOURS.map((ligne) => (
            <div key={ligne} className="flex items-start space-x-3 md:space-x-4 text-white">
              <span className="text-[#3E26FF] text-xl md:text-3xl leading-none mt-[1px] md:mt-[-2px]">●</span>
              <p className="text-[13px] md:text-xl font-bold uppercase leading-snug">
                {ligne}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
