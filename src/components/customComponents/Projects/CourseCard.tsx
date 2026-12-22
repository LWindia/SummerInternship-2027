"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import BrochureFormDialog from './BrochureFormDialog';
import type { Course } from './coursesData';

type CourseCardProps = Omit<Course, 'id'>;

const BADGES = {
  new: { text: 'New', className: 'bg-lw-ink text-white ring-white/30' },
  updated: { text: '2027 Updated', className: 'bg-lw-red text-white ring-white/30' },
} as const;

export default function CourseCard({
  title,
  description,
  image,
  applyLink,
  brochurePdfUrl,
  slug,
  badge,
}: CourseCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const isExternal = /^https?:\/\//.test(applyLink);

  const titleEl = (
    <h3 className="text-lg font-bold leading-snug text-lw-ink mb-2">{title}</h3>
  );

  return (
    <>
      <article className="relative bg-lw-white rounded-xl border border-lw-line hover:border-lw-red/60 hover:shadow-[0_12px_30px_-16px_rgb(var(--lw-ink)/0.35)] transition-[border-color,box-shadow] duration-300 overflow-hidden flex flex-col h-full">
        {badge && (
          <span
            className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide shadow-md ring-1 ${BADGES[badge].className}`}
          >
            <Sparkles className="h-3 w-3" aria-hidden />
            {BADGES[badge].text}
          </span>
        )}
        <div className="relative w-full aspect-video bg-lw-ink">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 300px, (min-width: 768px) 45vw, 92vw"
              className="w-full h-full object-contain p-2"
            />
          ) : (
            // No artwork yet: branded title tile in the site colours
            <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgb(var(--lw-red)/0.35),transparent_70%)] p-4 text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">Summer Internship 2027</span>
              <span className="mt-1 text-2xl font-bold leading-tight text-white">{title}</span>
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col flex-grow">
          {slug ? <Link href={`/${slug}`} className="hover:text-lw-red [&_h3]:transition-colors [&:hover_h3]:text-lw-red">{titleEl}</Link> : titleEl}
          <p className="text-sm text-lw-body mb-3">{description}</p>
          {slug && (
            <Link
              href={`/${slug}`}
              className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-lw-ink hover:text-lw-red"
              aria-label={`View ${title} program details`}
            >
              View curriculum & projects <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}

          <div className="mt-auto grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setIsDialogOpen(true)}
              aria-label={`Download ${title} brochure`}
              className="flex items-center justify-center gap-1 rounded-md border border-lw-ink/20 px-2 py-2.5 text-xs font-semibold text-lw-ink hover:border-lw-ink hover:bg-lw-mist"
            >
              <Download className="w-3.5 h-3.5" aria-hidden />
              Download Brochure
            </button>
            <a
              href={applyLink}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={`Apply now for ${title}`}
              className="flex items-center justify-center rounded-md bg-lw-red px-2 py-2.5 text-xs font-bold text-white hover:bg-lw-red-hover"
            >
              Apply Now
            </a>
          </div>
        </div>
      </article>

      <BrochureFormDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        courseName={title}
        brochurePdfUrl={brochurePdfUrl}
      />
    </>
  );
}
