import Link from "next/link";
import { ToolPage, panelClass } from "@/components/tools/tool-page";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Practical, free tools for life with a Golden: keep a weight record, explore feeding estimates, plan a budget, read the pet insurance research, and think through the everyday details.";
export const metadata = toolMetadata("Tools for a Golden life", description, "/tools");

const cards = [
  { href: "/tools/growth-tracker", title: "Growth & weight tracker", detail: "Your dated weights, a simple chart, and an export to take to your vet.", icon: "chart", category: "Keep a record" },
  { href: "/tools/feeding-calculator", title: "Feeding calculator", detail: "AAHA calorie ranges, with food-label and equal-meal arithmetic.", icon: "bowl", category: "Understand the numbers" },
  { href: "/label-check", title: "Golden Label Check", detail: "Scan or paste a dog food or treat label. See red flags, sensitivity matches, and AAFCO wording.", icon: "bowl", category: "Read the bag" },
  { href: "/tools/golden-age-calculator", title: "Golden age calculator", detail: "Explore a published aging equation, and why it is not Golden-specific.", icon: "clock", category: "A little perspective" },
  { href: "/tools/first-year-cost-planner", title: "First-year cost planner", detail: "Build a budget from your own quotes. No suggested prices.", icon: "list", category: "Plan ahead" },
  { href: "/tools/pet-insurance", title: "Pet insurance guide", detail: "Published research and official plan terms for Golden Retrievers. Not a quote.", icon: "page", category: "Read the research" },
  { href: "/tools/is-a-golden-right-for-me", title: "Is a Golden right for me?", detail: "Ten planning questions, transparent scoring, and a reason for every result.", icon: "check", category: "Find your fit" },
  { href: "/tools/golden-name-finder", title: "Golden name finder", detail: "Browse a curated name collection and keep a shortlist in this browser.", icon: "tag", category: "Make it personal" },
  { href: "/leo", title: "Leo’s Corner", detail: "Watch all of Leo’s Shorts.", icon: "play", category: "Watch" },
  { href: "/tools/leo-photos", title: "Leo’s photos", detail: "Visit the photo collection.", icon: "frame", category: "Look around" },
  { href: "/games", title: "Golden games", detail: "Visit the games room.", icon: "game", category: "Take a break" },
];

function ToolIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    chart: <><path d="M5 4v23h23M9 21l6-8 5 3 6-10" /><circle cx="15" cy="13" r="1.5" /></>,
    bowl: <><path d="M4 14h24c-1 9-5 13-12 13S5 23 4 14ZM12 5c-3 3 3 3 0 6M20 5c-3 3 3 3 0 6" /></>,
    clock: <><circle cx="16" cy="16" r="12" /><path d="M16 8v9l6 3" /></>,
    list: <><rect x="7" y="4" width="20" height="25" rx="3" /><path d="M12 11h10M12 17h10M12 23h6M4 9h4M4 16h4M4 23h4" /></>,
    page: <><path d="M8 4h11l7 7v17H8Z" /><path d="M19 4v7h7M12 18h8M12 23h8" /></>,
    check: <><path d="m8 16 6 6L26 8" /><path d="M27 18v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h14" /></>,
    tag: <><path d="M4 5h12l13 13-11 11L4 15Z" /><circle cx="10" cy="11" r="2" /></>,
    play: <><rect x="3" y="6" width="26" height="21" rx="4" /><path d="m13 11 9 6-9 5Z" /></>,
    frame: <><rect x="3" y="4" width="26" height="24" rx="3" /><circle cx="11" cy="11" r="3" /><path d="m4 25 8-8 5 5 5-9 7 11" /></>,
    game: <><path d="M10 10h12c5 0 9 16 5 17-3 1-5-5-8-5h-6c-3 0-5 6-8 5-4-1 0-17 5-17Z" /><path d="M9 14v7M6 17.5h6M21 15h.1M25 19h.1M16 10V5" /></>,
  };
  return <svg viewBox="0 0 32 32" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function ToolsPage() {
  return <ToolPage title="Tools for a Golden life" description={description} path="/tools">
    <section aria-label="Choose a tool" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => <Link key={card.href} href={card.href} className={`${panelClass} flex flex-col text-inherit no-underline hover:border-[#9a6b22]`}>
        <span className="text-[#9a6b22]"><ToolIcon name={card.icon} /></span>
        <p className="mt-4 text-xs font-semibold tracking-wider text-[var(--gc-brown-soft)] uppercase">{card.category}</p>
        <h2 className="mt-2 text-2xl text-[#143047]">{card.title}</h2>
        <p className="mt-3 flex-1 text-sm leading-7 text-[var(--gc-brown-soft)]">{card.detail}</p>
        <span className="mt-5 text-sm font-semibold text-[#143047]">Explore <span aria-hidden="true">→</span></span>
      </Link>)}
    </section>
    <section id="how-we-build" className={panelClass}>
      <h2 className="text-3xl">How we build these</h2>
      <div className="mt-4 grid gap-5 text-sm leading-7 sm:grid-cols-3">
        <div><h3 className="text-xl">Sources, not guesses</h3><p className="mt-2">Health calculations link to their published methods. Reference ranges are labeled, and limits sit beside the results.</p></div>
        <div><h3 className="text-xl">No accounts required</h3><p className="mt-2">Every tool here runs in your browser. The planning quiz is a conversation starter, not a judgment or a scientific assessment.</p></div>
        <div><h3 className="text-xl">Your own notebook</h3><p className="mt-2">Your data stays in this browser. The tracker, budget, and name favorites offer local saving and a clear way to delete what you save.</p></div>
      </div>
    </section>
  </ToolPage>;
}
