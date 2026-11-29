"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun } from "lucide-react";
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { useAnimationMode } from "./animation-provider";
import { Button } from "./ui/button";
import { LinkFeedback } from "./link-feedback";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
/*
import { Activity } from "lucide-react";
import { useId } from "react";
import type { AnimationPreset } from "@/config/animation";
import { setMotionPreference, useMotionPreference } from "./animation-provider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

function MotionSettings() {
  const selected = useMotionPreference();
  const id = useId();
  const options: { value: AnimationPreset; label: string }[] = [
    { value: "system", label: "Use device preference" },
    { value: "full", label: "Full motion" },
    { value: "reduced", label: "Reduced motion" },
    { value: "off", label: "Motion off" },
  ];
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="icon-button motion-settings"
          aria-label="Motion settings"
          title="Motion settings"
        >
          <Activity size={19} />
        </Button>
      </DialogTrigger>
      <DialogContent className="setting-dialog">
        <DialogHeader>
          <DialogTitle>Motion settings</DialogTitle>
          <DialogDescription>
            Choose how the portfolio animates.
          </DialogDescription>
        </DialogHeader>
        <fieldset className="motion-options">
          <legend className="sr-only">Animation preference</legend>
          {options.map(({ value, label }) => (
            <label key={value}>
              <input
                name={id}
                type="radio"
                value={value}
                checked={selected === value}
                onChange={() => setMotionPreference(value)}
              />
              {label}
            </label>
          ))}
        </fieldset>
      </DialogContent>
    </Dialog>
  );
}
*/

export function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="monogram" aria-hidden="true">
        {profile.initials}
      </span>
      <span>{profile.name}</span>
    </Link>
  );
}

export function SiteHeader({ cv }: { cv: ReactNode }) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [drawer, setDrawer] = useState(false);
  const mode = useAnimationMode();
  const isCurrent = (href: string) =>
    href === "/"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          {navigation
            .filter((item) => item.primary)
            .map(({ href, label }) => (
              <Link
                href={href}
                key={href}
                prefetch={false}
                aria-current={isCurrent(href) ? "page" : undefined}
              >
                {label}
                <LinkFeedback />
                {isCurrent(href) && (
                  <motion.span
                    className="nav-indicator"
                    layoutId={mode === "full" ? "nav-indicator" : undefined}
                  />
                )}
              </Link>
            ))}
        </nav>
        <div className="header-actions">
          {/* <MotionSettings /> */}
          <Button
            variant="ghost"
            size="icon"
            className="icon-button theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            title="Toggle color theme"
            onClick={() =>
              setTheme(resolvedTheme === "light" ? "dark" : "light")
            }
          >
            <Sun className="theme-sun" size={19} />
            <Moon className="theme-moon" size={19} />
          </Button>
          {cv}
          <Sheet open={drawer} onOpenChange={setDrawer}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="icon-button mobile-menu"
                aria-label="Open menu"
              >
                <Menu size={23} />
              </Button>
            </SheetTrigger>
            <SheetContent className="mobile-sheet" side="right">
              <SheetHeader>
                <SheetTitle>Kurcy Tua</SheetTitle>
                <SheetDescription>{profile.field}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation">
                {navigation.map(({ href, label }) => (
                  <SheetClose key={href} asChild>
                    <Link
                      href={href}
                      aria-current={isCurrent(href) ? "page" : undefined}
                    >
                      {label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              {cv}
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div aria-hidden="true" className="scroll-progress" />
    </header>
  );
}
