function normalizeExifDate(raw: string | null) {
  if (!raw) return null;
  const match = /^(\d{4}):(\d{2}):(\d{2})/.exec(raw);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  if (year < 1950 || year > new Date().getUTCFullYear() + 1) return null;
  return `${match[1]}-${match[2]}-${match[3]}`;
}

function asciiAt(view: DataView, pos: number, count: number) {
  if (pos < 0 || count <= 0 || pos + Math.min(count, 32) > view.byteLength) return null;
  let text = "";
  const length = Math.min(count, 32);
  for (let index = 0; index < length; index += 1) {
    const code = view.getUint8(pos + index);
    if (code === 0) break;
    text += String.fromCharCode(code);
  }
  return text || null;
}

function findEntry(view: DataView, ifd: number, tag: number, little: boolean) {
  if (ifd < 0 || ifd + 2 > view.byteLength) return null;
  const count = view.getUint16(ifd, little);
  if (count > 200) return null;
  for (let index = 0; index < count; index += 1) {
    const entry = ifd + 2 + index * 12;
    if (entry + 12 > view.byteLength) return null;
    if (view.getUint16(entry, little) === tag) return entry;
  }
  return null;
}

function readAsciiTag(view: DataView, ifd: number, tag: number, tiff: number, little: boolean) {
  const entry = findEntry(view, ifd, tag, little);
  if (entry == null) return null;
  const type = view.getUint16(entry + 2, little);
  const count = view.getUint32(entry + 4, little);
  if (type !== 2 || count < 8 || count > 32) return null;
  const offset = view.getUint32(entry + 8, little);
  return asciiAt(view, tiff + offset, count);
}

function readLongTag(view: DataView, ifd: number, tag: number, little: boolean) {
  const entry = findEntry(view, ifd, tag, little);
  if (entry == null) return null;
  const type = view.getUint16(entry + 2, little);
  const count = view.getUint32(entry + 4, little);
  if (type !== 4 || count !== 1) return null;
  return view.getUint32(entry + 8, little);
}

function readExifDate(view: DataView, tiff: number) {
  if (tiff + 8 > view.byteLength) return null;
  const endian = view.getUint16(tiff, false);
  const little = endian === 0x4949;
  if (!little && endian !== 0x4d4d) return null;
  if (view.getUint16(tiff + 2, little) !== 42) return null;
  const ifd0 = tiff + view.getUint32(tiff + 4, little);
  const fallback = readAsciiTag(view, ifd0, 0x0132, tiff, little);
  const pointer = readLongTag(view, ifd0, 0x8769, little);
  if (pointer == null) return normalizeExifDate(fallback);
  const exifIfd = tiff + pointer;
  const original = readAsciiTag(view, exifIfd, 0x9003, tiff, little);
  return normalizeExifDate(original ?? readAsciiTag(view, exifIfd, 0x0132, tiff, little) ?? fallback);
}

export function jpegTakenOn(view: DataView) {
  if (view.byteLength < 4 || view.getUint16(0, false) !== 0xffd8) return null;
  let offset = 2;
  while (offset + 4 < view.byteLength) {
    const marker = view.getUint16(offset, false);
    if (marker === 0xffda || marker === 0xffd9) break;
    const size = view.getUint16(offset + 2, false);
    if (size < 2 || offset + 2 + size > view.byteLength) break;
    if (marker === 0xffe1) {
      const start = offset + 4;
      const label = asciiAt(view, start, 4);
      if (label === "Exif") {
        const found = readExifDate(view, start + 6);
        if (found) return found;
      }
    }
    offset += 2 + size;
  }
  return null;
}

export async function readJpegTakenOn(file: File) {
  const name = file.name.toLowerCase();
  const jpeg = file.type === "image/jpeg" || name.endsWith(".jpg") || name.endsWith(".jpeg");
  if (!jpeg) return null;
  try {
    const buffer = await file.slice(0, 262144).arrayBuffer();
    return jpegTakenOn(new DataView(buffer));
  } catch {
    return null;
  }
}
