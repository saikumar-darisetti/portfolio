"use client";

import * as React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export function ProjectsSection() {
  const [activeProject, setActiveProject] = React.useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-24"
    >
      <div className="mb-8 sm:mb-10">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-[#0f172a] sm:text-4xl">
          Featured <span className="text-[#1d4ed8]">Projects</span>
        </h2>
      </div>

      <div className="space-y-6">
        {PROJECTS.map((project) => (
          <Card
            key={project.id}
            className="card-interactive flex flex-col justify-between rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md"
          >
            <CardHeader className="gap-2 p-5 pb-3 sm:p-7 sm:pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {project.category ? (
                  <span className="rounded-full bg-[#eff6ff] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
                    {project.category}
                  </span>
                ) : (
                  <span className="font-mono text-xs font-medium text-[#1d4ed8]">
                    {project.subtitle}
                  </span>
                )}
                <span className="font-mono text-[11px] text-slate-500">
                  {project.featured ? "Web + Android/iOS WebView" : "Next.js + MERN"}
                </span>
              </div>
              <CardTitle className="pt-1 font-heading text-xl font-semibold tracking-[-0.02em] text-[#0f172a] sm:text-2xl">
                {project.title}
              </CardTitle>
              {project.category && (
                <p className="font-mono text-xs text-slate-500">
                  {project.subtitle}
                </p>
              )}
              <CardDescription className="pt-1 text-[15px] leading-relaxed text-slate-600">
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 px-5 pb-5 sm:px-7 sm:pb-6">
              {project.modules && project.modules.length > 0 && (
                <div>
                  <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Core &amp; ERP Modules
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.modules.map((mod) => (
                      <Badge
                        key={mod}
                        variant="outline"
                        className="rounded-full border-[#1d4ed8]/20 bg-[#eff6ff]/70 px-3 py-1 font-mono text-[11px] font-medium text-[#1e40af]"
                      >
                        {mod}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <ul className="grid gap-2.5 md:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#1d4ed8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] text-slate-700"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>

            <CardFooter className="mt-auto justify-between rounded-b-3xl border-t border-slate-900/[0.06] bg-slate-50/70 px-5 py-3.5 sm:px-7 sm:py-4">
              <span className="font-mono text-xs text-slate-500">
                {project.featured
                  ? "Scrum · Releases · WebView Bridge"
                  : "SSR · JWT · Razorpay · MongoDB"}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setActiveProject(project)}
                className="rounded-full text-[#1d4ed8] hover:bg-[#eff6ff] hover:text-[#1d4ed8]"
              >
                Architecture Details
                <ArrowUpRight className="size-3.5" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Project Architecture Dialog */}
      <Dialog
        open={!!activeProject}
        onOpenChange={(open) => !open && setActiveProject(null)}
      >
        <DialogContent className="max-h-[88svh] overflow-y-auto rounded-3xl bg-white sm:max-w-xl">
          {activeProject && (
            <>
              <DialogHeader>
                {activeProject.category && (
                  <span className="w-fit rounded-full bg-[#eff6ff] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
                    {activeProject.category}
                  </span>
                )}
                <DialogTitle className="pt-1 font-heading text-xl font-semibold text-[#0f172a]">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-slate-600">
                  {activeProject.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 pt-2">
                {activeProject.modules && activeProject.modules.length > 0 && (
                  <div>
                    <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Modules
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.modules.map((mod) => (
                        <Badge
                          key={mod}
                          variant="outline"
                          className="rounded-full border-[#1d4ed8]/20 bg-[#eff6ff]/70 font-mono text-xs text-[#1e40af]"
                        >
                          {mod}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Roles &amp; Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#1d4ed8]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="rounded-full font-mono text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => setActiveProject(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
