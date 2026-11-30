"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Home";
import PortfolioGrid from "@/components/Realisations";
import Contact from "@/components/Contact";
import BackgroundBlobs from "@/components/BackgroundBlobs";
import LifeLine from "@/components/LifeLine";
import Apropos from "@/components/Apropos";
import Photographies from "@/components/Photographies";
import Competences from "@/components/Competences";
import SidebarMenu from "@/components/SidebarMenu";
import SocialLinks from "@/components/SocialsLinks"; // Import du nouveau composant


const SECTIONS = [
  { id: "hero", component: <Hero/> },
  { id: "portfolio", component: <PortfolioGrid /> },
  { id: "photos", component: <Photographies /> },
  { id: "Apropos", component: <Apropos /> },
  { id: "competences", component: <Competences /> },
  { id: "contact", component: <Contact /> }
];




export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isScrolling = useRef(false);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault(); // Bloque le scroll rapide du navigateur
      if (isScrolling.current) return;

      isScrolling.current = true;

      if (e.deltaY > 0) {
        // Scroll vers le BAS
        if (currentIndex < SECTIONS.length - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          // Boucle : Retour tout en haut
          setCurrentIndex(0);
        }
      } else if (e.deltaY < 0) {
        // Scroll vers le HAUT
        if (currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
        }
      }

      // On débloque la molette dès que l'animation est finie (calé sur la durée du transition)
      setTimeout(() => {
        isScrolling.current = false;
      }, 1500); // Correspond à la durée de l'animation
    };

    // Gestion du tactile pour smartphone : on décide au relâcher du doigt,
    // et seulement pour un vrai glissement vertical (pas un swipe de carrousel).
    let startX = 0;
    let startY = 0;
    let ignoreGesture = false;
    // Si le doigt part d'une zone qui défile verticalement (ex. « À propos » sur mobile),
    // on ne change de section qu'une fois arrivé en haut / en bas de cette zone.
    let scroller: HTMLElement | null = null;
    let scrollerAtTop = true;
    let scrollerAtBottom = true;

    const findVerticalScroller = (el: HTMLElement | null) => {
      while (el && el !== document.body) {
        const overflowY = getComputedStyle(el).overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight + 8) return el; // quelques px de débordement ne comptent pas
        el = el.parentElement;
      }
      return null;
    };

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      const target = e.target as HTMLElement | null;
      // Pas de changement de section depuis la visionneuse photo ou une vidéo en plein écran.
      ignoreGesture = !!target?.closest(".yarl__root") || !!document.fullscreenElement;
      scroller = findVerticalScroller(target);
      scrollerAtTop = !scroller || scroller.scrollTop <= 0;
      scrollerAtBottom = !scroller || scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling.current || ignoreGesture) return;
      const touch = e.changedTouches[0];
      const diffX = startX - touch.clientX;
      const diffY = startY - touch.clientY;

      if (Math.abs(diffY) < 60 || Math.abs(diffY) < Math.abs(diffX) * 1.5) return;
      if (diffY > 0 && !scrollerAtBottom) return;
      if (diffY < 0 && !scrollerAtTop) return;

      isScrolling.current = true;
      if (diffY > 0) {
        if (currentIndex < SECTIONS.length - 1) setCurrentIndex((prev) => prev + 1);
        else setCurrentIndex(0);
      } else {
        if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
      }
      setTimeout(() => { isScrolling.current = false; }, 1500);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentIndex]);

 return (
    <main id="main-container" className="relative h-dvh w-full overflow-hidden bg-[#18181b]">
      <BackgroundBlobs currentIndex={currentIndex} />
      <LifeLine currentIndex={currentIndex} />
      
      {/* MENU SYNCHRONISÉ */}
      <SidebarMenu currentIndex={currentIndex} onNavigate={(i) => setCurrentIndex(i)} />
      
      {/* LIENS SOCIAUX */}
      <SocialLinks />

      <motion.div
        // Déplacement en % de la hauteur réelle de l'écran (h-dvh), pas en vh :
        // sur mobile, 100vh ignore les barres du navigateur et décale les sections.
        animate={{ y: `-${currentIndex * 100}%` }}
        transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
        // z-10 : le contenu passe devant la ligne de vie (z-[1]) et les formes du fond (z-0)
        className="relative z-10 w-full h-full"
      >
        {SECTIONS.map((section) => (
          // Mobile : si une section ne tient pas sur un petit écran, elle défile au lieu d'être coupée
          // (le swipe ne change de section qu'une fois arrivé en haut / en bas). Ordinateur : inchangé.
          <div key={section.id} className="h-full w-full overflow-x-hidden overflow-y-auto overscroll-contain scrollbar-none md:overflow-hidden">

            {section.component}
          </div>
        ))}
      </motion.div>
    </main>
  );
}