import { useEffect } from "react";
import { reducedMotion } from "@/shared/utils/motion";

export default function CharAnimEffect() {
  useEffect(() => {
    // Reduced motion: keep the heading as plain, unsplit text.
    if (reducedMotion()) return;
    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const init = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);
      if (cancelled) return;

      const elements = document.querySelectorAll<HTMLElement>(".at-char-animation");
      if (elements.length === 0) return;

      const originals: Array<[HTMLElement, string]> = [];
      const ctx = gsap.context(() => {
        elements.forEach((el) => {
          if (el.hasAttribute("data-char-anim-done")) return;
          const text = (el.textContent || "").replace(/\s+/g, " ").trim();
          originals.push([el, el.textContent || ""]);
          el.setAttribute("data-char-anim-done", "true");
          // Screen readers get the whole heading as one name, not individual letters.
          el.setAttribute("aria-label", text);
          el.textContent = "";
          el.style.opacity = "1";

          // One nowrap inline-block per word (so words never break mid-word), with a
          // plain text-node space between words (so the spaces don't collapse).
          const chars: HTMLSpanElement[] = [];
          text.split(" ").forEach((word, wordIndex) => {
            if (wordIndex > 0) el.appendChild(document.createTextNode(" "));
            const wordSpan = document.createElement("span");
            wordSpan.setAttribute("aria-hidden", "true");
            wordSpan.style.display = "inline-block";
            wordSpan.style.whiteSpace = "nowrap";
            [...word].forEach((char) => {
              const span = document.createElement("span");
              span.textContent = char;
              span.style.display = "inline-block";
              span.style.opacity = "0";
              span.style.transform = "translateY(20px)";
              wordSpan.appendChild(span);
              chars.push(span);
            });
            el.appendChild(wordSpan);
          });

          gsap.to(chars, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.03,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          });
        });
      });

      cleanup = () => {
        ctx.revert();
        // Put the original text back so a re-run (same DOM) splits it again cleanly.
        originals.forEach(([el, original]) => {
          el.textContent = original;
          el.removeAttribute("aria-label");
          el.removeAttribute("data-char-anim-done");
        });
      };
    };

    init();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
