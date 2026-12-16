import { lines, type ChronicleProfile } from "@/lib/chronicle-extras";

// Personality on the Chronicle page. Brand accents: pine green, cranberry, warm gold, cream.
// Everything here is the owner's own words; nothing is health data.

function PawMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <ellipse cx="6" cy="9" rx="2.2" ry="2.8" />
      <ellipse cx="10.2" cy="5.6" rx="2.2" ry="2.9" />
      <ellipse cx="14.8" cy="5.6" rx="2.2" ry="2.9" />
      <ellipse cx="19" cy="9" rx="2.2" ry="2.8" />
      <path d="M12.5 11c-3.4 0-6.5 4.1-6.5 6.6 0 1.9 1.5 2.9 3.2 2.9 1.4 0 2.2-.7 3.3-.7s1.9.7 3.3.7c1.7 0 3.2-1 3.2-2.9 0-2.5-3.1-6.6-6.5-6.6Z" />
    </svg>
  );
}

const favorites = [
  { key: "favoriteToy", label: "Favorite toy" },
  { key: "favoriteSpot", label: "Favorite spot" },
  { key: "favoriteSnack", label: "Favorite snack" },
  { key: "bestFriend", label: "Best friend" },
] as const;

export function MeetProfile({ name, profile }: { name: string; profile: ChronicleProfile }) {
  const facts = favorites.filter((fact) => profile[fact.key]);
  const quirks = lines(profile.quirks);
  if (!profile.nicknames && facts.length === 0 && quirks.length === 0) return null;
  return (
    <section
      aria-labelledby="meet-heading"
      className="mt-14 overflow-hidden rounded-3xl border border-[#1f4d3a]/20 bg-[#fcf7ee] shadow-[0_10px_30px_rgba(31,77,58,0.08)]"
    >
      <div className="flex items-center gap-3 bg-[#1f4d3a] px-5 py-4 sm:px-7">
        <PawMark className="size-6 shrink-0 text-[#f0c977]" />
        <h2 id="meet-heading" className="text-2xl text-[#f8f2e7] sm:text-3xl">
          Meet {name}
        </h2>
      </div>
      <div className="px-5 py-6 sm:px-7 sm:py-7">
        {profile.nicknames ? (
          <p className="text-base leading-7 text-[#3b2a1a]">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#9b2335] uppercase">Also known as</span>
            <span className="mt-1 block font-serif text-xl italic">{profile.nicknames}</span>
          </p>
        ) : null}
        {facts.length > 0 ? (
          <dl className={"grid gap-3 sm:grid-cols-2 " + (profile.nicknames ? "mt-6" : "")}>
            {facts.map((fact) => (
              <div key={fact.key} className="rounded-2xl border border-[#d9a441]/50 bg-white/80 px-4 py-3">
                <dt className="text-xs font-semibold tracking-[0.2em] text-[#9b2335] uppercase">{fact.label}</dt>
                <dd className="mt-1 font-serif text-lg leading-7 text-[#1f4d3a]">{profile[fact.key]}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {quirks.length > 0 ? (
          <div className={facts.length > 0 || profile.nicknames ? "mt-7" : ""}>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#9b2335] uppercase">Quirks, in our words</h3>
            <ul className="mt-3 grid gap-2">
              {quirks.map((quirk, index) => (
                <li key={index} className="flex gap-3 text-base leading-7 text-[#3b2a1a]">
                  <PawMark className="mt-1.5 size-4 shrink-0 text-[#d9a441]" />
                  <span>{quirk}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function TheirDays({ name, profile }: { name: string; profile: ChronicleProfile }) {
  const routine = lines(profile.dailyRoutine);
  const wins = lines(profile.trainingWins);
  const people = lines(profile.peopleAndDogs);
  const grooming = profile.groomingNotes?.trim() ?? "";
  const groomer = profile.groomingGroomer?.trim() ?? "";
  const location = profile.groomingLocation?.trim() ?? "";
  const hasGrooming = Boolean(grooming || groomer || location);
  if (routine.length === 0 && wins.length === 0 && people.length === 0 && !hasGrooming) return null;
  return (
    <section className="mt-16" aria-labelledby="days-heading">
      <h2 id="days-heading" className="text-3xl">
        {name}&rsquo;s days
      </h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {routine.length > 0 ? (
          <div className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:col-span-2">
            <h3 className="text-xl text-[#1f4d3a]">A day in the life</h3>
            <ol className="mt-4 border-l-2 border-[#d9a441]">
              {routine.map((item, index) => (
                <li key={index} className="relative pb-3 pl-5 text-base leading-7 last:pb-0">
                  <span aria-hidden="true" className="absolute top-2.5 -left-[6px] size-2.5 rounded-full bg-[#1f4d3a]" />
                  {item}
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        {wins.length > 0 ? (
          <div className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5">
            <h3 className="text-xl text-[#1f4d3a]">Training wins</h3>
            <ul className="mt-4 grid gap-2">
              {wins.map((win, index) => (
                <li key={index} className="flex gap-3 text-base leading-7">
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#9b2335]" fill="currentColor">
                    <path d="M10 1.5 12.6 7l5.9.6-4.4 4 1.3 5.9L10 14.6 4.6 17.5l1.3-5.9-4.4-4L7.4 7 10 1.5Z" />
                  </svg>
                  <span>{win}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {hasGrooming ? (
          <div className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5">
            <h3 className="text-xl text-[#1f4d3a]">Grooming</h3>
            {grooming ? <p className="chronicle-prose mt-4 text-base whitespace-pre-line">{grooming}</p> : null}
            {groomer || location ? (
              <dl className={"grid gap-2 text-sm leading-6 " + (grooming ? "mt-4" : "mt-4")}>
                {groomer ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1f4d3a]">Groomer</dt>
                    <dd>{groomer}</dd>
                  </div>
                ) : null}
                {location ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1f4d3a]">Location</dt>
                    <dd>{location}</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
          </div>
        ) : null}
        {people.length > 0 ? (
          <div className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:col-span-2">
            <h3 className="text-xl text-[#1f4d3a]">The people and dogs in {name}&rsquo;s life</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {people.map((person, index) => (
                <li key={index} className="rounded-full border border-[#1f4d3a]/25 bg-[#fcf7ee] px-4 py-2 text-sm leading-6 text-[#1f4d3a]">
                  {person}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
