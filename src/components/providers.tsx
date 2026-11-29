"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { AnimationProvider } from "./animation-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <AnimationProvider>{children}</AnimationProvider>
    </ThemeProvider>
  );
}
