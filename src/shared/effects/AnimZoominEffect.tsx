import { useEffect, useRef } from "react";

type GsapContext = { revert: () => void };

/** Sets overflow:hidden on `el` and returns a function that restores the original value. */
function clipOverflow(el: HTMLElement): () => void {
    const original = el.style.overflow;
    el.dataset.zoominOverflow = original;
    el.style.overflow = "hidden";
    return () => {
        el.style.overflow = original;
        delete el.dataset.zoominOverflow;
    };
}

/**
 * Vanilla port of `main.js` #19 anim-zoomin. Each `.anim-zoomin` element fades
 * + scales in (autoAlpha 0 → 1, scale 1.2 → 1) when its `.anim-zoomin-wrap`
 * parent crosses the viewport bottom. The HTML version wraps elements at runtime
 * via jQuery; in React the wrap is already authored in JSX so we just attach
 * the timeline. Falls back to the element itself when no wrap is present.
 */
export default function AnimZoominEffect() {
    const ctxRef = useRef<GsapContext | null>(null);
    const restoresRef = useRef<Array<() => void>>([]);

    useEffect(() => {
        if (!document.querySelector(".anim-zoomin")) return;

        let cancelled = false;

        const init = async () => {
            const gsap = (await import("gsap")).default;
            const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
            gsap.registerPlugin(ScrollTrigger);
            if (cancelled) return;

            const ctx = (gsap as unknown as {
                context: (fn: () => void) => GsapContext;
            }).context(() => {
                document.querySelectorAll<HTMLElement>(".anim-zoomin").forEach((el) => {
                    const wrap =
                        (el.closest(".anim-zoomin-wrap") as HTMLElement | null) ?? el;
                    if (wrap !== el) {
                        wrap.style.overflow = "hidden";
                    }
                    // No wrap: clip the scale(1.2) start state in the parent so the card
                    // can't widen the page (horizontal scroll) while it zooms in; the
                    // parent's own overflow is restored once the tween finishes.
                    const clipParent = wrap === el ? el.parentElement : null;
                    if (clipParent && clipParent.dataset.zoominOverflow === undefined) {
                        restoresRef.current.push(clipOverflow(clipParent));
                    }
                    gsap.timeline({
                        scrollTrigger: {
                            trigger: wrap,
                            start: "top 100%",
                        },
                    }).from(el, {
                        duration: 2,
                        autoAlpha: 0,
                        scale: 1.2,
                        ease: "power2.out",
                        clearProps: "all",
                        onComplete: () => {
                            if (clipParent) clipParent.style.overflow = clipParent.dataset.zoominOverflow ?? "";
                        },
                    });
                });
            });

            if (cancelled) {
                ctx.revert();
                return;
            }
            ctxRef.current = ctx;
        };

        init();

        return () => {
            cancelled = true;
            ctxRef.current?.revert();
            ctxRef.current = null;
            restoresRef.current.forEach((restore) => restore());
            restoresRef.current = [];
        };
    }, []);

    return null;
}
