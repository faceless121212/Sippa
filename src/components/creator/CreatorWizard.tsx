"use client";

import { ArrowUp, Bot, Check, ImageIcon, RotateCcw, Sparkles } from "@/components/icons";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { beanCosts } from "@/config/site";
import { subjects, type SubjectId } from "@/config/subjects";
import {
  LEVELS,
  STYLES,
  TRAIT_OPTIONS,
  type Dials,
  type Draft,
  type LevelId,
  type StyleId,
} from "@/lib/creator/schema";
import type { Helpline } from "@/lib/safety/crisis";
import { cn } from "@/lib/utils";
import { CharacterCard } from "../CharacterCard";
import { MessageText } from "../chat/MessageText";

/** Long text fields grow with their content (up to ~8 lines) so text is never cut off. */
const GROW_FIELD = "min-h-20 max-h-56 resize-y leading-relaxed [field-sizing:content]";
import { buttonClass } from "../ui/button";

type Step = "setup" | "brewing" | "tune";

const SPECIALTY_EXAMPLES: Record<SubjectId, string[]> = {
  math: ["calculus for engineers", "statistics for data science", "algebra from scratch"],
  physics: ["mechanics and forces", "electricity and circuits", "intro quantum physics"],
  chemistry: ["organic chemistry", "stoichiometry and moles", "acids, bases and pH"],
  cs: ["Python for beginners", "algorithms and Big O", "how computers work"],
};

const REGEN_LABEL = "Regenerate";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw Object.assign(new Error(data.error ?? "Something went wrong."), { paywall: Boolean(data.paywall) });
  return data as T;
}

export function CreatorWizard({
  creationsLeft,
  beans,
  helplines,
}: {
  creationsLeft: number | null;
  beans: number;
  helplines: Helpline[];
}) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("setup");
  const [subject, setSubject] = useState<SubjectId>("math");
  const [specialty, setSpecialty] = useState("");
  const [level, setLevel] = useState<LevelId>("beginner");
  const [style, setStyle] = useState<StyleId>("socratic");
  const [traits, setTraits] = useState<string[]>(["Patient", "Warm", "Precise"]);
  const [name, setName] = useState("");
  const [backstory, setBackstory] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [avatars, setAvatars] = useState<string[]>([]);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarsBusy, setAvatarsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paywall, setPaywall] = useState(false);

  const loadAvatars = async (d: Draft) => {
    setAvatarsBusy(true);
    try {
      const { urls } = await postJson<{ urls: string[] }>("/api/creator/avatars", { draft: d });
      setAvatars(urls);
      setAvatar(urls[0] ?? null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setAvatarsBusy(false);
    }
  };

  const ready = specialty.trim().length >= 2 && traits.length >= 3 && traits.length <= 5;

  const brew = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!ready) return;
    setError(null);
    setStep("brewing");
    try {
      const { draft: d } = await postJson<{ draft: Draft }>("/api/creator/generate", {
        subject,
        specialty,
        level,
        style,
        traits,
        ...(name.trim() ? { name: name.trim() } : {}),
        ...(backstory.trim() ? { backstory: backstory.trim() } : {}),
      });
      setDraft(d);
      setAvatars([]);
      setAvatar(null);
      setStep("tune");
      loadAvatars(d);
    } catch (err) {
      setError((err as Error).message);
      setPaywall(Boolean((err as { paywall?: boolean }).paywall));
      setStep("setup");
    }
  };

  const toggleTrait = (t: string) =>
    setTraits((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : cur.length >= 5 ? cur : [...cur, t]));

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">Tutor creator</p>
          <h1 className="text-3xl font-extrabold tracking-[-0.03em]">
            {step === "tune" ? "Make it yours" : "Create your own tutor"}
          </h1>
        </div>
        {creationsLeft !== null && (
          <span className="bg-surface-2 rounded-lg px-2.5 py-1 text-xs font-semibold">
            {creationsLeft > 0
              ? `${creationsLeft} free tutor${creationsLeft === 1 ? "" : "s"} left`
              : `${beanCosts.creation} credits per tutor · you have ${beans}`}
          </span>
        )}
      </div>

      <Stepper step={step} />

      {error && (
        <div role="alert" className="border-border bg-surface mt-5 rounded-xl border p-4 text-sm">
          <p className="font-semibold">{error}</p>
          {paywall && (
            <a href="/app/plus" className={buttonClass({ size: "sm", className: "mt-3" })}>
              Get credits or Plus
            </a>
          )}
        </div>
      )}

      {step === "setup" && (
        <form onSubmit={brew} className="mt-6 max-w-2xl space-y-6" aria-labelledby="step-setup">
          <h2 id="step-setup" className="sr-only">
            Set up your tutor
          </h2>

          <fieldset>
            <legend className="text-sm font-extrabold">1. Subject</legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {subjects.map((s) => (
                <Choice
                  key={s.id}
                  active={subject === s.id}
                  onClick={() => setSubject(s.id)}
                  title={`${s.emoji} ${s.label}`}
                  body={s.blurb}
                />
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="specialty" className="text-sm font-extrabold">
              2. Specialty
            </label>
            <input
              id="specialty"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              maxLength={80}
              placeholder={`e.g. ${SPECIALTY_EXAMPLES[subject][0]}`}
              className="border-border bg-surface focus:border-text mt-2 w-full rounded-xl border p-3 text-base focus:outline-none"
            />
            <ul className="mt-2 flex flex-wrap gap-2">
              {SPECIALTY_EXAMPLES[subject].map((ex) => (
                <li key={ex}>
                  <button
                    type="button"
                    onClick={() => setSpecialty(ex)}
                    className="border-border text-muted hover:text-text hover:bg-surface rounded-md border px-2.5 py-1 text-xs"
                  >
                    {ex}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <fieldset>
            <legend className="text-sm font-extrabold">3. Level</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {LEVELS.map((l) => (
                <Choice
                  key={l.id}
                  active={level === l.id}
                  onClick={() => setLevel(l.id)}
                  title={l.label}
                  body={l.text}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-extrabold">4. Teaching style</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {STYLES.map((st) => (
                <Choice
                  key={st.id}
                  active={style === st.id}
                  onClick={() => setStyle(st.id)}
                  title={st.label}
                  body={st.text}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-extrabold">
              5. Personality <span className="text-muted font-normal">(pick 3–5)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TRAIT_OPTIONS.map((t) => {
                const on = traits.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleTrait(t)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                      on ? "border-text bg-text text-bg" : "border-border hover:bg-surface",
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <details className="border-border rounded-xl border p-4">
            <summary className="cursor-pointer text-sm font-extrabold">Optional: name and backstory</summary>
            <div className="mt-3 space-y-3">
              <div>
                <label htmlFor="tutor-name" className="text-sm font-semibold">
                  Name
                </label>
                <input
                  id="tutor-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                  placeholder="Leave empty and we'll suggest one"
                  className="border-border bg-surface focus:border-text mt-1 w-full rounded-lg border p-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tutor-backstory" className="text-sm font-semibold">
                  Backstory
                </label>
                <textarea
                  id="tutor-backstory"
                  value={backstory}
                  onChange={(e) => setBackstory(e.target.value)}
                  maxLength={400}
                  rows={3}
                  placeholder="e.g. a retired rocket engineer who loves explaining with real launches"
                  className="border-border bg-surface focus:border-text mt-1 w-full resize-none rounded-lg border p-2.5 text-sm focus:outline-none"
                />
              </div>
              <p className="text-muted text-xs">Tutors are original characters — no real living people.</p>
            </div>
          </details>

          <button
            type="submit"
            disabled={!ready}
            className={buttonClass({ size: "lg", className: "w-full sm:w-auto" })}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Create my tutor
          </button>
        </form>
      )}

      {step === "brewing" && <Brewing />}

      {step === "tune" && draft && (
        <TuneStep
          draft={draft}
          setDraft={setDraft}
          avatars={avatars}
          avatar={avatar}
          setAvatar={setAvatar}
          avatarsBusy={avatarsBusy}
          reloadAvatars={() => loadAvatars(draft)}
          onRestart={() => {
            setStep("setup");
            setDraft(null);
          }}
          onSaved={(id) => router.push(`/app/c/${id}`)}
          helplines={helplines}
        />
      )}
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  const steps = ["Subject & style", "Create", "Tune & test", "Save"];
  const current = step === "setup" ? 0 : step === "brewing" ? 1 : 2;
  return (
    <ol className="no-scrollbar mt-5 flex gap-2 overflow-x-auto" aria-label="Steps">
      {steps.map((s, i) => (
        <li
          key={s}
          aria-current={i === current ? "step" : undefined}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold",
            i === current ? "bg-text text-bg" : i < current ? "bg-surface-2" : "text-muted",
          )}
        >
          {i < current ? <Check className="h-3 w-3" aria-hidden="true" /> : <span>{i + 1}</span>}
          {s}
        </li>
      ))}
    </ol>
  );
}

function Choice({
  active,
  onClick,
  title,
  body,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  body: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-xl border p-3 text-left text-sm",
        active ? "border-text shadow-[0_0_0_1px_var(--text)]" : "border-border hover:bg-surface",
      )}
    >
      <span className="block font-semibold">{title}</span>
      <span className="text-muted text-xs">{body}</span>
    </button>
  );
}

function Brewing() {
  return (
    <div role="status" className="mt-16 flex flex-col items-center text-center">
      <div className="flex h-12 items-end gap-2.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="bg-muted animate-steam block h-2 w-1.5 rounded-full"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
      <svg viewBox="0 0 120 70" className="w-24" aria-hidden="true">
        <path d="M10 6 h86 v26 a30 30 0 0 1 -30 30 h-26 a30 30 0 0 1 -30 -30 z" fill="var(--text)" />
        <path d="M96 14 h6 a12 12 0 0 1 0 24 h-8" stroke="var(--text)" strokeWidth="7" fill="none" />
        <rect x="16" y="12" width="74" height="30" rx="4" fill="var(--primary)" className="animate-pulse" />
      </svg>
      <p className="mt-6 text-lg font-extrabold">Creating your tutor…</p>
      <p className="text-muted mt-1 text-sm">
        Name, teaching style, example lessons and a first message. ~10 seconds.
      </p>
    </div>
  );
}

// ───────────── tune + test + save ─────────────

type TuneProps = {
  draft: Draft;
  setDraft: (d: Draft) => void;
  avatars: string[];
  avatar: string | null;
  setAvatar: (a: string) => void;
  avatarsBusy: boolean;
  reloadAvatars: () => void;
  onRestart: () => void;
  onSaved: (id: string) => void;
  helplines: Helpline[];
};

function TuneStep(props: TuneProps) {
  const { draft, setDraft } = props;
  const [busyField, setBusyField] = useState<string | null>(null);
  const [tab, setTab] = useState<"edit" | "test">("edit");
  const [visibility, setVisibility] = useState<"private" | "unlisted" | "public">("private");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft({ ...draft, [k]: v });

  const regen = async (
    field:
      | "name"
      | "hook"
      | "description"
      | "speakingStyle"
      | "backstory"
      | "firstMessage"
      | "traits"
      | "exampleDialogues",
  ) => {
    setBusyField(field);
    try {
      const { value } = await postJson<{ value: never }>("/api/creator/field", { draft, field });
      setDraft({ ...draft, [field]: value });
    } catch (e) {
      setSaveError((e as Error).message);
    } finally {
      setBusyField(null);
    }
  };

  const save = async () => {
    if (!props.avatar) return setSaveError("Pick a portrait first.");
    setSaving(true);
    setSaveError(null);
    try {
      const { id } = await postJson<{ id: string }>("/api/creator/save", {
        draft,
        avatarUrl: props.avatar,
        visibility,
      });
      props.onSaved(id);
    } catch (e) {
      setSaveError((e as Error).message);
      setSaving(false);
    }
  };

  const card = {
    id: "draft",
    name: draft.name,
    age: draft.age ?? undefined,
    category: draft.category,
    hook: draft.hook,
    tags: draft.tags,
    messages: 0,
    avatarUrl: props.avatar,
  };

  return (
    <div className="mt-6">
      <div
        role="tablist"
        aria-label="Tune or test"
        className="bg-surface-2 mb-4 inline-flex rounded-lg p-0.5 lg:hidden"
      >
        {(["edit", "test"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-semibold",
              tab === t ? "bg-bg shadow-sm" : "text-muted",
            )}
          >
            {t === "edit" ? "Edit" : "Test chat"}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className={cn("space-y-6", tab !== "edit" && "hidden lg:block")}>
          {/* portraits */}
          <section aria-labelledby="portraits">
            <div className="flex items-center justify-between">
              <h2 id="portraits" className="text-sm font-extrabold">
                Portrait
              </h2>
              <button
                type="button"
                onClick={props.reloadAvatars}
                disabled={props.avatarsBusy}
                className="text-muted hover:text-text flex items-center gap-1 text-xs font-semibold disabled:opacity-50"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" /> New portraits
              </button>
            </div>
            {props.avatarsBusy && (
              <p className="text-muted mt-1 text-xs" role="status">
                Painting 4 portraits… this takes about 15 seconds.
              </p>
            )}
            {!props.avatarsBusy && !props.avatars.length && (
              <p className="border-border text-muted mt-2 rounded-lg border border-dashed p-4 text-center text-sm">
                No portraits yet. Adjust the look below if you like, then tap <strong>New portraits</strong>.
              </p>
            )}
            <div className="mt-2 grid grid-cols-4 gap-2">
              {props.avatarsBusy && !props.avatars.length
                ? [0, 1, 2, 3].map((i) => (
                    <div key={i} className="bg-surface-2 aspect-[3/4] animate-pulse rounded-lg" />
                  ))
                : props.avatars.map((url, i) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => props.setAvatar(url)}
                      aria-pressed={props.avatar === url}
                      aria-label={`Portrait option ${i + 1}`}
                      className={cn(
                        "relative aspect-[3/4] overflow-hidden rounded-lg ring-offset-2 ring-offset-[var(--bg)]",
                        props.avatar === url && "ring-text ring-2",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- temporary provider URLs */}
                      <img
                        src={url}
                        alt=""
                        className={cn("h-full w-full object-cover", props.avatarsBusy && "opacity-50")}
                      />
                    </button>
                  ))}
            </div>
            <div className="mt-5">
              <Field label="Look (used for portraits)">
                <textarea
                  value={draft.visualPrompt}
                  maxLength={500}
                  rows={4}
                  onChange={(e) => set("visualPrompt", e.target.value)}
                  // Grows with the text (up to ~8 lines) so the description is never cut off.
                  className={cn(inputCls, GROW_FIELD)}
                />
              </Field>
            </div>
          </section>

          <section aria-labelledby="basics" className="grid gap-4 sm:grid-cols-[1fr_120px_140px]">
            <h2 id="basics" className="sr-only">
              Basics
            </h2>
            <Field label="Name" onRegen={() => regen("name")} busy={busyField === "name"}>
              <input
                value={draft.name}
                maxLength={60}
                onChange={(e) => set("name", e.target.value)}
                className={inputCls}
              />
            </Field>
            <Field label="Age">
              <input
                type="number"
                min={18}
                max={120}
                value={draft.age ?? ""}
                placeholder="—"
                onChange={(e) => set("age", e.target.value ? Number(e.target.value) : null)}
                className={inputCls}
              />
            </Field>
            <Field label="Gender">
              <select
                value={draft.gender}
                onChange={(e) => set("gender", e.target.value as Draft["gender"])}
                className={inputCls}
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="nonbinary">Non-binary</option>
              </select>
            </Field>
          </section>

          <Field label="Hook (one line)" onRegen={() => regen("hook")} busy={busyField === "hook"}>
            <input
              value={draft.hook}
              maxLength={90}
              onChange={(e) => set("hook", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Description" onRegen={() => regen("description")} busy={busyField === "description"}>
            <textarea
              value={draft.description}
              maxLength={600}
              rows={2}
              onChange={(e) => set("description", e.target.value)}
              className={cn(inputCls, GROW_FIELD)}
            />
          </Field>
          <Field
            label="Personality (comma-separated)"
            onRegen={() => regen("traits")}
            busy={busyField === "traits"}
          >
            <input
              value={draft.traits.join(", ")}
              onChange={(e) =>
                set(
                  "traits",
                  e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .slice(0, 6),
                )
              }
              className={inputCls}
            />
          </Field>
          <Field
            label="Teaching style"
            onRegen={() => regen("speakingStyle")}
            busy={busyField === "speakingStyle"}
          >
            <input
              value={draft.speakingStyle}
              maxLength={300}
              onChange={(e) => set("speakingStyle", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field
            label="Teaching background"
            onRegen={() => regen("backstory")}
            busy={busyField === "backstory"}
          >
            <textarea
              value={draft.backstory}
              maxLength={1000}
              rows={3}
              onChange={(e) => set("backstory", e.target.value)}
              className={cn(inputCls, GROW_FIELD)}
            />
          </Field>
          <Field
            label="First message"
            onRegen={() => regen("firstMessage")}
            busy={busyField === "firstMessage"}
          >
            <textarea
              value={draft.firstMessage}
              maxLength={500}
              rows={2}
              onChange={(e) => set("firstMessage", e.target.value)}
              className={cn(inputCls, GROW_FIELD)}
            />
          </Field>

          <Dials draft={draft} onChange={(d) => set("dials", d)} />

          {/* save */}
          <section aria-labelledby="publish" className="border-border rounded-xl border p-4">
            <h2 id="publish" className="text-sm font-extrabold">
              Who can learn from them?
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <Choice
                active={visibility === "private"}
                onClick={() => setVisibility("private")}
                title="Private"
                body="Only you"
              />
              <Choice
                active={visibility === "unlisted"}
                onClick={() => setVisibility("unlisted")}
                title="Unlisted"
                body="Anyone with the link"
              />
              <Choice
                active={visibility === "public"}
                onClick={() => setVisibility("public")}
                title="Public"
                body="In Explore after review"
              />
            </div>
            {saveError && (
              <p role="alert" className="text-lover-ink mt-3 text-sm font-medium">
                {saveError}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={save}
                disabled={saving || !props.avatar}
                className={buttonClass({ size: "lg" })}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {saving ? "Checking & saving…" : "Save tutor"}
              </button>
              <button
                type="button"
                onClick={props.onRestart}
                className={buttonClass({ variant: "ghost", size: "lg" })}
              >
                Start over
              </button>
            </div>
            <p className="text-muted mt-2 text-xs">
              Every tutor gets an automatic safety review before it&apos;s saved.
            </p>
          </section>
        </div>

        <aside
          className={cn("space-y-4 lg:sticky lg:top-6 lg:self-start", tab !== "test" && "hidden lg:block")}
          aria-label="Preview"
        >
          <div className="mx-auto w-48">
            <CharacterCard character={card} />
          </div>
          <PreviewChat draft={draft} helplines={props.helplines} />
        </aside>
      </div>
    </div>
  );
}

const inputCls =
  "border-border bg-surface focus:border-text w-full rounded-lg border px-3 py-2 text-sm focus:outline-none";

function Field({
  label,
  children,
  onRegen,
  busy,
}: {
  label: string;
  children: ReactNode;
  onRegen?: () => void;
  busy?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between gap-2 text-xs font-semibold">
        {label}
        {onRegen && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onRegen();
            }}
            disabled={busy}
            className="text-muted hover:text-text flex items-center gap-1 font-semibold disabled:opacity-50"
            aria-label={`${REGEN_LABEL} ${label.toLowerCase()}`}
          >
            <RotateCcw className={cn("h-3 w-3", busy && "animate-spin")} aria-hidden="true" />
            {busy ? "Writing…" : REGEN_LABEL}
          </button>
        )}
      </span>
      {children}
    </label>
  );
}

function Dials({ draft, onChange }: { draft: Draft; onChange: (d: Dials) => void }) {
  const items: { key: Exclude<keyof Dials, "flirtiness">; label: string }[] = [
    { key: "warmth", label: "Warmth" },
    { key: "humor", label: "Humour" },
    { key: "talkativeness", label: "Talkativeness" },
  ];
  return (
    <fieldset className="grid gap-4 sm:grid-cols-2">
      <legend className="mb-2 text-sm font-extrabold">Teaching tone</legend>
      {items.map(({ key, label }) => (
        <label key={key} className="block text-xs font-semibold">
          <span className="flex justify-between">
            {label} <span className="text-muted">{draft.dials[key]}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={draft.dials[key]}
            onChange={(e) => onChange({ ...draft.dials, [key]: Number(e.target.value) })}
            className="mt-1 w-full accent-[var(--text)]"
          />
        </label>
      ))}
    </fieldset>
  );
}

type PMsg = { role: "user" | "assistant"; content: string };

function PreviewChat({ draft, helplines }: { draft: Draft; helplines: Helpline[] }) {
  const [msgs, setMsgs] = useState<PMsg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [crisis, setCrisis] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const full = msgs.length >= 12;

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const content = input.trim();
    if (!content || busy || full) return;
    setInput("");
    setNote(null);
    const history: PMsg[] = [...msgs, { role: "user", content }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    try {
      const res = await fetch("/api/creator/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft, messages: history }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Preview unavailable.");
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const raw of lines) {
          if (!raw.trim()) continue;
          const ev = JSON.parse(raw);
          if (ev.t === "d")
            setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: m.at(-1)!.content + ev.v }]);
          else if (ev.t === "crisis") {
            setCrisis(true);
            setMsgs((m) => m.slice(0, -1));
          } else if (ev.t === "limit") {
            setMsgs((m) => m.slice(0, -2));
            setNote("You've used today's free messages.");
          } else if (ev.t === "blocked" || ev.t === "error") {
            setMsgs((m) => m.slice(0, -1));
            setNote(ev.message);
          }
        }
        if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
      }
    } catch (err) {
      setMsgs((m) => m.slice(0, -1));
      setNote((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      aria-labelledby="test-chat"
      className="border-border bg-surface flex h-[420px] flex-col rounded-xl border"
    >
      <div className="border-border flex items-center justify-between border-b px-3 py-2">
        <h2 id="test-chat" className="text-sm font-extrabold">
          Test chat
        </h2>
        <span className="text-muted flex items-center gap-1 text-[11px]">
          <Bot className="h-3 w-3" aria-hidden="true" /> AI · not saved
        </span>
      </div>
      <div ref={scroller} className="flex-1 space-y-2 overflow-y-auto p-3 text-sm" aria-live="polite">
        <Bubble role="assistant" text={draft.firstMessage} />
        {msgs.map((m, i) => (
          <Bubble
            key={i}
            role={m.role}
            text={m.content}
            typing={busy && i === msgs.length - 1 && !m.content}
          />
        ))}
        {crisis && (
          <div role="alert" className="border-border bg-bg rounded-lg border p-3 text-xs">
            <p className="font-bold">You don&apos;t have to go through this alone 💛</p>
            <ul className="mt-1 space-y-0.5">
              {helplines.map((l) => (
                <li key={l.number}>
                  {l.name}: <strong>{l.number}</strong>
                </li>
              ))}
            </ul>
          </div>
        )}
        {note && <p className="text-muted text-center text-xs">{note}</p>}
      </div>
      <form onSubmit={send} className="border-border flex gap-2 border-t p-2">
        <label htmlFor="preview-input" className="sr-only">
          Message {draft.name}
        </label>
        <input
          id="preview-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={2000}
          disabled={full}
          placeholder={full ? "Preview limit reached — save to keep chatting" : `Say hi to ${draft.name}…`}
          className="bg-bg border-border focus:border-text min-w-0 flex-1 rounded-lg border px-3 text-sm focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !input.trim() || full}
          aria-label="Send"
          className="bg-primary text-on-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-lg disabled:opacity-40"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

function Bubble({ role, text, typing }: { role: "user" | "assistant"; text: string; typing?: boolean }) {
  return (
    <div className={cn("flex", role === "user" && "justify-end")}>
      <div
        className={cn(
          "max-w-[85%] rounded-xl px-3 py-2 leading-relaxed whitespace-pre-wrap",
          role === "user" ? "bg-text text-bg rounded-br-sm" : "bg-surface-2 rounded-tl-sm",
        )}
      >
        {typing ? <span className="text-muted">…</span> : <MessageText text={text} />}
      </div>
    </div>
  );
}
