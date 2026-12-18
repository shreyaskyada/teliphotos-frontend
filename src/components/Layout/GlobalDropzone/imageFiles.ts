// Helpers for handling large batches of phone photos without decoding them all at once.
// A 12 MP photo takes ~48 MB once decoded, so decoding dozens in parallel crashes
// mobile browsers.

type Size = { width: number; height: number };

const readBytes = async (file: Blob, start: number, length: number) =>
  new DataView(await file.slice(start, start + length).arrayBuffer());

const ascii = (view: DataView, offset: number, length: number) =>
  String.fromCharCode(...Array.from({ length }, (_, i) => view.getUint8(offset + i)));

// JPEG start-of-frame markers (they carry the dimensions); C4, C8 and CC are not frames
const isJpegSof = (marker: number) =>
  marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;

const readJpegSize = async (file: Blob): Promise<Size | null> => {
  let offset = 2; // after the FFD8 start marker
  // Walk the segments; each step reads only the segment header, not the image data
  for (let guard = 0; guard < 200 && offset + 9 < file.size; guard++) {
    const view = await readBytes(file, offset, 9);
    if (view.getUint8(0) !== 0xff) return null;
    const marker = view.getUint8(1);
    if (marker === 0xff) {
      offset += 1; // fill byte
      continue;
    }
    if (isJpegSof(marker)) {
      return { height: view.getUint16(5), width: view.getUint16(7) };
    }
    // Standalone markers without a length
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) return null; // end / scan data before any frame
    offset += 2 + view.getUint16(2);
  }
  return null;
};

/**
 * Reads the pixel dimensions from the file header (a few bytes) instead of decoding
 * the image. Returns null for formats or files it can't parse.
 */
export const readImageSizeFromHeader = async (file: Blob): Promise<Size | null> => {
  try {
    const head = await readBytes(file, 0, 32);
    if (head.byteLength < 26) return null;

    // JPEG
    if (head.getUint16(0) === 0xffd8) return await readJpegSize(file);

    // PNG: IHDR is always the first chunk
    if (head.getUint32(0) === 0x89504e47) {
      return { width: head.getUint32(16), height: head.getUint32(20) };
    }

    // GIF: logical screen size, little-endian
    if (ascii(head, 0, 4) === "GIF8") {
      return { width: head.getUint16(6, true), height: head.getUint16(8, true) };
    }

    // WEBP
    if (ascii(head, 0, 4) === "RIFF" && ascii(head, 8, 4) === "WEBP") {
      const chunk = ascii(head, 12, 4);
      if (chunk === "VP8 ") {
        return {
          width: head.getUint16(26, true) & 0x3fff,
          height: head.getUint16(28, true) & 0x3fff,
        };
      }
      if (chunk === "VP8L") {
        const bits = head.getUint32(21, true);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
      if (chunk === "VP8X") {
        const u24 = (o: number) =>
          head.getUint8(o) | (head.getUint8(o + 1) << 8) | (head.getUint8(o + 2) << 16);
        return { width: u24(24) + 1, height: u24(27) + 1 };
      }
    }
  } catch {
    // Fall through
  }
  return null;
};

/** Runs at most `concurrency` tasks at a time, the rest wait in order. */
export const createLimiter = (concurrency: number) => {
  let active = 0;
  const waiting: (() => void)[] = [];
  const next = () => {
    if (active >= concurrency) return;
    const run = waiting.shift();
    if (!run) return;
    active++;
    run();
  };
  return <T>(task: () => Promise<T>) =>
    new Promise<T>((resolve, reject) => {
      waiting.push(() => {
        task()
          .then(resolve, reject)
          .finally(() => {
            active--;
            next();
          });
      });
      next();
    });
};

const loadImage = async (file: Blob) => {
  const url = URL.createObjectURL(file);
  // window.Image, since callers may import next/image as `Image`
  const img = new window.Image();
  try {
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
};

/** Fallback for files whose header couldn't be parsed: decodes the image once. */
export const readImageSizeByDecoding = async (file: Blob): Promise<Size> => {
  const img = await loadImage(file);
  const size = { width: img.naturalWidth, height: img.naturalHeight };
  img.src = "";
  return size;
};

/**
 * Makes a small JPEG thumbnail (shortest side `size` px) and returns an object URL.
 * Showing the original file in a 48px <img> would keep the whole decoded photo in memory.
 * Run these through a limiter so only one full-size photo is decoded at a time.
 */
export const makeThumbnail = async (file: Blob, size = 96): Promise<string> => {
  const img = await loadImage(file);
  const scale = Math.min(1, size / Math.min(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not available");
  ctx.fillStyle = "#fff"; // JPEG has no transparency
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.8)
  );
  // Release the decoded photo and the canvas right away (Safari holds on to them otherwise)
  img.src = "";
  canvas.width = 0;
  canvas.height = 0;

  if (!blob) throw new Error("Could not create thumbnail");
  return URL.createObjectURL(blob);
};
