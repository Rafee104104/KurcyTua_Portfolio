"use client";

import autoAnimate from "@formkit/auto-animate";
import { MantineProvider, NativeSelect } from "@mantine/core";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useAnimationMode } from "@/components/animation-provider";

interface ResearchItem {
  slug: string;
  category: string;
  card: ReactNode;
}

export function ResearchFilter({
  items,
  titleLevel = "h3",
}: {
  items: ResearchItem[];
  titleLevel?: "h2" | "h3";
}) {
  const [category, setCategory] = useState("all");
  const root = useRef<HTMLDivElement>(null);
  const mode = useAnimationMode();
  const { resolvedTheme } = useTheme();
  const categories = [...new Set(items.map((item) => item.category))];
  const visible =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);
  const Title = titleLevel;

  useEffect(() => {
    if (mode !== "full" || !root.current) return;
    const controller = autoAnimate(root.current, { duration: 260 });
    return () => controller.destroy?.();
  }, [mode]);

  return (
    <div className="research-browser">
      <div className="research-toolbar">
        <Title>Research projects</Title>
        <MantineProvider
          forceColorScheme={resolvedTheme === "light" ? "light" : "dark"}
          cssVariablesSelector=".research-browser"
          getRootElement={() => undefined}
          withGlobalClasses={false}
        >
          <NativeSelect
            label="Filter by project type"
            data={[
              { value: "all", label: "All projects" },
              ...categories.map((item) => ({ value: item, label: item })),
            ]}
            value={category}
            onChange={(event) => setCategory(event.currentTarget.value)}
            classNames={{
              root: "filter-control",
              input: "filter-input",
              label: "sr-only",
            }}
          />
        </MantineProvider>
      </div>
      <p aria-live="polite" className="sr-only">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <div className="research-grid" ref={root}>
        {visible.map(({ slug, card }) => (
          <div className="research-item" key={slug}>
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}
