import { CopyLink } from "@/components/copy-link";
import { PrivacySwitch } from "@/components/privacy-switch";
import { buttonClass, dangerButtonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import {
  daysUntil,
  extrasLimits,
  kgToPounds,
  profileFields,
  sortGroomingVisits,
  splitVisits,
  whenLabel,
  type CarePlan,
  type ChronicleProfile,
  type GroomingVisit,
  type VetVisit,
  type WeightEntry,
} from "@/lib/chronicle-extras";
import type { ChroniclePrivacy } from "@/lib/config";
import { formatIsoDate } from "@/lib/dates";

type Action = (formData: FormData) => Promise<void>;

const privateBadge = (
  <span className="inline-flex items-center gap-1 rounded-full bg-[#9b2335]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#9b2335] uppercase">
    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-3.5" fill="currentColor">
      <path d="M10 1.8a4.2 4.2 0 0 0-4.2 4.2v2.2H5a1.5 1.5 0 0 0-1.5 1.5v7.1A1.5 1.5 0 0 0 5 18.3h10a1.5 1.5 0 0 0 1.5-1.5V9.7A1.5 1.5 0 0 0 15 8.2h-.8V6A4.2 4.2 0 0 0 10 1.8Zm-2.4 6.4V6a2.4 2.4 0 1 1 4.8 0v2.2H7.6Z" />
    </svg>
    Only you
  </span>
);

function Missing({ what }: { what: string }) {
  return (
    <p className="mt-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
      {what} is waiting on the personality and care migration. Apply it in Supabase, then reload this page.
    </p>
  );
}

export function PrivacyCard({
  chronicleId,
  privacy,
  shareUrl,
  action,
  rotateAction,
  resetKey,
}: {
  chronicleId: string;
  privacy: ChroniclePrivacy;
  shareUrl: string;
  action: Action;
  rotateAction: Action;
  resetKey?: string;
}) {
  return (
    <section id="privacy" className="mt-10 scroll-mt-36 rounded-3xl border border-[var(--gc-line)] bg-white/80 p-5 sm:p-6" aria-labelledby="privacy-heading">
      <h2 id="privacy-heading" className="text-2xl">
        Who can see this Chronicle
      </h2>
      <div className="mt-4">
        <PrivacySwitch key={privacy + (resetKey ?? "")} chronicleId={chronicleId} privacy={privacy} action={action} />
      </div>
      <div className="mt-2 rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] p-4">
        <h3 className="text-lg">Secret link</h3>
        <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
          {privacy === "link"
            ? "This link opens the Chronicle. It is not listed in the registry."
            : privacy === "public"
              ? "The Chronicle is public, so anyone can open its regular address. Turn Public off and choose Secret link to share it privately."
              : "This link works only while the Chronicle is set to Secret link."}
        </p>
        <CopyLink url={shareUrl} />
        <form action={rotateAction} className="mt-3">
          <input type="hidden" name="chronicle_id" value={chronicleId} />
          <button type="submit" className={quietButtonClass}>
            Retire this link
          </button>
        </form>
      </div>
    </section>
  );
}

export function PersonalityEditor({
  chronicleId,
  name,
  profile,
  problem,
  action,
}: {
  chronicleId: string;
  name: string;
  profile: ChronicleProfile | null;
  problem: "missing" | "error" | null;
  action: Action;
}) {
  return (
    <section id="personality" className="mt-14 scroll-mt-36" aria-labelledby="personality-heading">
      <h2 id="personality-heading" className="text-3xl">
        Personality
      </h2>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        The little things that make {name} {name}. This shows near the top of the Chronicle page for anyone who can open it. Leave any box empty to skip it. For lists, put one item on each line.
      </p>
      {problem === "missing" ? (
        <Missing what="The personality profile" />
      ) : (
        <form action={action} className="mt-6 grid gap-5 rounded-3xl border border-[#1f4d3a]/20 bg-[#fcf7ee] p-4 sm:p-6">
          <input type="hidden" name="chronicle_id" value={chronicleId} />
          <div className="grid gap-4 sm:grid-cols-2">
            {profileFields
              .filter((spec) => !spec.long)
              .map((spec) => (
                <label key={spec.column} className={labelClass + (spec.column === "nicknames" ? " sm:col-span-2" : "")}>
                  {spec.label}
                  <input
                    className={inputClass}
                    name={spec.column}
                    maxLength={extrasLimits.shortText}
                    placeholder={spec.placeholder}
                    defaultValue={profile?.[spec.key] ?? ""}
                  />
                </label>
              ))}
          </div>
          {profileFields
            .filter((spec) => spec.long)
            .map((spec) => (
              <label key={spec.column} className={labelClass}>
                {spec.label}
                <textarea
                  className={inputClass + " min-h-28"}
                  name={spec.column}
                  maxLength={extrasLimits.longText}
                  placeholder={spec.placeholder}
                  defaultValue={profile?.[spec.key] ?? ""}
                />
              </label>
            ))}
          <button type="submit" className={buttonClass}>
            Save personality
          </button>
        </form>
      )}
    </section>
  );
}

function GroomingFields({ visit }: { visit?: GroomingVisit }) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[11rem_1fr]">
        <label className={labelClass}>
          Date
          <input className={inputClass} type="date" name="visit_date" required defaultValue={visit?.visitDate ?? ""} />
        </label>
        <label className={labelClass}>
          Groomer
          <input
            className={inputClass}
            name="groomer"
            maxLength={extrasLimits.shortText}
            placeholder="Groomer or salon name"
            defaultValue={visit?.groomer ?? ""}
          />
        </label>
      </div>
      <label className={labelClass}>
        Location
        <input
          className={inputClass}
          name="location"
          maxLength={extrasLimits.shortText}
          placeholder="Salon address, town, or at home"
          defaultValue={visit?.location ?? ""}
        />
      </label>
      <label className={labelClass}>
        What was done
        <textarea
          className={inputClass + " min-h-20"}
          name="services"
          required
          maxLength={extrasLimits.groomingServices}
          placeholder="e.g. Bath and brush-out, nail trim, ears cleaned"
          defaultValue={visit?.services ?? ""}
        />
      </label>
      <label className={labelClass}>
        Notes
        <textarea className={inputClass + " min-h-16"} name="notes" maxLength={extrasLimits.vetNotes} defaultValue={visit?.notes ?? ""} />
      </label>
    </>
  );
}

/**
 * Grooming visits: a private dated list, laid out like the vet schedule, newest first.
 * Owner only; never on the public page, secret links, or link previews.
 */
export function GroomingVisitsEditor({
  chronicleId,
  visits,
  problem,
  todayIso,
  addAction,
  updateAction,
  deleteAction,
}: {
  chronicleId: string;
  visits: GroomingVisit[];
  problem: "missing" | "error" | null;
  todayIso: string;
  addAction: Action;
  updateAction: Action;
  deleteAction: Action;
}) {
  const sorted = sortGroomingVisits(visits);
  return (
    <section id="grooming" className="mt-14 scroll-mt-36 rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5" aria-labelledby="grooming-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="grooming-heading" className="text-2xl">
          Grooming
        </h2>
        {privateBadge}
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Each grooming visit: the date, the groomer, where, and what was done. Newest first, and visible only to you.
      </p>
      {problem === "missing" ? (
        <p className="mt-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
          Grooming visits are not switched on yet. Nothing you have saved is affected.
        </p>
      ) : problem === "error" ? (
        <p className="mt-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
          The grooming visits could not be loaded. Reload the page to try again.
        </p>
      ) : (
        <>
          <h3 className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#1f4d3a] uppercase">
            Visits{sorted.length > 0 ? " (" + sorted.length + ")" : ""}
          </h3>
          {sorted.length > 0 ? (
            <ul className="mt-2 grid gap-3">
              {sorted.map((visit) => {
                const soon = visit.visitDate >= todayIso;
                return (
                  <li key={visit.id} className={"rounded-xl border p-4 " + (soon ? "border-[#1f4d3a]/40 bg-[#1f4d3a]/5" : "border-[var(--gc-line)] bg-white")}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[var(--gc-brown-soft)]">
                        <time dateTime={visit.visitDate}>{formatIsoDate(visit.visitDate)}</time>
                      </p>
                      {soon ? (
                        <span className="rounded-full bg-[#1f4d3a] px-3 py-0.5 text-xs font-semibold text-[#f8f2e7]">
                          {whenLabel(daysUntil(visit.visitDate, todayIso))}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-lg font-semibold whitespace-pre-line text-[#3b2a1a]">{visit.services}</p>
                    {visit.groomer ? (
                      <p className="text-sm text-[var(--gc-brown-soft)]">
                        <span className="font-semibold">Groomer:</span> {visit.groomer}
                      </p>
                    ) : null}
                    {visit.location ? (
                      <p className="text-sm text-[var(--gc-brown-soft)]">
                        <span className="font-semibold">Location:</span> {visit.location}
                      </p>
                    ) : null}
                    {visit.notes ? <p className="mt-2 text-sm leading-6 whitespace-pre-line text-[#3b2a1a]">{visit.notes}</p> : null}
                    <div className="mt-3 flex flex-wrap items-start gap-3">
                      <details className="min-w-0 flex-1 basis-full sm:basis-auto">
                        <summary className={quietButtonClass + " inline-flex cursor-pointer list-none items-center"}>Edit visit</summary>
                        <form action={updateAction} className="mt-3 grid gap-3 rounded-2xl border border-dashed border-[var(--gc-line)] p-4">
                          <input type="hidden" name="chronicle_id" value={chronicleId} />
                          <input type="hidden" name="visit_id" value={visit.id} />
                          <GroomingFields visit={visit} />
                          <button type="submit" className={buttonClass}>
                            Save changes
                          </button>
                        </form>
                      </details>
                      <form action={deleteAction}>
                        <input type="hidden" name="chronicle_id" value={chronicleId} />
                        <input type="hidden" name="visit_id" value={visit.id} />
                        <button type="submit" className={dangerButtonClass}>
                          Remove visit
                        </button>
                      </form>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">No grooming visits yet. Add the first one below.</p>
          )}
          <form action={addAction} className="mt-5 grid gap-3 rounded-2xl border border-dashed border-[var(--gc-line)] p-4">
            <h3 className="text-lg">Add a grooming visit</h3>
            <input type="hidden" name="chronicle_id" value={chronicleId} />
            <GroomingFields />
            <button type="submit" className={buttonClass}>
              Save grooming visit
            </button>
          </form>
        </>
      )}
    </section>
  );
}

export function CarePlanEditor({
  chronicleId,
  plan,
  problem,
  action,
}: {
  chronicleId: string;
  plan: CarePlan;
  problem: "missing" | "error" | null;
  action: Action;
}) {
  return (
    <section id="care-plan" className="scroll-mt-36 rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5" aria-labelledby="care-plan-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="care-plan-heading" className="text-2xl">
          Health and eating plan
        </h3>
        {privateBadge}
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        What they eat and what to keep away from them, in one place for you and anyone you hand it to. Follow your vet&rsquo;s guidance for food, amounts, and allergies.
      </p>
      {problem === "missing" ? (
        <Missing what="The health and eating plan" />
      ) : (
        <form action={action} className="mt-4 grid gap-4">
          <input type="hidden" name="chronicle_id" value={chronicleId} />
          <div className="grid gap-4 sm:grid-cols-[1fr_1fr_8rem]">
            <label className={labelClass}>
              Food
              <input className={inputClass} name="food" maxLength={extrasLimits.carePlanShort} placeholder="Brand and formula" defaultValue={plan.food ?? ""} />
            </label>
            <label className={labelClass}>
              Amount
              <input className={inputClass} name="amount" maxLength={extrasLimits.carePlanShort} placeholder="e.g. 2 cups a day" defaultValue={plan.amount ?? ""} />
            </label>
            <label className={labelClass}>
              Meals a day
              <input className={inputClass} name="meals_per_day" type="number" inputMode="numeric" min={1} max={12} defaultValue={plan.mealsPerDay ?? ""} />
            </label>
          </div>
          <label className={labelClass}>
            Treats
            <textarea className={inputClass + " min-h-20"} name="treats" maxLength={extrasLimits.carePlanList} placeholder="One per line" defaultValue={plan.treats ?? ""} />
          </label>
          <label className={labelClass}>
            Allergies or foods to avoid
            <textarea className={inputClass + " min-h-20"} name="avoid" maxLength={extrasLimits.carePlanList} placeholder="One per line" defaultValue={plan.avoid ?? ""} />
          </label>
          <label className={labelClass}>
            Notes
            <textarea className={inputClass + " min-h-24"} name="notes" maxLength={extrasLimits.carePlanNotes} defaultValue={plan.notes ?? ""} />
          </label>
          <button type="submit" className={buttonClass}>
            Save the plan
          </button>
        </form>
      )}
    </section>
  );
}

export function VetScheduleEditor({
  chronicleId,
  visits,
  problem,
  todayIso,
  addAction,
  deleteAction,
}: {
  chronicleId: string;
  visits: VetVisit[];
  problem: "missing" | "error" | null;
  todayIso: string;
  addAction: Action;
  deleteAction: Action;
}) {
  const { upcoming, past } = splitVisits(visits, todayIso);
  const row = (visit: VetVisit, soon: boolean) => (
    <li key={visit.id} className={"rounded-xl border p-4 " + (soon ? "border-[#1f4d3a]/40 bg-[#1f4d3a]/5" : "border-[var(--gc-line)] bg-white")}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-[var(--gc-brown-soft)]">
          <time dateTime={visit.visitDate}>{formatIsoDate(visit.visitDate)}</time>
        </p>
        {soon ? (
          <span className="rounded-full bg-[#1f4d3a] px-3 py-0.5 text-xs font-semibold text-[#f8f2e7]">{whenLabel(daysUntil(visit.visitDate, todayIso))}</span>
        ) : null}
      </div>
      <p className="mt-1 text-lg font-semibold text-[#3b2a1a]">{visit.reason}</p>
      {visit.clinic ? <p className="text-sm text-[var(--gc-brown-soft)]">{visit.clinic}</p> : null}
      {visit.notes ? <p className="mt-2 text-sm leading-6 whitespace-pre-line text-[#3b2a1a]">{visit.notes}</p> : null}
      <form action={deleteAction} className="mt-3">
        <input type="hidden" name="chronicle_id" value={chronicleId} />
        <input type="hidden" name="visit_id" value={visit.id} />
        <button type="submit" className={dangerButtonClass}>
          Remove visit
        </button>
      </form>
    </li>
  );
  return (
    <section id="vet-schedule" className="scroll-mt-36 rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5" aria-labelledby="vet-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="vet-heading" className="text-2xl">
          Vet
        </h3>
        {privateBadge}
      </div>
      {problem === "missing" ? (
        <Missing what="The vet schedule" />
      ) : (
        <>
          <h4 className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#1f4d3a] uppercase">Coming up</h4>
          {upcoming.length > 0 ? (
            <ul className="mt-2 grid gap-3">{upcoming.map((visit) => row(visit, true))}</ul>
          ) : (
            <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">No visits on the calendar.</p>
          )}
          <form action={addAction} className="mt-5 grid gap-3 rounded-2xl border border-dashed border-[var(--gc-line)] p-4">
            <h4 className="text-lg">Add a visit</h4>
            <input type="hidden" name="chronicle_id" value={chronicleId} />
            <div className="grid gap-3 sm:grid-cols-[11rem_1fr]">
              <label className={labelClass}>
                Date
                <input className={inputClass} type="date" name="visit_date" required />
              </label>
              <label className={labelClass}>
                Reason
                <input className={inputClass} name="reason" required maxLength={extrasLimits.shortText} placeholder="e.g. Annual checkup" />
              </label>
            </div>
            <label className={labelClass}>
              Clinic or vet
              <input className={inputClass} name="clinic" maxLength={extrasLimits.shortText} />
            </label>
            <label className={labelClass}>
              Notes
              <textarea className={inputClass + " min-h-20"} name="notes" maxLength={extrasLimits.vetNotes} />
            </label>
            <button type="submit" className={buttonClass}>
              Save visit
            </button>
          </form>
          {past.length > 0 ? (
            <details className="mt-5">
              <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-[#1f4d3a]">Past visits ({past.length})</summary>
              <ul className="mt-2 grid gap-3">{past.map((visit) => row(visit, false))}</ul>
            </details>
          ) : null}
        </>
      )}
    </section>
  );
}

function Trend({ weights }: { weights: WeightEntry[] }) {
  const points = [...weights].sort((a, b) => a.weighDate.localeCompare(b.weighDate)).slice(-24);
  if (points.length < 2) return null;
  const values = points.map((point) => point.weightKg);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const path = points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * 300;
      const y = 70 - ((point.weightKg - min) / span) * 60;
      return (index === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
    })
    .join(" ");
  return (
    <svg viewBox="-6 0 312 80" preserveAspectRatio="none" className="mt-3 h-20 w-full" role="img" aria-label={"Weight trend over the last " + points.length + " entries"}>
      <path d={path} fill="none" stroke="#1f4d3a" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function WeightLogEditor({
  chronicleId,
  weights,
  problem,
  addAction,
  deleteAction,
}: {
  chronicleId: string;
  weights: WeightEntry[];
  problem: "missing" | "error" | null;
  addAction: Action;
  deleteAction: Action;
}) {
  const latest = weights[0];
  return (
    <section id="weights" className="scroll-mt-36 rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5" aria-labelledby="weights-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="weights-heading" className="text-2xl">
          Weight log
        </h3>
        {privateBadge}
      </div>
      {problem === "missing" ? (
        <Missing what="The weight log" />
      ) : (
        <>
          {latest ? (
            <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
              Latest: <span className="font-semibold text-[#3b2a1a]">{kgToPounds(latest.weightKg)} lb</span> ({latest.weightKg} kg) on{" "}
              <time dateTime={latest.weighDate}>{formatIsoDate(latest.weighDate)}</time>
            </p>
          ) : (
            <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">No weights yet.</p>
          )}
          <Trend weights={weights} />
          <form action={addAction} className="mt-4 grid gap-3 rounded-2xl border border-dashed border-[var(--gc-line)] p-4">
            <h4 className="text-lg">Add a weight</h4>
            <input type="hidden" name="chronicle_id" value={chronicleId} />
            <div className="grid grid-cols-[1fr_6rem] gap-3 sm:grid-cols-[11rem_1fr_6rem]">
              <label className={labelClass + " col-span-2 sm:col-span-1"}>
                Date
                <input className={inputClass} type="date" name="weigh_date" required />
              </label>
              <label className={labelClass}>
                Weight
                <input className={inputClass} name="weight" inputMode="decimal" required pattern="\d{1,3}(\.\d{1,2})?" />
              </label>
              <label className={labelClass}>
                Unit
                <select className={inputClass} name="unit" defaultValue="lb">
                  <option value="lb">lb</option>
                  <option value="kg">kg</option>
                </select>
              </label>
            </div>
            <label className={labelClass}>
              Note
              <input className={inputClass} name="note" maxLength={extrasLimits.weightNote} />
            </label>
            <button type="submit" className={buttonClass}>
              Save weight
            </button>
          </form>
          {weights.length > 0 ? (
            <details className="mt-4" open={weights.length <= 5}>
              <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-[#1f4d3a]">All weights ({weights.length})</summary>
              <ul className="mt-2 divide-y divide-[var(--gc-line)] rounded-xl border border-[var(--gc-line)] bg-white">
                {weights.map((entry) => (
                  <li key={entry.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
                    <span className="text-sm">
                      <time dateTime={entry.weighDate}>{formatIsoDate(entry.weighDate)}</time>
                      <span className="ml-2 font-semibold">{kgToPounds(entry.weightKg)} lb</span>
                      <span className="ml-1 text-[var(--gc-brown-soft)]">({entry.weightKg} kg)</span>
                      {entry.note ? <span className="block text-[var(--gc-brown-soft)]">{entry.note}</span> : null}
                    </span>
                    <form action={deleteAction}>
                      <input type="hidden" name="chronicle_id" value={chronicleId} />
                      <input type="hidden" name="weight_id" value={entry.id} />
                      <button type="submit" className="min-h-11 px-2 text-sm font-semibold text-[#7a3030] underline">
                        Remove
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </>
      )}
    </section>
  );
}

export function PrivateCareIntro() {
  return (
    <div>
      <h2 className="text-3xl">Private care</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Plans, vet visits, weights, and health notes stay with you. They are never on the public page, a secret link, or a link preview.
      </p>
    </div>
  );
}
