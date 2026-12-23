import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { registryConfig } from "@/lib/config";

// Short, private image links for Zazzle.
//
// Supabase signed URLs are about 590-740 characters. A calendar link carries 13 images, which makes the
// Zazzle link about 8,300 characters, and Zazzle answers "414 URI Too Long" above about 8,200.
// Instead, each photograph gets a short link on www.goldenchronicle.com (a domain Zazzle may fetch from):
//   https://www.goldenchronicle.com/api/gifts/i/<token>.jpg
// The token is the bucket and storage path, encrypted with AES-256-GCM and stamped with an expiry, so it
// cannot be read or altered, and it stops working after an hour. The image route opens it with the
// service role. Tokens are about 200 characters.

export const giftImageSeconds = 60 * 60;
export const giftImageOrigin = "https://www.goldenchronicle.com";

const version = 1;

function key(): Buffer | null {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!secret) return null;
  return createHash("sha256").update("golden-chronicle gift image link v1\n" + secret).digest();
}

export function giftImageLinksReady() {
  return key() !== null;
}

function bucketCode(bucket: string): number | null {
  if (bucket === registryConfig.photoBucket) return 1;
  if (bucket === registryConfig.bucket) return 2;
  return null;
}

function bucketName(code: number): string | null {
  if (code === 1) return registryConfig.photoBucket;
  if (code === 2) return registryConfig.bucket;
  return null;
}

export type GiftImageRef = { bucket: string; path: string };

/** Encrypts a photograph reference into a URL-safe token, or null when the server key is not set. */
export function sealGiftImage(ref: GiftImageRef, nowSeconds = Math.floor(Date.now() / 1000)): string | null {
  const k = key();
  const code = bucketCode(ref.bucket);
  if (!k || code === null || !ref.path) return null;
  const path = Buffer.from(ref.path, "utf8");
  if (path.length > 400) return null;
  const plain = Buffer.alloc(1 + 1 + 4 + 2 + path.length);
  plain.writeUInt8(version, 0);
  plain.writeUInt8(code, 1);
  plain.writeUInt32BE(nowSeconds + giftImageSeconds, 2);
  plain.writeUInt16BE(path.length, 6);
  path.copy(plain, 8);
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", k, iv);
  const body = Buffer.concat([cipher.update(plain), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

/** Opens a token. Returns null when it is invalid, altered, expired, or the server key is not set. */
export function openGiftImage(token: string, nowSeconds = Math.floor(Date.now() / 1000)): GiftImageRef | null {
  const k = key();
  if (!k || !/^[A-Za-z0-9_-]{40,700}$/.test(token)) return null;
  try {
    const raw = Buffer.from(token, "base64url");
    if (raw.length < 12 + 16 + 8) return null;
    const decipher = createDecipheriv("aes-256-gcm", k, raw.subarray(0, 12));
    decipher.setAuthTag(raw.subarray(12, 28));
    const plain = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]);
    if (plain.readUInt8(0) !== version) return null;
    const bucket = bucketName(plain.readUInt8(1));
    const expires = plain.readUInt32BE(2);
    const length = plain.readUInt16BE(6);
    if (!bucket || plain.length !== 8 + length) return null;
    if (expires <= nowSeconds) return null;
    return { bucket, path: plain.subarray(8, 8 + length).toString("utf8") };
  } catch {
    return null;
  }
}

/** The short public link Zazzle fetches. Always on www.goldenchronicle.com, even from a preview. */
export function giftImageUrl(token: string): string {
  return giftImageOrigin + "/api/gifts/i/" + token + ".jpg";
}
