// Sections shared by every course page, all in the course hero theme:
// Colour tokens: lw-* (globals.css). Light surfaces for content, black for premium bands, red for actions.

import React from "react";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bot,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cloud,
  CodeXml,
  FlaskConical,
  GraduationCap,
  Headphones,
  MessageSquare,
  Network,
  Radio,
  Rocket,
  ScanEye,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ProjectCTA from "./ProjectCTA";
import CareerExplorer from "./CareerExplorer";
import type { ResolvedCareerRole } from "./careerExplorerTypes";
import CertificateGallery from "../Certificates/CertificateGallery";
import WhatsAppCTA from "../Whatsapp/WhatsAppCTA";
import { whatsappProgramMessage } from "@/lib/contact";
import type { ProjectPage } from "./projectPagesData";

const GRADIENT_TEXT = "text-lw-red";

export function SectionHeading({
  eyebrow,
  children,
  id,
  tone = "light",
}: {
  eyebrow: string;
  children: React.ReactNode;
  id?: string;
  /** "light" (default): ink heading on white/grey; "dark": white heading on black */
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="text-center">
      <p className={`text-xs font-bold uppercase tracking-[0.3em] sm:text-sm ${dark ? "text-lw-red-bright" : "text-lw-red"}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-3 text-3xl font-extrabold leading-tight sm:text-5xl ${dark ? "text-white" : "text-lw-ink"}`}>
        {children}
      </h2>
      <div className="mx-auto mt-5 h-[2px] w-16 rounded-full bg-lw-red" />
    </div>
  );
}

/* ---------------- hero visual for courses without a custom one ---------------- */

export function CourseImageShowcase({ page }: { page: ProjectPage }) {
  return (
    <div className="relative mx-auto w-full max-w-lg animate-in fade-in-0 zoom-in-95 duration-1000 delay-200 fill-mode-both motion-reduce:animate-none">
      <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lw-red/35 blur-[90px] animate-glow" />
      <div className="relative animate-float">
        <div className="rounded-[1.8rem] bg-lw-red p-[2px] shadow-[0_0_40px_-10px_rgb(var(--lw-red)/0.5)]">
          <div className="rounded-[calc(1.8rem-2px)] bg-gradient-to-br from-lw-charcoal via-lw-ink to-lw-charcoal p-3">
            <div className="overflow-hidden rounded-[1.3rem] bg-lw-white">
              <Image
                src={page.image.src}
                alt={page.image.alt}
                width={640}
                height={480}
                priority
                className="h-auto w-full object-contain p-6"
              />
            </div>
          </div>
        </div>
        <span className="absolute -top-4 right-2 inline-flex items-center gap-1.5 rounded-full border border-lw-red/60 bg-lw-red px-3 py-1.5 text-xs font-bold text-white shadow-lg sm:text-sm">
          <Radio className="h-4 w-4" /> Placement Assistance
        </span>
        <span className="absolute -bottom-4 -left-2 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-lw-ink/85 px-4 py-2 shadow-xl backdrop-blur">
          <BadgeCheck className="h-5 w-5 text-lw-red" />
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">Certificate</span>
            <span className="block text-sm font-bold text-white">Industry Recognised</span>
          </span>
        </span>
      </div>
    </div>
  );
}

/* ---------------- tools / technology strip ---------------- */

export function TechStrip({ items }: { items: string[] }) {
  const marquee = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-lw-ink-2 py-3">
      <div className="flex w-max animate-marquee gap-3">
        {marquee.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-white/15 bg-white/[0.05] px-4 py-1 text-sm text-white/85"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- highlights ---------------- */

const STAT_ICONS: [RegExp, LucideIcon][] = [
  [/duration|weeks?|days?/i, Clock],
  [/project/i, Rocket],
  [/start/i, CalendarDays],
  [/pre-?requisite/i, GraduationCap],
  [/rating/i, Star],
  [/practical/i, Zap],
  [/topic/i, BookOpen],
  [/certificate/i, Award],
];
const statIcon = (label: string): LucideIcon => STAT_ICONS.find(([re]) => re.test(label))?.[1] ?? Sparkles;

export function StatsStrip({ stats }: { stats: ProjectPage["stats"] }) {
  return (
    <section className="bg-lw-mist">
      <div className="container mx-auto max-w-7xl px-4 py-10 md:py-14">
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {stats.map((s) => {
          const Icon = statIcon(s.label);
          return (
            <div
              key={s.label}
              className="group relative basis-[calc(50%-0.4rem)] overflow-hidden rounded-2xl border border-lw-line bg-lw-white px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-lw-red/50 hover:shadow-[0_12px_30px_-16px_rgb(var(--lw-ink)/0.35)] md:basis-[calc(33.333%-0.7rem)] md:py-7 lg:flex-1 lg:basis-0"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-lw-red" />
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-lw-red/10 md:h-12 md:w-12">
                <Icon className="h-5 w-5 text-lw-red md:h-6 md:w-6" />
              </span>
              <p className="mt-3 text-2xl font-extrabold leading-none md:text-4xl text-lw-ink">
                {s.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-lw-subtle md:text-sm">{s.label}</p>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}

/* ---------------- mid-page CTA (under course content) ---------------- */

export function CurriculumCTA({ page }: { page: ProjectPage }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-lw-charcoal p-5 md:flex-row md:justify-between md:p-6">
      <p className="text-center text-lg font-bold text-white md:text-left md:text-2xl">
        Start building at <span className="text-lw-red-bright">₹{page.price}</span>{" "}
        <span className="text-sm font-normal text-white/60">+Taxes</span>
      </p>
      <ProjectCTA
        courseName={page.shortTitle}
        paymentLink={page.paymentLink}
        brochurePdfUrl={page.brochurePdfUrl}
        size="default"
      />
    </div>
  );
}

/* ---------------- outcomes ---------------- */

export function OutcomesSection({ outcomes }: { outcomes: string[] }) {
  return (
    <section className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="relative overflow-hidden rounded-3xl border border-lw-line bg-lw-soft p-6 md:p-12">
        <SectionHeading eyebrow="Outcomes">What you walk away with</SectionHeading>
        <ul className="relative mx-auto mt-8 grid max-w-4xl gap-3 md:grid-cols-2 md:gap-x-10 md:gap-y-4">
          {outcomes.map((o) => (
            <li key={o} className="flex items-start gap-3 text-base text-lw-body md:text-lg">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lw-red md:h-6 md:w-6" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- about the internship + who should join + tools ---------------- */

export function AboutSection({ page }: { page: ProjectPage }) {
  if (!page.about?.length) return null;
  return (
    <section aria-labelledby="about-heading" className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
      <SectionHeading eyebrow="About the Internship" id="about-heading">
        What is <span className={GRADIENT_TEXT}>{page.shortTitle}</span>?
      </SectionHeading>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed text-lw-body md:text-lg">
          {page.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {page.audience?.length ? (
          <aside className="rounded-2xl border border-lw-line bg-lw-soft p-5 md:p-6">
            <h3 className="flex items-center gap-2 text-xl font-bold text-lw-ink">
              <Users className="h-5 w-5 text-lw-red" /> Who should join
            </h3>
            <ul className="mt-4 space-y-2.5">
              {page.audience.map((a) => (
                <li key={a} className="flex items-start gap-2.5 text-sm leading-snug text-lw-body md:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lw-red" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            {page.targetRole && (
              <p className="mt-5 rounded-lg border-l-2 border-lw-red bg-lw-red/5 px-3 py-2 text-sm text-lw-ink">
                <span className="block text-xs font-bold uppercase tracking-widest text-lw-red">Career goal</span>
                Start your journey to becoming a {page.targetRole}.
              </p>
            )}
          </aside>
        ) : null}
      </div>

      {page.tech.length > 0 && (
        <div className="mt-10">
          <h3 className="flex items-center gap-2 text-xl font-bold text-lw-ink md:text-2xl">
            <Wrench className="h-5 w-5 text-lw-red" /> Tools &amp; Technologies covered
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {page.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-lw-line bg-lw-white px-3.5 py-1.5 text-sm text-lw-body"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ---------------- learning roadmap (only when the brochure has one) ---------------- */

export function RoadmapSection({ roadmap }: { roadmap?: ProjectPage["roadmap"] }) {
  if (!roadmap?.steps.length) return null;
  return (
    <section aria-labelledby="roadmap-heading" className="container mx-auto max-w-7xl px-4 py-10 md:py-14">
      <SectionHeading eyebrow="Learning Roadmap" id="roadmap-heading">
        {roadmap.title}
      </SectionHeading>
      <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:items-stretch lg:gap-0">
        {roadmap.steps.map((step, i) => (
          <li key={step} className="relative flex lg:flex-1 lg:items-center">
            <div className="flex w-full flex-col items-center rounded-2xl border border-lw-line bg-lw-white px-3 py-4 text-center lg:mx-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lw-red text-sm font-extrabold text-white">
                {i + 1}
              </span>
              <span className="mt-2 text-sm font-bold text-lw-ink md:text-base">{step}</span>
            </div>
            {i < roadmap.steps.length - 1 && (
              <ChevronRight className="absolute -right-1 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-lw-red lg:block" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- career opportunities (shared section, content per course) ---------------- */

// Icon from the words in a role title (first match wins).
const ROLE_ICONS: [RegExp, LucideIcon][] = [
  [/vision/i, ScanEye],
  [/nlp|language/i, MessageSquare],
  [/deep learning/i, Network],
  [/machine learning|\bml\b/i, BrainCircuit],
  [/\bai\b.*(engineer)|artificial/i, Bot],
  [/research|scientist/i, FlaskConical],
  [/analyst|analytics|data/i, BarChart3],
  [/security|hack|penetration|soc/i, ShieldCheck],
  [/devops|reliability|sre|automation|cloudops/i, Workflow],
  [/cloud|aws|infrastructure/i, Cloud],
  [/support|service|help/i, Headphones],
  [/full stack|web|frontend|backend|developer|programmer|software/i, CodeXml],
  [/linux|system|administrator|admin|server/i, Server],
];
const roleIcon = (role: string): LucideIcon => ROLE_ICONS.find(([re]) => re.test(role))?.[1] ?? Briefcase;

export function CareersSection({ page }: { page: ProjectPage }) {
  // Interactive Career Explorer: module and project numbers in the course's career data
  // are resolved here to the course's own titles, so the explorer always matches the
  // curriculum shown above it.
  const explorer = page.careerExplorer;
  if (explorer) {
    const roles: ResolvedCareerRole[] = explorer.roles.map((r) => ({
      ...r,
      modules: r.modules.flatMap((n) => {
        const m = page.curriculum[n - 1];
        return m ? [{ no: n, title: m.title }] : [];
      }),
      projects: r.projects.flatMap((n) => {
        const p = page.whatYouBuild[n - 1];
        return p ? [{ label: p.label ?? `Project ${n}`, title: p.title }] : [];
      }),
    }));
    const major = page.whatYouBuild.find((p) => /capstone|major/i.test(`${p.label ?? ""} ${p.tag ?? ""}`));
    return (
      <CareerExplorer
        programName={explorer.programName}
        courseTitle={page.shortTitle}
        roles={roles}
        majorProject={major?.title}
        defaultRole={explorer.defaultRole}
      />
    );
  }

  // Fallback for courses that only have a simple role list.
  const roles = page.careers;
  if (!roles?.length) return null;
  return (
    <section
      aria-labelledby="careers-heading"
      className="relative isolate overflow-hidden bg-lw-mist py-12 md:py-16"
    >
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow="Career Opportunities" id="careers-heading">
          Roles you can aim for after <span className={GRADIENT_TEXT}>{page.shortTitle}</span>
        </SectionHeading>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-lw-body md:text-lg">
          Build the skills and project portfolio that these roles ask for.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {roles.map((role, i) => {
            const Icon = roleIcon(role);
            return (
              <li key={role}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-lw-line bg-lw-white transition-all duration-300 hover:-translate-y-1 hover:border-lw-red/50 hover:shadow-[0_14px_34px_-18px_rgb(var(--lw-ink)/0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="relative flex h-full min-h-[8.5rem] flex-col items-start justify-between gap-4 rounded-2xl p-4 sm:min-h-[9.5rem] sm:p-5">
                    <span
                      className="pointer-events-none absolute right-3 top-2 select-none text-5xl font-extrabold leading-none text-lw-ink/[0.06] sm:text-6xl"
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lw-red transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" aria-hidden />
                    </span>
                    <h3 className="text-base font-bold leading-snug text-lw-ink sm:text-lg md:text-xl">{role}</h3>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- certificates (shown on every course page) ---------------- */

export function CertificationSection({ page }: { page: ProjectPage }) {
  return (
    <section aria-labelledby="certification-heading" className="bg-lw-ink">
      <div className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
      <SectionHeading eyebrow="Certification" id="certification-heading" tone="dark">
        Earn not one, but <span className={GRADIENT_TEXT}>two certificates</span>
      </SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white/80 md:text-lg">
        Complete your {page.shortTitle} summer training and get both certificates for your resume.
      </p>
      <CertificateGallery className="mt-8" tone="dark" />
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function FaqSection({ faqs }: { faqs: ProjectPage["faqs"] }) {
  return (
    <section className="bg-lw-mist">
      <div className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
      <SectionHeading eyebrow="Frequently Asked Questions">FAQs</SectionHeading>
      <Accordion type="single" collapsible className="mt-8 space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={f.question}
            value={`faq-${i}`}
            className="rounded-xl border border-lw-line bg-lw-white px-5 data-[state=open]:border-lw-red/50"
          >
            <AccordionTrigger className="text-left text-base font-bold text-lw-ink hover:text-lw-red hover:no-underline md:text-lg">
              {f.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-lw-body md:text-base">
              {f.points ? (
                <ul className="list-disc space-y-1.5 pl-5 marker:text-lw-red">
                  {f.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : (
                f.answer
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      </div>
    </section>
  );
}

/* ---------------- final CTA ---------------- */

export function FinalCTA({ page }: { page: ProjectPage }) {
  const starts = page.stats.find((s) => /start/i.test(s.label))?.value ?? "May | June | July";
  return (
    <section className="bg-lw-ink px-4 pb-4 pt-2 md:pb-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-white/10 border-t-4 border-t-lw-red bg-lw-charcoal p-6 text-center md:flex-row md:p-10 md:text-left">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-lw-red">
            <Rocket className="h-8 w-8 text-white" />
          </span>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold leading-tight text-white md:text-4xl">
              Ready to start your <span className={GRADIENT_TEXT}>{page.shortTitle}</span> journey?
            </h2>
            <p className="mt-2 text-white/80">
              {starts ? `${starts} Training Starts · ` : ""}₹{page.price} +Taxes
            </p>
            <p className="mt-2 text-sm text-white/80">
              Have questions first?{" "}
              <WhatsAppCTA
                placement="course_final_cta"
                variant="link"
                label="Talk to a counsellor on WhatsApp"
                message={whatsappProgramMessage(page.shortTitle)}
                className="text-sm"
              />
            </p>
          </div>
          <ProjectCTA courseName={page.shortTitle} paymentLink={page.paymentLink} brochurePdfUrl={page.brochurePdfUrl} />
        </div>
      </div>
    </section>
  );
}
