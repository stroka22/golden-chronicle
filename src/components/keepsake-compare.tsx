import Link from "next/link";
import { digitalEdition, formatPrice } from "@/lib/digital/products";
import { dollars, hardcoverQuantity, hardcoverSizes, hardcoverTerms } from "@/lib/hardcover/products";

export type KeepsakeLinks = { free: string; digital: string; hardcover: string };

const digitalPrice = formatPrice(digitalEdition.priceCents, digitalEdition.currency);
const sizeList = hardcoverSizes.map((size) => size.short + " " + dollars(size.priceCents)).join(" · ");

type Option = {
  key: "free" | "digital" | "hardcover";
  kicker: string;
  name: string;
  price: string;
  cta: string;
};

const rows: { label: string; free: string; digital: string; hardcover: string }[] = [
  { label: "Price", free: "Free", digital: digitalPrice + ", paid once per Chronicle", hardcover: sizeList },
  {
    label: "Format",
    free: "A PDF memory book you lay out yourself",
    digital: "A finished book you turn page by page, plus PDFs for printing and for phones",
    hardcover: "A printed hardcover book, " + hardcoverSizes.map((size) => size.label).join(" or ") + " square",
  },
  {
    label: "Photos",
    free: "The photographs you choose and arrange from your Chronicle",
    digital: "Up to " + digitalEdition.photoCap + " photographs, chosen for you or picked by you",
    hardcover: "The same pages as your keepsake book",
  },
  { label: "Videos", free: "Not included", digital: "Your Golden's films play inside the book", hardcover: "Not included (a printed book)" },
  {
    label: "How it's shared",
    free: "Download the PDF and send it yourself",
    digital: "Its own private link, with Share and a QR code",
    hardcover: "A book you can hold and give",
  },
  {
    label: "Printing and shipping",
    free: "Print at home or at a print shop, as often as you like",
    digital: "Nothing is shipped; print the PDF if you like",
    hardcover:
      "Up to " +
      hardcoverTerms.includedPages +
      " pages included, " +
      dollars(hardcoverTerms.extraPageCents) +
      " for each extra page. " +
      hardcoverTerms.shipping +
      ". Up to " +
      hardcoverQuantity.max +
      " copies per order",
  },
  {
    label: "Best for",
    free: "Making a memory book at no cost",
    digital: "Sharing a finished book with family and friends",
    hardcover: "A keepsake to hold, display, or give",
  },
];

/**
 * Side-by-side comparison of the three keepsakes: the free PDF memory book, the $4.97 Digital
 * Edition, and the printed hardbound book. A real table on wide screens; on phones, three stacked
 * cards, each headed by the option's name and price, so nothing is squished.
 */
export function KeepsakeCompare({
  links,
  hardcoverOpen,
  heading = "Compare the three keepsakes",
  id = "compare-keepsakes",
}: {
  links: KeepsakeLinks;
  hardcoverOpen: boolean;
  heading?: string;
  id?: string;
}) {
  const options: Option[] = [
    { key: "free", kicker: "Free", name: "Free PDF memory book", price: "Free", cta: "Make the free PDF" },
    { key: "digital", kicker: "Digital Edition", name: "Digital Edition", price: digitalPrice, cta: "See the Digital Edition · " + digitalPrice },
    {
      key: "hardcover",
      kicker: hardcoverOpen ? "Hardbound" : "Hardbound · not open yet",
      name: "Hardbound book",
      price: hardcoverSizes.map((size) => dollars(size.priceCents)).join(" / "),
      cta: hardcoverOpen ? "Design the hardbound book" : "Design your book now",
    },
  ];
  const href = (key: Option["key"]) => links[key];
  const ctaClass = (key: Option["key"]) =>
    "inline-flex min-h-11 items-center justify-center rounded-full px-4 text-center text-sm font-semibold no-underline " +
    (key === "digital"
      ? "bg-[#8c1c3a] text-[#fcf7ee] hover:bg-[#721530]"
      : key === "hardcover"
        ? "border-2 border-[#B8862B] bg-[#FBF3E3] text-[#1F3D2E] hover:bg-[#d9a441]"
        : "border border-[#1F3D2E] text-[#1F3D2E] hover:bg-[#1F3D2E] hover:text-[#fcf7ee]");

  // Column colours: the Digital Edition is pine green, the hardbound book warm gold, the free PDF plain cream.
  const headBg = (key: Option["key"]) => (key === "digital" ? "bg-[#1F3D2E]" : key === "hardcover" ? "bg-[#d9a441]" : "bg-[#fcf7ee]");
  const kickerColor = (key: Option["key"]) =>
    key === "digital" ? "text-[#E3BD6B]" : key === "hardcover" ? "text-[#1F3D2E]" : "text-[var(--gc-accent)]";
  const nameColor = (key: Option["key"]) => (key === "digital" ? "text-[#F8F2E7]" : "text-[var(--gc-brown-deep)]");
  const priceColor = (key: Option["key"]) =>
    key === "digital" ? "text-[#E3BD6B]" : key === "hardcover" ? "text-[#1F3D2E]" : "text-[var(--gc-brown-deep)]";
  const bodyBg = (key: Option["key"]) => (key === "digital" ? "bg-[#E9ECEA]" : key === "hardcover" ? "bg-[#F8EFDD]" : "");

  return (
    <section aria-labelledby={id + "-heading"} className="mt-10 scroll-mt-32">
      <h2 id={id + "-heading"} className="text-3xl">
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-[15px] leading-7 text-[var(--gc-brown-soft)]">
        The free PDF memory book and the {digitalPrice} Digital Edition are different keepsakes. Here is what each one includes.
      </p>

      {/* The mini website is the Chronicle page itself, part of every Chronicle, not one of the three keepsakes. */}
      <div className="mt-5 max-w-3xl rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-[15px] leading-7 text-[var(--gc-brown-deep)] sm:px-5">
        <p className="m-0">
          <span className="font-semibold">Mini website for your pet: included with every Chronicle, free.</span> Your Golden gets
          its own page at goldenchronicle.com/registry/your-address, with the photos, timeline and films you add. You can choose
          the address in your Chronicle&apos;s title page. When your Chronicle is Public, anyone can open the page; otherwise it
          stays private to you, or opens only for people you give your secret link to.
        </p>
      </div>

      {/* Wide screens: a comparison table. */}
      <div className="mt-6 hidden overflow-hidden rounded-3xl border border-[var(--gc-line)] bg-white/80 md:block">
        <table className="w-full border-collapse text-left text-[15px] leading-6">
          <caption className="sr-only">The free PDF memory book, the Digital Edition, and the hardbound book compared</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[16%] border-b border-[var(--gc-line)] bg-[#fcf7ee] p-4 align-bottom text-xs font-semibold tracking-[0.2em] text-[var(--gc-brown-soft)] uppercase">
                <span className="sr-only">Feature</span>
              </th>
              {options.map((option) => (
                <th
                  key={option.key}
                  scope="col"
                  className={"w-[28%] border-b border-l border-[var(--gc-line)] p-4 align-bottom " + headBg(option.key)}
                >
                  <span className={"block text-xs font-semibold tracking-[0.2em] uppercase " + kickerColor(option.key)}>
                    {option.kicker}
                  </span>
                  <span className={"mt-1 block font-serif text-2xl " + nameColor(option.key)}>{option.name}</span>
                  <span className={"mt-1 block font-serif text-xl " + priceColor(option.key)}>{option.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="align-top">
                <th scope="row" className="border-b border-[var(--gc-line)] bg-[#fcf7ee]/60 p-4 font-semibold text-[var(--gc-brown-deep)]">
                  {row.label}
                </th>
                {options.map((option) => (
                  <td
                    key={option.key}
                    className={"border-b border-l border-[var(--gc-line)] p-4 text-[var(--gc-brown-deep)] " + bodyBg(option.key)}
                  >
                    {row[option.key]}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-4" />
              {options.map((option) => (
                <td key={option.key} className={"border-l border-[var(--gc-line)] p-4 " + bodyBg(option.key)}>
                  <Link href={href(option.key)} className={ctaClass(option.key) + " w-full"}>
                    {option.cta}
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Phones: stacked cards, each headed by the option name and price. */}
      <div className="mt-6 grid gap-4 md:hidden">
        {options.map((option) => (
          <article
            key={option.key}
            className={"overflow-hidden rounded-3xl border " + (option.key === "digital" ? "border-[#1F3D2E]" : option.key === "hardcover" ? "border-[#d9a441]" : "border-[var(--gc-line)]")}
          >
            <header className={"p-4 " + headBg(option.key)}>
              <p className={"text-xs font-semibold tracking-[0.2em] uppercase " + kickerColor(option.key)}>{option.kicker}</p>
              <h3 className={"mt-1 font-serif text-2xl " + nameColor(option.key)}>{option.name}</h3>
              <p className={"font-serif text-xl " + priceColor(option.key)}>{option.price}</p>
            </header>
            <dl className={"m-0 grid gap-0 " + (bodyBg(option.key) || "bg-white/80")}>
              {rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-t border-[var(--gc-line)] px-4 py-2.5 text-[15px] leading-6">
                  <dt className="font-semibold text-[var(--gc-brown-deep)]">{row.label}</dt>
                  <dd className="m-0 text-[var(--gc-brown-deep)]">{row[option.key]}</dd>
                </div>
              ))}
            </dl>
            <div className={"border-t border-[var(--gc-line)] p-4 " + (bodyBg(option.key) || "bg-white/80")}>
              <Link href={href(option.key)} className={ctaClass(option.key) + " w-full"}>
                {option.cta}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Links for the comparison when we know which Chronicle it is for. */
export function chronicleKeepsakeLinks(chronicleId: string): KeepsakeLinks {
  const base = "/dashboard/chronicles/" + chronicleId;
  return { free: base + "/book", digital: base + "/digital", hardcover: base + "/book#hardcover-heading" };
}
