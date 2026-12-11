import * as React from "react";
import {
  Bot,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  FormInput,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Plug,
  Presentation,
  Route,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

interface IconBadgeConfig {
  bg: string;
  render: () => React.ReactNode;
}

const ICON_CONFIG: Record<string, IconBadgeConfig> = {
  html: {
    bg: "bg-orange-50 text-orange-600 ring-1 ring-orange-500/15",
    render: () => (
      <span className="font-mono text-[11px] font-bold tracking-tighter">
        H5
      </span>
    ),
  },
  css: {
    bg: "bg-sky-50 text-sky-600 ring-1 ring-sky-500/15",
    render: () => (
      <span className="font-mono text-[11px] font-bold tracking-tighter">
        C3
      </span>
    ),
  },
  javascript: {
    bg: "bg-amber-50 text-amber-600 ring-1 ring-amber-500/20",
    render: () => <span className="font-mono text-xs font-extrabold">JS</span>,
  },
  typescript: {
    bg: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20",
    render: () => <span className="font-mono text-xs font-extrabold">TS</span>,
  },
  react: {
    bg: "bg-cyan-50 text-cyan-600 ring-1 ring-cyan-500/20",
    render: () => (
      <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  nextjs: {
    bg: "bg-slate-100 text-slate-900 ring-1 ring-slate-900/15",
    render: () => <span className="font-heading text-xs font-bold">N</span>,
  },
  redux: {
    bg: "bg-violet-50 text-violet-600 ring-1 ring-violet-500/20",
    render: () => <Workflow className="size-4" />,
  },
  router: {
    bg: "bg-rose-50 text-rose-600 ring-1 ring-rose-500/15",
    render: () => <Route className="size-4" />,
  },
  form: {
    bg: "bg-pink-50 text-pink-600 ring-1 ring-pink-500/15",
    render: () => <FormInput className="size-4" />,
  },
  tailwind: {
    bg: "bg-cyan-50 text-cyan-600 ring-1 ring-cyan-500/20",
    render: () => (
      <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
      </svg>
    ),
  },
  chakra: {
    bg: "bg-teal-50 text-teal-600 ring-1 ring-teal-500/20",
    render: () => <Palette className="size-4" />,
  },
  shadcn: {
    bg: "bg-slate-100 text-slate-900 ring-1 ring-slate-900/15",
    render: () => <Layers className="size-4" />,
  },
  nodejs: {
    bg: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
    render: () => <Server className="size-4" />,
  },
  express: {
    bg: "bg-slate-100 text-slate-700 ring-1 ring-slate-900/10",
    render: () => <Braces className="size-4" />,
  },
  python: {
    bg: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-500/20",
    render: () => <span className="font-mono text-[11px] font-bold">Py</span>,
  },
  postgres: {
    bg: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20",
    render: () => <Database className="size-4" />,
  },
  mongodb: {
    bg: "bg-green-50 text-green-700 ring-1 ring-green-600/20",
    render: () => <Database className="size-4" />,
  },
  frappe: {
    bg: "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-500/20",
    render: () => <Boxes className="size-4" />,
  },
  api: {
    bg: "bg-sky-50 text-sky-700 ring-1 ring-sky-500/20",
    render: () => <Plug className="size-4" />,
  },
  aws: {
    bg: "bg-amber-50 text-amber-700 ring-1 ring-amber-500/20",
    render: () => <Cloud className="size-4" />,
  },
  docker: {
    bg: "bg-sky-50 text-sky-600 ring-1 ring-sky-500/20",
    render: () => <Boxes className="size-4" />,
  },
  vercel: {
    bg: "bg-slate-100 text-slate-900 ring-1 ring-slate-900/15",
    render: () => (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
        <path d="M12 4L22 20H2L12 4Z" />
      </svg>
    ),
  },
  git: {
    bg: "bg-orange-50 text-orange-600 ring-1 ring-orange-500/20",
    render: () => <GitBranch className="size-4" />,
  },
  github: {
    bg: "bg-slate-100 text-slate-900 ring-1 ring-slate-900/15",
    render: () => <Code2 className="size-4" />,
  },
  bitbucket: {
    bg: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20",
    render: () => <GitBranch className="size-4" />,
  },
  linux: {
    bg: "bg-slate-100 text-slate-700 ring-1 ring-slate-900/15",
    render: () => <Terminal className="size-4" />,
  },
  vscode: {
    bg: "bg-blue-50 text-blue-600 ring-1 ring-blue-500/20",
    render: () => <Code2 className="size-4" />,
  },
  agentic: {
    bg: "bg-violet-50 text-violet-700 ring-1 ring-violet-500/20",
    render: () => <Bot className="size-4" />,
  },
  aidriven: {
    bg: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-500/20",
    render: () => <Sparkles className="size-4" />,
  },
  claude: {
    bg: "bg-orange-50 text-orange-700 ring-1 ring-orange-500/20",
    render: () => <Terminal className="size-4" />,
  },
  codex: {
    bg: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/20",
    render: () => <Cpu className="size-4" />,
  },
  antigravity: {
    bg: "bg-blue-50 text-[#1d4ed8] ring-1 ring-[#1d4ed8]/20",
    render: () => <Globe className="size-4" />,
  },
  cursor: {
    bg: "bg-slate-100 text-slate-900 ring-1 ring-slate-900/15",
    render: () => <Sparkles className="size-4" />,
  },
  copilot: {
    bg: "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-500/20",
    render: () => <Bot className="size-4" />,
  },
  word: {
    bg: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20",
    render: () => <FileText className="size-4" />,
  },
  excel: {
    bg: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
    render: () => <FileSpreadsheet className="size-4" />,
  },
  powerpoint: {
    bg: "bg-orange-50 text-orange-600 ring-1 ring-orange-500/20",
    render: () => <Presentation className="size-4" />,
  },
};

export function SkillIcon({ iconKey }: { iconKey: string }) {
  const cfg = ICON_CONFIG[iconKey] ?? {
    bg: "bg-slate-100 text-slate-700 ring-1 ring-slate-900/10",
    render: () => <Code2 className="size-4" />,
  };

  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${cfg.bg}`}
      aria-hidden="true"
    >
      {cfg.render()}
    </span>
  );
}
