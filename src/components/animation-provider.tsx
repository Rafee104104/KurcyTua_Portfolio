"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "motion/react";
import { animation, type AnimationPreset } from "@/config/animation";

const preferenceKey = "portfolio-motion";
const preferenceEvent = "portfolio-motion-change";
const reducedMotion = "(prefers-reduced-motion: reduce)";
type ActiveMotion = Exclude<AnimationPreset, "system">;
const MotionPreference = createContext<ActiveMotion>("full");

function subscribe(onChange: () => void) {
  const media = matchMedia(reducedMotion);
  media.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener(preferenceEvent, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener(preferenceEvent, onChange);
  };
}

function readPreference(): AnimationPreset {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === "full" || saved === "reduced" || saved === "off")
      return saved;
  } catch {
    // System preference remains available when browser storage is unavailable.
  }
  return "system";
}

function readMode(): ActiveMotion {
  const preference = readPreference();
  if (preference === "off") return "off";
  if (preference === "reduced" || matchMedia(reducedMotion).matches)
    return "reduced";
  return "full";
}

export function useMotionPreference() {
  return useSyncExternalStore(
    subscribe,
    readPreference,
    () => "system" as const,
  );
}

export function setMotionPreference(value: AnimationPreset) {
  try {
    localStorage.setItem(preferenceKey, value);
    window.dispatchEvent(new Event(preferenceEvent));
  } catch {
    // Use the device preference if browser storage cannot be written.
  }
}

export function useAnimationMode() {
  return useContext(MotionPreference);
}

const smallScreen = "(max-width: 760px)";

function scheduleMotion(initialize: () => void) {
  const timer = window.setTimeout(
    initialize,
    matchMedia(smallScreen).matches ? 1350 : 0,
  );
  return () => window.clearTimeout(timer);
}

function MotionRuntime({ mode }: { mode: ActiveMotion }) {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.motion = mode;
    if (mode !== "full") return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const cancelStart = scheduleMotion(() => {
      void Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ])
        .then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const lenis = new Lenis({
            autoRaf: false,
            anchors: { offset: -90 },
            stopInertiaOnNavigate: true,
          });
          const update = (seconds: number) => lenis.raf(seconds * 1000);
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(update);
          cleanup = () => {
            gsap.ticker.remove(update);
            lenis.destroy();
          };
        })
        .catch(() => {});
    });
    return () => {
      cancelStart();
      cancelled = true;
      cleanup?.();
    };
  }, [mode]);

  useEffect(() => {
    if (mode !== "full") return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const cancelStart = scheduleMotion(() => {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
        .then(([{ gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const context = gsap.context(() => {
            document
              .querySelectorAll<HTMLElement>("[data-scroll-reveal]")
              .forEach((item) => {
                const from =
                  item.dataset.scrollReveal === "right"
                    ? { x: -animation.distance }
                    : { y: animation.distance };
                gsap.fromTo(
                  item,
                  { ...from, opacity: 0 },
                  {
                    x: 0,
                    y: 0,
                    opacity: 1,
                    duration: animation.entrance,
                    ease: "power1.out",
                    clearProps: "transform,opacity",
                    immediateRender: false,
                    scrollTrigger: {
                      trigger: item,
                      start: "top bottom-=30",
                      end: "bottom top",
                      toggleActions: "restart none restart none",
                    },
                  },
                );
              });
            const hero = document.querySelector(".hero");
            if (hero && !matchMedia(smallScreen).matches) {
              gsap.fromTo(
                hero.querySelectorAll("[data-hero-copy]"),
                { y: animation.distance, opacity: 0.55 },
                {
                  y: 0,
                  opacity: 1,
                  duration: animation.hero,
                  ease: "power3.out",
                  stagger: animation.stagger,
                  clearProps: "transform,opacity",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: hero,
                    start: "top bottom",
                    end: "bottom top",
                    toggleActions: "restart none restart none",
                  },
                },
              );
              const heroArt = hero.querySelector("[data-hero-art]");
              if (
                heroArt &&
                matchMedia("(min-width: 900px) and (pointer: fine)").matches
              ) {
                gsap.to(heroArt, {
                  y: 38,
                  ease: "none",
                  scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                  },
                });
              }
            }
            document
              .querySelectorAll(".education-timeline")
              .forEach((timeline) => {
                const line = timeline.querySelector(".timeline-progress");
                if (line) {
                  gsap.fromTo(
                    line,
                    { scaleY: 0 },
                    {
                      scaleY: 1,
                      ease: "none",
                      scrollTrigger: {
                        trigger: timeline,
                        start: "top 85%",
                        end: "bottom 72%",
                        scrub: true,
                      },
                    },
                  );
                }
              });
            const progress = document.querySelector(".scroll-progress");
            if (progress) {
              gsap.fromTo(
                progress,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: { start: 0, end: "max", scrub: true },
                },
              );
            }
          });
          cleanup = () => context.revert();
        })
        .catch(() => {});
    });

    return () => {
      cancelStart();
      cancelled = true;
      cleanup?.();
    };
  }, [mode, pathname]);

  return null;
}

export function AnimationProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, readMode, () => "full" as const);
  return (
    <MotionPreference.Provider value={mode}>
      <MotionConfig
        reducedMotion={mode === "full" ? "user" : "always"}
        transition={{
          duration: mode === "off" ? 0 : animation.component,
          ease: animation.ease,
        }}
      >
        <MotionRuntime mode={mode} />
        {children}
      </MotionConfig>
    </MotionPreference.Provider>
  );
}

export function RouteEntrance({ children }: { children: ReactNode }) {
  const mode = useAnimationMode();
  return (
    <motion.div
      initial={false}
      whileInView={mode === "full" ? { opacity: [0.78, 1] } : undefined}
      viewport={{ amount: "some" }}
    >
      {children}
    </motion.div>
  );
}
