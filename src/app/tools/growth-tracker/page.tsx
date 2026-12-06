import { GrowthTracker } from "@/components/tools/growth-tracker";
import { ToolPage, Sources, VetNote, panelClass, textLinkClass } from "@/components/tools/tool-page";
import { akcBreed } from "@/data/tool-sources";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Keep dated weights for your Golden, see your own observations on a chart, and export a record for your vet. This is a notebook, not a prediction of healthy puppy growth.";
export const metadata = toolMetadata("Growth & weight tracker", description, "/tools/growth-tracker");

export default function GrowthTrackerPage() {
  return <ToolPage title="Growth & weight tracker" description={description} path="/tools/growth-tracker">
    <VetNote />
    <GrowthTracker />
    <section className={`${panelClass} space-y-5`}>
      <div><h2 className="text-3xl">What to track, and when</h2><p className="mt-3 leading-7">Record the date, weight, and a short note about anything you want to discuss at your next appointment. For more comparable observations, try the same scale and time of day. Ask your vet how often to weigh your particular dog; choose a routine you can keep.</p></div>
      <div><h3 className="text-2xl">How to read this chart</h3><p className="mt-3 leading-7">The dots are the weights you entered. Lines connect those dots, not a forecast. With a birth date, the horizontal axis shows age in weeks or approximate months; without one, it shows dates. Switching units changes the display, not the underlying kilogram record.</p><p className="mt-3 leading-7">The American Kennel Club lists adult Golden Retriever weights of 65–75 lb for males and 55–65 lb for females. The optional shaded band is only that adult reference. Individual healthy dogs vary; this is not a puppy growth curve, an ideal-weight prescription, or a percentile chart.</p></div>
      <div><h3 className="text-2xl">Talk to your vet if…</h3><p className="mt-3 leading-7">You notice sudden weight loss or gain, or you are concerned about a change in your dog. Bring the record and your observations rather than using the adult reference band to diagnose a problem.</p></div>
    </section>
    <Sources sources={[akcBreed]} />
    <section className={panelClass}>
      <h2 className="text-2xl">Further reading</h2>
      <p className="mt-3 leading-7">For the size-based growth charts used in veterinary monitoring, rather than a Golden-specific curve, see:</p>
      <a className={textLinkClass} href="https://doi.org/10.1371/journal.pone.0182064">Salt C. et al., “Growth standard charts for monitoring bodyweight in dogs of different sizes” · PLoS ONE · 2017</a>
    </section>
  </ToolPage>;
}
