import { EntryBody, PageIntro } from "@/components/article-parts";
import type { Section } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What Golden Chronicle collects when you read the site or create a Chronicle, and how to reach us about your information.",
  path: "/privacy",
});

const updated = "2026-12-06";

const sections: Section[] = [
  {
    heading: "Who this policy covers",
    paragraphs: [
      "This policy describes Golden Chronicle, the website at goldenchronicle.com. It is a general explanation for readers and for people who create a Chronicle. It is not a complete legal notice for every future feature, and it will be updated if the way the site handles information changes.",
    ],
  },
  {
    heading: "What you can do here without an account",
    paragraphs: [
      "You can read the library, the puppy guide, Leo’s Corner, and the public registry pages without creating an account. Those visits do not ask you for a name or an email address. The host that serves the site may keep ordinary technical logs, such as a browser type and an IP address, the way most websites do. Golden Chronicle does not sell that information, and this site does not run a social feed, comments, or reaction counts.",
    ],
  },
  {
    heading: "Chronicle accounts",
    paragraphs: [
      "If you create a Chronicle, you provide an email address and the story, photographs, and other material you choose to store. Sign-in is handled with Supabase Authentication, and the Chronicle data is stored in Supabase. Session cookies are used so you can stay signed in. You choose whether a Chronicle is private, shared by a secret link, or listed in the public registry.",
      "Do not put passwords, payment card numbers, or someone else’s private information into a Chronicle. Health notes you add are yours to store. They are not a veterinary record and they are not reviewed by a veterinarian.",
    ],
  },
  {
    heading: "Cookies and advertising",
    paragraphs: [
      "The site uses cookies that are needed to keep a signed-in session working. It does not currently run third-party advertising cookies. There are no affiliate product links on the site today. If affiliate links are added later, a merchant such as Amazon may learn that you arrived from Golden Chronicle when you follow that link. The affiliate disclosure explains that relationship.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Golden Chronicle is written for adults who care for dogs. It is not directed at children, and we do not knowingly collect personal information from children.",
    ],
  },
  {
    heading: "How to ask about your information",
    paragraphs: [
      "To ask about an account or a Chronicle you created, use the contact page. The email address there is a clearly labeled placeholder until a monitored inbox is connected. Please do not send medical records or identification documents to that address.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageIntro kicker="About Golden Chronicle" title="Privacy Policy">
        <p>A plain account of what this site stores when you read it or keep a Chronicle.</p>
        <p className="text-sm">
          Last updated <time dateTime={updated}>{formatIsoDate(updated)}</time>
        </p>
      </PageIntro>
      <EntryBody sections={sections} />
    </article>
  );
}
