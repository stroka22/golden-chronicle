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

const updated = "2026-12-21";

const sections: Section[] = [
  {
    heading: "Who this policy covers",
    paragraphs: [
      "This policy describes Golden Chronicle, the website at www.goldenchronicle.com. It is a general explanation for readers and for people who create a Chronicle. It is not a complete legal notice for every future feature, and it will be updated if the way the site handles information changes.",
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
    heading: "The Golden Owner’s Weekly Note",
    paragraphs: [
      "If you sign up for The Golden Owner’s Weekly Note, we collect your email address, your Golden’s name if you choose to share it, and the page you signed up from. We use this only to email you the free Golden Care Checklist and a short weekly note from Golden Chronicle. Sign-up details are stored in our database, hosted by Supabase, and the emails are delivered through Resend, our email delivery provider.",
      "We do not sell or share your email address for advertising. Every email includes an unsubscribe link that removes you from the list in one click, and you can also ask us to remove your details through the contact page.",
    ],
  },
  {
    heading: "Cookies and advertising",
    paragraphs: [
      "The site uses cookies that are needed to keep a signed-in session working. It does not run third-party advertising cookies. The pet insurance guide links to insurers’ own quote pages. Those buttons are not affiliate tracking links today. If you follow one, that insurer receives the visit. Golden Chronicle counts the click as a measurement event: the insurer’s site name and the page you left from. It does not receive a quote, a premium, or information about your dog.",
      "Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network; as an Amazon Associate we earn from qualifying purchases. No Amazon product links are published today. Some pages link to eBay searches. If you follow one, eBay receives the visit and can tell that you came from Golden Chronicle. Golden Chronicle counts that click as a measurement event: eBay’s site name, the page you left from, and the text of the link. It does not receive a price, a seller, or what you bought.",
    ],
  },
  {
    heading: "Page measurement",
    paragraphs: [
      "Golden Chronicle uses Vercel Web Analytics and Vercel Speed Insights to see which pages are read and how quickly they load. Those tools are for site measurement. They are not used to build an advertising profile, and this information is not sold.",
      "Google Analytics is not part of the site unless a measurement ID has been configured for that deployment. No measurement ID is written into the public source code. If Google Analytics is switched on, it can store a cookie in your browser so repeat visits can be counted. A cookie notice belongs in front of that switch for visitors in places that require consent. This page will be updated when that happens. Until then, do not assume a cookie banner is on the site.",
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
