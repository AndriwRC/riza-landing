/**
 * Reusable carousel component that cycles through an array of images
 * with auto-scroll and fade transitions.
 */
import { useEffect, useState } from "react";

export interface CarouselImage {
  src: string;
  alt?: string;
}

interface CarouselProps {
  images: CarouselImage[];
  intervalMs?: number;
  className?: string;
  imageClassName?: string;
}

export function Carousel({
  images,
  intervalMs = 5000,
  className = "",
  imageClassName = "",
}: CarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  if (images.length === 0) return null;

  const baseClasses = "relative h-[360px] w-full overflow-hidden md:h-[500px]";
  const combinedClassName = `${baseClasses} ${className}`.trim().replace(/\s+/g, " ");
  const defaultImgClasses = "h-[360px] w-full object-cover md:h-[500px]";
  const imgClasses = imageClassName
    ? imageClassName.trim().replace(/\s+/g, " ")
    : defaultImgClasses;

  return (
    <div
      role="region"
      aria-label="Image carousel"
      className={combinedClassName}
    >
      {images.map((img, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-live={i === index ? "polite" : undefined}
          aria-hidden={i !== index}
        >
          <img
            src={img.src}
            alt={img.alt ?? ""}
            className={imgClasses}
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}
    </div>
  );
}
