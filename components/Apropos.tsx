import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Download } from 'lucide-react';

export default function About() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mobile : quand une expérience se déplie, on fait défiler la section juste assez pour que
  // tout son texte soit visible au-dessus de la barre d'onglets (sinon le bas restait caché).
  useEffect(() => {
    if (activeIndex === null) return;
    const container = containerRef.current;
    const item = itemRefs.current[activeIndex];
    if (!container || !item || window.matchMedia('(min-width: 768px)').matches) return;

    const id = requestAnimationFrame(() => {
      const nav = document.querySelector<HTMLElement>('nav[aria-label="Sections"]');
      const visibleBottom = (nav ? nav.getBoundingClientRect().top : window.innerHeight) - 12;
      const visibleTop = container.getBoundingClientRect().top + 12;
      const rect = item.getBoundingClientRect();
      // On descend jusqu'à voir le bas de la carte, sans faire sortir son titre par le haut.
      const delta = Math.min(rect.bottom - visibleBottom, rect.top - visibleTop);
      if (delta > 0) container.scrollBy({ top: delta, behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(id);
  }, [activeIndex]);
  const parcours = [
    { title: "Almé / Auto-entrepreneur", date: "(2025-Auj.)", desc: " En 2025, j'ai consolidé mes compétences dans le domaine de la mode et du prêt-à-porter en réalisant des vidéos pour les réseaux sociaux de l'entreprise Almé. Souhaitant élargir mon horizon créatif, j'ai ensuite choisi de devenir vidéaste indépendant." },
    { title: "Agence Melted", date: "(2021-2024)", desc: "Agence de vidéo à Grenoble. Préparation de matériel, cadrage, montage, motion design, sound design, veilles sur les nouvelles techniques de montages à la mode. J'ai pu développer mes compétences, mon professionnalisme et mon esprit d'équipe." },
    { title: "AktuaProd (Stage)", date: "(2020)", desc: "Agence de vidéo à Rouen. Mes premiers pas dans une vraie agence de vidéo. J'ai pu voir et apprendre la vie en entreprise, ainsi que me professionnaliser avec les outils de production vidéo." },
    { title: "Licence Pro", date: "(2019-2020)", desc: "De 2019 jusqu'en 2020, je me suis spécialisé en vidéo grâce à la licence Technique du son et de l'image à Angoulême. J'ai pu développer mes techniques de montage, créer mes premières vidéos professionnelles." },
    { title: "DUT MMI", date: "(2017-2019)", desc: "De 2017 jusqu'en 2019, j'ai fait un DUT Métiers du Multimédia et de l'Internet, qui m'a permis de m'ouvrir aux différents horizons du monde de la communication." },
  ];

  return (
    // Sur ordinateur, les tailles utilisent min(vw, vh) : elles suivent la largeur mais ne dépassent
    // jamais ce que permet la hauteur (écrans larges mais peu hauts → plus rien n'est coupé en bas).
    <div id="Apropos" ref={containerRef} className="h-full w-full pt-[var(--mobile-top)] pb-[calc(var(--mobile-nav-h)+0.25rem)] px-[2vw] md:p-[min(2vw,3.56vh)] text-white overflow-y-auto overscroll-contain md:overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[2vw] md:h-full items-start">
        
        {/* MOITIÉ GAUCHE */}
          <div className="relative flex flex-col md:h-full items-center justify-start pt-1 md:pt-[2vh]">
            <h1 className="relative z-10 text-xl md:text-[min(3.5vw,6.2vh)] font-black uppercase text-center w-full drop-shadow-lg -mb-2 md:-mb-[min(2vw,3.56vh)]">
              A Propos de moi
            </h1>
            
            {/* Portrait plus compact sur mobile pour que tout le parcours tienne à l'écran */}
            <div className="relative z-20 w-[80%] h-[19vh] md:h-[65%] flex items-center justify-center">
              {/* PNG d'origine : 4 Mo, 4694 px de large → next/image sert un WebP à la taille affichée */}
              <Image src="/images/DSC07079.png" alt="Portrait de Théo Lebarbier" fill sizes="(min-width: 768px) 40vw, 80vw" className="object-contain" />
            </div>

            {/* Le texte remonte sur le bas du portrait */}
            <div className="relative z-30 -mt-[9vh] md:-mt-[min(6vw,10.7vh)] bg-[#1a1a1a] p-3.5 md:p-[min(1.5vw,2.67vh)] rounded-lg text-[13px] md:text-[min(1vw,1.78vh)] leading-snug md:leading-relaxed w-[94%] md:w-[70%] md:text-justify shadow-2xl font-semibold md:font-bold">
              <p>Grâce à mes 4 ans d&apos;expériences dont 3 dans une agence de vidéo, je peux être une vraie plus-value pour votre entreprise.</p>
              <p className="mt-2 md:mt-[1.6em]">Passionné d&apos;audiovisuel depuis petit, j&apos;ai réalisé des études dans le but de devenir vidéaste, combinant le cadrage, le montage, le motion design... Je suis devenu très polyvalent au fil des années, et cherche à apprendre constamment.</p>
            </div>

            <a href="/images/Theo_Lebarbier_CV_2026.pdf" download="Theo_Lebarbier_CV_2026.pdf" className="mt-3 md:mt-[1vh] bg-white text-[#3E26FF] py-2 px-5 md:py-[0.8vh] md:px-[min(2vw,3.56vh)] rounded-lg font-bold text-sm md:text-[min(1vw,1.78vh)] cursor-pointer inline-flex items-center gap-[1vw] md:gap-[0.5vw] transition-all duration-300 ease-out hover:scale-105 hover:bg-[#3E26FF] hover:text-white group">
              Télécharger mon CV
              <Download size={16} className="opacity-0 -ml-[1vw] transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
            </a>
          </div>

    <div className="flex flex-col gap-[1vh] md:h-full justify-center items-start w-full mt-4 md:mt-0">
      <div className="w-[90%] md:w-[85%] relative ml-[3vw] md:ml-0">
        <div className="absolute left-[-1.5vw] top-[1vw] bottom-[1vw] w-[0.2vw] bg-[#3E26FF]/30 z-0" />
        
        {parcours.map((item, index) => {
          const isActive = activeIndex === index;
          return (
          <div key={index} ref={(el) => { itemRefs.current[index] = el; }} className="relative group mb-2 md:mb-[1vh] scroll-mb-4">
            {/* Point de la frise : purement décoratif. pointer-events-none → le survoler ne déclenche plus
                l'affichage du texte (il suit seulement le survol de la carte). */}
            <div className={`pointer-events-none absolute left-[-2.15vw] top-[1.5vw] w-[1.5vw] h-[1.5vw] rounded-full z-10 transition-all duration-300 border-[0.2vw] border-[#111] ${isActive ? 'bg-white scale-110' : 'bg-[#3E26FF] md:group-hover:bg-white md:group-hover:scale-110'}`} />
            <button
              onClick={() => setActiveIndex(isActive ? null : index)}
              aria-expanded={isActive}
              // group/card : le texte et l'indication réagissent au survol de la carte elle-même, pas de son conteneur
              className={`group/card w-full text-left relative px-3.5 py-2.5 md:p-[min(1.5vw,2.67vh)] rounded-lg transition-all duration-500 border border-transparent bg-[#3E26FF]
                ${isActive ? 'md:bg-white md:border-[#3E26FF]' : 'md:hover:bg-white md:hover:border-[#3E26FF]'}`}
            >
              {/* Titre et date : toujours visibles sur mobile ; masqués au survol / clic sur ordinateur */}
              <div className={`transition-opacity duration-300 ${isActive ? 'md:opacity-0' : 'opacity-100'}`}>
                {/* Mobile : titre, date et +/− sur une seule ligne */}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[15px] md:text-[min(1.2vw,2.14vh)] font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                  <span className="md:hidden flex items-center gap-2 shrink-0 text-xs text-white/75">
                    {item.date}
                    <span aria-hidden="true" className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-sm leading-none text-white">
                      {isActive ? "−" : "+"}
                    </span>
                  </span>
                </div>
                {/* Ordinateur : date + indication de survol sous le titre */}
                <div className="hidden md:flex justify-between items-center mt-[0.5vh]">
                  <p className="text-[min(0.9vw,1.6vh)] text-white/80">
                    {item.date}
                  </p>
                  <span className="text-[min(0.7vw,1.25vh)] font-medium text-white/50 transition-opacity duration-300 group-hover/card:opacity-0">
                    Survoler pour lire +
                  </span>
                </div>
              </div>

              {/* Description : dépliée sous le titre sur mobile, en surimpression sur ordinateur */}
              <div className={`md:absolute md:inset-0 md:p-[min(1.5vw,2.67vh)] md:flex md:items-center md:transition-opacity md:duration-300 md:pointer-events-none
                ${isActive ? 'block mt-2 md:mt-0 md:opacity-100' : 'hidden md:flex md:opacity-0 md:group-hover/card:opacity-100'}`}>
                <p className="text-[13px] md:text-[min(0.9vw,1.6vh)] text-white/90 md:text-black leading-snug md:leading-tight font-medium">
                  {item.desc}
                </p>
              </div>
            </button>
          </div>
          );
        })}
      </div>
    </div>

      </div>
    </div>
  );
}
