"use client";

import * as React from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Mail,
} from "lucide-react";
import { LinkedInIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-8.5rem)] flex-col items-center justify-center px-4 pt-24 pb-5 text-center sm:min-h-[70svh] sm:px-6 sm:pt-28 sm:pb-6"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Single-line Status Pill on Mobile & Desktop */}
        <div className="animate-hero-enter inline-flex max-w-full items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap text-slate-700 shadow-xs sm:px-4 sm:text-[11px] sm:tracking-[0.18em]">
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span>Available for Hire · {PROFILE.location}</span>
        </div>

        {/* Display Name: Satoshi Black SAI KUMAR + Satoshi Bold DARISETTI */}
        <h1
          className="animate-hero-enter mt-6 flex flex-col items-center font-heading uppercase sm:mt-7"
          style={{ animationDelay: "60ms" }}
        >
          <span className="text-[2.85rem] leading-[0.94] font-black tracking-[-0.04em] text-[#0f172a] sm:text-7xl lg:text-[5.5rem]">
            {PROFILE.firstName}
          </span>
          <span className="mt-1.5 text-lg leading-none font-bold tracking-[0.26em] text-slate-600 sm:mt-2 sm:text-2xl lg:text-[1.75rem]">
            {PROFILE.lastName}
          </span>
        </h1>

        {/* Hairline-flanked Bracket Role Subtitle */}
        <div
          className="animate-hero-enter mt-4 flex w-full max-w-xl items-center justify-center gap-3 sm:mt-5 sm:gap-4"
          style={{ animationDelay: "120ms" }}
        >
          <span
            className="animate-line-expand hidden h-px flex-1 origin-right bg-slate-900/12 sm:block"
            style={{ animationDelay: "160ms" }}
          />
          <p className="font-mono text-xs text-slate-600 sm:text-base">
            [{" "}
            <span className="font-semibold text-[#1d4ed8]">
              {PROFILE.role}
            </span>{" "}
            ]
          </p>
          <span
            className="animate-line-expand hidden h-px flex-1 origin-left bg-slate-900/12 sm:block"
            style={{ animationDelay: "160ms" }}
          />
        </div>

        {/* Concise Bio */}
        <p
          className="animate-hero-enter mt-5 max-w-2xl text-[15px] leading-relaxed text-[#334155] sm:mt-6 sm:text-lg"
          style={{ animationDelay: "170ms" }}
        >
          {PROFILE.bio}
        </p>

        {/* Responsive Action Stack: full-width primary pill on small phones + centered icon bar */}
        <div
          className="animate-hero-enter mt-7 flex w-full max-w-xs flex-col items-center justify-center gap-3 sm:mt-9 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap"
          style={{ animationDelay: "220ms" }}
        >
          <Button
            size="lg"
            className="h-12 w-full rounded-full bg-[#0f172a] px-7 font-mono text-xs font-semibold uppercase tracking-widest text-white shadow-sm hover:bg-[#1e293b] sm:w-auto"
            render={<a href="#contact" />}
          >
            Get In Touch
          </Button>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download Resume PDF"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-slate-700 shadow-xs transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8] active:scale-95 sm:size-12"
                  />
                }
              >
                <Download className="size-4" />
              </TooltipTrigger>
              <TooltipContent>Download Resume PDF</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-slate-700 shadow-xs transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8] active:scale-95 sm:size-12"
                  />
                }
              >
                <LinkedInIcon className="size-4" />
              </TooltipTrigger>
              <TooltipContent>LinkedIn</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send Email"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-slate-700 shadow-xs transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8] active:scale-95 sm:size-12"
                  />
                }
              >
                <Mail className="size-4" />
              </TooltipTrigger>
              <TooltipContent>{PROFILE.email}</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-4 font-mono text-xs text-slate-700 shadow-xs transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8] active:scale-95 sm:h-12"
                  />
                }
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </TooltipTrigger>
              <TooltipContent>Copy email address</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Gentle Floating Scroll Cue */}
      <a
        href="#projects"
        aria-label="Scroll to Featured Projects"
        className="animate-gentle-bob mt-7 inline-flex size-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-[#1d4ed8] sm:mt-9"
      >
        <ChevronDown className="size-5" />
      </a>
    </section>
  );
}
