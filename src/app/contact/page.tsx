import { PageIntro } from "@/components/article-parts";
import { pageMetadata } from "@/lib/metadata";
import { ContactForm, placeholderAddress } from "./contact-form";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Reach Golden Chronicle through a labeled email placeholder. No phone number or street address is published.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageIntro kicker="About Golden Chronicle" title="Contact">
        <p>
          The address below is a mailto placeholder. It is not a confirmed, monitored inbox yet. Please do not send
          medical records, identification, or anything you would not want sitting in an unattended mailbox.
        </p>
      </PageIntro>
      <p className="mt-8 text-lg leading-8">
        Email placeholder:{" "}
        <a className="font-semibold text-[var(--gc-accent)] underline underline-offset-4" href={`mailto:${placeholderAddress}`}>
          {placeholderAddress}
        </a>
      </p>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">
        The form opens that same address in your email app. Golden Chronicle does not store the form on this website, and
        it does not publish a phone number or a street address.
      </p>
      <ContactForm />
    </article>
  );
}
