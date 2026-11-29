"use client";

import dynamic from "next/dynamic";
import { Check, Clipboard, Copy, Minus, Plus } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useInView, useMotionValue, useSpring, motion } from "motion/react";
import { animation } from "@/config/animation";
import { useAnimationMode } from "./animation-provider";
import { BorderBeam } from "./vendor/border-beam";
import { Spotlight } from "./vendor/spotlight";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./vendor/accordion";
import Magnet from "./vendor/magnet";

const DotLottieReact = dynamic(
  () =>
    import("@lottiefiles/dotlottie-react").then((module) => {
      module.setWasmUrl("/animations/player.wasm");
      return module.DotLottieReact;
    }),
  { ssr: false },
);

export function AnimatedButton({ children }: { children: ReactNode }) {
  const mode = useAnimationMode();
  return (
    <motion.div
      className="inline-flex"
      whileTap={mode === "full" ? { scale: 0.97 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({ children }: { children: ReactNode }) {
  const mode = useAnimationMode();
  return (
    <Magnet
      disabled={mode !== "full"}
      padding={22}
      maxOffset={5}
      magnetStrength={9}
    >
      {children}
    </Magnet>
  );
}

export function ScienceEffect() {
  const ref = useRef<HTMLSpanElement>(null);
  const mode = useAnimationMode();
  const inView = useInView(ref);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    function onVisibility() {
      setVisible(!document.hidden);
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  return (
    <span ref={ref} className="science-effect" aria-hidden="true">
      {mode === "full" && inView && visible && (
        <>
          <Spotlight
            gradientFirst="radial-gradient(ellipse at 50% 20%, #36eaa719, transparent 68%)"
            gradientSecond="radial-gradient(ellipse at center, #1db67d17, transparent 65%)"
            gradientThird="radial-gradient(ellipse at center, #85ffb20f, transparent 66%)"
            width={230}
            height={600}
            smallWidth={120}
            xOffset={26}
            duration={9}
          />
          <BorderBeam
            duration={18}
            size={90}
            colorFrom="#a9f9bc"
            colorTo="#11bc8755"
          />
        </>
      )}
    </span>
  );
}

export function PointerGlow({
  children,
  className,
  tilt = false,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const mode = useAnimationMode();
  const x = useSpring(useMotionValue(0), animation.spring);
  const y = useSpring(useMotionValue(0), animation.spring);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (mode !== "full" || event.pointerType !== "mouse") return;
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const px = event.clientX - left;
    const py = event.clientY - top;
    event.currentTarget.style.setProperty("--pointer-x", `${px}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${py}px`);
    if (tilt) {
      x.set((0.5 - py / height) * 5);
      y.set((px / width - 0.5) * 5);
    }
  }
  return (
    <motion.div
      className={className ? `pointer-glow ${className}` : "pointer-glow"}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={
        tilt && mode === "full"
          ? { rotateX: x, rotateY: y, transformPerspective: 1200 }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}

export function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mode = useAnimationMode();
  const inView = useInView(ref, { once: true, amount: animation.threshold });
  useEffect(() => {
    if (!inView || mode !== "full" || !ref.current) return;
    const node = ref.current;
    let frame = 0;
    const start = performance.now();
    function tick(time: number) {
      const progress = Math.min((time - start) / 380, 1);
      node.textContent = String(Math.max(1, Math.round(value * progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    if (value > 1) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [inView, mode, value]);
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}

export function CopyButton({
  value,
  label = "Copy reference",
}: {
  value: string;
  label?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "unavailable">(
    "idle",
  );
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("unavailable");
    }
  }
  return (
    <span className="copy-action">
      <button
        className="button button-outline button-small"
        type="button"
        onClick={copy}
      >
        {status === "copied" ? (
          <Check />
        ) : label === "Copy email" ? (
          <Copy />
        ) : (
          <Clipboard />
        )}
        {status === "copied" ? "Copied" : label}
      </button>
      <span role="status" className="sr-only">
        {status === "copied"
          ? "Copied to clipboard."
          : status === "unavailable"
            ? "Clipboard unavailable. Select and copy the text."
            : ""}
      </span>
      {status === "unavailable" && (
        <textarea
          className="copy-fallback"
          aria-label="Text to copy"
          value={value}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </span>
  );
}

export function Disclosure({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const id = useId();
  const mode = useAnimationMode();
  return (
    <Accordion
      transition={{ duration: mode === "full" ? animation.component : 0 }}
    >
      <AccordionItem value={id}>
        <AccordionTrigger className="disclosure-trigger">
          <span>{label}</span>
          <Plus className="disclosure-plus" />
          <Minus className="disclosure-minus" />
        </AccordionTrigger>
        <AccordionContent className="disclosure-content">
          {children}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function LottieIllustration({
  src,
  children,
  loop = false,
}: {
  src: string;
  children: ReactNode;
  loop?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const mode = useAnimationMode();
  const [playing, setPlaying] = useState(false);
  const register = useCallback<
    NonNullable<ComponentProps<typeof DotLottieReact>["dotLottieRefCallback"]>
  >((player) => {
    if (!player) {
      setPlaying(false);
      return;
    }
    function onPlay() {
      setPlaying(true);
      player?.removeEventListener("play", onPlay);
    }
    player.addEventListener("play", onPlay);
  }, []);
  return (
    <span className="lottie-illustration" ref={ref} aria-hidden="true">
      <span
        className={
          playing && inView && mode === "full"
            ? "lottie-fallback is-covered"
            : "lottie-fallback"
        }
      >
        {children}
      </span>
      {mode === "full" && inView && (
        <DotLottieReact
          src={src}
          loop={loop}
          autoplay
          renderConfig={{ freezeOnOffscreen: true }}
          dotLottieRefCallback={register}
        />
      )}
    </span>
  );
}
