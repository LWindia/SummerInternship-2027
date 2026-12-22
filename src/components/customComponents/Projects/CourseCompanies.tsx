"use client";

// "Our Summer Learner's Are Working At" for course pages, in the course hero theme.
// Uses the same company logos as the homepage section (which stays unchanged).

import React from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { companiesRow1, companiesRow2 } from "@/components/customComponents/CompaniesCarousel/CompaniesCarousel";

function LogoRow({ items, reverse }: { items: { image: string }[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <ul
        className="flex w-max animate-marquee gap-3 py-2 hover:[animation-play-state:paused] motion-reduce:animate-none md:gap-4"
        style={{ animationDuration: "70s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {loop.map((c, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-lw-line bg-lw-white px-4 transition-transform duration-300 hover:-translate-y-0.5 md:h-20 md:w-44"
          >
            <Image
              src={c.image}
              alt={i < items.length ? `Company logo ${i + 1}` : ""}
              width={140}
              height={56}
              loading="lazy"
              className="h-10 w-auto max-w-full object-contain md:h-12"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CourseCompanies() {
  return (
    <section aria-labelledby="companies-heading" className="relative isolate overflow-hidden bg-lw-white py-14 md:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px bg-lw-line" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-lw-red/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-lw-red sm:text-sm">
          <Building2 className="h-4 w-4" /> Alumni Network
        </span>
        <h2 id="companies-heading" className="mt-5 text-3xl font-extrabold leading-tight text-lw-ink sm:text-5xl">
          Our Summer Learner&apos;s{" "}
          <span className="text-lw-red">
            Are Working At
          </span>
        </h2>
        <div className="mx-auto mt-5 h-[2px] w-16 rounded-full bg-lw-red" />
      </div>

      <div className="mt-10 space-y-3 md:space-y-4">
        <LogoRow items={companiesRow1} />
        <LogoRow items={companiesRow2} reverse />
      </div>
    </section>
  );
}
