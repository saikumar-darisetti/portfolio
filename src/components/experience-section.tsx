import {
  Calendar,
  ChevronRight,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { AwardSpotlightCard } from "@/components/award-spotlight-card";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 space-y-2">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-[#0f172a] sm:text-4xl">
          Work <span className="text-[#1d4ed8]">Timeline</span> &amp; Recognition
        </h2>
        <p className="max-w-2xl text-base text-slate-600">
          Over 3 years of frontend engineering across enterprise ERP products,
          team mentorship, and Agile sprint delivery.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.45fr_0.85fr]">
        {/* Left Vertical Timeline Rail */}
        <div className="relative space-y-6 before:absolute before:top-6 before:bottom-6 before:left-[11px] before:w-px before:bg-slate-200 sm:before:left-[15px]">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company} className="relative pl-8 sm:pl-10">
              <span className="absolute top-7 left-1 flex size-4 items-center justify-center rounded-full border-2 border-[#1d4ed8] bg-white shadow-2xs sm:left-2">
                <span className="size-1.5 rounded-full bg-[#1d4ed8]" />
              </span>

              <Card className="card-interactive rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
                <CardHeader className="gap-2 p-6 pb-3 sm:p-7 sm:pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="font-heading text-xl font-semibold text-[#0f172a]">
                      {exp.role}
                    </CardTitle>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6ff] px-3 py-1 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                      <Calendar className="size-3" />
                      {exp.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="font-semibold text-[#0f172a]">
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {exp.location}
                    </span>
                  </div>

                  <CardDescription className="pt-1 text-[15px] leading-relaxed text-slate-600">
                    {exp.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 px-6 pb-6 sm:px-7 sm:pb-7">
                  <ul className="grid gap-3 md:grid-cols-2">
                    {exp.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                      >
                        <ChevronRight className="mt-1 size-3.5 shrink-0 text-[#1d4ed8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 border-t border-slate-900/[0.06] pt-4">
                    {exp.technologies.map((tech) => (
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
              </Card>
            </div>
          ))}
        </div>

        {/* Right Column: Award Photo Spotlight & Education */}
        <div className="space-y-6">
          <AwardSpotlightCard />

          <Card className="rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
            <CardHeader className="p-6 pb-3">
              <div className="flex items-center gap-2 text-[#1d4ed8]">
                <GraduationCap className="size-4" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                  Academic Foundation
                </span>
              </div>
              <CardTitle className="pt-1 font-heading text-lg font-semibold text-[#0f172a]">
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-6 pb-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={
                    idx > 0 ? "border-t border-slate-900/[0.06] pt-4" : undefined
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0f172a]">
                      {edu.degree}
                    </h3>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#1d4ed8]">
                    {edu.institution}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
