import { RescueChallengeApp } from "@/components/rescue-challenge/rescue-challenge-app";
import { JsonLd, breadcrumbLd, webApplicationLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { GAME_PATH, GAME_TITLE } from "@/lib/rescue-challenge/state";

const description =
  "A mobile-first story game: pick a rescue Golden, play seven first-week days, and see Trust and Comfort grow. Educational only, not veterinary advice.";

export const metadata = pageMetadata({
  title: GAME_TITLE,
  description,
  path: GAME_PATH,
});

export default function RescueChallengePage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-4 sm:max-w-2xl sm:px-8 sm:py-10">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: GAME_TITLE, path: GAME_PATH },
        ])}
      />
      <JsonLd data={webApplicationLd({ title: GAME_TITLE, description, path: GAME_PATH, applicationCategory: "GameApplication" })} />
      <RescueChallengeApp />
    </div>
  );
}
