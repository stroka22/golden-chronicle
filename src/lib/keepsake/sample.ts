import { arrangeKeepsakePages } from "@/lib/keepsake/arrange";
import type { PhotoMilestone } from "@/lib/keepsake/milestones";
import type { ChroniclePhoto, KeepsakePageDraft, TrimSize } from "@/lib/keepsake/types";
import type { ChronicleViewModel } from "@/lib/view-model";

export const sampleNote = "Sample. Barley is a design specimen, not a registered dog.";

type SamplePlate = {
  id: string;
  file: string;
  width: number;
  height: number;
  takenOn: string | null;
  milestone: PhotoMilestone | null;
  caption: string | null;
  isCover: boolean;
  position: number;
};

const plates: SamplePlate[] = [
  {
    id: "sample-gotcha",
    file: "01.jpg",
    width: 1600,
    height: 1066,
    takenOn: "2016-08-14",
    milestone: "gotcha_day",
    caption: "Sample · the day Barley came home",
    isCover: true,
    position: 0,
  },
  {
    id: "sample-snow",
    file: "02.jpg",
    width: 1600,
    height: 1066,
    takenOn: "2016-12-02",
    milestone: null,
    caption: null,
    isCover: false,
    position: 1,
  },
  {
    id: "sample-meadow",
    file: "03.jpg",
    width: 1600,
    height: 1066,
    takenOn: "2017-03-19",
    milestone: null,
    caption: null,
    isCover: false,
    position: 2,
  },
  {
    id: "sample-birthday",
    file: "04.jpg",
    width: 1400,
    height: 1400,
    takenOn: "2017-06-12",
    milestone: "first_birthday",
    caption: "Sample · one year of Barley",
    isCover: false,
    position: 3,
  },
  {
    id: "sample-adventure",
    file: "05.jpg",
    width: 1600,
    height: 1066,
    takenOn: "2019-04-18",
    milestone: "adventure",
    caption: "Sample · a long walk by the water",
    isCover: false,
    position: 4,
  },
  {
    id: "sample-graduation",
    file: "06.jpg",
    width: 1400,
    height: 1400,
    takenOn: "2021-05-09",
    milestone: "graduation",
    caption: "Sample · good citizen",
    isCover: false,
    position: 5,
  },
  {
    id: "sample-senior",
    file: "07.jpg",
    width: 1600,
    height: 1200,
    takenOn: "2024-10-03",
    milestone: "senior_years",
    caption: "Sample · slow mornings",
    isCover: false,
    position: 6,
  },
  {
    id: "sample-quiet",
    file: "08.jpg",
    width: 1200,
    height: 1500,
    takenOn: null,
    milestone: null,
    caption: null,
    isCover: false,
    position: 7,
  },
];

const queueFiles = [
  { id: "sample-new-1", file: "09.jpg", name: "Sample · camera roll 1" },
  { id: "sample-new-2", file: "10.jpg", name: "Sample · camera roll 2" },
  { id: "sample-new-3", file: "11.jpg", name: "Sample · camera roll 3" },
];

export function samplePhotoUrl(file: string) {
  return `/sample/keepsake/${file}`;
}

export function sampleDeskPhotos(): ChroniclePhoto[] {
  return plates.map((plate) => ({
    id: plate.id,
    url: samplePhotoUrl(plate.file),
    caption: plate.caption,
    takenOn: plate.takenOn,
    milestone: plate.milestone,
    isCover: plate.isCover,
    position: plate.position,
    width: plate.width,
    height: plate.height,
  }));
}

export function sampleUploadProgress() {
  const phases = ["preparing", "uploading", "done"] as const;
  const progress = [28, 74, 100];
  return queueFiles.map((item, index) => ({
    id: item.id,
    previewUrl: samplePhotoUrl(item.file),
    phase: phases[index] ?? "uploading",
    progress: progress[index] ?? 50,
  }));
}

export function sampleBooks() {
  const main = sampleBook();
  return [
    { id: "barley", ...main },
    {
      id: "puppy",
      ...main,
      title: "Puppy days",
      pages: main.pages.slice(0, 2),
    },
  ];
}

export function sampleBook(): {
  title: string;
  yearsLabel: string;
  dedication: string;
  trimSize: TrimSize;
  notifyEmail: string;
  pages: KeepsakePageDraft[];
} {
  const photos = sampleDeskPhotos();
  return {
    title: "Barley",
    yearsLabel: "2016 –",
    dedication: "Sample · a dedication line for the title page. Barley is not a registered dog.",
    trimSize: "square_8",
    notifyEmail: "",
    pages: arrangeKeepsakePages(photos),
  };
}

export function sampleChronicle(memorial = false): ChronicleViewModel {
  const photos = sampleDeskPhotos().map((photo) =>
    memorial && photo.id === "sample-senior"
      ? {
          ...photo,
          milestone: "in_loving_memory" as const,
          caption: "Sample · remembered in the quiet",
        }
      : photo,
  );
  return {
    specimen: true,
    name: "Barley",
    status: memorial ? "in_loving_memory" : "living",
    dateKind: "birth",
    birthDate: "2016-06-12",
    passingDate: memorial ? "2025-02-11" : null,
    location: "The specimen garden",
    dedication: memorial
      ? "Sample · the memorial setting uses the same page, with a quieter rule."
      : "Sample · this page shows the photograph timeline. Barley is not a registered dog.",
    portraitUrl: photos.find((photo) => photo.isCover)?.url ?? null,
    sections: [
      {
        id: "chapter-1",
        title: "A first chapter",
        body: "The narrative is set in a serif face, with room around it. A Chronicle is edited. It is not a feed.",
      },
    ],
    events: [
      {
        id: "event-1",
        title: "Came home",
        body: "A milestone sits on a quiet line, dated and brief.",
        eventDate: "2016-08-14",
        media: [],
      },
    ],
    gallery: [],
    photos,
  };
}

export function sampleFileFor(id: string) {
  return plates.find((plate) => plate.id === id)?.file ?? null;
}
