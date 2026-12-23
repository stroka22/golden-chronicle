import Link from "next/link";
import { digitalEdition, formatPrice } from "@/lib/digital/products";
import { dollars, hardcoverSizes } from "@/lib/hardcover/products";

const price = formatPrice(digitalEdition.priceCents, digitalEdition.currency);
const hardcoverPrices = hardcoverSizes.map((size) => size.short + " " + dollars(size.priceCents)).join(" · ");

const tile =
  "flex min-h-[4.5rem] flex-col justify-center rounded-2xl border px-3 py-2.5 no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]";

/** Keepsakes for one Chronicle on Your Chronicles: Digital Edition, hardbound book, and gifting. */
export function ChronicleKeepsakes({
  chronicleId,
  name,
  editionOwned,
  hardcoverOpen,
}: {
  chronicleId: string;
  name: string;
  editionOwned: boolean;
  hardcoverOpen: boolean;
}) {
  return (
    <div className="mt-4 w-full border-t border-[var(--gc-line)] pt-3">
      <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[var(--gc-brown-soft)] uppercase">Keepsakes</p>
      <div className="mt-2 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
        <Link
          href={"/dashboard/chronicles/" + chronicleId + "/digital"}
          aria-label={(editionOwned ? "Open your Digital Edition of " : "Get the Digital Edition of ") + name + (editionOwned ? "" : ", " + price)}
          className={tile + " border-[#1F3D2E] bg-[#1F3D2E] text-[#F8F2E7] hover:bg-[#18322A]"}
        >
          <span className="text-sm font-semibold">{editionOwned ? "Open your Digital Edition" : "Digital Edition"}</span>
          <span className="text-xs text-[#E3BD6B]">{editionOwned ? "Yours for this Chronicle" : price + " · photos and films"}</span>
        </Link>
        <Link
          href={"/dashboard/chronicles/" + chronicleId + "/book"}
          aria-label={"Hardbound book of " + name}
          className={tile + " border-[var(--gc-line)] bg-white text-[var(--gc-brown-deep)] hover:border-[#C4922A]"}
        >
          <span className="text-sm font-semibold">Hardbound book</span>
          <span className="text-xs text-[var(--gc-brown-soft)]">
            {hardcoverPrices}
            {hardcoverOpen ? "" : " · not open yet"}
          </span>
        </Link>
        <Link
          href="/gift"
          aria-label={"Give the Digital Edition of " + name + " as a gift"}
          className={tile + " border-[var(--gc-line)] bg-white text-[var(--gc-brown-deep)] hover:border-[#C4922A]"}
        >
          <span className="text-sm font-semibold">Give as a gift</span>
          <span className="text-xs text-[var(--gc-brown-soft)]">Digital Edition gift code · {price}</span>
        </Link>
      </div>
    </div>
  );
}
