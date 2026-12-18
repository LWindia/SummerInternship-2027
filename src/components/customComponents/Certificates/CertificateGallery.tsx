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
}: {
  certificates?: CourseCertificate[];
  className?: string;
}) {
  const [open, setOpen] = useState<CourseCertificate | null>(null);

  return (
    <>
      <ul className={`grid grid-cols-2 gap-3 sm:gap-6 ${className}`}>
        {certificates.map((c) => (
          <li key={c.title}>
            <figure className="group h-full rounded-2xl bg-gradient-to-br from-[#ff0000] via-[#7a0b0b] to-[#ff0000]/60 p-[1.5px] shadow-[0_0_40px_-12px_rgba(255,0,0,0.6)]">
              <div className="flex h-full flex-col rounded-[calc(1rem-1.5px)] bg-gradient-to-br from-[#1f0606] via-[#0b0202] to-[#1a0505] p-2 sm:p-4">
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  className="relative block w-full overflow-hidden rounded-xl bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff0000]"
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
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white sm:text-xs">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden /> View
                  </span>
                </button>
                <figcaption className="mt-2.5 flex items-start gap-2 sm:mt-4 sm:gap-3">
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff0000]/15 ring-1 ring-[#ff0000]/30 sm:flex">
                    <Award className="h-5 w-5 text-[#ff0000]" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-tight text-white sm:text-lg md:text-xl">{c.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-gray-300 sm:text-sm">{c.text}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[95vh] w-[95vw] max-w-3xl overflow-y-auto border-white/20 bg-black p-3 text-white sm:p-5 [&>button]:text-white">
          {open && (
            <>
              <DialogTitle className="pr-8 text-lg text-white">{open.title} (sample)</DialogTitle>
              <DialogDescription className="text-gray-300">{open.text}</DialogDescription>
              <img
                src={open.src}
                alt={open.alt}
                width={open.width}
                height={open.height}
                className="mx-auto h-auto max-h-[78vh] w-auto rounded-lg bg-white"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
