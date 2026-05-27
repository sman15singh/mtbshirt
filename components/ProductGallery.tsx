"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const previous = () => setActive((current) => (current === 0 ? images.length - 1 : current - 1));
  const next = () => setActive((current) => (current === images.length - 1 ? 0 : current + 1));

  return (
    <div className="rounded-lg border border-line bg-white p-3 shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-mist">
        <Image src={images[active]} alt={`${name} view ${active + 1}`} fill className="object-contain p-6" priority />
        <button
          type="button"
          onClick={previous}
          className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow"
          aria-label="Previous image"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow"
          aria-label="Next image"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(index)}
            className={`aspect-square overflow-hidden rounded-md border bg-mist ${
              active === index ? "border-fern ring-4 ring-fern/15" : "border-line"
            }`}
            aria-label={`Show image ${index + 1}`}
          >
            <Image src={image} alt={`${name} thumbnail ${index + 1}`} width={180} height={180} className="h-full w-full object-contain p-2" />
          </button>
        ))}
      </div>
    </div>
  );
}
