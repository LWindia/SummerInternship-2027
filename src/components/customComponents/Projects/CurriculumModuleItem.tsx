"use client";

// One curriculum module as a compact accordion row: number, week label and title
// always visible; topics and learning outcome expand below. The topics stay in the
// page while collapsed (for search engines), hidden from screen readers until opened.

import React, { useId, useState } from "react";
import { CheckCircle2, ChevronDown, Target } from "lucide-react";
import type { ProjectPage } from "./projectPagesData";

type Module = ProjectPage["curriculum"][number];

const pad = (n: number) => String(n).padStart(2, "0");

export default function CurriculumModuleItem({ m, n, defaultOpen = false }: { m: Module; n: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const topicCount = m.topics.filter((t) => !t.trim().endsWith(":")).length;

  return (
    <article
      className={`rounded-xl border bg-white/[0.04] backdrop-blur transition-colors duration-300 ${
        open ? "border-[#ff0000]/50 bg-white/[0.06]" : "border-white/10 hover:border-[#ff0000]/40"
      }`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-trigger`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff0000]/70 md:px-4"
        >
          <span className="w-9 shrink-0 text-2xl font-extrabold leading-none text-[#ff0000] md:text-[1.7rem]">{pad(n)}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#ff0000] md:text-[11px]">{m.week}</span>
            <span className="block text-[15px] font-bold leading-snug text-white md:text-base">{m.title}</span>
          </span>
          <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[11px] font-semibold text-gray-300 sm:inline">
            {topicCount} {topicCount === 1 ? "topic" : "topics"}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-gray-300 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180 text-[#ff0000]" : ""}`}
            aria-hidden
          />
        </button>
      </h3>

      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-white/10 px-3.5 pb-3.5 pt-3 md:px-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">Course Topics</p>
            <ul className="mt-1.5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
              {m.topics.map((t) =>
                t.trim().endsWith(":") ? (
                  // sub-heading inside a module, as printed in the brochure
                  <li key={t} className="pt-1 text-[11px] font-bold uppercase tracking-wider text-white sm:col-span-2">
                    {t}
                  </li>
                ) : (
                  <li key={t} className="flex items-start gap-2 text-sm leading-snug text-gray-200">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff0000]" aria-hidden />
                    <span>{t}</span>
                  </li>
                )
              )}
            </ul>
            {m.outcome && (
              <div className="mt-3 rounded-lg border-l-2 border-[#ff0000] bg-[#ff0000]/10 px-3 py-2">
                <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#ff0000]">
                  <Target className="h-3 w-3" aria-hidden /> Learning Outcome
                </p>
                <p className="mt-0.5 text-sm leading-snug text-white">{m.outcome}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
