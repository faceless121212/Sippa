/**
 * Generates AI portraits with fal.ai for characters without a real one (see
 * scripts/fetch-portraits.ts) and saves
 * them to public/characters/<id>.jpg, then updates the avatar manifest.
 *
 *   npm run avatars            # only characters without an image yet
 *   npm run avatars -- --force # regenerate everything
 *   npm run avatars -- ren-kaito cleopatra   # just these
 *   npm run avatars -- --tutors # replace every tutor's Wikimedia portrait with an AI one
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { avatarLooks } from "../src/data/avatar-looks";
import { seedCharacters } from "../src/data/characters";
import { stemCharacters } from "../src/data/characters-stem";
import { buildAvatarPrompt } from "../src/lib/avatar-prompt";
import { generateImage } from "../src/lib/images";
import realPortraits from "../src/data/portrait-credits.json";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "characters");
const manifestPath = path.join(root, "src", "data", "avatar-manifest.json");
const creditsPath = path.join(root, "src", "data", "portrait-credits.json");

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const only = args.includes("--tutors")
    ? stemCharacters.map((c) => c.id)
    : args.filter((a) => !a.startsWith("--"));

  await mkdir(outDir, { recursive: true });
  const manifest: string[] = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "[]"));
  const done = new Set(manifest);

  // Tutors with a real public-domain portrait (`npm run portraits`) are never replaced by AI
  // images, even with --force; name one explicitly to override.
  const targets = seedCharacters.filter(
    (c) =>
      (only.length ? only.includes(c.id) : !(c.id in realPortraits)) &&
      (force || only.length || !done.has(c.id)),
  );
  if (!targets.length) {
    console.log("Nothing to generate. Use --force to regenerate.");
    return;
  }

  // A tutor whose real portrait is replaced loses its Wikimedia credit, so the page never
  // credits a painter for an AI image.
  const credits: Record<string, unknown> = { ...realPortraits };
  let failures = 0;
  for (const c of targets) {
    const look = avatarLooks[c.id];
    if (!look) {
      console.error(`✗ ${c.id}: no entry in avatar-looks.ts`);
      failures++;
      continue;
    }
    try {
      const prompt = buildAvatarPrompt({ name: c.name, age: c.age, category: c.category, look });
      process.stdout.write(`… ${c.id} `);
      const image = await generateImage({ prompt });
      const res = await fetch(image.url);
      if (!res.ok) throw new Error(`download failed: ${res.status}`);
      await writeFile(path.join(outDir, `${c.id}.jpg`), Buffer.from(await res.arrayBuffer()));
      done.add(c.id);
      delete credits[c.id];
      console.log("✓");
    } catch (err) {
      failures++;
      console.log("✗");
      console.error(`  ${c.id}: ${(err as Error).message}`);
    }
  }

  await writeFile(manifestPath, JSON.stringify([...done].sort(), null, 2) + "\n");
  await writeFile(creditsPath, JSON.stringify(credits, null, 2) + "\n");
  console.log(`Saved to public/characters/. ${failures ? `${failures} failed.` : "All done."}`);
  if (failures) process.exitCode = 1;
}

main();
