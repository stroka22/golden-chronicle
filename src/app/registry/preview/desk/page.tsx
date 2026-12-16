import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CarePlanEditor,
  GroomingVisitsEditor,
  PersonalityEditor,
  PrivacyCard,
  PrivateCareIntro,
  VetScheduleEditor,
  WeightLogEditor,
} from "@/components/chronicle-editors";
import { ChronicleSectionMenu } from "@/components/chronicle-section-menu";
import { chronicleJumps } from "@/lib/chronicle-jumps";
import { poundsToKg } from "@/lib/chronicle-extras";
import { sampleNote, sampleProfile } from "@/lib/keepsake/sample";
import {
  addGroomingVisit,
  addVetVisit,
  addWeight,
  deleteGroomingVisit,
  deleteVetVisit,
  deleteWeight,
  rotateShareToken,
  saveCarePlan,
  saveProfile,
  updateGroomingVisit,
  setChroniclePrivacy,
} from "@/server/actions";

export const metadata: Metadata = { title: "Sample Chronicles: personality and care", robots: { index: false, follow: false } };

// Development only: the dashboard's personality, privacy, and private care editors on sample data,
// for checking layouts without signing in. Nothing here saves; the forms need a signed-in owner.
export default async function SampleDeskPage({ searchParams }: { searchParams: Promise<{ privacy?: string; grooming?: string; sections?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const query = await searchParams;
  // ?grooming=missing shows the Grooming section as it looks before the grooming_visits migration.
  const groomingMissing = query.grooming === "missing";
  const privacy = query.privacy === "public" ? "public" : query.privacy === "private" ? "private" : "link";
  const id = "00000000-0000-4000-8000-000000000000";
  const today = new Date().toISOString().slice(0, 10);
  const shift = (days: number) => new Date(Date.parse(today + "T00:00:00Z") + days * 86_400_000).toISOString().slice(0, 10);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <p className="mb-6 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{sampleNote}</p>
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Editing</p>
      <h1 className="mt-3 text-4xl">Barley</h1>
      <ChronicleSectionMenu items={query.sections === "all" ? chronicleJumps : chronicleJumps.filter((item) => ["privacy", "personality", "grooming", "care-plan", "vet-schedule", "weights"].includes(item.id))} />
      <PrivacyCard
        chronicleId={id}
        privacy={privacy}
        shareUrl={"https://www.goldenchronicle.com/registry/barley?token=" + "0".repeat(64)}
        action={setChroniclePrivacy}
        rotateAction={rotateShareToken}
      />
      <PersonalityEditor chronicleId={id} name="Barley" profile={sampleProfile()} problem={null} action={saveProfile} />
      <GroomingVisitsEditor
        chronicleId={id}
        todayIso={today}
        visits={
          groomingMissing
            ? []
            : [
                { id: "g1", visitDate: shift(12), groomer: "Sample salon: Paws & Polish", location: "Sample town, at the salon", services: "Booked: bath, brush-out, and nail trim", notes: null },
                { id: "g2", visitDate: shift(-20), groomer: "Sample salon: Paws & Polish", location: "Sample town, at the salon", services: "Full bath and brush-out, nail trim, ears cleaned, feathering trimmed", notes: "Sample note: mats behind the ears brushed out." },
                { id: "g3", visitDate: shift(-75), groomer: "Tess (sample groomer)", location: "At home", services: "Brush-out and nail trim", notes: null },
              ]
        }
        problem={groomingMissing ? "missing" : null}
        addAction={addGroomingVisit}
        updateAction={updateGroomingVisit}
        deleteAction={deleteGroomingVisit}
      />
      <div className="mt-14 grid gap-5">
        <PrivateCareIntro />
        <CarePlanEditor
          chronicleId={id}
          plan={{
            food: "Sample salmon and rice kibble",
            amount: "Sample amount from the vet",
            mealsPerDay: 2,
            treats: "Carrot ends\nFrozen green beans",
            avoid: "Sample: chicken (itchy ears)\nGrapes and raisins",
            notes: "A sample plan. Not advice.",
          }}
          problem={null}
          action={saveCarePlan}
        />
        <VetScheduleEditor
          chronicleId={id}
          todayIso={today}
          visits={[
            { id: "v1", visitDate: shift(9), reason: "Annual checkup", clinic: "Sample Animal Hospital", notes: "Bring the weight log." },
            { id: "v2", visitDate: shift(40), reason: "Dental cleaning", clinic: "Sample Animal Hospital", notes: null },
            { id: "v3", visitDate: shift(-120), reason: "Ear check", clinic: "Sample Animal Hospital", notes: null },
          ]}
          problem={null}
          addAction={addVetVisit}
          deleteAction={deleteVetVisit}
        />
        <WeightLogEditor
          chronicleId={id}
          weights={[72, 71.5, 70.4, 70, 69.2].map((lb, index) => ({
            id: "w" + index,
            weighDate: shift(-index * 30),
            weightKg: poundsToKg(lb),
            note: index === 0 ? "Sample entry" : null,
          }))}
          problem={null}
          addAction={addWeight}
          deleteAction={deleteWeight}
        />
      </div>
    </article>
  );
}
