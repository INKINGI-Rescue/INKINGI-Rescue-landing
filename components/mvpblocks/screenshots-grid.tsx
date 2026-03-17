"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const screenshots = [
  {
    src: "/images/screenshots/mobile/IMG_0996.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_0997.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_0998.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_0999.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_1001.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_1002.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_1003.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_1005.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_1006.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/mobile/IMG_1007.PNG",
    alt: "Mobile screenshot",
  },
  {
    src: "/images/screenshots/dashboard/Screenshot 2025-11-16 102510.png",
    alt: "Dashboard screenshot",
  },
  {
    src: "/images/screenshots/dashboard/Screenshot 2025-11-16 102622.png",
    alt: "Dashboard screenshot",
  },
  {
    src: "/images/screenshots/dashboard/Screenshot 2025-11-16 102656.png",
    alt: "Dashboard screenshot",
  },
  {
    src: "/images/screenshots/dashboard/Screenshot 2025-11-16 102758.png",
    alt: "Dashboard screenshot",
  },
  {
    src: "/images/screenshots/dashboard/Screenshot 2025-11-16 102820.png",
    alt: "Dashboard screenshot",
  },
];

export default function ScreenshotsGridSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const active = useMemo(
    () => (activeIndex === null ? null : (screenshots[activeIndex] ?? null)),
    [activeIndex],
  );

  const close = () => setActiveIndex(null);

  const goPrev = () => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + screenshots.length) % screenshots.length;
    });
  };

  const goNext = () => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % screenshots.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <section id="preview" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
          Product Preview
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">
          A look at the interfaces we're building for citizens, responders, and
          healthcare teams.
        </p>
      </div>

      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {screenshots.map((s, index) => {
          const isMobile = s.src.includes("/mobile/");

          return (
            <div key={s.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="border-border/60 bg-card/30 hover:border-border/80 focus-visible:ring-ring/50 w-full overflow-hidden rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2"
                aria-label={`Open preview: ${s.alt}`}
              >
                {isMobile ? (
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={900}
                    height={1800}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full cursor-zoom-in object-contain"
                  />
                ) : (
                  <div className="relative h-48 w-full sm:h-56">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="cursor-zoom-in object-cover"
                    />
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onMouseDown={close}
        >
          <div
            className="bg-background relative w-full max-w-6xl overflow-hidden rounded-2xl border shadow-xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={close}
                className="bg-background/80 hover:bg-background text-foreground inline-flex h-10 w-10 items-center justify-center rounded-full border"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex h-[80vh] min-h-[420px] w-full items-center justify-center">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />

              <button
                type="button"
                onClick={goPrev}
                className="bg-background/80 hover:bg-background text-foreground absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                className="bg-background/80 hover:bg-background text-foreground absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border"
                aria-label="Next screenshot"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
