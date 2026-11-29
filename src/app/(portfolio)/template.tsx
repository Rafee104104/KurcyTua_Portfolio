import type { ReactNode } from "react";
import { RouteEntrance } from "@/components/animation-provider";

export default function Template({ children }: { children: ReactNode }) {
  return <RouteEntrance>{children}</RouteEntrance>;
}
