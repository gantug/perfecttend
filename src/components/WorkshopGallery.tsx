"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const photos = [
  {
    src: "/images/workshop1.jpeg",
    alt: "Ivan Hopkins speaking to a seated group during a workshop",
  },
  {
    src: "/images/workshop2.jpeg",
    alt: "Poster for Effective Study and Exam Preparation Techniques, presented by Ivan Hopkins",
  },
  {
    src: "/images/workshop3.jpeg",
    alt: "Poster for the Anything Is Possible workshop in Redington Beach, Florida",
  },
  {
    src: "/images/workshop4.jpeg",
    alt: "Ivan Hopkins teaching in a classroom beside a presentation screen",
  },
  {
    src: "/images/workshop5.jpeg",
    alt: "Ivan Hopkins on stage beside a screen titled Techniques for Improving Concentration",
  },
];

export default function WorkshopGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const open = (index: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setActive(index);
  };

  const close = () => setActive(null);

  const step = (delta: number) => {
    setActive((current) => {
      if (current === null) return current;
      return (current + delta + photos.length) % photos.length;
    });
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null ? current : (current + 1) % photos.length
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? current
            : (current - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [isOpen]);

  const current = active === null ? null : photos[active];

  return (
    <section
      id="workshops"
      aria-labelledby={titleId}
      className="relative isolate overflow-hidden w-full px-[5.5%] py-16 md:py-24 bg-[#070B2A]"
    >
      <div className="noise-container pointer-events-none absolute inset-0 z-30" />

      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15 z-0"
      >
        <defs>
          <pattern
            id="workshop-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0H0V32"
              fill="none"
              stroke="white"
              strokeOpacity="0.08"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#workshop-grid)" />
      </svg>

      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(60%_60%_at_50%_10%,_transparent_0%,_transparent_40%,_rgba(0,0,0,0.45)_100%)]" />

      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <h2 id={titleId} className="text-3xl md:text-5xl text-white">
          Workshops
        </h2>
        <p className="mt-3 max-w-xl text-base md:text-lg text-white/75">
          Sessions, talks, and programs. Select a photo to view it larger.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={(event) => open(index, event.currentTarget)}
              className={[
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left shadow-lg",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0FF]",
                index === 0
                  ? "col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full md:min-h-[28rem]"
                  : "aspect-[4/3]",
              ].join(" ")}
            >
              <img
                src={photo.src}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B2A]/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md">
                <ExpandIcon />
              </span>
              <span className="sr-only">{photo.alt}</span>
            </button>
          ))}
        </div>
      </div>

      {mounted && current && active !== null
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050816]/88 p-4 backdrop-blur-md md:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={current.alt}
              onClick={close}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0FF]"
                aria-label="Close"
              >
                <CloseIcon />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  step(-1);
                }}
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0FF] md:left-6"
                aria-label="Previous photo"
              >
                <Chevron direction="left" />
              </button>

              <figure
                className="flex max-h-full max-w-5xl flex-col items-center"
                onClick={(event) => event.stopPropagation()}
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                />
                <figcaption className="mt-4 text-center text-sm text-white/80">
                  {active + 1} / {photos.length}
                  <span className="mt-1 block text-white/60">{current.alt}</span>
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  step(1);
                }}
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0FF] md:right-6"
                aria-label="Next photo"
              >
                <Chevron direction="right" />
              </button>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <path
        d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M14 6l-6 6 6 6" : "M10 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
