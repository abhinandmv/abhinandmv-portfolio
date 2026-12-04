"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRef, useState } from "react";

export type Photo = { src: string; alt: string };

const VISIBLE = 3; // cards drawn: the top one plus two peeking behind
const FLING = 80; // px of drag that sends the top card away
const BEHIND = ["rotate(-6deg) translateX(-12px) scale(0.96)", "rotate(6deg) translateX(12px) scale(0.96)"];

interface Props {
  photos: Photo[];
}

// A stack of photos: drag (or tap) the top one away and the next comes forward, looping forever.
export default function PhotoStack({ photos }: Props) {
  const [top, setTop] = useState(0); // keeps counting up; photo = photos[k % n]
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const n = photos.length;
  const swipeable = n > 1;

  const fling = (dir: number) => {
    setDragging(false);
    setDx(dir * 600);
    setTimeout(() => {
      setTop((t) => t + 1);
      setDx(0);
    }, 300);
  };

  const cards = Array.from({ length: Math.min(n, VISIBLE) }, (_, i) => top + i);

  return (
    <div className="relative isolate aspect-[4/5] w-full select-none">
      {cards
        .map((k, i) => {
          const photo = photos[k % n];
          const isTop = i === 0;
          const transform = isTop
            ? `translateX(${dx}px) rotate(${dx / 18}deg)`
            : BEHIND[i - 1];

          const img = (
            <Image
              src={photo.src}
              alt={photo.alt}
              width={340}
              height={425}
              priority={k === 0}
              draggable={false}
              className="size-full object-cover"
            />
          );

          return (
            <div
              key={k}
              style={{ transform, zIndex: VISIBLE - i }}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-3xl border bg-muted shadow-xl",
                !(isTop && dragging) &&
                  "transition-transform duration-300 ease-out motion-reduce:transition-none",
              )}
            >
              {isTop && swipeable ? (
                <button
                  type="button"
                  aria-label={`${photo.alt}. Show next photo (${(k % n) + 1} of ${n})`}
                  className="block size-full cursor-grab touch-pan-y active:cursor-grabbing"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    startX.current = e.clientX;
                    setDragging(true);
                  }}
                  onPointerMove={(e) => dragging && setDx(e.clientX - startX.current)}
                  onPointerUp={() => {
                    if (!dragging) return;
                    if (Math.abs(dx) > FLING) fling(Math.sign(dx));
                    else if (Math.abs(dx) < 5) fling(-1); // a tap shuffles too
                    else {
                      setDragging(false);
                      setDx(0);
                    }
                  }}
                  onPointerCancel={() => {
                    setDragging(false);
                    setDx(0);
                  }}
                  // keyboard (Enter/Space) only: pointer taps are handled above
                  onClick={(e) => e.detail === 0 && fling(-1)}
                >
                  {img}
                </button>
              ) : (
                img
              )}
            </div>
          );
        })
        .reverse()}
    </div>
  );
}
