import { useLocation } from "react-router-dom";
import { useDataBackground } from "@/shared/hooks/useDataBackground";
import useCollapse from "@/shared/hooks/useCollapse";
import useImageHoverEffects from "@/shared/utils/ImageHoverEffects";
import { reducedMotion } from "@/shared/utils/motion";
import ParallaxEffect from "@/shared/effects/ParallaxEffect";
import ParallaxSceneEffect from "@/shared/effects/ParallaxSceneEffect";
import RevealTextEffect from "@/shared/effects/RevealTextEffect";
import AboutSvgEffect from "@/shared/effects/AboutSvgEffect";
import PanelPinEffect from "@/shared/effects/PanelPinEffect";
import ScrollMoveUpEffect from "@/shared/effects/ScrollMoveUpEffect";
import ScrollRotateMoveEffect from "@/shared/effects/ScrollRotateMoveEffect";
import FadeAnimEffect from "@/shared/effects/FadeAnimEffect";
import CharAnimEffect from "@/shared/effects/CharAnimEffect";
import CarouselTickerEffect from "@/shared/effects/CarouselTickerEffect";
import AnimZoominEffect from "@/shared/effects/AnimZoominEffect";

/**
 * Remount effects on route change so new page DOM is initialized.
 * SPA navigation doesn't remount MainLayout, so we key by pathname.
 *
 * When the visitor prefers reduced motion, only the non-animation helpers run
 * (data-background, collapse, ticker); scroll-driven GSAP effects are skipped.
 */
export default function GlobalEffects() {
  const location = useLocation();
  const key = location.pathname;

  // Hook-based effects: bind document-level handlers fresh on each route.
  useDataBackground();
  useCollapse();
  useImageHoverEffects();

  if (reducedMotion()) {
    return <CarouselTickerEffect key={`carousel-ticker-${key}`} />;
  }

  return (
    <>
      <ParallaxSceneEffect key={`scene-${key}`} />
      <ParallaxEffect key={`parallax-${key}`} />
      <RevealTextEffect key={`reveal-${key}`} />
      <AboutSvgEffect key={`about-svg-${key}`} />
      <PanelPinEffect key={`panel-pin-${key}`} />
      <ScrollMoveUpEffect key={`move-${key}`} />
      <ScrollRotateMoveEffect key={`rotate-move-${key}`} />
      <FadeAnimEffect key={`fade-${key}`} />
      <CharAnimEffect key={`char-anim-${key}`} />
      <CarouselTickerEffect key={`carousel-ticker-${key}`} />
      <AnimZoominEffect key={`anim-zoomin-${key}`} />
    </>
  );
}
