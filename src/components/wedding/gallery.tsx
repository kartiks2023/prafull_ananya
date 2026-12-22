import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PHOTOS, type Photo } from "@/components/wedding/photos";
import { clsx } from "clsx";

export function PhotoFrame({
  photo,
  onOpen,
  className,
  priority = false,
}: {
  photo: Photo;
  onOpen: () => void;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={clsx("rounded-3xl bg-card p-3 shadow-soft", className)}>
      <button
        type="button"
        onClick={onOpen}
        className="photo-frame block w-full overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
        aria-label={`View photograph: ${photo.alt}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? "eager" : "lazy"}
          className="aspect-square w-full object-cover"
        />
      </button>
    </figure>
  );
}

export function Lightbox({
  index,
  onClose,
  onIndex,
}: {
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (index == null) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % PHOTOS.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + PHOTOS.length) % PHOTOS.length);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onClose, onIndex]);

  if (index == null) return null;
  const photo = PHOTOS[index];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-shade p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Photograph"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full max-w-full flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="lightbox-photo rounded-xl bg-card"
        />
        <p className="mt-3 text-sm text-paper">
          {index + 1} / {PHOTOS.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute -top-1 right-0 inline-flex size-11 items-center justify-center rounded-full bg-card text-ink shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:-right-2 sm:-top-2"
          aria-label="Close photograph"
        >
          <X className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => onIndex((index - 1 + PHOTOS.length) % PHOTOS.length)}
          className="absolute top-1/2 left-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-ink shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:-left-4"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => onIndex((index + 1) % PHOTOS.length)}
          className="absolute top-1/2 right-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-ink shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:-right-4"
          aria-label="Next photograph"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
