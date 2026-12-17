"use client";

// Course hero artwork: the course's transparent PNG floating in the hero, with an
// entrance reveal, a slow float, mouse-driven 3D tilt and contour shadows.
// Config per course lives in courseHeroImages.ts. Styles: CourseHeroVisual.module.css.
//
// The tilt follows the mouse anywhere over the hero section. It is eased in a
// requestAnimationFrame loop and written straight to the element's style, so mouse
// moves never re-render React. It is off on touch screens and for reduced motion.

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./CourseHeroVisual.module.css";
import type { CourseHeroImage } from "./courseHeroImages";

const MAX_TILT_DEG = 7;
const MAX_SHIFT_PX = 14;
const EASE = 0.075; // share of the remaining distance covered each frame

type Props = CourseHeroImage & { courseSlug: string };

export default function CourseHeroVisual({
  src,
  width,
  height,
  alt,
  accent,
  courseSlug,
  scale = 1,
  offsetX = 0,
  offsetY = 0,
  floatDuration = 6,
  parallaxIntensity = 1,
  shadowIntensity = 1,
  featherEdges = false,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Never leave the art hidden if the load event is missed.
  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const tilt = tiltRef.current;
    if (!root || !tilt) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const area: HTMLElement = root.closest("section") ?? root;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let frame = 0;

    const render = () => {
      cur.x += (target.x - cur.x) * EASE;
      cur.y += (target.y - cur.y) * EASE;
      const k = parallaxIntensity;
      const ry = cur.x * MAX_TILT_DEG * k;
      const rx = -cur.y * MAX_TILT_DEG * 0.8 * k;
      const tx = cur.x * MAX_SHIFT_PX * k;
      const ty = cur.y * MAX_SHIFT_PX * 0.6 * k;
      tilt.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
      // shadow slides the other way, as if lit from above the pointer
      if (groundRef.current) groundRef.current.style.translate = `${(-cur.x * 18 * k).toFixed(2)}px 0`;
      const settled = Math.abs(target.x - cur.x) < 0.001 && Math.abs(target.y - cur.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(render);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // distance from the art's centre, in art half-sizes, clamped to -1..1
      target.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width * 0.75)));
      target.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height * 0.9)));
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [parallaxIntensity]);

  const vars = {
    "--accent": accent,
    "--si": shadowIntensity,
    "--float-duration": `${floatDuration}s`,
  } as React.CSSProperties;

  return (
    <div ref={rootRef} className={styles.root} style={vars} data-course={courseSlug}>
      <div className={`${styles.enter} ${loaded ? styles.entered : ""}`}>
        <div ref={tiltRef} className={styles.tilt}>
          <div ref={groundRef} className={styles.ground} aria-hidden />
          <div className={styles.float}>
            <div className={styles.hover}>
              <div
                className={styles.fit}
                style={{ transform: `translate(${offsetX}%, ${offsetY}%) scale(${scale})` }}
              >
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  priority
                  quality={90}
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 48vw, 96vw"
                  draggable={false}
                  onLoad={() => setLoaded(true)}
                  className={`${styles.img} ${featherEdges ? styles.feather : ""}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
