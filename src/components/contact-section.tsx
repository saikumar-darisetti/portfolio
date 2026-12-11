"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { LinkedInIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copiedField, setCopiedField] = React.useState<"email" | "phone" | null>(
    null
  );
  const [name, setName] = React.useState("");
  const [senderEmail, setSenderEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sentNotice, setSentNotice] = React.useState(false);

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${name ? ` from ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Sai Kumar,\n\n${message || "I reviewed your portfolio and would like to connect regarding an opportunity."}\n\nBest regards,\n${name || "Visitor"}${senderEmail ? `\n${senderEmail}` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
      <div className="mb-10 space-y-2">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-[#0f172a] sm:text-4xl">
          Get In <span className="text-[#1d4ed8]">Touch</span>
        </h2>
        <p className="max-w-2xl text-base text-slate-600">
          Available for Frontend and Full-Stack React.js / Next.js roles. Reach
          out directly by email, phone, or LinkedIn.
        </p>
      </div>

      <div className="grid gap-6 pb-16 lg:grid-cols-[1fr_1.15fr]">
        {/* Direct Contact Channels */}
        <div className="space-y-4">
          <Card className="rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
            <CardContent className="flex items-center justify-between gap-3 p-4 sm:gap-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eff6ff] text-[#1d4ed8]">
                  <Mail className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-[#0f172a] hover:text-[#1d4ed8]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyValue(PROFILE.email, "email")}
                className="shrink-0 rounded-full bg-slate-50 font-mono text-xs"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Copy
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
            <CardContent className="flex items-center justify-between gap-3 p-4 sm:gap-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eff6ff] text-[#1d4ed8]">
                  <Phone className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Phone
                  </div>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="block truncate text-sm font-semibold text-[#0f172a] hover:text-[#1d4ed8]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyValue(PROFILE.phone, "phone")}
                className="shrink-0 rounded-full bg-slate-50 font-mono text-xs"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Copy
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
              <CardContent className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  LinkedIn
                </div>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center justify-between text-sm font-semibold text-[#1d4ed8] hover:underline"
                >
                  <span>/in/saikumar-darisetti</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
              <CardContent className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Location
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#0f172a]">
                  <MapPin className="size-4 text-[#1d4ed8]" />
                  <span>{PROFILE.location}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Button
            size="lg"
            variant="outline"
            className="h-12 w-full justify-between rounded-full bg-white px-6 shadow-xs"
            render={
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <span className="font-semibold text-[#0f172a]">
              Download Resume (PDF)
            </span>
            <Download className="size-4 text-[#1d4ed8]" />
          </Button>
        </div>

        {/* Message Composer */}
        <Card className="rounded-3xl border-slate-900/[0.08] bg-white/85 shadow-xs backdrop-blur-md">
          <CardHeader className="p-7 pb-3">
            <CardTitle className="font-heading text-xl font-semibold text-[#0f172a]">
              Send a Note
            </CardTitle>
            <CardDescription className="text-slate-600">
              Prepares a pre-addressed email draft to {PROFILE.email}.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-7 pb-7">
            <form onSubmit={handleComposeMail} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-slate-600"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="h-11 w-full rounded-xl border border-slate-900/10 bg-slate-50 px-3.5 text-base outline-none transition-colors focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/15 sm:h-10 sm:text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-medium text-slate-600"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-xl border border-slate-900/10 bg-slate-50 px-3.5 text-base outline-none transition-colors focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/15 sm:h-10 sm:text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-medium text-slate-600"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your role or project..."
                  className="w-full rounded-xl border border-slate-900/10 bg-slate-50 p-3.5 text-base outline-none transition-colors focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/15 sm:text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-500">
                  {sentNotice ? "Opening email client..." : "Opens in your default mail app."}
                </span>
                <Button
                  type="submit"
                  size="lg"
                  className="h-10 rounded-full bg-[#0f172a] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1e293b]"
                >
                  <Send className="size-3.5" />
                  Open Email Draft
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Minimal Single-Row Footer (extra bottom padding on mobile for bottom pill dock) */}
      <footer className="border-t border-slate-900/[0.08] pt-8 pb-24 md:pb-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            &copy; 2026 {PROFILE.name}
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex size-9 items-center justify-center rounded-full border border-slate-900/10 bg-white text-slate-600 transition-colors hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex size-9 items-center justify-center rounded-full border border-slate-900/10 bg-white text-slate-600 transition-colors hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]"
            >
              <Mail className="size-4" />
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume PDF"
              className="inline-flex size-9 items-center justify-center rounded-full border border-slate-900/10 bg-white text-slate-600 transition-colors hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]"
            >
              <Download className="size-4" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
