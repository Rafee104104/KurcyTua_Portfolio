export type AnimationPreset = "system" | "full" | "reduced" | "off";

export interface AnimationConfig {
  micro: number;
  component: number;
  entrance: number;
  hero: number;
  stagger: number;
  distance: number;
  threshold: number;
  spring: { stiffness: number; damping: number };
  ease: [number, number, number, number];
}

export const animation: AnimationConfig = {
  micro: 0.16,
  component: 0.3,
  entrance: 0.48,
  hero: 0.85,
  stagger: 0.075,
  distance: 18,
  threshold: 0.18,
  spring: { stiffness: 280, damping: 24 },
  ease: [0.22, 1, 0.36, 1],
};
