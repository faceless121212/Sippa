/**
 * Token usage and cost per tutor reply, per harness stage. Pure: no API calls.
 * Collect each response's `usage` with addUsage, then store the Usage object and
 * costUsd(usage) on the trace.
 */

export const STAGES = ["planner", "tutor", "checker", "audit"] as const;
export type Stage = (typeof STAGES)[number];

export type StageUsage = {
  model: string;
  input: number;
  cache_read: number;
  cache_write: number;
  output: number;
  /** API calls in this stage (the tutor and checker loop over tool rounds). */
  calls: number;
};
export type Usage = Partial<Record<Stage, StageUsage>>;

/** The `usage` object on a Messages API response (beta or not). */
export type ApiUsage = {
  input_tokens?: number | null;
  output_tokens?: number | null;
  cache_read_input_tokens?: number | null;
  cache_creation_input_tokens?: number | null;
};

/** USD per million tokens. Cache reads cost 10% of input, cache writes 125%. */
export const PRICES: Record<string, { input: number; output: number }> = {
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-sonnet-5": { input: 2, output: 10 },
  "claude-opus-5-6": { input: 4, output: 20 },
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-haiku-4-5": { input: 1, output: 5 },
};
const CACHE_READ = 0.1;
const CACHE_WRITE = 1.25;

/** Price for a model id; tolerates a fallback model reported with a suffix (e.g. "[1m]"). */
export function priceFor(model: string) {
  if (PRICES[model]) return PRICES[model];
  const base = Object.keys(PRICES)
    .sort((a, b) => b.length - a.length)
    .find((k) => model.startsWith(k));
  return base ? PRICES[base] : undefined;
}

/** Adds one response's usage to a stage (mutates and returns `usage`). */
export function addUsage(usage: Usage, stage: Stage, model: string, u: ApiUsage | null | undefined): Usage {
  if (!u) return usage;
  const s = (usage[stage] ??= { model, input: 0, cache_read: 0, cache_write: 0, output: 0, calls: 0 });
  s.input += u.input_tokens ?? 0;
  s.output += u.output_tokens ?? 0;
  s.cache_read += u.cache_read_input_tokens ?? 0;
  s.cache_write += u.cache_creation_input_tokens ?? 0;
  s.calls += 1;
  // A server-side fallback can answer on another model; price by the last one seen.
  s.model = model;
  return usage;
}

/** Cost of one stage in USD, or null for a model without a price. */
export function stageCostUsd(s: StageUsage): number | null {
  const p = priceFor(s.model);
  if (!p) return null;
  const perTok = (rate: number) => rate / 1_000_000;
  return (
    s.input * perTok(p.input) +
    s.cache_read * perTok(p.input * CACHE_READ) +
    s.cache_write * perTok(p.input * CACHE_WRITE) +
    s.output * perTok(p.output)
  );
}

/** Total cost of a reply in USD (unpriced stages count as 0), rounded to the column's 6 decimals. */
export function costUsd(usage: Usage | null | undefined): number {
  if (!usage) return 0;
  let total = 0;
  for (const st of STAGES) {
    const s = usage[st];
    if (s) total += stageCostUsd(s) ?? 0;
  }
  return Math.round(total * 1e6) / 1e6;
}

/** Share of input tokens read from the prompt cache, or null with no input. */
export function cachedShare(usage: Usage | null | undefined): number | null {
  if (!usage) return null;
  let cached = 0;
  let all = 0;
  for (const st of STAGES) {
    const s = usage[st];
    if (!s) continue;
    cached += s.cache_read;
    all += s.input + s.cache_read + s.cache_write;
  }
  return all ? cached / all : null;
}
