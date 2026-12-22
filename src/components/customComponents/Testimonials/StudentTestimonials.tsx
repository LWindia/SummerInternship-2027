"use client";

// Homepage student testimonials: video stories (play inline on tap) and written
// testimonials. Content: ./studentStoriesData.ts (real students only).

/* eslint-disable @next/next/no-img-element -- YouTube thumbnails are plain remote images */

import React, { useMemo, useState } from "react";
import { Play, Quote } from "lucide-react";
import { youtubeId } from "../Projects/CourseVideoTestimonials";
import WhatsAppCTA from "../Whatsapp/WhatsAppCTA";
import { STUDENT_TESTIMONIALS, TESTIMONIALS_EYEBROW, type StudentTestimonial } from "./studentStoriesData";

const FIRST_VIDEOS = 8; // more behind "Show more stories"

type VideoItem = StudentTestimonial & { id: string };

// tone "image": white text over a video thumbnail; "light": ink text on a light card.
function Meta({ t, tone = "light" }: { t: StudentTestimonial; tone?: "image" | "light" }) {
  const sub = [t.program, t.college].filter(Boolean).join(" · ");
  const onImage = tone === "image";
  return (
    <>
      <span className={`block font-bold leading-tight ${onImage ? "text-white" : "text-lw-ink"}`}>{t.name}</span>
      {sub && <span className={`mt-0.5 block text-xs leading-snug ${onImage ? "text-white/80" : "text-lw-subtle"}`}>{sub}</span>}
      {t.cohort && (
        <span className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${onImage ? "bg-lw-red text-white" : "bg-lw-red/10 text-lw-red"}`}>
          {t.cohort}
        </span>
      )}
    </>
  );
}

function VideoCard({ v, playing, onPlay }: { v: VideoItem; playing: boolean; onPlay: () => void }) {
  return (
    <figure className="flex w-[70vw] max-w-[260px] shrink-0 snap-start flex-col sm:w-auto sm:max-w-none">
      <div className="relative aspect-[9/14] overflow-hidden rounded-xl border border-lw-line bg-lw-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`}
            title={`${v.name} – student testimonial video`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            className="group absolute inset-0 h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lw-red"
            aria-label={`Play ${v.name}'s testimonial video`}
          >
            <img
              src={v.photo || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            <span className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-lw-ink/90" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lw-red shadow-lg transition-transform group-hover:scale-110">
              <Play className="ml-0.5 h-6 w-6 fill-white text-white" aria-hidden />
            </span>
            <span className="absolute bottom-3 left-3 right-3 text-left text-sm">
              <Meta t={v} tone="image" />
            </span>
          </button>
        )}
      </div>
      {playing && (
        <figcaption className="mt-2 text-sm">
          <Meta t={v} />
        </figcaption>
      )}
    </figure>
  );
}

export default function StudentTestimonials() {
  const videos = useMemo<VideoItem[]>(
    () =>
      STUDENT_TESTIMONIALS.flatMap((t) => {
        const id = t.videoUrl ? youtubeId(t.videoUrl) : null;
        return id ? [{ ...t, id }] : [];
      }),
    []
  );
  const quotes = STUDENT_TESTIMONIALS.filter((t) => t.quote?.trim());
  const [playing, setPlaying] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  if (videos.length === 0 && quotes.length === 0) return null;
  const shown = showAll ? videos : videos.slice(0, FIRST_VIDEOS);

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="scroll-mt-20 bg-lw-mist px-4 py-14 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-lw-red sm:text-sm">{TESTIMONIALS_EYEBROW}</p>
          <h2 id="testimonials-heading" className="mt-3 text-3xl font-bold leading-tight text-lw-ink md:text-4xl">
            Hear it from our <span className="text-lw-red">Summer Learners</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-lw-body md:text-lg">
            Real students, in their own words, on what they learnt and built during their summer internship.
          </p>
        </div>

        {videos.length > 0 && (
          <>
            {/* phones: swipe; larger screens: grid */}
            <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {shown.map((v) => (
                <VideoCard key={v.id} v={v} playing={playing === v.id} onPlay={() => setPlaying(v.id)} />
              ))}
            </div>
            {videos.length > FIRST_VIDEOS && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((s) => !s)}
                  className="rounded-lg border border-lw-ink/20 bg-lw-white px-5 py-2.5 text-sm font-semibold text-lw-ink transition-colors hover:border-lw-ink"
                  aria-expanded={showAll}
                >
                  {showAll ? "Show fewer stories" : `Show ${videos.length - FIRST_VIDEOS} more stories`}
                </button>
              </div>
            )}
          </>
        )}

        {quotes.length > 0 && (
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((t) => (
              <li key={t.name + t.quote} className="flex h-full flex-col rounded-xl border border-lw-line bg-lw-white p-5">
                <Quote className="h-6 w-6 text-lw-red" aria-hidden />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-lw-body md:text-base">{t.quote}</blockquote>
                <div className="mt-5 flex items-center gap-3">
                  {t.photo && (
                    <img src={t.photo} alt={t.name} loading="lazy" className="h-11 w-11 shrink-0 rounded-full object-cover" />
                  )}
                  <span className="text-sm">
                    <Meta t={t} />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <p className="text-sm text-lw-body md:text-base">Want to know which program suits you?</p>
          <WhatsAppCTA placement="testimonials_section" variant="link" label="Talk to a counsellor on WhatsApp" />
        </div>
      </div>
    </section>
  );
}
