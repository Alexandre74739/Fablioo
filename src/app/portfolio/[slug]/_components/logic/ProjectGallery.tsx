"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "@/_components/animations/Reveal";
import FloatingBlob from "@/_components/animations/FloatingBlob";
import NavButton from "@/_components/ui/NavButton";
import Lightbox from "@/_components/ui/modals/Lightbox";

type Media =
  | { type: "video"; src: string }
  | { type: "image"; src: string; imageIndex: number };

interface ProjectGalleryProps {
  images: string[];
  alt: string;
  video?: string | null;
}

export default function ProjectGallery({
  images,
  alt,
  video,
}: ProjectGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setOpenIndex(null), []);
  const media: Media[] = [
    ...(video ? [{ type: "video" as const, src: video }] : []),
    ...images.map((src, imageIndex) => ({
      type: "image" as const,
      src,
      imageIndex,
    })),
  ];
  const looping = media.length > 1;
  const slides = looping
    ? [media[media.length - 1], ...media, media[0]]
    : media;

  useEffect(() => {
    if (!looping) return;
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>("[data-gallery-slide]");
    const amount = slide ? slide.offsetWidth + 20 : track.clientWidth;
    track.scrollLeft = amount;
  }, [looping]);

  useEffect(() => {
    if (!looping) return;
    const track = trackRef.current;
    if (!track) return;

    let settleTimeout: ReturnType<typeof setTimeout>;
    function handleScroll() {
      clearTimeout(settleTimeout);
      settleTimeout = setTimeout(() => {
        if (!track) return;
        const slide = track.querySelector<HTMLElement>("[data-gallery-slide]");
        const amount = slide ? slide.offsetWidth + 20 : track.clientWidth;
        const index = Math.round(track.scrollLeft / amount);
        const trackLeft = track.getBoundingClientRect().left;
        track.querySelectorAll("video").forEach((videoEl) => {
          if (Math.abs(videoEl.getBoundingClientRect().left - trackLeft) > 10)
            videoEl.pause();
        });

        if (index === 0) {
          track.scrollLeft = media.length * amount;
        } else if (index === slides.length - 1) {
          track.scrollLeft = amount;
        }
      }, 120);
    }

    track.addEventListener("scroll", handleScroll);
    return () => {
      track.removeEventListener("scroll", handleScroll);
      clearTimeout(settleTimeout);
    };
  }, [looping, media.length, slides.length]);

  function goToPrevious() {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>("[data-gallery-slide]");
    const amount = slide ? slide.offsetWidth + 20 : track.clientWidth;
    track.scrollBy({ left: -amount, behavior: "smooth" });
  }

  function goToNext() {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>("[data-gallery-slide]");
    const amount = slide ? slide.offsetWidth + 20 : track.clientWidth;
    track.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section className="relative overflow-hidden mb-16 md:mb-8">
      <FloatingBlob
        src="/shapes/blob-4.svg"
        className="hidden sm:block -left-24 top-0 h-52 w-52 md:h-72 md:w-72"
        duration={8}
        delay={0.4}
        yRange={14}
        rotateRange={5}
      />
      <FloatingBlob
        src="/shapes/blob-3.svg"
        className="-right-20 bottom-0 h-56 w-56 md:h-80 md:w-80"
        duration={9}
        delay={0.8}
        yRange={-16}
        rotateRange={-6}
      />

      <div className="container relative z-10 mx-auto flex max-w-6xl flex-col gap-14 px-4">
        {media.length > 0 && (
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-4xl font-bold text-encre md:text-5xl">
                  {video
                    ? "Le projet en action"
                    : "Images du projet"}
                </h2>
                <p className="mt-4 max-w-2xl text-lg text-encre/80 md:text-xl">
                  Le résultat final du projet, présenté sous différents angles :
                  interfaces, pages clés et détails qui font la différence au
                  quotidien.
                </p>
              </div>

              {media.length > 1 && (
                <div className="hidden shrink-0 gap-2 md:flex">
                  <NavButton
                    direction="previous"
                    onClick={goToPrevious}
                    label="Voir le média précédent"
                  />
                  <NavButton
                    direction="next"
                    onClick={goToNext}
                    label="Voir le média suivant"
                  />
                </div>
              )}
            </div>

            <div
              ref={trackRef}
              className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            >
              {slides.map((item, i) =>
                item.type === "video" ? (
                  <div
                    key={`${item.src}-${i}`}
                    data-gallery-slide
                    className="aspect-video w-full shrink-0 snap-center overflow-hidden rounded-2xl bg-encre shadow-lg"
                  >
                    <video
                      src={item.src}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full"
                    >
                      Votre navigateur ne peut pas lire cette vidéo.
                    </video>
                  </div>
                ) : (
                  <button
                    type="button"
                    key={`${item.src}-${i}`}
                    data-gallery-slide
                    onClick={() => setOpenIndex(item.imageIndex)}
                    aria-label="Agrandir l'image"
                    className="relative aspect-video w-full shrink-0 cursor-zoom-in snap-center overflow-hidden rounded-2xl bg-[color-mix(in_srgb,var(--color-sand)_40%,var(--color-paper))] shadow-lg"
                  >
                    <Image
                      src={item.src}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 1152px, 100vw"
                      quality={90}
                      className="object-contain"
                    />
                  </button>
                ),
              )}
            </div>

            {media.length > 1 && (
              <div className="mt-6 flex justify-center gap-2 md:hidden">
                <NavButton
                  direction="previous"
                  onClick={goToPrevious}
                  label="Voir le média précédent"
                />
                <NavButton
                  direction="next"
                  onClick={goToNext}
                  label="Voir le média suivant"
                />
              </div>
            )}
          </Reveal>
        )}
      </div>

      <Lightbox
        images={images}
        index={openIndex}
        onClose={closeLightbox}
        onIndexChange={setOpenIndex}
        alt={alt}
      />
    </section>
  );
}
