"use client";

import * as React from "react";
import Image from "next/image";
import { Calendar, Expand, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AWARD } from "@/data/portfolio";

export function AwardSpotlightCard() {
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  return (
    <>
      <Card className="overflow-hidden rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
        <CardHeader className="gap-2 p-6 pb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
              <Trophy className="size-3.5" />
              Recognition
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] text-slate-600">
              <Calendar className="size-3" />
              {AWARD.date}
            </span>
          </div>
          <CardTitle className="pt-1 font-heading text-lg font-semibold text-[#0f172a]">
            {AWARD.title}
          </CardTitle>
          <p className="text-xs font-medium text-slate-500">
            {AWARD.organization}
          </p>
        </CardHeader>

        <CardContent className="space-y-4 px-6 pb-6">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand Emerging Star NEXORA 2026 stage award photo"
            className="photo-zoom group relative block w-full overflow-hidden rounded-2xl border border-slate-900/[0.08] bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={AWARD.image}
                alt={AWARD.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0f172a] shadow-sm backdrop-blur-sm transition-colors group-hover:bg-white">
                <Expand className="size-3" />
                View
              </span>
            </div>
          </button>

          <p className="text-sm leading-relaxed text-slate-600">
            {AWARD.description}
          </p>
        </CardContent>
      </Card>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="rounded-3xl bg-white sm:max-w-2xl">
          <DialogHeader>
            <span className="font-mono text-xs text-[#1d4ed8]">
              {AWARD.organization} · {AWARD.date}
            </span>
            <DialogTitle className="pt-1 font-heading text-xl font-semibold text-[#0f172a]">
              {AWARD.title}
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-600">
              {AWARD.description}
            </DialogDescription>
          </DialogHeader>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-900/[0.08] bg-slate-100">
            <Image
              src={AWARD.image}
              alt={AWARD.caption}
              fill
              sizes="(max-width: 768px) 95vw, 640px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex justify-end pt-1">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => setLightboxOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
