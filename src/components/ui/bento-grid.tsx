// Lightweight replacement for the `react-bento` package (same props and layout).
// The package shipped a 3 MB bundle (its own Tailwind stylesheet + tailwind-merge)
// to every homepage visitor; this is the same CSS grid in a few lines.
import React from "react";
import { cn } from "@/lib/utils";

export interface BentoGridItem {
  id: number | string;
  width: number; // columns to span
  height: number; // rows to span
  element: React.ReactNode;
}

export function BentoGrid({
  items,
  gridCols,
  rowHeight = 100,
  classNames,
}: {
  items: BentoGridItem[];
  gridCols: number;
  rowHeight?: number;
  classNames?: { container?: string; elementContainer?: string };
}) {
  return (
    <div
      className={cn("grid gap-6 p-4", classNames?.container)}
      style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`, gridAutoRows: `${rowHeight}px` }}
    >
      {items.map((item, i) => (
        <div
          key={`${item.id}-${i}`}
          className={cn("bento-card bg-white p-4 rounded-2xl overflow-hidden", classNames?.elementContainer)}
          style={{ gridColumn: `span ${item.width}`, gridRow: `span ${item.height}` }}
        >
          {item.element}
        </div>
      ))}
    </div>
  );
}
