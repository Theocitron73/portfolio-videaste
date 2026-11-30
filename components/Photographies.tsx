"use client";

import { useState } from 'react';
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// Dimensions réelles des fichiers (lues avec sharp) : elles servent au ratio de la grille
// et à choisir la bonne taille d'image dans la visionneuse.
const photos = [
  { src: "/images/DSC05607-scaled.jpg", width: 2560, height: 1709 },
  { src: "/images/DSC03956-scaled.jpg", width: 2560, height: 1533 },
  { src: "/images/DSC07651-scaled.jpg", width: 1726, height: 2560 },
  { src: "/images/DSC05418-scaled.jpg", width: 2560, height: 1709 },
  { src: "/images/DSC03947-e1717437924647.jpg", width: 1779, height: 1375 },
  { src: "/images/DSC05659-scaled.jpg", width: 2560, height: 1179 },
  { src: "/images/DSC03686-scaled.jpg", width: 2560, height: 1709 },
  { src: "/images/DSC03682.jpg", width: 1673, height: 2409 },
  { src: "/images/DSC03407-scaled.jpg", width: 1709, height: 2560 },
  { src: "/images/DSC07915-scaled-e1717438219498.jpg", width: 1894, height: 1766 },
  { src: "/images/mpc-hc_3e8f3jSebL.jpg", width: 1918, height: 872 },
  { src: "/images/DSC05019-scaled.jpg", width: 2560, height: 1709 },
  { src: "/images/DSC02207.jpg", width: 3951, height: 2611 },
  { src: "/images/DSC02441.jpg", width: 1848, height: 2768 },
  { src: "/images/DSC08513.jpg", width: 3996, height: 1914 },
  { src: "/images/DSC08696.jpg", width: 3996, height: 2390 },
];

type Photo = (typeof photos)[number];

// Visionneuse : au lieu de l'original (jusqu'à 5,6 Mo), on propose des versions optimisées
// par Next.js (WebP redimensionné) ; la visionneuse choisit la taille adaptée à l'écran.
const LIGHTBOX_WIDTHS = [640, 1080, 1920, 2048];
const optimized = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
const slides = photos.map((p) => {
  const widths = LIGHTBOX_WIDTHS.filter((w) => w <= p.width);
  const largest = widths[widths.length - 1] ?? p.width;
  return {
    src: optimized(p.src, largest),
    width: p.width,
    height: p.height,
    srcSet: widths.map((w) => ({ src: optimized(p.src, w), width: w, height: Math.round((p.height * w) / p.width) })),
  };
});

const noDrag = {
  draggable: false,
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  style: { userSelect: 'none', WebkitUserSelect: 'none' } as React.CSSProperties,
};

// Défini HORS du composant Photos : sinon React le recrée à chaque rendu et le carrousel
// revenait à la première photo après l'ouverture / la fermeture de la visionneuse.
function Carousel({ items, offset, onOpen }: { items: Photo[]; offset: number; onOpen: (i: number) => void }) {
  return (
    <div className="md:hidden flex gap-[2vw] overflow-x-auto snap-x snap-mandatory pb-[1vh] scrollbar-hide">
      {items.map((photo, i) => (
        // Largeur limitée par la hauteur d'écran : les 2 rangées de photos carrées tiennent
        // toujours entre le titre (~7,5rem) et la barre d'onglets, même sur un écran court.
        <div key={photo.src} className="snap-center shrink-0 w-[min(70vw,calc((100dvh-var(--mobile-nav-h)-7.5rem)/2))] p-[2vw] relative">
          {/* Compteur en bas à gauche */}
          <div className="absolute bottom-[4vw] left-[4vw] z-50 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-white text-[11px] font-semibold tabular-nums border border-white/20">
            {offset + i + 1} / {photos.length}
          </div>

          {/* Conteneur carré */}
          <div className="relative overflow-hidden rounded-md border-4 border-[#3E26FF] shadow-xl aspect-square">
            <Image
              src={photo.src}
              alt={`Photo ${offset + i + 1}`}
              fill
              sizes="70vw"
              className="object-cover cursor-pointer"
              onClick={() => onOpen(offset + i)}
              {...noDrag}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Photos() {
  const [index, setIndex] = useState(-1);

  // Division des photos en deux groupes pour les deux carrousels
  const midPoint = Math.ceil(photos.length / 2);
  const group1 = photos.slice(0, midPoint);
  const group2 = photos.slice(midPoint);

  return (
    <div id="photos" className="w-full min-h-full pt-[calc(var(--mobile-top)+0.75rem)] pb-[calc(var(--mobile-nav-h)+0.5rem)] md:pt-[3vh] md:pb-0 px-[2vw] md:px-[5vw]">
      <h2 className="text-base md:text-[2.5vw] font-black text-[#3E26FF] mb-[3vh] text-center uppercase px-4 md:px-0">
        Je propose également de la photographie
      </h2>

      {/* MOBILE : CARROUSELS */}
      <Carousel items={group1} offset={0} onOpen={setIndex} />
      <Carousel items={group2} offset={midPoint} onOpen={setIndex} />

      {/* DESKTOP : GRILLE */}
      <div className="rotate-358 hidden md:block w-full py-[vh] overflow-hidden">
        <div className="columns-2 lg:columns-5 gap-[0.2vw] space-y-[0.2vw] max-w-[70vw] mx-auto">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className="break-inside-avoid p-[0.5vw] cursor-pointer group transition-transform hover:scale-105"
              onClick={() => setIndex(i)}
            >
              <div className="overflow-hidden rounded-md border-2 border-[#3E26FF] shadow-xl">
                <Image
                  src={photo.src}
                  alt={`Photo ${i + 1}`}
                  width={photo.width}
                  height={photo.height}
                  // 5 colonnes dans 70vw (≈ 14vw) sur grand écran, 2 colonnes (≈ 35vw) entre les deux
                  sizes="(min-width: 1024px) 15vw, 36vw"
                  className="w-full h-auto object-cover"
                  {...noDrag}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
      />
    </div>
  );
}
