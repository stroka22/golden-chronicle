"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A photograph in a grid or card: the small thumbnail when there is one, otherwise the full photograph.
 * If the thumbnail fails to load, it quietly switches to the full photograph. Tiles are lazy loaded, so
 * a long library only downloads what is on or near the screen.
 */
export function PhotoThumb({
  photo,
  alt,
  className,
  sizes,
  fill = false,
  width,
  height,
}: {
  photo: { url: string; thumbUrl?: string | null };
  alt: string;
  className?: string;
  sizes?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const src = photo.thumbUrl && !thumbFailed ? photo.thumbUrl : photo.url;
  const onError = photo.thumbUrl && !thumbFailed ? () => setThumbFailed(true) : undefined;
  if (fill) {
    return <Image src={src} alt={alt} fill unoptimized sizes={sizes} loading="lazy" decoding="async" onError={onError} className={className} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 640}
      height={height ?? 480}
      unoptimized
      sizes={sizes}
      loading="lazy"
      decoding="async"
      onError={onError}
      className={className}
    />
  );
}
