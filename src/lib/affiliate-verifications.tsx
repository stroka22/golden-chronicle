import type { ComponentProps } from "react";

type MetaProps = ComponentProps<"meta"> & { value?: string };

/** Impact-style tag. `content` defaults to `value` when omitted. */
type VerificationWithValue = {
  name: string;
  value: string;
  content?: string;
};

/** Networks that verify with the standard `content` attribute only. */
type VerificationWithContent = {
  name: string;
  content: string;
};

export type AffiliateVerificationTag = VerificationWithValue | VerificationWithContent;

// Affiliate site-verification tags, rendered on every page from the root layout.
// Impact.com requires the non-standard `value` attribute. Next's Metadata API
// `other` field only emits `content`, so these are raw <meta> tags. Add the
// next network to this list.
export const affiliateVerificationTags: readonly AffiliateVerificationTag[] = [
  {
    name: "impact-site-verification",
    value: "425770d3-3aa5-4cf6-a83e-2b4e4d50ef5a",
  },
  {
    name: "impact-site-verification",
    value: "a170e6cf-1d11-45e6-bd7b-20bdf7de80c1",
  },
  {
    name: "fo-verify",
    content: "fe90ab73-01eb-40ee-a453-4a6d4779251f",
  },
];

function verificationMetaProps(tag: AffiliateVerificationTag): MetaProps {
  if ("value" in tag) {
    return {
      name: tag.name,
      value: tag.value,
      content: tag.content ?? tag.value,
    };
  }
  return { name: tag.name, content: tag.content };
}

export function AffiliateVerificationTags() {
  return (
    <>
      {affiliateVerificationTags.map((tag) => (
        <meta
          key={`${tag.name}-${"value" in tag ? tag.value : tag.content}`}
          {...verificationMetaProps(tag)}
        />
      ))}
    </>
  );
}
