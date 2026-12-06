import { NameFinder } from "@/components/tools/name-finder";
import { ToolPage, Sources, panelClass } from "@/components/tools/tool-page";
import { goldenNames } from "@/data/golden-names";
import { akcHistory } from "@/data/tool-sources";
import { toolMetadata } from "@/lib/tools/metadata";

const description = `Explore ${goldenNames.length} curated names, from golden colors and food to books, music, nature, mythology, and Scottish places. Filter the list, try a random pick, and save a browser-only shortlist.`;
export const metadata = toolMetadata("Golden name finder", description, "/tools/golden-name-finder");

export default function GoldenNameFinderPage() {
  return <ToolPage title="Golden name finder" description={description} path="/tools/golden-name-finder">
    <NameFinder />
    <section className={panelClass}>
      <h2 className="text-3xl">Try saying it out loud</h2>
      <p className="mt-4 leading-7">As a practical naming tip, try a short, two-syllable name that feels easy for you to call. Say it in an ordinary voice and imagine using it on a walk. This is a general tip, not a claim about a study or a requirement: the name you enjoy using may be longer, shorter, or entirely your own.</p>
      <p className="mt-3 leading-7">Make a shortlist, give each name a little time, and agree on a pronunciation with the people who will use it. Categories are creative associations, not claims about linguistic origins or popularity. There are no popularity ranks here.</p>
      <h3 className="mt-6 text-2xl">A small nod to Golden history</h3>
      <p className="mt-3 leading-7">The place / Scottish collection nods to Guisachan and Lord Tweedmouth in the breed’s Scottish history. AKC’s history article records Cowslip, Crocus, and Primrose in the 1868 litter. Those three names are included as a specific historical reference; the rest of the collection is editorial inspiration.</p>
    </section>
    <Sources sources={[akcHistory]} />
  </ToolPage>;
}
