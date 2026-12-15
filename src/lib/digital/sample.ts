import { readFile } from "node:fs/promises";
import path from "node:path";
import { sampleChronicle, sampleDeskPhotos } from "@/lib/keepsake/sample";
import type { DigitalSource } from "@/lib/digital/source";

/** Barley, the sample Chronicle (not a registered dog), with a few sample life events for the timeline. */
export function sampleDigitalSource(memorial = false): DigitalSource {
  const model = sampleChronicle(memorial);
  return {
    name: model.name,
    dateKind: "birth",
    birthDate: model.birthDate,
    passingDate: model.passingDate,
    status: model.status,
    dedication: model.dedication,
    photos: sampleDeskPhotos(),
    events: [
      ...model.events.map((event) => ({ id: event.id, title: event.title, body: event.body, eventDate: event.eventDate })),
      { id: "event-3", title: "First swim", body: "He went in after the ball and came out a different dog.", eventDate: "2017-07-04" },
      { id: "event-4", title: "Finished a manners class", body: "Sit, down, and a very long wait for the cheese.", eventDate: "2018-03-10" },
      { id: "event-5", title: "Moved to the house with the yard", body: null, eventDate: "2021-05-01" },
      { id: "event-6", title: "Started slower walks", body: "Shorter loops, longer sniffs.", eventDate: "2024-10-12" },
    ],
  };
}

/** Reads a sample photograph from public/ as a data URI. Only /sample/keepsake/ paths are allowed. */
export async function loadSamplePhoto(url: string) {
  if (!/^\/sample\/keepsake\/(thumbs\/)?\d{2}\.jpg$/.test(url)) return null;
  const bytes = await readFile(path.join(process.cwd(), "public", url));
  return "data:image/jpeg;base64," + bytes.toString("base64");
}
