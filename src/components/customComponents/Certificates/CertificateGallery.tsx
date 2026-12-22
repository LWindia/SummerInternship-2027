"use client";

// Certificate preview cards with click-to-enlarge, used on the homepage and on
// every course page. Images and titles: Projects/courseCertificates.ts.

/* eslint-disable @next/next/no-img-element -- the enlarged view shows the original file */

import React, { useState } from "react";
import Image from "next/image";
import { Award, ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { COURSE_CERTIFICATES, type CourseCertificate } from "../Projects/courseCertificates";

export default function CertificateGallery({
  certificates = COURSE_CERTIFICATES,
  className = "",
  tone = "light",
}: {
  certificates?: CourseCertificate[];
  className?: string;
  /** surface the cards sit on: "light" (homepage) or "dark" (course pages) */
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<CourseCertificate | null>(null);
  const dark = tone === "dark";

  return (
    <>
      <ul className={`grid grid-cols-2 gap-3 sm:gap-6 ${className}`}>
        {certificates.map((c) => (
          <li key={c.title}>
            <figure className={`group h-full rounded-2xl border transition-[border-color,box-shadow] duration-300 hover:border-lw-red/60 ${
              dark ? "border-white/10 bg-lw-charcoal" : "border-lw-line bg-lw-white hover:shadow-[0_14px_34px_-18px_rgb(var(--lw-ink)/0.35)]"
            }`}>
              <div className="flex h-full flex-col rounded-2xl p-2 sm:p-4">
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  className="relative block w-full overflow-hidden rounded-xl border border-lw-line bg-lw-white focus:outline-none focus-visible:ring-2 focus-visible:ring-lw-red"
                  aria-label={`Enlarge ${c.title} sample`}
                >
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={c.width}
                    height={c.height}
                    sizes="(min-width: 1024px) 460px, 46vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-lw-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white sm:text-xs">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden /> View
                  </span>
                </button>
                <figcaption className="mt-2.5 flex items-start gap-2 sm:mt-4 sm:gap-3">
                  <span className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:flex ${dark ? "bg-lw-red/15" : "bg-lw-red/10"}`}>
                    <Award className={`h-5 w-5 ${dark ? "text-lw-red-bright" : "text-lw-red"}`} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-sm font-bold leading-tight sm:text-lg md:text-xl ${dark ? "text-white" : "text-lw-ink"}`}>{c.title}</span>
                    <span className={`mt-0.5 block text-[11px] leading-snug sm:text-sm ${dark ? "text-white/80" : "text-lw-body"}`}>{c.text}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[95vh] w-[95vw] max-w-3xl overflow-y-auto border-lw-line bg-lw-white p-3 text-lw-ink sm:p-5">
          {open && (
            <>
              <DialogTitle className="pr-8 text-lg text-lw-ink">{open.title} (sample)</DialogTitle>
              <DialogDescription className="text-lw-body">{open.text}</DialogDescription>
              <img
                src={open.src}
                alt={open.alt}
                width={open.width}
                height={open.height}
                className="mx-auto h-auto max-h-[78vh] w-auto rounded-lg border border-lw-line bg-lw-white"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
