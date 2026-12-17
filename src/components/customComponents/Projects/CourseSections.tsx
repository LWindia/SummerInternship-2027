// Sections shared by every course page, all in the course hero theme:
// #000000 background, #ff0000 / #ff0000 / #ff0000 accents, glass cards.

import React from "react";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  Radio,
  Rocket,
  Sparkles,
  Star,
  Users,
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
import type { ProjectPage } from "./projectPagesData";

const GRADIENT_TEXT = "text-[#ff0000]";

export function SectionHeading({
  eyebrow,
  children,
  id,
}: {
  eyebrow: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff0000] sm:text-sm">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
        {children}
      </h2>
      <div className="mx-auto mt-5 h-[2px] w-32 rounded-full bg-gradient-to-r from-[#7a0b0b] via-[#ff0000] to-[#7a0b0b]" />
    </div>
  );
}

/* ---------------- hero visual for courses without a custom one ---------------- */

export function CourseImageShowcase({ page }: { page: ProjectPage }) {
  return (
    <div className="relative mx-auto w-full max-w-lg animate-in fade-in-0 zoom-in-95 duration-1000 delay-200 fill-mode-both motion-reduce:animate-none">
      <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff0000]/35 blur-[90px] animate-glow" />
      <div className="relative animate-float">
        <div className="rounded-[1.8rem] bg-gradient-to-br from-[#ff0000] via-[#ff0000] to-[#ff0000] p-[2px] shadow-[0_0_60px_-6px_rgba(255,0,0,0.7)]">
          <div className="rounded-[calc(1.8rem-2px)] bg-gradient-to-br from-[#2a0606] via-[#100303] to-[#2a0606] p-3">
            <div className="overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-white to-gray-200">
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
        <span className="absolute -top-4 right-2 inline-flex items-center gap-1.5 rounded-full border border-[#ff0000]/60 bg-[#ff0000] px-3 py-1.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(255,0,0,0.75)] sm:text-sm">
          <Radio className="h-4 w-4" /> Placement Assistance
        </span>
        <span className="absolute -bottom-4 -left-2 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#000000]/85 px-4 py-2 shadow-xl backdrop-blur">
          <BadgeCheck className="h-5 w-5 text-[#ff0000]" />
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400">Certificate</span>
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
    <div className="overflow-hidden border-y border-white/10 bg-white/[0.03] py-3">
      <div className="flex w-max animate-marquee gap-3">
        {marquee.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-white/15 bg-white/[0.05] px-4 py-1 text-sm text-gray-200"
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
    <section className="container mx-auto max-w-7xl px-4 py-10 md:py-14">
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {stats.map((s) => {
          const Icon = statIcon(s.label);
          return (
            <div
              key={s.label}
              className="group relative basis-[calc(50%-0.4rem)] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] px-3 py-5 text-center backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#ff0000]/60 hover:shadow-[0_10px_40px_-10px_rgba(255,0,0,0.55)] md:basis-[calc(33.333%-0.7rem)] md:py-7 lg:flex-1 lg:basis-0"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7a0b0b] via-[#ff0000] to-[#7a0b0b]" />
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff0000]/15 ring-1 ring-[#ff0000]/30 md:h-12 md:w-12">
                <Icon className="h-5 w-5 text-[#ff0000] md:h-6 md:w-6" />
              </span>
              <p className="mt-3 text-2xl font-extrabold leading-none md:text-4xl text-white">
                {s.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gray-300 md:text-sm">{s.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- mid-page CTA (under course content) ---------------- */

export function CurriculumCTA({ page }: { page: ProjectPage }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur md:flex-row md:justify-between md:p-6">
      <p className="text-center text-lg font-bold text-white md:text-left md:text-2xl">
        Start building at <span className="text-[#ff0000]">₹{page.price}</span>{" "}
        <span className="text-sm font-normal text-gray-400">+Taxes</span>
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
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#ff0000]/15 via-[#000000] to-[#ff0000]/10 p-6 md:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#ff0000]/15 blur-[90px]" aria-hidden />
        <SectionHeading eyebrow="Outcomes">What you walk away with</SectionHeading>
        <ul className="relative mx-auto mt-8 grid max-w-4xl gap-3 md:grid-cols-2 md:gap-x-10 md:gap-y-4">
          {outcomes.map((o) => (
            <li key={o} className="flex items-start gap-3 text-base text-gray-100 md:text-lg">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ff0000] md:h-6 md:w-6" />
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
        <div className="space-y-4 text-base leading-relaxed text-gray-200 md:text-lg">
          {page.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {page.audience?.length ? (
          <aside className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur md:p-6">
            <h3 className="flex items-center gap-2 text-xl font-bold text-white">
              <Users className="h-5 w-5 text-[#ff0000]" /> Who should join
            </h3>
            <ul className="mt-4 space-y-2.5">
              {page.audience.map((a) => (
                <li key={a} className="flex items-start gap-2.5 text-sm leading-snug text-gray-200 md:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff0000]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            {page.targetRole && (
              <p className="mt-5 rounded-lg border-l-2 border-[#ff0000] bg-[#ff0000]/10 px-3 py-2 text-sm text-white">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#ff0000]">Career goal</span>
                Start your journey to becoming a {page.targetRole}.
              </p>
            )}
          </aside>
        ) : null}
      </div>

      {page.tech.length > 0 && (
        <div className="mt-10">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white md:text-2xl">
            <Wrench className="h-5 w-5 text-[#ff0000]" /> Tools &amp; Technologies covered
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {page.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-sm text-gray-100"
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
            <div className="flex w-full flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 text-center backdrop-blur lg:mx-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff0000] text-sm font-extrabold text-white">
                {i + 1}
              </span>
              <span className="mt-2 text-sm font-bold text-white md:text-base">{step}</span>
            </div>
            {i < roadmap.steps.length - 1 && (
              <ChevronRight className="absolute -right-1 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-[#ff0000] lg:block" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- certificates (shown on every course page) ---------------- */

// Sample certificates. "Project_Certificate" is the Certificate of Training;
// "Internship_Certificate" is the internship letter on LinuxWorld letterhead.
const CERTIFICATES = [
  {
    title: "Summer 2027 Training Certificate",
    caption: "Certificate of Training from LinuxWorld Informatics Pvt. Ltd.",
    src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1797424448/Project_Certificate_kyh8d1.jpg",
  },
  {
    title: "Internship Certificate",
    caption: "Internship (Project) Certificate for your live project",
    src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1797424434/Internship_Certificate_otw9fb.jpg",
  },
];

export function CertificationSection({ page }: { page: ProjectPage }) {
  return (
    <section aria-labelledby="certification-heading" className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
      <SectionHeading eyebrow="Certification" id="certification-heading">
        Earn not one, but <span className={GRADIENT_TEXT}>two certificates</span>
      </SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-gray-300 md:text-lg">
        Complete your {page.shortTitle} summer training and get both certificates for your resume.
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6">
        {CERTIFICATES.map((c) => (
          <li key={c.title}>
            <figure className="group h-full rounded-2xl bg-gradient-to-br from-[#ff0000] via-[#7a0b0b] to-[#ff0000]/60 p-[1.5px] shadow-[0_0_40px_-12px_rgba(255,0,0,0.6)]">
              <div className="flex h-full flex-col rounded-[calc(1rem-1.5px)] bg-gradient-to-br from-[#1f0606] via-[#0b0202] to-[#1a0505] p-2 sm:p-4">
                <a
                  href={c.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-xl bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff0000]"
                  aria-label={`Open ${c.title} sample in a new tab`}
                >
                  <Image
                    src={c.src}
                    alt={`Sample ${c.title}, LinuxWorld Informatics Pvt. Ltd.`}
                    width={900}
                    height={1300}
                    sizes="(min-width: 1024px) 460px, 46vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </a>
                <figcaption className="mt-2.5 flex items-start gap-2 sm:mt-4 sm:gap-3">
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff0000]/15 ring-1 ring-[#ff0000]/30 sm:flex">
                    <Award className="h-5 w-5 text-[#ff0000]" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-tight text-white sm:text-lg md:text-xl">{c.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-gray-300 sm:text-sm">{c.caption}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function FaqSection({ faqs }: { faqs: ProjectPage["faqs"] }) {
  return (
    <section className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
      <SectionHeading eyebrow="Frequently Asked Questions">FAQs</SectionHeading>
      <Accordion type="single" collapsible className="mt-8 space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={f.question}
            value={`faq-${i}`}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-5 backdrop-blur data-[state=open]:border-[#ff0000]/50"
          >
            <AccordionTrigger className="text-left text-base text-white hover:no-underline md:text-lg">
              {f.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-300 md:text-base">
              {f.points ? (
                <ul className="list-disc space-y-1.5 pl-5 marker:text-[#ff0000]">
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
    </section>
  );
}

/* ---------------- final CTA ---------------- */

export function FinalCTA({ page }: { page: ProjectPage }) {
  const starts = page.stats.find((s) => /start/i.test(s.label))?.value ?? "May | June | July";
  return (
    <section className="container mx-auto max-w-6xl px-4 pb-20">
      <div className="rounded-3xl bg-gradient-to-r from-[#7a0b0b] via-[#ff0000] to-[#7a0b0b] p-[2px] shadow-[0_0_60px_-10px_rgba(255,0,0,0.5)]">
        <div className="flex flex-col items-center gap-6 rounded-[calc(1.5rem-2px)] bg-gradient-to-br from-[#1a0505] via-[#000000] to-[#1a0505] p-6 text-center md:flex-row md:p-10 md:text-left">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#ff0000] shadow-lg">
            <Rocket className="h-8 w-8 text-white" />
          </span>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold leading-tight text-white md:text-4xl">
              Ready to start your <span className={GRADIENT_TEXT}>{page.shortTitle}</span> journey?
            </h2>
            <p className="mt-2 text-gray-300">
              {starts ? `${starts} Training Starts · ` : ""}₹{page.price} +Taxes
            </p>
          </div>
          <ProjectCTA courseName={page.shortTitle} paymentLink={page.paymentLink} brochurePdfUrl={page.brochurePdfUrl} />
        </div>
      </div>
    </section>
  );
}
