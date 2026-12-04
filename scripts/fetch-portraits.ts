/**
 * Downloads real, public-domain portraits of the STEM tutors from Wikimedia Commons
 * (free, no image generation) into public/characters/<id>.jpg, cropped to the 3:4
 * card shape, and records who made each one in src/data/portrait-credits.json.
 *
 *   npm run portraits                 # every tutor in the list below
 *   npm run portraits -- isaac-newton # just these
 *
 * To change a portrait, swap its file below for another public-domain file on
 * commons.wikimedia.org (check its license on the file page first).
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

/** Part of a painting to keep, as fractions of its size; the height follows from the 3:4 shape. */
type Region = { left: number; top: number; width: number };

/**
 * Tutor id → Commons file and its artist. Every file was checked on Commons as public domain
 * when added; check the file page again before adding a new one. Without a `region` the image
 * is cropped to 3:4 from the top, where the face usually is.
 */
const PORTRAITS: Record<string, { file: string; artist: string; region?: Region }> = {
  "leonhard-euler": { file: "Leonhard Euler.jpg", artist: "Jakob Emanuel Handmann" },
  "carl-friedrich-gauss": {
    file: "Carl Friedrich Gauss 1840 by Jensen.jpg",
    artist: "Christian Albrecht Jensen",
  },
  "srinivasa-ramanujan": { file: "Srinivasa Ramanujan - OPC - 1.jpg", artist: "Unknown author" },
  hypatia: { file: "Hypatia portrait.png", artist: "Jules Maurice Gaspard" },
  archimedes: { file: "Domenico-Fetti Archimedes 1620.jpg", artist: "Domenico Fetti" },
  "isaac-newton": { file: "GodfreyKneller-IsaacNewton-1689.jpg", artist: "Godfrey Kneller" },
  "galileo-galilei": {
    file: "Justus Sustermans - Portrait of Galileo Galilei, 1636.jpg",
    artist: "Justus Sustermans",
  },
  "michael-faraday": { file: "M Faraday Th Phillips oil 1842.jpg", artist: "Thomas Phillips" },
  "nikola-tesla": { file: "Tesla circa 1890.jpeg", artist: "Napoleon Sarony" },
  "marie-curie": { file: "Marie Curie c. 1920s.jpg", artist: "Henri Manuel" },
  "dmitri-mendeleev": { file: "DIMendeleevCab.jpg", artist: "Unknown author" },
  // Lavoisier from David's double portrait with his wife (the only large, public-domain one).
  "antoine-lavoisier": {
    file: "David - Portrait of Monsieur Lavoisier and His Wife.jpg",
    artist: "Jacques-Louis David",
    region: { left: 0.525, top: 0.31, width: 0.27 },
  },
  "john-dalton": {
    file: "John Dalton by Charles Turner.jpg",
    artist: "Charles Turner, after James Lonsdale",
  },
  "ada-lovelace": { file: "Ada Lovelace portrait.jpg", artist: "Alfred Edward Chalon" },
  "alan-turing": { file: "Alan Turing Aged 16.jpg", artist: "Possibly Arthur Reginald Chaffin" },
  "charles-babbage": { file: "Charles Babbage - 1860.jpg", artist: "Unknown author" },
  "george-boole": { file: "George Boole color.jpg", artist: "Unknown author" },
};

const WIDTH = 768;
const HEIGHT = 1024;
// Wikimedia asks automated clients to identify themselves.
const HEADERS = { "User-Agent": "SippaPortraitFetcher/1.0 (educational app; one-off download)" };

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "characters");
const manifestPath = path.join(root, "src", "data", "avatar-manifest.json");
const creditsPath = path.join(root, "src", "data", "portrait-credits.json");

export type PortraitCredit = { file: string; artist: string; license: string; source: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchRetry(url: string): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok || attempt >= 2 || (res.status !== 429 && res.status < 500)) return res;
    await sleep(2000 * 2 ** attempt); // Commons rate limit: back off and retry
  }
}

/**
 * Direct file URL on upload.wikimedia.org (no API call, so no API rate limit): the path is
 * derived from the MD5 of the file name. Prefers Commons' standard-size thumbnails.
 */
function fileUrls(file: string) {
  const name = file.replace(/ /g, "_");
  const md5 = createHash("md5").update(name).digest("hex");
  const dir = `${md5[0]}/${md5.slice(0, 2)}`;
  const encoded = encodeURIComponent(name);
  const base = "https://upload.wikimedia.org/wikipedia/commons";
  return {
    // Commons' standard thumbnail widths; any one that exists will do.
    thumbs: (large: boolean) =>
      (large ? [1920, 1280, 960] : [960, 1280, 500]).map(
        (w) => `${base}/thumb/${dir}/${encoded}/${w}px-${encoded}`,
      ),
    original: `${base}/${dir}/${encoded}`,
    page: `https://commons.wikimedia.org/wiki/File:${encoded}`,
  };
}

/** `large`: a crop of a small part of the painting needs a bigger source. */
async function download(file: string, large: boolean): Promise<Buffer> {
  const { thumbs, original } = fileUrls(file);
  // Small files have no large thumbnails; the original is the last resort.
  for (const url of [...thumbs(large), original]) {
    const res = await fetchRetry(url);
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (url === original) throw new Error(`download failed: ${res.status}`);
  }
  throw new Error("unreachable");
}

async function main() {
  const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const targets = Object.entries(PORTRAITS).filter(([id]) => !only.length || only.includes(id));

  const manifest = new Set<string>(JSON.parse(await readFile(manifestPath, "utf8").catch(() => "[]")));
  const credits: Record<string, PortraitCredit> = JSON.parse(
    await readFile(creditsPath, "utf8").catch(() => "{}"),
  );

  let failures = 0;
  for (const [id, { file, artist, region }] of targets) {
    process.stdout.write(`… ${id} `);
    try {
      const credit: PortraitCredit = { file, artist, license: "Public domain", source: fileUrls(file).page };
      const source = await download(file, Boolean(region));
      let image = sharp(source).flatten({ background: "#1a1a1a" }); // PNGs with transparency
      if (region) {
        const { width = 0, height = 0 } = await sharp(source).metadata();
        const w = Math.round(width * region.width);
        image = image.extract({
          left: Math.round(width * region.left),
          top: Math.round(height * region.top),
          width: w,
          height: Math.round((w * HEIGHT) / WIDTH),
        });
      }
      const jpg = await image
        .resize(WIDTH, HEIGHT, { fit: "cover", position: "north" })
        .jpeg({ quality: 84, mozjpeg: true })
        .toBuffer();
      await writeFile(path.join(outDir, `${id}.jpg`), jpg);
      manifest.add(id);
      credits[id] = credit;
      console.log(`✓ ${credit.artist} (${credit.license})`);
    } catch (err) {
      failures++;
      console.log(`✗ ${(err as Error).message}`);
    }
    await sleep(1500); // stay well under Commons' rate limit
  }

  await writeFile(manifestPath, JSON.stringify([...manifest].sort(), null, 2) + "\n");
  const sorted = Object.fromEntries(Object.entries(credits).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(creditsPath, JSON.stringify(sorted, null, 2) + "\n");
  console.log(failures ? `\n${failures} failed.` : "\nAll portraits saved.");
  if (failures) process.exitCode = 1;
}

main();
