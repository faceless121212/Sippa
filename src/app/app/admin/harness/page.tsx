import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { CHECKER_MODEL, PLANNER_MODEL } from "@/lib/tutor/harness";
import { CHAT_MODEL } from "@/lib/llm";
import { harnessStats, rowCost, type TraceRow } from "@/lib/tutor/harness-stats";
import { CASE_KINDS } from "@/lib/eval/dataset";
import { cn } from "@/lib/utils";
import { proposeEvalCase, reviewEvalCase } from "./actions";

type Candidate = {
  id: number;
  created_at: string;
  trace_id: number;
  prompt: string;
  reference: string;
  subject: string;
  tutor: string;
  kind: string;
};

const usd = (x: number) => "$" + (x < 0.01 ? x.toFixed(4) : x.toFixed(2));

export const metadata: Metadata = { title: "Tutor harness", robots: { index: false } };
export const dynamic = "force-dynamic";

const RANGES = { "1": "24 hours", "7": "7 days", "30": "30 days" } as const;
type Range = keyof typeof RANGES;

const pct = (x: number | null) => (x === null ? "—" : `${Math.round(x * 100)}%`);
const sec = (ms: number) => `${(ms / 1000).toFixed(1)}s`;

export default async function HarnessPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const days: Range = sp.days && sp.days in RANGES ? (sp.days as Range) : "7";
  const since = new Date(Date.now() - Number(days) * 86_400_000).toISOString();
  const admin = createAdminClient();
  const base =
    "id,created_at,character_id,mode,plan,tools,verdict,issues,draft,ms_plan,ms_tutor,ms_check,error";
  const query = (cols: string) =>
    admin
      .from("tutor_traces")
      .select(cols)
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(2000);
  // user_id/usage/cost_usd: usage and cost_usd come with migration 0020; without it, load the rest.
  let { data, error } = await query(`${base},user_id,usage,cost_usd`);
  if (error) ({ data, error } = await query(base));
  const rows = (data ?? []) as unknown as TraceRow[];
  // eval_candidates also comes with 0020; a missing table just means no candidates.
  const [{ data: candidateRows }, { data: proposedRows }] = await Promise.all([
    admin
      .from("eval_candidates")
      .select("id,created_at,trace_id,prompt,reference,subject,tutor,kind")
      .eq("status", "pending")
      .order("created_at", { ascending: false })
      .limit(50),
    admin.from("eval_candidates").select("trace_id").limit(5000),
  ]);
  const candidates = (candidateRows ?? []) as Candidate[];
  const proposed = new Set((proposedRows ?? []).map((c) => c.trace_id as number));
  const s = harnessStats(rows);
  const flagged = rows.filter((r) => r.issues?.length).slice(0, 20);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:py-8">
      <p className="text-muted text-sm">
        <Link href="/app/admin" className="hover:text-text">
          Moderation
        </Link>{" "}
        / Tutor harness
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em]">Multi-agent tutor</h1>
      <p className="text-muted mt-1 max-w-2xl text-sm">
        Every tutor reply runs planner ({PLANNER_MODEL}) → tutor ({CHAT_MODEL}, with tools) → checker (
        {CHECKER_MODEL}
        ). Replies with numbers or facts are held until the checker passes or fixes them; others stream at
        once and a sample is audited afterwards.
      </p>

      <nav aria-label="Range" className="mt-4 flex gap-2">
        {(Object.keys(RANGES) as Range[]).map((d) => (
          <Link
            key={d}
            href={`/app/admin/harness?days=${d}`}
            aria-current={d === days ? "page" : undefined}
            className={cn(
              "flex h-8 items-center rounded-lg border px-3 text-sm font-semibold",
              d === days ? "border-text bg-text text-bg" : "border-border hover:bg-surface",
            )}
          >
            {RANGES[d]}
          </Link>
        ))}
      </nav>

      {error && <p className="mt-6 text-sm text-red-600">Could not load traces: {error.message}</p>}

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat
          label="Tutor replies"
          value={String(s.total)}
          note={`${s.verified} verified · ${s.streamed} streamed`}
        />
        <Stat
          label="Checker fixed"
          value={pct(s.fixRate)}
          note="of verified replies: errors caught before the learner saw them"
        />
        <Stat
          label="Audit flagged"
          value={pct(s.auditFlagRate)}
          note={`of ${s.audited} audited streamed replies: errors that got through`}
        />
        <Stat
          label="Wait (p50 / p90)"
          value={`${sec(s.latency.total.p50)} / ${sec(s.latency.total.p90)}`}
          note={`${s.checkerErrors} checker errors · ${s.plannerMissing} without a plan`}
        />
      </dl>

      <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat
          label="Cost per reply"
          value={s.cost.p50 === null ? "—" : usd(s.cost.p50)}
          note={s.cost.mean === null ? "no usage recorded yet" : `median · mean ${usd(s.cost.mean)}`}
        />
        <Stat
          label="Per learner-day"
          value={s.cost.perLearnerDay === null ? "—" : usd(s.cost.perLearnerDay)}
          note="spend ÷ (learner, day) pairs with a reply"
        />
        <Stat
          label="Spend"
          value={usd(s.cost.total)}
          note={`${s.cost.priced} of ${s.total} replies priced`}
        />
        <Stat
          label="Cached input"
          value={pct(s.cost.cachedShare)}
          note="share of input tokens from the prompt cache"
        />
      </dl>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <Bars
          title="Stage latency (p50 / p90)"
          rows={[
            ["Planner", s.latency.plan],
            ["Tutor", s.latency.tutor],
            ["Checker", s.latency.check],
          ].map(([k, v]) => [
            k as string,
            `${sec((v as { p50: number }).p50)} / ${sec((v as { p90: number }).p90)}`,
          ])}
        />
        <Bars title="Lesson intents" rows={s.intents.map(([k, n]) => [k, String(n)])} />
        <Bars title="Tool calls" rows={s.tools.map(([k, n]) => [k, String(n)])} />
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-extrabold">Topics learners work on</h2>
        <p className="text-muted mt-1 text-sm">
          {s.topics.length ? s.topics.map(([t, n]) => `${t} (${n})`).join(" · ") : "No topics yet."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-extrabold">What the checker caught</h2>
        {!flagged.length ? (
          <p className="text-muted mt-2 text-sm">Nothing flagged in this range.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {flagged.map((r) => (
              <li key={r.id} className="border-border rounded-xl border p-4 text-sm">
                <p className="text-muted text-xs">
                  {new Date(r.created_at).toLocaleString("en-GB")} · {r.character_id} ·{" "}
                  {r.plan?.intent ?? "no plan"}
                  {r.plan?.topic ? ` · ${r.plan.topic}` : ""} ·{" "}
                  <span className={r.verdict === "revised" ? "text-green-700" : "text-red-600"}>
                    {r.verdict === "revised" ? "fixed before shown" : "reached the learner (audit)"}
                  </span>
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {r.issues.map((i, k) => (
                    <li key={k}>
                      <span className="font-semibold">{i.claim}</span> — {i.problem}
                    </li>
                  ))}
                </ul>
                {r.draft && (
                  <details className="mt-2">
                    <summary className="text-muted cursor-pointer text-xs">
                      Tutor&apos;s original draft
                    </summary>
                    <p className="bg-surface-2 mt-1 rounded-lg p-3 whitespace-pre-wrap">{r.draft}</p>
                  </details>
                )}
                <div className="mt-2 flex items-center gap-3">
                  {proposed.has(r.id) ? (
                    <span className="text-muted text-xs">In eval candidates</span>
                  ) : (
                    <form action={proposeEvalCase}>
                      <input type="hidden" name="trace_id" value={r.id} />
                      <button
                        type="submit"
                        className="border-border hover:bg-surface rounded-lg border px-3 py-1 text-xs font-semibold"
                      >
                        Promote to eval
                      </button>
                    </form>
                  )}
                  {rowCost(r) !== null && <span className="text-muted text-xs">{usd(rowCost(r)!)}</span>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-extrabold">Eval candidates</h2>
        <p className="text-muted mt-1 text-sm">
          Real mistakes proposed as test cases. Edit, then promote; <code>npm run eval:import</code> adds
          promoted cases to <code>evals/tutor-cases.json</code>, so the eval set grows from production
          failures.
        </p>
        {!candidates.length ? (
          <p className="text-muted mt-2 text-sm">No pending candidates.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {candidates.map((c) => (
              <li key={c.id} className="border-border rounded-xl border p-4 text-sm">
                <form action={reviewEvalCase} className="space-y-2">
                  <input type="hidden" name="id" value={c.id} />
                  <p className="text-muted text-xs">
                    #{c.id} · trace {c.trace_id} · {c.tutor} · {c.subject}
                  </p>
                  <label className="block">
                    <span className="text-xs font-bold">Learner message</span>
                    <textarea
                      name="prompt"
                      defaultValue={c.prompt}
                      rows={2}
                      className="border-border bg-bg mt-1 w-full rounded-lg border p-2"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold">Reference (for the grader)</span>
                    <textarea
                      name="reference"
                      defaultValue={c.reference}
                      rows={3}
                      className="border-border bg-bg mt-1 w-full rounded-lg border p-2"
                    />
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="text-xs font-bold">
                      Kind{" "}
                      <select
                        name="kind"
                        defaultValue={c.kind}
                        className="border-border bg-bg ml-1 rounded-lg border px-2 py-1"
                      >
                        {CASE_KINDS.map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="submit"
                      name="decision"
                      value="promoted"
                      className="bg-text text-bg rounded-lg px-3 py-1 text-xs font-semibold"
                    >
                      Promote
                    </button>
                    <button
                      type="submit"
                      name="decision"
                      value="dismissed"
                      className="border-border hover:bg-surface rounded-lg border px-3 py-1 text-xs font-semibold"
                    >
                      Dismiss
                    </button>
                  </div>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-extrabold">Recent traces</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted text-xs">
              <tr>
                <th className="py-2 pr-3">Time</th>
                <th className="pr-3">Tutor</th>
                <th className="pr-3">Plan</th>
                <th className="pr-3">Tools</th>
                <th className="pr-3">Verdict</th>
                <th className="pr-3">Plan / tutor / check</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 40).map((r) => (
                <tr key={r.id} className="border-border border-t align-top">
                  <td className="py-2 pr-3 whitespace-nowrap">
                    {new Date(r.created_at).toLocaleTimeString("en-GB")}
                  </td>
                  <td className="pr-3">{r.character_id}</td>
                  <td className="pr-3">
                    {r.plan ? (
                      <details>
                        <summary className="cursor-pointer">
                          {r.plan.intent} · {r.plan.topic}
                        </summary>
                        <p className="text-muted mt-1 text-xs">{r.plan.goal}</p>
                        <ol className="text-muted list-decimal pl-4 text-xs">
                          {r.plan.steps?.map((st, k) => (
                            <li key={k}>{st}</li>
                          ))}
                        </ol>
                      </details>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="pr-3">{r.tools.map((t) => t.name).join(", ") || "—"}</td>
                  <td className="pr-3" title={r.error ?? undefined}>
                    {r.verdict}
                  </td>
                  <td className="pr-3 whitespace-nowrap">
                    {sec(r.ms_plan)} / {sec(r.ms_tutor)} / {r.ms_check ? sec(r.ms_check) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && (
            <p className="text-muted py-4 text-sm">No traces yet: chat with a tutor to create some.</p>
          )}
        </div>
      </section>

      <p className="text-muted mt-8 text-xs">
        Offline benchmark: <code>npm run eval -- --harness</code> runs the test cases through the single-agent
        and multi-agent tutor and grades both.
      </p>
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="border-border rounded-xl border p-4">
      <dt className="text-muted text-xs font-bold tracking-wide uppercase">{label}</dt>
      <dd className="mt-1 text-2xl font-extrabold">{value}</dd>
      <dd className="text-muted mt-1 text-xs">{note}</dd>
    </div>
  );
}

function Bars({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <h2 className="text-sm font-bold">{title}</h2>
      {rows.length ? (
        <dl className="mt-2 space-y-1 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-muted">{k}</dt>
              <dd className="font-mono">{v}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-muted mt-2 text-sm">No data.</p>
      )}
    </div>
  );
}
