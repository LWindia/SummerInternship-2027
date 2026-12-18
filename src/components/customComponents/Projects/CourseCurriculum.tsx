// Compact "Course Content & Projects" section shared by every course page.
// Every module and project is one fully open card (nothing is collapsed), in
// curriculum order: each module is followed by the projects placed after it
// (curriculum[].projectsAfter). Cards flow in a masonry layout (CSS columns:
// 1 on phones, 2 on tablets, 3 on large screens) so short and long cards pack
// together without empty gaps. Projects not attached to any module come last.

import React from "react";
import {
  BookOpen,
  Bot,
  Braces,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Cloud,
  CodeXml,
  Database,
  FileText,
  GitBranch,
  Globe,
  Layers,
  Network,
  ShieldCheck,
  ImagePlus,
  LayoutDashboard,
  Lightbulb,
  Mail,
  MessageSquare,
  PenTool,
  Rocket,
  Search,
  Server,
  Share2,
  Sparkles,
  Target,
  Trophy,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { isCapstone, type ProjectPage } from "./projectPagesData";

type Module = ProjectPage["curriculum"][number];
type Project = ProjectPage["whatYouBuild"][number];
type Item = { kind: "module"; m: Module; n: number } | { kind: "project"; p: Project; n: number };

const pad = (n: number) => String(n).padStart(2, "0");

// Icon from words in the project title (order matters: first match wins).
const PROJECT_ICONS: [RegExp, LucideIcon][] = [
  [/resume/i, FileText],
  [/idea/i, Lightbulb],
  [/study/i, BookOpen],
  [/chatbot/i, MessageSquare],
  [/coding/i, CodeXml],
  [/code/i, Braces],
  [/email/i, Mail],
  [/social/i, Share2],
  [/image/i, ImagePlus],
  [/content/i, PenTool],
  [/job/i, Briefcase],
  [/research/i, Search],
  [/decision/i, GitBranch],
  [/automation|workflow/i, Workflow],
  [/hosting|website|web app/i, Globe],
  [/secure|security|access|iam/i, ShieldCheck],
  [/vpc|network/i, Network],
  [/tier|architecture/i, Layers],
  [/assistant|agent/i, Bot],
  [/cloud|aws|serverless|vpc|infrastructure/i, Cloud],
  [/data|pipeline|storage|mysql|mongo/i, Database],
  [/api|backend|express|flask/i, Server],
  [/frontend|react|ui|dashboard|report/i, LayoutDashboard],
  [/crm|salesforce/i, Users],
  [/model|learning|ai|ml|predict|recommend|gan|vae/i, BrainCircuit],
];
const projectIcon = (text: string): LucideIcon => PROJECT_ICONS.find(([re]) => re.test(text))?.[1] ?? Rocket;

const labelParts = (week: string) => {
  const m = week.match(/^(.*?)\s*(\d+)\+?$/);
  return m ? { prefix: m[1], num: Number(m[2]) } : null;
};

// Modules in order, each followed by the projects placed after it.
function buildItems(curriculum: Module[], projects: Project[]): Item[] {
  const items: Item[] = [];
  const used = new Set<number>();
  curriculum.forEach((m, i) => {
    items.push({ kind: "module", m, n: i + 1 });
    for (const pn of m.projectsAfter ?? []) {
      if (pn >= 1 && pn <= projects.length && !used.has(pn)) {
        used.add(pn);
        items.push({ kind: "project", p: projects[pn - 1], n: pn });
      }
    }
  });
  projects.forEach((p, i) => {
    if (!used.has(i + 1)) items.push({ kind: "project", p, n: i + 1 });
  });
  return items;
}

// Highlight pill for module / project tags ("New in Summer 2027", "2027 Enhanced"), in yellow.
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black shadow-[0_0_12px_rgba(250,204,21,0.45)]">
      <Sparkles className="h-3 w-3" aria-hidden />
      {children}
    </span>
  );
}

export default function CourseCurriculum({
  curriculum,
  projects,
  footer,
  tag,
  careers,
}: {
  curriculum: Module[];
  projects: Project[];
  footer?: React.ReactNode;
  tag?: string;
  careers?: string[];
}) {
  const items = buildItems(curriculum, projects);
  const isModules = labelParts(curriculum[0]?.week ?? "")?.prefix === "Module";
  const topicCount = curriculum.reduce((s, m) => s + m.topics.filter((t) => !t.trim().endsWith(":")).length, 0);
  const capstones = projects.filter(isCapstone).length;

  return (
    <section
      id="course-content"
      aria-labelledby="course-content-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#000000] py-10 md:py-14"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-1/2 top-0 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#ff0000]/15 blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4">
        {/* heading */}
        <div className="text-center">
          {tag && (
            <p className="mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-[0_0_18px_rgba(250,204,21,0.5)] sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden /> {tag}
              </span>
            </p>
          )}
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff0000] sm:text-sm">Course Content &amp; Projects</p>
          <h2 id="course-content-heading" className="mt-2 text-2xl font-extrabold leading-tight text-white sm:text-4xl">
            {isModules ? `${curriculum.length} Modules` : "Training Roadmap"} ·{" "}
            <span className="text-[#ff0000]">
              {projects.length} {projects.length === 1 ? "Project" : "Projects"}
            </span>
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-24 rounded-full bg-gradient-to-r from-[#7a0b0b] via-[#ff0000] to-[#7a0b0b]" />
          <ul className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold text-gray-200 sm:text-sm" aria-label="Course summary">
            <li className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1">
              <span className="text-[#ff0000]">{curriculum.length}</span> {isModules ? "Modules" : "Phases"}
            </li>
            <li className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1">
              <span className="text-[#ff0000]">{topicCount}</span> Topics
            </li>
            <li className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1">
              <span className="text-[#ff0000]">{projects.length - capstones}</span> {capstones ? "Mini Projects" : "Projects"}
            </li>
            {capstones > 0 && (
              <li className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1">
                <span className="text-[#ff0000]">{capstones}</span> Capstone {capstones === 1 ? "Project" : "Projects"}
              </li>
            )}
          </ul>
        </div>

        {/* modules and projects in order, packed in columns */}
        <ol className="mt-7 gap-3 sm:columns-2 xl:columns-3">
          {items.map((it) => (
            <li key={`${it.kind}-${it.n}`} className="mb-3 break-inside-avoid">
              {it.kind === "module" ? <ModuleCard m={it.m} n={it.n} /> : <ProjectCard p={it.p} n={it.n} />}
            </li>
          ))}
          {careers && careers.length > 0 && (
            <li className="mb-3 break-inside-avoid">
              <CareersCard roles={careers} />
            </li>
          )}
        </ol>

        {footer && <div className="mt-4">{footer}</div>}
      </div>
    </section>
  );
}

function ModuleCard({ m, n }: { m: Module; n: number }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur transition-colors duration-300 hover:border-[#ff0000]/50 hover:bg-white/[0.06]">
      <header className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ff0000]/15 text-lg font-extrabold leading-none text-[#ff0000] ring-1 ring-[#ff0000]/30">
          {pad(n)}
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#ff0000] md:text-[11px]">{m.week}</p>
          <h3 className="text-[15px] font-bold leading-snug text-white md:text-base">{m.title}</h3>
          {m.tag && (
            <p className="mt-1">
              <Tag>{m.tag}</Tag>
            </p>
          )}
        </div>
      </header>

      <ul className="mt-2.5 space-y-1">
        {m.topics.map((t) =>
          t.trim().endsWith(":") ? (
            // sub-heading inside a module, as printed in the brochure
            <li key={t} className="pt-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {t}
            </li>
          ) : (
            <li key={t} className="flex items-start gap-2 text-[13px] leading-snug text-gray-200 md:text-sm">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff0000]" aria-hidden />
              <span>{t}</span>
            </li>
          )
        )}
      </ul>

      {m.outcome && (
        <p className="mt-2.5 rounded-lg border-l-2 border-[#ff0000] bg-[#ff0000]/10 px-2.5 py-1.5 text-[13px] leading-snug text-white">
          <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#ff0000]">
            <Target className="h-3 w-3" aria-hidden /> Outcome:
          </span>
          {m.outcome}
        </p>
      )}
    </article>
  );
}

function ProjectCard({ p, n }: { p: Project; n: number }) {
  const capstone = isCapstone(p);
  // Untitled brochure projects (e.g. Salesforce mini projects) pick an icon from their points.
  const Icon = capstone ? Trophy : projectIcon(p.title || p.description);
  const points = (p.points ?? [p.description]).filter(Boolean);
  return (
    <article className="rounded-xl bg-gradient-to-br from-[#ff0000] via-[#7a0b0b] to-[#ff0000]/60 p-[1.5px] shadow-[0_0_30px_-12px_rgba(255,0,0,0.7)]">
      <div className="rounded-[calc(0.75rem-1.5px)] bg-gradient-to-br from-[#1f0606] via-[#0b0202] to-[#1a0505] p-3.5">
        <header className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff0000] shadow-[0_0_14px_rgba(255,0,0,0.6)]">
            <Icon className="h-4 w-4 text-white" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#ff0000] md:text-[11px]">
              {p.label ?? `Project ${pad(n)}`}
            </p>
            {p.title && <h3 className="text-[15px] font-extrabold leading-snug text-white md:text-base">{p.title}</h3>}
            {p.tag && (
              <p className="mt-1">
                <Tag>{p.tag}</Tag>
              </p>
            )}
          </div>
        </header>
        {p.intro && <p className="mt-2 text-[13px] leading-snug text-gray-300 md:text-sm">{p.intro}</p>}
        {points.length > 0 && (
          <ul className="mt-2 space-y-1">
            {points.map((pt) =>
              pt.trim().endsWith(":") ? (
                // sub-heading inside a project, as printed in the brochure
                <li key={pt} className="pt-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  {pt}
                </li>
              ) : (
                <li key={pt} className="flex items-start gap-2 text-[13px] leading-snug text-gray-200 md:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff0000]" aria-hidden />
                  <span>{pt}</span>
                </li>
              )
            )}
          </ul>
        )}
        {p.tech && p.tech.length > 0 && (
          <p className="mt-2.5 border-t border-white/10 pt-2 text-[12px] leading-snug text-gray-300 md:text-[13px]">
            <span className="mr-1 text-[10px] font-bold uppercase tracking-widest text-[#ff0000]">Technologies:</span>
            {p.tech.join(", ")}
          </p>
        )}
      </div>
    </article>
  );
}

function CareersCard({ roles }: { roles: string[] }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur transition-colors duration-300 hover:border-[#ff0000]/50 hover:bg-white/[0.06]">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ff0000]/15 ring-1 ring-[#ff0000]/30">
          <Briefcase className="h-5 w-5 text-[#ff0000]" aria-hidden />
        </span>
        <h3 className="text-[15px] font-bold leading-snug text-white md:text-base">Career Opportunities</h3>
      </header>
      <ul className="mt-2.5 flex flex-wrap gap-1.5">
        {roles.map((r) => (
          <li key={r} className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[12px] text-gray-100 md:text-[13px]">
            {r}
          </li>
        ))}
      </ul>
    </article>
  );
}
