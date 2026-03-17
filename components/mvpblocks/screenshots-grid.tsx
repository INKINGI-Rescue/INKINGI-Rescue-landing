import Image from "next/image";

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
        {screenshots.map((s) => {
          const isMobile = s.src.includes("/mobile/");

          return (
            <div key={s.src} className="mb-4 break-inside-avoid">
              <div className="border-border/60 bg-card/30 overflow-hidden rounded-2xl border">
                {isMobile ? (
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={900}
                    height={1800}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full object-contain"
                  />
                ) : (
                  <div className="relative h-48 w-full sm:h-56">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
