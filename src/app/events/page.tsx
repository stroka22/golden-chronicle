import { ComingSoon } from "@/components/coming-soon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Events",
  description:
    "Coming soon: Golden Retriever events in one place, from the GRCA National and Regional Specialties to local club events, each linking to its organizer.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <ComingSoon
      kicker="Coming soon"
      title="Events"
      lede="We are preparing a calendar of Golden Retriever events: the Golden Retriever Club of America’s National Specialty and Regional Specialties, and local club events, each linking to its organizer for dates, details, and entries. We will list an event only when we can point you to the organizer’s own page."
      secondaryLink={{ href: "/knowledge", label: "Browse the Library" }}
    />
  );
}
