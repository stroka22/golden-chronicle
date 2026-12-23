import Image from "next/image";

const sizes = {
  bar: "size-10 shrink-0",
  header: "size-12 shrink-0 sm:size-14",
  hero: "size-40 sm:size-44",
} as const;

export function BrandSeal({
  size = "header",
  priority = false,
}: {
  size?: keyof typeof sizes;
  priority?: boolean;
}) {
  return (
    <Image
      src="/golden-chronicle-seal.png"
      alt=""
      width={768}
      height={768}
      priority={priority}
      className={`${sizes[size]} object-contain drop-shadow-[0_10px_24px_rgba(59,42,26,0.12)]`}
    />
  );
}
