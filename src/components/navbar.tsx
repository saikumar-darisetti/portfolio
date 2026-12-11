"use client";

import * as React from "react";
import {
  Briefcase,
  Code2,
  Download,
  FolderGit2,
  Home,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "skills", label: "Skills", href: "#skills", icon: Code2 },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

export function Navbar() {
  const [activeId, setActiveId] = React.useState("home");

  React.useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top Floating Pill Header */}
      <header className="pointer-events-none fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 flex justify-center px-3 sm:top-5 sm:px-4">
        <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-slate-900/10 bg-white/85 px-3 py-2 shadow-[0_10px_32px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:px-4">
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2 rounded-full px-2 py-1 font-heading text-sm font-bold tracking-tight text-foreground whitespace-nowrap"
          >
            <span>
              {PROFILE.initials}
              <span className="text-primary">.</span>
            </span>
            <span className="hidden text-xs font-medium text-muted-foreground lg:inline">
              Sai Kumar
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  className={`group inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 ${
                    isActive
                      ? "bg-[#0f172a] text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0f172a]"
                  }`}
                >
                  <Icon className="size-3.5 shrink-0" />
                  <span
                    className={
                      isActive
                        ? "inline-block uppercase tracking-wider text-[11px]"
                        : "hidden uppercase tracking-wider text-[11px] group-hover:inline-block"
                    }
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              size="sm"
              className="h-8 rounded-full bg-[#1d4ed8] px-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-[#1e40af] sm:px-4"
              render={
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Download className="size-3.5" />
              Resume
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom Dock with Safe Area Inset */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(0.85rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 md:hidden">
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-slate-900/10 bg-white/92 p-1.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] backdrop-blur-xl"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-label={item.label}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 ${
                  isActive
                    ? "bg-[#0f172a] text-white"
                    : "text-slate-600"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                {isActive && (
                  <span className="text-[10px] uppercase tracking-wider">
                    {item.label}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
