import type { ChroniclePrivacy, ChronicleStatus, DateKind } from "@/lib/config";
import { registryConfig } from "@/lib/config";
import { inputClass, labelClass } from "@/components/ui";

export type ChronicleFieldValues = {
  name: string;
  slug: string;
  status: ChronicleStatus;
  dateKind: DateKind;
  birthDate: string;
  passingDate: string;
  location: string;
  dedication: string;
  privacy: ChroniclePrivacy;
};

export function ChronicleFields({
  values,
  includeSlug,
}: {
  values?: Partial<ChronicleFieldValues>;
  includeSlug: boolean;
}) {
  const status = values?.status ?? "living";
  const privacy = values?.privacy ?? "private";

  return (
    <div className="grid gap-5">
      <label className={labelClass}>
        Name
        <input className={inputClass} name="name" required maxLength={registryConfig.maxNameChars} defaultValue={values?.name ?? ""} />
      </label>
      {includeSlug ? (
        <label className={labelClass}>
          Web address
          <input
            className={inputClass}
            name="slug"
            required
            minLength={3}
            maxLength={registryConfig.maxSlugChars}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            defaultValue={values?.slug ?? ""}
            aria-describedby="slug-hint"
          />
          <span id="slug-hint" className="font-normal text-[var(--gc-brown-soft)]">
            Lowercase letters, numbers, and hyphens. This becomes /registry/your-address.
          </span>
        </label>
      ) : null}
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">Life</legend>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="radio" name="status" value="living" defaultChecked={status === "living"} />
          Living
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="radio" name="status" value="in_loving_memory" defaultChecked={status === "in_loving_memory"} />
          In Loving Memory
        </label>
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">The earlier date is</legend>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="radio" name="date_kind" value="birth" defaultChecked={(values?.dateKind ?? "birth") === "birth"} />
          A birthday
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="radio" name="date_kind" value="adoption" defaultChecked={values?.dateKind === "adoption"} />
          An adoption day
        </label>
      </fieldset>
      <label className={labelClass}>
        Birth or adoption date
        <input className={inputClass} type="date" name="birth_date" defaultValue={values?.birthDate ?? ""} />
      </label>
      <label className={labelClass}>
        Passing date
        <input className={inputClass} type="date" name="passing_date" defaultValue={values?.passingDate ?? ""} />
        <span className="font-normal text-[var(--gc-brown-soft)]">Leave this empty unless the Chronicle is In Loving Memory.</span>
      </label>
      <label className={labelClass}>
        Home
        <input className={inputClass} name="location" maxLength={registryConfig.maxLocationChars} defaultValue={values?.location ?? ""} />
      </label>
      <label className={labelClass}>
        Dedication
        <textarea
          className={`${inputClass} min-h-24`}
          name="dedication"
          maxLength={registryConfig.maxDedicationChars}
          defaultValue={values?.dedication ?? ""}
        />
      </label>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">Who may read this Chronicle</legend>
        <label className="flex min-h-11 items-start gap-2 text-sm leading-6">
          <input className="mt-1" type="radio" name="privacy" value="private" defaultChecked={privacy === "private"} />
          <span>Private. Only you.</span>
        </label>
        <label className="flex min-h-11 items-start gap-2 text-sm leading-6">
          <input className="mt-1" type="radio" name="privacy" value="link" defaultChecked={privacy === "link"} />
          <span>Secret link. Anyone with the link, and no one else.</span>
        </label>
        <label className="flex min-h-11 items-start gap-2 text-sm leading-6">
          <input className="mt-1" type="radio" name="privacy" value="public" defaultChecked={privacy === "public"} />
          <span>Public. Listed in the registry.</span>
        </label>
      </fieldset>
    </div>
  );
}
