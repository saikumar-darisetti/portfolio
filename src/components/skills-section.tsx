"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { SkillIcon } from "@/components/skill-icon";
import { Badge } from "@/components/ui/badge";
import {
  CORE_COMPETENCIES,
  SKILL_CATEGORIES,
  SKILLS,
} from "@/data/portfolio";

export function SkillsSection() {
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const normalizedQuery = query.trim().toLowerCase();

  const groupedCards = React.useMemo(() => {
    return SKILL_CATEGORIES.map((cat) => {
      const items = SKILLS.filter((skill) => {
        if (skill.category !== cat.id) return false;
        if (!normalizedQuery) return true;
        return (
          skill.name.toLowerCase().includes(normalizedQuery) ||
          cat.title.toLowerCase().includes(normalizedQuery) ||
          cat.id.toLowerCase().includes(normalizedQuery)
        );
      });
      return { ...cat, skills: items };
    }).filter((cat) => cat.skills.length > 0);
  }, [normalizedQuery]);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    // Determine closest card to the track's left edge
    let closestIdx = 0;
    let minDiff = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = Math.abs(card.offsetLeft - el.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  React.useEffect(() => {
    updateScrollState();
    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [groupedCards.length, updateScrollState]);

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    const card = cardRefs.current[idx];
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft,
      behavior: "smooth",
    });
  };

  const handleStep = (direction: -1 | 1) => {
    const nextIdx = Math.max(
      0,
      Math.min(groupedCards.length - 1, activeIndex + direction)
    );
    scrollToCard(nextIdx);
  };

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Header Row with Search & < > Controls */}
      <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="space-y-2">
          <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-[#0f172a] sm:text-4xl">
            Technical <span className="text-[#1d4ed8]">Skills</span>
          </h2>
          <p className="max-w-2xl text-base text-slate-600">
            Categorized skill cards—swipe horizontally or use the arrows to
            browse every stack layer.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (trackRef.current) {
                  trackRef.current.scrollTo({ left: 0 });
                }
              }}
              placeholder="Filter skills..."
              aria-label="Filter technical skills"
              className="h-10 w-full rounded-full border border-slate-900/10 bg-white pr-9 pl-10 text-base outline-none transition-colors focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/15 sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear skill filter"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-[#0f172a]"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* < > Carousel Arrow Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={!canPrev}
              aria-label="Previous skill category"
              className="inline-flex size-10 items-center justify-center rounded-full border border-slate-900/10 bg-white text-[#0f172a] shadow-xs transition-[transform,background-color,border-color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8] active:scale-95 disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={!canNext}
              aria-label="Next skill category"
              className="inline-flex size-10 items-center justify-center rounded-full border border-slate-900/10 bg-white text-[#0f172a] shadow-xs transition-[transform,background-color,border-color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8] active:scale-95 disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Quick-Jump Pills */}
      {groupedCards.length > 1 && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {groupedCards.map((cat, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 ${
                  isActive
                    ? "border-[#0f172a] bg-[#0f172a] text-white"
                    : "border-slate-900/10 bg-white/90 text-slate-600 hover:border-slate-900/20 hover:text-[#0f172a]"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Horizontal Swipe Carousel Track */}
      {groupedCards.length > 0 ? (
        <div>
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            role="region"
            aria-roledescription="carousel"
            aria-label="Technical skill categories"
            className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth overscroll-x-contain pb-3"
          >
            {groupedCards.map((cat, idx) => (
              <div
                key={cat.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="card-interactive flex w-[88%] shrink-0 snap-start flex-col rounded-3xl border border-slate-900/[0.08] bg-white/88 p-5 shadow-xs backdrop-blur-md sm:w-[440px] sm:p-6 lg:w-[470px]"
              >
                <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-900/[0.06] pb-3.5">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
                      {cat.id}
                    </span>
                    <h3 className="mt-0.5 font-heading text-lg font-semibold text-[#0f172a]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {cat.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#eff6ff] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                    {cat.skills.length}
                  </span>
                </div>

                {/* Icon-Tile Pills inside each Categorized Card */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/[0.06] bg-slate-50/80 py-2 pr-3.5 pl-2"
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                      <span className="text-xs font-semibold whitespace-nowrap text-[#0f172a] sm:text-[13px]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Slide Dots & Swipe Hint */}
          {groupedCards.length > 1 && (
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-1.5">
                {groupedCards.map((cat, idx) => (
                  <button
                    key={cat.id}
                    type="button"
                    aria-label={`Go to ${cat.title}`}
                    onClick={() => scrollToCard(idx)}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      activeIndex === idx
                        ? "w-6 bg-[#1d4ed8]"
                        : "w-1.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                {activeIndex + 1} / {groupedCards.length} · Swipe or use &lt; &gt;
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-900/15 bg-white/80 p-8 text-center">
          <p className="text-sm text-slate-600">
            No skills matched &quot;{query}&quot;. Try{" "}
            <span className="font-mono text-[#0f172a]">React.js</span>,{" "}
            <span className="font-mono text-[#0f172a]">Docker</span>, or{" "}
            <span className="font-mono text-[#0f172a]">Agentic AI</span>.
          </p>
        </div>
      )}

      {/* Core Competencies Bar */}
      <div className="mt-6 rounded-3xl border border-slate-900/[0.08] bg-white/85 p-5 shadow-xs backdrop-blur-md sm:p-6">
        <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Core Competencies
        </div>
        <div className="flex flex-wrap gap-2">
          {CORE_COMPETENCIES.map((item) => (
            <Badge
              key={item}
              variant="outline"
              className="rounded-full border-slate-900/10 bg-slate-50 px-3.5 py-1 text-xs font-medium text-slate-700"
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
