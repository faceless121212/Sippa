/**
 * Shrinks a photo in the browser before it is sent with a chat message (homework photos).
 * The pure helpers are tested; `downscaleImage` needs a DOM (canvas).
 */

export const MAX_IMAGE_SIDE = 1600;
/** Upper bound on the encoded JPEG; base64 adds about a third on the wire. */
export const MAX_IMAGE_BYTES = 1_500_000;
export const JPEG_QUALITIES = [0.85, 0.75, 0.65, 0.55, 0.45];

/** Target size that keeps the aspect ratio and fits inside max×max (never upscales). */
export function fitWithin(
  width: number,
  height: number,
  max = MAX_IMAGE_SIDE,
): { width: number; height: number } {
  if (width <= 0 || height <= 0) throw new Error("Image has no size.");
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/** Bytes a base64 string decodes to. */
export function base64Bytes(b64: string): number {
  const pad = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
  return Math.floor((b64.length * 3) / 4) - pad;
}

/** Splits a data URL into media type and base64 payload. */
export function parseDataUrl(dataUrl: string): { mediaType: string; base64: string } | null {
  const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/]+=*)$/.exec(dataUrl);
  return m ? { mediaType: m[1], base64: m[2] } : null;
}

export type DownscaledImage = { dataUrl: string; base64: string; mediaType: "image/jpeg"; bytes: number };

/** Loads a picked file, draws it at most 1600px on its long side and re-encodes as JPEG under 1.5 MB. */
export async function downscaleImage(file: File): Promise<DownscaledImage> {
  if (!file.type.startsWith("image/")) throw new Error("That file isn't an image.");
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("Couldn't read that image. Try a JPEG or PNG photo.");
  });
  const { width, height } = fitWithin(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("Your browser can't process images here.");
  // White behind transparent PNGs, so JPEG doesn't turn them black.
  g.fillStyle = "#fff";
  g.fillRect(0, 0, width, height);
  g.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  for (const q of JPEG_QUALITIES) {
    const dataUrl = canvas.toDataURL("image/jpeg", q);
    const parsed = parseDataUrl(dataUrl);
    if (!parsed) break;
    const bytes = base64Bytes(parsed.base64);
    if (bytes <= MAX_IMAGE_BYTES) return { dataUrl, base64: parsed.base64, mediaType: "image/jpeg", bytes };
  }
  throw new Error("That photo is too large even after shrinking. Try cropping it.");
}
