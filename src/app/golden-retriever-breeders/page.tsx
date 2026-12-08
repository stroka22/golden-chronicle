import Link from "next/link";
import { Breadcrumbs, FaqList, PageIntro, SourceList } from "@/components/article-parts";
import { absoluteUrl, faqLd, JsonLd, websiteId } from "@/components/json-ld";
import { OrgDirectory, type DirectoryCard } from "@/components/org-directory";
import {
  breederFaqs,
  breedersDescription,
  breedersPath,
  breedersTitle,
  clubCounts,
  clubStatusLabel,
  clubsChecked,
  grcaClubList,
  grcaClubs,
  type ClubListing,
} from "@/content/grca-clubs";
import { rescuesPath } from "@/content/rescues";
import type { Source } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: breedersTitle,
  description: breedersDescription,
  path: breedersPath,
  modifiedTime: clubsChecked,
});

const textLinkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const checkedLabel = formatIsoDate(clubsChecked);

const sources: Source[] = [
  {
    title: "GRCA Code of Ethics",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/about-the-breed/grca-code-of-ethics/",
  },
  {
    title: "Health Screenings for the Parents of a Litter",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/about-the-breed/health-research/health-screenings-for-the-parents-of-a-litter/",
  },
  {
    title: "DNA Health Testing Summary Guidance",
    publisher: "Golden Retriever Club of America, Health & Genetics Committee",
    url: "https://grca.org/wp-content/uploads/2022/08/HG-DNA-Testing-Summary.pdf",
  },
  {
    title: "Progressive Retinal Atrophy update, July 30, 2022",
    publisher: "Golden Retriever Club of America, Health & Genetics Committee",
    url: "https://grca.org/wp-content/uploads/2022/08/PRA-update-30-July-2022-final.pdf",
  },
  {
    title: "Find a Golden",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/find-a-golden/",
  },
  grcaClubList,
  {
    title: "Finding a Golden Retriever Puppy from a Responsible Breeder",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/wp-content/uploads/2016/12/FindingGoldenPuppyFlyerPDF.pdf",
  },
  {
    title: "Puppies at Auctions and Raffles",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/find-a-golden/more-topics-before-you-buy/puppies-at-auctions-and-raffles/",
  },
  {
    title: "Advanced Search",
    publisher: "Orthopedic Foundation for Animals",
    url: "https://ofa.org/advanced-search/",
  },
  {
    title: "Eye Certification (Companion Animal Eye Registry)",
    publisher: "Orthopedic Foundation for Animals",
    url: "https://ofa.org/diseases/eye-disease/",
  },
  {
    title: "English Cream Golden Retrievers",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/find-a-golden/more-topics-before-you-buy/english-cream-golden-retrievers/",
  },
];

const libraryLinks = [
  { href: "/library/pennhip-and-ofa", label: "PennHIP and OFA" },
  { href: "/library/hip-dysplasia", label: "Hip dysplasia" },
  { href: "/library/elbow-dysplasia", label: "Elbow dysplasia" },
  { href: "/library/subvalvular-aortic-stenosis", label: "Subvalvular aortic stenosis" },
  { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
  { href: "/library/field-and-show-golden-retrievers", label: "Field and show Golden Retrievers" },
  { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
  { href: "/library/cost-of-owning-a-golden-retriever", label: "What it costs to live with a Golden" },
  { href: "/knowledge/reading-a-health-clearance", label: "Reading a health clearance" },
  { href: rescuesPath, label: "Golden Retriever rescues" },
];

function clubCard(club: ClubListing): DirectoryCard {
  return {
    id: club.id,
    name: club.name,
    homeState: club.state,
    states: [club.state],
    area: "GRCA member club.",
    place: club.place,
    website: club.website,
    referralUrl: club.referralUrl,
    referralLabel: club.referralLabel,
    statusLabel: clubStatusLabel(club),
    note: club.note,
  };
}

function clubJsonLd() {
  const counts = clubCounts();
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: breedersTitle,
    description: breedersDescription,
    url: absoluteUrl(breedersPath),
    dateModified: clubsChecked,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      name: "GRCA member clubs",
      numberOfItems: counts.total,
      itemListElement: grcaClubs.map((club, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: club.name,
        ...(club.referralUrl || club.website ? { url: club.referralUrl ?? club.website } : {}),
        description: [club.place, clubStatusLabel(club), club.note].filter(Boolean).join(". "),
      })),
    },
  };
}

export default function GoldenRetrieverBreedersPage() {
  const counts = clubCounts();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={clubJsonLd()} />
      <JsonLd data={faqLd([...breederFaqs])} />
      <Breadcrumbs
        currentPath={breedersPath}
        items={[{ label: "Home", href: "/" }, { label: "Finding a breeder" }]}
      />
      <div className="mt-6">
        <PageIntro kicker="Breeders" title={breedersTitle}>
          <p>
            A responsible Golden breeder is easier to recognize by the records than by the website. The Golden Retriever
            Club of America publishes a Code of Ethics, a list of health screenings for the parents of a litter, and the
            local member clubs that run breeder referral. This page follows those documents. It does not list individual
            breeders, and a club listing is not an endorsement.
          </p>
          <p>
            The club sites below were opened on <time dateTime={clubsChecked}>{checkedLabel}</time>. {counts.total} clubs
            are named on GRCA’s public club list. {counts.verified} websites identified the club. {counts.unreachable} sites
            did not load and are marked “Listed by GRCA, site unreachable.” {counts.noWebsite} club is on the list with no
            website published. {counts.withReferral} clubs linked a public breeder, puppy, or referral page. Where they did
            not, the link is the club’s own site.
          </p>
        </PageIntro>
      </div>

      <div className="mt-12 max-w-2xl space-y-10 text-lg leading-8 text-[var(--gc-brown-deep)]">
        <section aria-labelledby="ethics-heading">
          <h2 id="ethics-heading" className="text-3xl text-[var(--gc-brown-deep)]">
            What the GRCA Code of Ethics asks
          </h2>
          <p className="mt-4">
            GRCA describes the code as a guideline for members, not a punishment. Members agree to it when they join and
            again when they renew. The breeding section starts with the breed’s job. Goldens were developed as gun dogs, and
            the code asks breeders to choose dogs with the temperament, structure, soundness, and willingness to work that
            the breed standard describes.
          </p>
          <p className="mt-4">
            Dogs used for breeding should be stable, friendly, trainable, and willing to work. They should be typical of
            the breed in conformation, in good health, and physically and mentally mature, which GRCA says is generally not
            until two years of age. Breeders are expected to be honest with buyers, to say when a screening was not done,
            and to disclose major health or temperament problems. They should not sell at auction or to brokers or
            commercial dealers. They should be willing to take a dog back, or help find it another home, at any point in
            the dog’s life. GRCA also encourages written contracts, including limited registration or a non-breeding
            agreement when that is the right agreement.
          </p>
          <p className="mt-4">
            GRCA’s own flyer on finding a puppy adds the practical version. A careful breeder wants to meet you, asks about
            your home, shows health clearances on both parents, shows a pedigree, tells you about health problems in that
            pedigree, uses a contract, and stays available after the puppy goes home. Someone who always has puppies ready,
            in several breeds, is not describing that pattern. GRCA’s page on{" "}
            <a
              href="https://grca.org/find-a-golden/more-topics-before-you-buy/puppies-at-auctions-and-raffles/"
              rel="noopener"
              className={textLinkClass}
            >
              puppies at auctions and raffles
            </a>{" "}
            is the club’s warning about that market.
          </p>
        </section>

        <section aria-labelledby="clearances-heading">
          <h2 id="clearances-heading" className="text-3xl text-[var(--gc-brown-deep)]">
            Health clearances for both parents
          </h2>
          <p className="mt-4">
            GRCA’s code asks that screening reports be public in an approved database. For dogs living in the United States,
            the code accepts these reports:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[var(--gc-gold)]">
            <li>Hips: an OFA or PennHIP report at 24 months of age or older. PennHIP results are not posted automatically, so GRCA says they should be recorded in an approved public database.</li>
            <li>Elbows: an OFA report at 24 months of age or older.</li>
            <li>Heart: a report from a diplomate of the American College of Veterinary Internal Medicine in cardiology, at 12 months or older, recorded in a public database.</li>
            <li>Eyes: a report from a diplomate of the American College of Veterinary Ophthalmology, done within 12 months before a breeding, and recorded publicly. Dogs who have produced puppies should keep having yearly eye exams for life.</li>
          </ul>
          <p className="mt-4">
            GRCA’s screening page for puppy buyers uses the same four exams and says final hip and elbow certification is
            for dogs 24 months or older. A younger parent can have only a preliminary orthopedic result. The eye section of
            that page still names certification by CERF or by OFA, valid for 12 months. OFA’s current eye program is the
            Companion Animal Eye Registry, CAER. CAER exams are done by board-certified veterinary ophthalmologists, and OFA
            says the certification is valid for 12 months from the exam.
          </p>
          <p className="mt-4">
            “Vet checked” is not one of these reports. A clearance is a named exam, on a named dog, that you can look up.
            The library articles on{" "}
            <Link href="/library/pennhip-and-ofa" className={textLinkClass}>
              PennHIP and OFA
            </Link>
            ,{" "}
            <Link href="/library/hip-dysplasia" className={textLinkClass}>
              hip dysplasia
            </Link>
            ,{" "}
            <Link href="/library/elbow-dysplasia" className={textLinkClass}>
              elbow dysplasia
            </Link>
            , and{" "}
            <Link href="/library/subvalvular-aortic-stenosis" className={textLinkClass}>
              subvalvular aortic stenosis
            </Link>{" "}
            explain what the results mean.{" "}
            <Link href="/knowledge/reading-a-health-clearance" className={textLinkClass}>
              Reading a health clearance
            </Link>{" "}
            is the walk-through of a report.
          </p>
        </section>

        <section aria-labelledby="dna-heading">
          <h2 id="dna-heading" className="text-3xl text-[var(--gc-brown-deep)]">
            DNA tests, including PRA, ichthyosis, and NCL
          </h2>
          <p className="mt-4">
            GRCA’s code says DNA tests exist for several Golden Retriever diseases, including prcd-PRA, GR-PRA1, and
            ichthyosis, and that more will be added. The decision to test, the code says, depends on how serious the
            disease is, how reliable the test is, how common it is in the breed, and whether affected or carrier dogs are
            in the pedigree. The point of a DNA test is to avoid producing affected puppies without throwing away genetic
            diversity.
          </p>
          <p className="mt-4">
            The Health & Genetics Committee’s 2022 summary is more specific. It discusses Golden Retriever ichthyosis (ICH-1
            and ICH-2), prcd-PRA, GR-PRA1, and GR-PRA2. It says Golden Retriever neuronal ceroid lipofuscinosis, NCL, is
            progressive and fatal, that the carrier state is common in some bloodlines, and that testing all Golden
            breeding dogs for the Golden Retriever form of NCL is recommended. A test written for NCL or ichthyosis in
            another breed will not find the Golden mutation. The exception the committee names is prcd-PRA, which is the
            same mutation in many breeds.
          </p>
          <p className="mt-4">
            The same summary says DNA tests do not replace the phenotypic tests for hips, elbows, heart disease, and eye
            disease. Two carriers of the same fatal recessive should not be bred to each other. A carrier bred to a dog
            tested clear should not produce affected puppies for that gene, though it can produce more carriers. The
            committee’s PRA update says carriers of prcd-PRA, GR-PRA1, or GR-PRA2 should be bred only to dogs tested clear
            for that form, and that there is at least one more form of PRA in Goldens whose gene is not yet known.
          </p>
          <p className="mt-4">
            If a lab report uses a short code you do not recognize, ask which Golden Retriever disease it is and compare it
            with GRCA’s DNA summary. Do not treat an unfamiliar abbreviation as a passing grade.
          </p>
        </section>

        <section aria-labelledby="ofa-heading">
          <h2 id="ofa-heading" className="text-3xl text-[var(--gc-brown-deep)]">
            How to look a dog up
          </h2>
          <p className="mt-4">
            GRCA’s screening page says the database breeders use most often is the Orthopedic Foundation for Animals, and
            that you search with the dog’s full registered name, spelled exactly, or the registration number. A breeder who
            will not spell the parents’ registered names has not given you a way to check. OFA’s public search is at{" "}
            <a href="https://ofa.org/advanced-search/" rel="noopener" className={textLinkClass}>
              ofa.org/advanced-search
            </a>
            .
          </p>
          <p className="mt-4">
            Look at both the sire and the dam. Read the age on the hip and elbow report. Twenty-four months is the age for
            a final orthopedic clearance. Read the date on the eye exam. It should be within a year of the breeding. Read
            who did the heart exam. GRCA asks for a cardiologist, not a general listen with a stethoscope offered as the
            same thing. If the hips were evaluated by PennHIP, ask where that report is published. It will not appear in
            OFA unless someone sent it.
          </p>
        </section>

        <section aria-labelledby="flags-heading">
          <h2 id="flags-heading" className="text-3xl text-[var(--gc-brown-deep)]">
            Red flags, questions, and the contract
          </h2>
          <p className="mt-4">
            The poor signs are consistent. The puppy can be shipped this week. Several breeds are for sale. You may not
            meet the mother. Payment goes by wire to someone you have not met. The health story changes when you ask a
            second time. The parents are “in the process” of being tested until the deposit clears. The price changes
            because of the shade of the coat. GRCA publishes its own page on English Cream Golden Retrievers, and the
            library article on{" "}
            <Link href="/library/english-cream-golden-retrievers" className={textLinkClass}>
              English Cream
            </Link>{" "}
            is why a color is not a health clearance. Field lines and show lines are a real difference in the work the dog
            was bred to do. That difference is not an excuse to skip the same clearances. The{" "}
            <Link href="/library/field-and-show-golden-retrievers" className={textLinkClass}>
              field and show
            </Link>{" "}
            article is the longer version.
          </p>
          <p className="mt-4">Questions worth asking, drawn from GRCA’s code and its puppy flyer:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[var(--gc-gold)]">
            <li>May I see both parents’ registered names and the hip, elbow, eye, and heart reports?</li>
            <li>How old were the sire and the dam when they were bred?</li>
            <li>Which DNA tests were run, at what laboratory, and what were the results for PRA, ichthyosis, and NCL?</li>
            <li>Where is the mother, and may I meet her with the puppies?</li>
            <li>What happens if I cannot keep the dog?</li>
            <li>Are you a member of GRCA and of a local club, and do you title or train your dogs?</li>
            <li>May I speak with someone who owns a dog from a previous litter?</li>
          </ul>
          <p className="mt-4">
            Read the contract before you pay. GRCA expects breeders to use a clear written contract. Look for what the
            health warranty actually covers and for how long, whether registration is full or limited, and the return
            policy. A contract that forbids your own veterinarian is a problem. So is pressure to decide today because
            another buyer is “on the way.”
          </p>
          <p className="mt-4">
            This guide does not print a purchase price. GRCA’s code and the health-screening page do not publish a national
            range, and a single dollar figure goes stale. A very low price with no paperwork is not a bargain, and a very
            high price is not proof the clearances exist. The{" "}
            <Link href="/library/cost-of-owning-a-golden-retriever" className={textLinkClass}>
              cost article
            </Link>{" "}
            explains why this site leaves the number blank and how to price the years after the puppy, which are the
            expensive ones. The{" "}
            <Link href="/library/choosing-a-breeder-or-rescue" className={textLinkClass}>
              choosing article
            </Link>{" "}
            is the companion to this page.
          </p>
        </section>
      </div>

      <section aria-labelledby="library-links-heading" className="mt-12 max-w-2xl">
        <h2 id="library-links-heading" className="text-2xl text-[var(--gc-brown-deep)]">
          On this site
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {libraryLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={textLinkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="clubs-heading" className="mt-16">
        <h2 id="clubs-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          GRCA member clubs, by state
        </h2>
        <div className="mt-4 max-w-2xl space-y-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
          <p>
            GRCA tells puppy buyers to contact a local club’s puppy referral, not a classified ad. The clubs below are the
            ones named on GRCA’s local-club page. A benefits page on grca.org says the club has 61 local member clubs. The
            public list and map named {counts.total}. This page does not invent the difference.
          </p>
          <p>
            Open the club’s referral page when there is one. Some clubs publish education instead of a list of litters.
            The Dallas-Fort Worth club says on its own site that it does not refer to litters or breeders. None of these
            links is Golden Chronicle recommending a kennel. Cities are the ones GRCA prints, or the ones the club site
            states. ZIP codes from the GRCA page are left off, because several of them do not match the city.
          </p>
        </div>
        <OrgDirectory
          cards={grcaClubs.map(clubCard)}
          checked={clubsChecked}
          checkedLabel={checkedLabel}
          visitLabel="Visit club site"
          emptyLabel="GRCA’s public club list does not name a member club in this state. A buyer there can contact a neighboring club. The absence is not a list of breeders, and it is not advice to buy from a website that will ship a puppy."
        />
      </section>

      <FaqList faqs={[...breederFaqs]} />
      <SourceList sources={sources} />
    </div>
  );
}
