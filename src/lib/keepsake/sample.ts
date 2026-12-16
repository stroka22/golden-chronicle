import { arrangeKeepsakePages } from "@/lib/keepsake/arrange";
import type { PreviewSheet } from "@/components/keepsake/book-page-view";
import type { PhotoMilestone } from "@/lib/keepsake/milestones";
import type { PdfSheet } from "@/lib/keepsake/pdf-document";
import type { ChroniclePhoto, KeepsakePageDraft, LibraryExtra, TrimSize } from "@/lib/keepsake/types";
import type { ChronicleViewModel } from "@/lib/view-model";
import type { ChronicleProfile } from "@/lib/chronicle-extras";

export const sampleNote =
  "Sample. Barley is not a registered dog. Sample photos: Pexels.";

type SamplePlate = {
  id: string;
  file: string;
  pexelsId: string;
  photographer: string;
  width: number;
  height: number;
  takenOn: string;
  milestone: PhotoMilestone | null;
  caption: string;
  isCover: boolean;
};

const plates: SamplePlate[] = [
  { id: "p01", file: "01.jpg", pexelsId: "7643236", photographer: "Caleb Oquendo", width: 1467, height: 2200, takenOn: "2016-08-14", milestone: "gotcha_day", caption: "The first afternoon, still learning the grass.", isCover: true },
  { id: "p02", file: "02.jpg", pexelsId: "7643237", photographer: "Caleb Oquendo", width: 1467, height: 2200, takenOn: "2016-08-20", milestone: null, caption: "A new bandana, and a very serious face.", isCover: false },
  { id: "p03", file: "03.jpg", pexelsId: "12475798", photographer: "Ilo Frey", width: 2200, height: 1467, takenOn: "2016-09-04", milestone: null, caption: "Still mostly ears.", isCover: false },
  { id: "p04", file: "04.jpg", pexelsId: "7643261", photographer: "Caleb Oquendo", width: 1467, height: 2200, takenOn: "2016-10-02", milestone: null, caption: "The ball was the whole plan.", isCover: false },
  { id: "p05", file: "05.jpg", pexelsId: "7643259", photographer: "Caleb Oquendo", width: 1467, height: 2200, takenOn: "2016-11-06", milestone: null, caption: "A laugh in the middle of the field.", isCover: false },
  { id: "p06", file: "06.jpg", pexelsId: "31508294", photographer: "Dženis Hasanica", width: 1473, height: 2200, takenOn: "2016-12-18", milestone: null, caption: "First snow. He was not sure about his paws.", isCover: false },
  { id: "p07", file: "07.jpg", pexelsId: "19584150", photographer: "Maria Argiroudaki", width: 2200, height: 1467, takenOn: "2017-01-08", milestone: null, caption: "Then he decided the snow was for jumping.", isCover: false },
  { id: "p08", file: "08.jpg", pexelsId: "33757023", photographer: "Haberdoedas Photography", width: 1650, height: 2200, takenOn: "2017-06-12", milestone: "first_birthday", caption: "One year, and already sure of the joke.", isCover: false },
  { id: "p09", file: "09.jpg", pexelsId: "36608295", photographer: "Garuda", width: 1656, height: 2200, takenOn: "2018-04-02", milestone: null, caption: "The tennis ball lived where he lived.", isCover: false },
  { id: "p10", file: "10.jpg", pexelsId: "33662250", photographer: "Barnabas Davoti", width: 2200, height: 1468, takenOn: "2018-07-14", milestone: "adventure", caption: "He found the far side of the lake.", isCover: false },
  { id: "p11", file: "11.jpg", pexelsId: "30620916", photographer: "Mark Shepardson", width: 2200, height: 1467, takenOn: "2018-08-03", milestone: null, caption: "Salt water, and the light going gold.", isCover: false },
  { id: "p12", file: "12.jpg", pexelsId: "14084431", photographer: "Barnabas Davoti", width: 1467, height: 2200, takenOn: "2019-05-19", milestone: null, caption: "He came back up the path, pleased with himself.", isCover: false },
  { id: "p13", file: "13.jpg", pexelsId: "19132599", photographer: "Adamant Edindon", width: 1631, height: 2200, takenOn: "2019-09-07", milestone: null, caption: "Coming back, which was his favorite part.", isCover: false },
  { id: "p14", file: "14.jpg", pexelsId: "2253275", photographer: "Helena Lopes", width: 2200, height: 1467, takenOn: "2020-06-01", milestone: "graduation", caption: "Good dog. He had known that for years.", isCover: false },
  { id: "p15", file: "15.jpg", pexelsId: "10500636", photographer: "Barnabas Davoti", width: 1760, height: 2200, takenOn: "2020-10-18", milestone: null, caption: "Autumn all around him, and that look.", isCover: false },
  { id: "p16", file: "16.jpg", pexelsId: "33662252", photographer: "Barnabas Davoti", width: 2200, height: 1760, takenOn: "2021-07-22", milestone: null, caption: "One more swim, because the water asked.", isCover: false },
  { id: "p17", file: "17.jpg", pexelsId: "35511908", photographer: "Helena Lopes", width: 1467, height: 2200, takenOn: "2022-04-11", milestone: null, caption: "The face we looked for in every room.", isCover: false },
  { id: "p18", file: "18.jpg", pexelsId: "11311266", photographer: "Antonin Imagery", width: 2200, height: 1650, takenOn: "2022-11-02", milestone: null, caption: "Sun on his neck, and nowhere to be.", isCover: false },
  { id: "p19", file: "19.jpg", pexelsId: "1490908", photographer: "Svetozar Milashevich", width: 2200, height: 1467, takenOn: "2023-03-16", milestone: null, caption: "Still greeting the day as if it were a friend.", isCover: false },
  { id: "p20", file: "20.jpg", pexelsId: "39537903", photographer: "Rajesh S Balouria", width: 2200, height: 1467, takenOn: "2023-08-09", milestone: null, caption: "Watching the yard the way he always had.", isCover: false },
  { id: "p21", file: "21.jpg", pexelsId: "776373", photographer: "Leah Newhouse", width: 2200, height: 1467, takenOn: "2024-12-24", milestone: null, caption: "Christmas lights, and his quiet attention.", isCover: false },
  { id: "p22", file: "22.jpg", pexelsId: "12503321", photographer: "Barnabas Davoti", width: 2200, height: 1468, takenOn: "2025-02-02", milestone: null, caption: "A nap that took the whole afternoon.", isCover: false },
  { id: "p23", file: "23.jpg", pexelsId: "10433404", photographer: "Cristina Anskaja", width: 2200, height: 1458, takenOn: "2025-09-14", milestone: "senior_years", caption: "Slower mornings. The same good eyes.", isCover: false },
  { id: "p24", file: "24.jpg", pexelsId: "13533739", photographer: "Barnabas Davoti", width: 2200, height: 1760, takenOn: "2026-03-01", milestone: null, caption: "Asleep in the sun, exactly where he belonged.", isCover: false },
];

export function samplePhotoUrl(file: string) {
  return `/sample/keepsake/${file}`;
}

/** The sample photographs have 640px thumbnails, like a real library after the thumbnail update. */
export function sampleThumbUrl(file: string) {
  return `/sample/keepsake/thumbs/${file}`;
}

export function sampleCredits() {
  return plates.map((plate) => ({
    file: plate.file,
    photographer: plate.photographer,
    source: `https://www.pexels.com/photo/${plate.pexelsId}/`,
  }));
}

export function sampleDeskPhotos(): ChroniclePhoto[] {
  return plates.map((plate, position) => ({
    id: plate.id,
    url: samplePhotoUrl(plate.file),
    thumbUrl: sampleThumbUrl(plate.file),
    caption: plate.caption,
    takenOn: plate.takenOn,
    milestone: plate.milestone,
    isCover: plate.isCover,
    position,
    width: plate.width,
    height: plate.height,
  }));
}

function shot(id: string) {
  const photo = sampleDeskPhotos().find((item) => item.id === id);
  if (!photo) throw new Error(`Missing sample photo ${id}`);
  return { id: photo.id, url: photo.url, caption: photo.caption, milestone: photo.milestone };
}

function pair(left: string, right: string): PreviewSheet {
  return { kind: "photos", layout: "two_up", photos: [shot(left), shot(right)] };
}

function full(id: string): PreviewSheet {
  return { kind: "photos", layout: "full_bleed", photos: [shot(id)] };
}

function line(id: string): PreviewSheet {
  return { kind: "photos", layout: "photo_caption", photos: [shot(id)] };
}

function chapter(kicker: string, title: string, text: string): PreviewSheet {
  return { kind: "chapter", kicker, title, line: text };
}

export function sampleStory(): PreviewSheet[] {
  return [
    {
      kind: "title",
      title: "Barley",
      years: "2016 –",
      dedication: "For the dog who made an ordinary house feel like the center of the day. A sample, not a registered dog.",
    },
    chapter("Coming home", "The first days", "A small dog, and a house that suddenly had someone to wait for."),
    full("p01"),
    pair("p02", "p03"),
    line("p04"),
    line("p05"),
    chapter("First winter", "Snow", "He tested it with one paw, and then with his whole heart."),
    line("p06"),
    full("p07"),
    chapter("A good dog", "The middle years", "He learned the manners. He never unlearned the joy."),
    full("p08"),
    pair("p09", "p14"),
    line("p17"),
    pair("p18", "p19"),
    chapter("Out in the world", "The long walks", "Lakes, woods, and the path back to the door."),
    full("p13"),
    pair("p10", "p11"),
    line("p12"),
    pair("p15", "p16"),
    line("p20"),
    chapter("The long afternoon", "Slower light", "The days got quieter. He did not seem to mind."),
    full("p21"),
    pair("p22", "p24"),
    line("p23"),
    {
      kind: "closing",
      title: "The ordinary days",
      line: "They were the ones he kept. A sample keepsake for Barley, who is not a registered dog.",
      note: "Sample photos: Pexels",
    },
  ];
}

/** A film and an earlier photograph, to show the one library with both kinds of tile. */
export function sampleExtras(): LibraryExtra[] {
  return [
    { id: "sample-film", kind: "film", url: "", caption: "Barley at the lake", eventId: null, durationSeconds: 14, isMain: false, movable: false },
    { id: "sample-earlier", kind: "photo", url: samplePhotoUrl(plates[9]?.file ?? plates[0].file), caption: null, eventId: null, durationSeconds: null, isMain: false, movable: false },
  ];
}

export function sampleUploadProgress() {
  return [plates[0], plates[3], plates[7]].map((plate, index) => ({
    id: `upload-${plate.id}`,
    previewUrl: samplePhotoUrl(plate.file),
    phase: (["preparing", "uploading", "done"] as const)[index] ?? "done",
    progress: [32, 76, 100][index] ?? 100,
  }));
}

export function sampleBooks() {
  const main = sampleBook();
  const puppyPhotos = sampleDeskPhotos().slice(0, 8);
  return [
    { id: "barley", ...main, story: true },
    {
      id: "puppy",
      ...main,
      title: "Puppy days",
      pages: arrangeKeepsakePages(puppyPhotos),
      story: false,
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
  const photoPages = sampleStory().flatMap((sheet) =>
    sheet.kind === "photos" ? [{ layout: sheet.layout, photoIds: sheet.photos.map((photo) => photo.id) }] : [],
  );
  return {
    title: "Barley",
    yearsLabel: "2016 –",
    dedication: "For the dog who made an ordinary house feel like the center of the day. A sample, not a registered dog.",
    trimSize: "square_8",
    notifyEmail: "",
    pages: photoPages,
  };
}

export function sampleChronicle(memorial = false): ChronicleViewModel {
  const photos = sampleDeskPhotos().map((photo) =>
    memorial && photo.id === "p24"
      ? { ...photo, milestone: "in_loving_memory" as const, caption: "Remembered in the afternoon light." }
      : photo,
  );
  return {
    specimen: true,
    name: "Barley",
    status: memorial ? "in_loving_memory" : "living",
    dateKind: "birth",
    birthDate: "2016-06-12",
    passingDate: memorial ? "2026-03-01" : null,
    location: "A sample garden",
    dedication: memorial
      ? "A sample memorial page. Barley is not a registered dog."
      : "A sample life, gathered for the press. Barley is not a registered dog.",
    portraitUrl: photos.find((photo) => photo.isCover)?.url ?? null,
    sections: [
      {
        id: "chapter-1",
        title: "An ordinary glory",
        body: "This Chronicle is a specimen. The photographs are a sample life, not a registered dog, told in the order a family might keep.",
      },
    ],
    events: [
      { id: "event-1", title: "Came home", body: "The grass was taller than his legs.", eventDate: "2016-08-14", media: [] },
      { id: "event-2", title: "One year", body: "He already knew the joke.", eventDate: "2017-06-12", media: [] },
    ],
    gallery: [],
    photos,
    profile: sampleProfile(),
  };
}

/** Sample personality for the specimen page and the sample desk. Not a real dog. */
export function sampleProfile(): ChronicleProfile {
  return {
    nicknames: "Barley Bean, Mr. Tail, the Mayor of the Porch",
    favoriteToy: "A squeaky duck with one leg left",
    favoriteSpot: "The top porch step, where the sun lands at four",
    favoriteSnack: "Carrot ends, crunched slowly",
    bestFriend: "Maggie, the beagle next door",
    quirks: "Brings a shoe to the door but never chews it\nSneezes when he is happy\nLeans his whole weight on your legs to say hello",
    dailyRoutine: "6:30 Wakes the house with one polite huff\n7:00 Breakfast, then the long loop past the pond\nNoon Supervises the mail carrier\n4:00 Porch step, sun on his neck\n9:30 Last lap of the yard, then the blue bed",
    trainingWins: "Sat at the curb on his own\nLeft the dropped toast alone\nCame back from the far side of the lake on one whistle",
    groomingNotes: "Brushed Sundays and Wednesdays. Tolerates baths with great dignity and a little sighing. Loves the groomer, Tess.",
    peopleAndDogs: "Grandma Jo, who keeps cookies in her pocket\nMaggie the beagle\nSam and Ellie\nTess the groomer",
  };
}

export function sampleFileFor(id: string) {
  return plates.find((plate) => plate.id === id)?.file ?? null;
}

export function samplePdfSheets(srcFor: (id: string) => string | null): PdfSheet[] {
  return sampleStory().flatMap((sheet): PdfSheet[] => {
    if (sheet.kind === "title") {
      const cover = sampleDeskPhotos().find((photo) => photo.isCover) ?? sampleDeskPhotos()[0];
      return [{ kind: "title", title: sheet.title, years: sheet.years, dedication: sheet.dedication, coverSrc: cover ? srcFor(cover.id) : null }];
    }
    if (sheet.kind === "chapter") {
      return [{ kind: "chapter", kicker: sheet.kicker, title: sheet.title, line: sheet.line }];
    }
    if (sheet.kind === "closing") {
      return [{ kind: "closing", title: sheet.title, line: sheet.line, note: sheet.note }];
    }
    if (sheet.kind === "photos") {
      return [
        {
          kind: "photos",
          layout: sheet.layout,
          photos: sheet.photos.map((photo) => ({
            src: srcFor(photo.id),
            caption: photo.caption,
            milestone: photo.milestone,
          })),
        },
      ];
    }
    return [];
  });
}
