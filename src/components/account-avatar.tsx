"use client";

import { useState } from "react";

function initial(name: string) {
  const letter = name.replace(/^[^A-Za-z0-9]+/, "").charAt(0).toUpperCase();
  return letter || "•";
}

export function AccountAvatar({ name, src, href }: { name: string; src: string | null; href: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const label = `${name} profile picture`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className="inline-flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--gc-line)] bg-[var(--gc-gold)] no-underline"
    >
      {showImage ? (
        // Platform avatars are hotlinked. next/image would require every CDN in remotePatterns.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src ?? undefined}
          alt={label}
          width={48}
          height={48}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="size-12 object-cover"
        />
      ) : (
        <span aria-hidden="true" className="font-serif text-xl text-[var(--gc-accent)]">
          {initial(name)}
        </span>
      )}
    </a>
  );
}
