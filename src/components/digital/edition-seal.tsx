import { palette } from "@/lib/digital/palette";

/** The Golden Chronicle seal in type: GOLDEN CHRONICLE / EVERY CHAPTER · EVERY GOLDEN. Below 60px only the name is shown. */
export function EditionSeal({ size = 96, onDark = false, className = "" }: { size?: number; onDark?: boolean; className?: string }) {
  const ring = onDark ? palette.goldSoft : palette.gold;
  return (
    <div
      aria-hidden="true"
      className={"flex shrink-0 items-center justify-center rounded-full " + className}
      style={{ width: size, height: size, border: Math.max(1.5, size * 0.03) + "px solid " + ring }}
    >
      <div
        className="flex flex-col items-center justify-center rounded-full text-center"
        style={{ width: size * 0.86, height: size * 0.86, border: Math.max(1, size * 0.01) + "px solid " + ring }}
      >
        <span className="font-serif leading-none" style={{ fontSize: size * 0.11, letterSpacing: size * 0.012, color: onDark ? palette.cream : palette.pine }}>
          GOLDEN
        </span>
        <span className="mt-[0.15em] font-serif leading-none" style={{ fontSize: size * 0.11, letterSpacing: size * 0.012, color: onDark ? palette.cream : palette.pine }}>
          CHRONICLE
        </span>
        {size < 60 ? null : (
          <>
        <span className="block" style={{ width: size * 0.3, height: Math.max(1, size * 0.01), backgroundColor: ring, margin: size * 0.045 + "px 0" }} />
        <span className="font-semibold leading-tight" style={{ fontSize: Math.max(6, size * 0.055), letterSpacing: size * 0.006, color: onDark ? palette.goldSoft : palette.cranberry }}>
          EVERY CHAPTER ·
          <br />
          EVERY GOLDEN
        </span>
          </>
        )}
      </div>
    </div>
  );
}
