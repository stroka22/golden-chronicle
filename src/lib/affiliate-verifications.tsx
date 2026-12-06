import type { ComponentProps } from "react";

export type AffiliateVerificationTag = {
  /** Meta `name`, for example `impact-site-verification`. */
  name: string;
  /** Token from the network. Rendered as both `value` and `content`. */
  value: string;
};

// Affiliate site-verification tags, rendered on every page from the root layout.
// Impact.com requires the non-standard `value` attribute. Next's Metadata API
// `other` field only emits `content`, so these are raw <meta> tags. Add the
// next network to this list.
export const affiliateVerificationTags: readonly AffiliateVerificationTag[] = [
  {
    name: "impact-site-verification",
    value: "425770d3-3aa5-4cf6-a83e-2b4e4d50ef5a",
  },
];

// React's <meta> props omit `value`. The intersection keeps that attribute
// in the element TypeScript emits.
type MetaWithValue = ComponentProps<"meta"> & { value: string };

export function AffiliateVerificationTags() {
  return (
    <>
      {affiliateVerificationTags.map((tag) => {
        const props = {
          name: tag.name,
          value: tag.value,
          content: tag.value,
        } satisfies MetaWithValue;
        return <meta key={tag.name} {...props} />;
      })}
    </>
  );
}
