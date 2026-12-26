import { EntryBody, PageIntro, SiteLinks } from "@/components/article-parts";
import { HubBreadcrumbJsonLd } from "@/components/json-ld";
import type { Section, SiteLink } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms for using Golden Chronicle: educational content only, affiliate links, Chronicle accounts and what you add to them, and digital and printed keepsakes.",
  path: "/terms",
});

const updated = "2026-12-25";

const sections: Section[] = [
  {
    heading: "Accepting these terms",
    paragraphs: [
      "These terms apply to Golden Chronicle, the website at www.goldenchronicle.com. By using the site, creating a Chronicle, or buying a keepsake, you agree to them. If you do not agree, please do not use the site.",
      "They are written in plain English, the same way as our privacy policy. They are a general explanation for readers and for people who keep a Chronicle, and they will be updated if the site changes.",
    ],
  },
  {
    heading: "Who operates Golden Chronicle",
    paragraphs: [
      "Golden Chronicle is an editorial site for people who live with Golden Retrievers: guides, tools, a registry of life stories, and Leo’s Corner. It is not a social feed, and it does not run comments, reactions, or follower counts.",
      "Golden Chronicle is not affiliated with the Golden Retriever Club of America, the American Kennel Club, the Orthopedic Foundation for Animals, or Morris Animal Foundation. Citing those organizations does not mean they endorse this site.",
    ],
    links: [{ href: "/about", label: "About Golden Chronicle" }],
  },
  {
    heading: "Educational content only",
    paragraphs: [
      "Nothing on Golden Chronicle is veterinary, medical, or legal advice. That includes the Library guides, the Puppy Guide, the life-stage guides, the free tools, The Golden Care Guide videos, and Golden Label Check.",
      "We do not give doses, recommend medicines, or explain how to diagnose a condition at home. The Golden Care Guide is an AI-generated character, not a veterinarian. Golden Label Check reads label facts and checks public FDA recall reports. It does not diagnose a condition, and a recall result is only as current as the public report it reads.",
      "Your veterinarian knows your dog and their history. If you are worried about your Golden, call your vet. In an emergency, contact a veterinarian right away.",
    ],
    links: [
      { href: "/editorial-standards", label: "Editorial standards" },
      { href: "/label-check", label: "Golden Label Check" },
    ],
  },
  {
    heading: "Affiliate links and other websites",
    paragraphs: [
      "Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network. As an Amazon Associate we earn from qualifying purchases. Amazon links carry our Associates tag, goldenchronic-20. Custom gifts on Make gifts are made, shipped, and sold by Zazzle, and Golden Chronicle may earn a commission on those purchases. Other partner offers may be added later, and any paid link is labelled where it appears.",
      "When you follow one of these links, you leave Golden Chronicle and buy from that merchant under its own terms, prices, shipping, and return policy. We do not sell those products ourselves, and we are not responsible for the merchant’s product, order, or service. A commission never decides which products we choose or what an article says.",
      "The pet insurance guide links to insurers’ own quote pages. Those buttons are not affiliate links today.",
    ],
    links: [{ href: "/affiliate-disclosure", label: "Affiliate disclosure" }],
  },
  {
    heading: "Chronicle accounts",
    paragraphs: [
      "A Chronicle is the life story of one Golden Retriever. Creating an account and building a Chronicle are free. You are responsible for keeping your sign-in details safe and for what is added to your account.",
      "You choose who sees a Chronicle: keep it private, share it with anyone you send a secret link to, or list it in the public registry. Health and care notes stay private to you and are never published or shared. Do not put passwords, payment card numbers, or someone else’s private information into a Chronicle.",
      "Golden Chronicle is written for adults who care for dogs. It is not directed at children.",
    ],
    links: [{ href: "/privacy", label: "Privacy policy" }],
  },
  {
    heading: "What you add to a Chronicle",
    paragraphs: [
      "You keep ownership of the photos, films, stories, and records you add to your Chronicle. By adding them, you give Golden Chronicle permission to store, process, and display them only as needed to run the Chronicle and the keepsakes you make from it, and only according to the privacy setting you choose. If you make a Chronicle public, that includes showing it in the public registry. This permission ends when you remove the material or delete the Chronicle, except for copies that are already in a keepsake you ordered or shared.",
      "Only add material you have the right to use. Please do not add anything unlawful, hateful, sexually explicit, or harmful, anything that shows or identifies another person without their permission, or anything that infringes someone else’s copyright or privacy.",
      "We may remove material, hide a public Chronicle, or suspend or close an account that breaks these terms or puts other people or the site at risk.",
    ],
  },
  {
    heading: "Digital editions and printed keepsakes",
    paragraphs: [
      "A Chronicle, the keepsake PDF, the milestone poster, and phone wallpapers are free. The Golden Chronicle Digital Edition is an optional paid keepsake, currently $4.97, and it can also be given as a gift. Payment is handled by Stripe on its checkout page. Golden Chronicle does not store your card details.",
      "The printed hardbound book is listed on the Chronicles page, but ordering is not open yet. When it opens, the price, page count, and shipping terms shown at the time of ordering will apply.",
      "Golden Chronicle does not publish a separate refund policy. If something goes wrong with a purchase, such as a payment that did not unlock your edition, contact us and we will look into it.",
    ],
    links: [
      { href: "/chronicles", label: "Golden Chronicles and keepsakes" },
      { href: "/make-gifts", label: "Make gifts" },
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "The Golden Chronicle name, seal, articles, guides, illustrations, and site design belong to Golden Chronicle, except for material you or others contribute and material credited to its source. You may read, print, and share links to our pages for personal, non-commercial use. Please do not copy or republish our articles, or use the Golden Chronicle name or seal, without permission.",
      "Product names, logos, and photographs that belong to other companies or organizations remain theirs.",
    ],
  },
  {
    heading: "No warranty",
    paragraphs: [
      "Golden Chronicle is provided as it is and as it is available. We work to keep the information accurate, sourced, and up to date, but we do not promise that every page, tool, or recall result is complete, current, or free of errors, or that the site will always be available. Decisions you make about your dog, a purchase, or anything else are your own.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the fullest extent the law allows, Golden Chronicle is not liable for any loss or damage that comes from using the site, relying on its content, using a Chronicle or keepsake, or buying from a merchant linked from the site. Nothing in these terms limits any right you have that the law does not allow to be limited.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "If these terms change, we will update this page and the date at the top. Continuing to use the site after a change means you accept the updated terms.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about these terms can be sent through the contact page. The email address there is a clearly labeled placeholder until a monitored inbox is connected.",
    ],
    links: [{ href: "/contact", label: "Contact Golden Chronicle" }],
  },
];

const links: SiteLink[] = [
  {
    href: "/privacy",
    label: "Privacy policy",
    description: "What the site stores when you read it or keep a Chronicle.",
  },
  {
    href: "/affiliate-disclosure",
    label: "Affiliate disclosure",
    description: "How commissions work, including Amazon, eBay Partner Network, and partner links.",
  },
  {
    href: "/editorial-standards",
    label: "Editorial standards",
    description: "How our articles are written, sourced, and reviewed, and why they are not veterinary advice.",
  },
];

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <HubBreadcrumbJsonLd name="Terms of Service" path="/terms" />
      <PageIntro kicker="About Golden Chronicle" title="Terms of Service">
        <p>The plain terms for reading Golden Chronicle, keeping a Chronicle, and buying a keepsake.</p>
        <p className="text-sm">
          Last updated <time dateTime={updated}>{formatIsoDate(updated)}</time>
        </p>
      </PageIntro>
      <EntryBody sections={sections} />
      <SiteLinks links={links} />
    </article>
  );
}
