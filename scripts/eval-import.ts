/**
 * Self-critique flywheel, last step: appends eval cases an admin promoted on the
 * harness dashboard (/app/admin/harness) to evals/tutor-cases.json.
 *
 *   npm run eval:import             # append promoted candidates (skips ones already imported)
 *   npm run eval:import -- --dry-run
 *
 * Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (shell or .env.local).
 * Validates the whole dataset before writing, so a bad candidate never breaks `npm run eval`.
 */
import { createClient } from "@supabase/supabase-js";
import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { subjectsOf } from "../src/config/subjects";
import { characterById } from "../src/data/characters";
import { validateDataset, type EvalCase } from "../src/lib/eval/dataset";
import { candidateCaseId, isCaseKind } from "../src/lib/tutor/eval-candidates";

const DATASET = "evals/tutor-cases.json";
const { values: args } = parseArgs({ options: { "dry-run": { type: "boolean", default: false } } });

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  const admin = createClient(url, key, { auth: { persistSession: false } });

  const { data, error } = await admin
    .from("eval_candidates")
    .select("id,prompt,reference,subject,tutor,kind")
    .eq("status", "promoted")
    .order("id");
  if (error) throw error;

  const raw = JSON.parse(await readFile(DATASET, "utf8")) as { cases: EvalCase[] } & Record<string, unknown>;
  const have = new Set(raw.cases.map((c) => c.id));
  const added: EvalCase[] = [];
  for (const c of data ?? []) {
    const id = candidateCaseId(c.id, c.subject);
    if (have.has(id) || !isCaseKind(c.kind)) continue;
    added.push({
      id,
      subject: c.subject,
      tutor: c.tutor,
      kind: c.kind,
      prompt: c.prompt,
      reference: c.reference,
    });
  }
  if (!added.length) {
    console.log(`Nothing new: ${data?.length ?? 0} promoted candidates, all already in ${DATASET}.`);
    return;
  }

  // Only tutors from the seed roster can be evaluated (the eval loads them from code, not the DB).
  const tutorSubjects = (id: string) => {
    const ch = characterById(id);
    return ch ? subjectsOf(ch.tags).map((s) => s.id) : null;
  };
  const next = { ...raw, cases: [...raw.cases, ...added] };
  const { problems } = validateDataset(next, tutorSubjects);
  const bad = new Set(
    problems.flatMap((p) => added.filter((a) => p.startsWith(`${a.id}:`)).map((a) => a.id)),
  );
  const accepted = added.filter((a) => !bad.has(a.id));
  for (const p of problems) console.warn(`  skipped: ${p}`);
  const otherProblems = problems.filter((p) => !added.some((a) => p.startsWith(`${a.id}:`)));
  if (otherProblems.length) throw new Error(`Dataset problems:\n- ${otherProblems.join("\n- ")}`);

  console.log(`Adding ${accepted.length} case(s): ${accepted.map((a) => a.id).join(", ")}`);
  if (args["dry-run"] || !accepted.length) return;
  await writeFile(DATASET, `${JSON.stringify({ ...raw, cases: [...raw.cases, ...accepted] }, null, 2)}\n`);
  console.log(`Wrote ${DATASET}. Commit it so CI evaluates the new cases.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
