"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Minimal types for the Web Speech API (not in TypeScript's DOM lib everywhere). */
type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const voiceInputSupported = () => recognitionCtor() !== null;

export type VoiceButtonProps = {
  /** Called with the running transcript (final=false) and once more when speech ends (final=true). */
  onTranscript: (text: string, final: boolean) => void;
  /** Called when listening starts, e.g. to stop the tutor speaking. */
  onStart?: () => void;
  disabled?: boolean;
  className?: string;
  /** BCP-47 language tag. */
  lang?: string;
};

/**
 * Tap to talk, tap again (or pause) to stop. Uses the browser's speech recognition;
 * renders nothing where it's unsupported (e.g. Firefox).
 */
export function VoiceButton({
  onTranscript,
  onStart,
  disabled,
  className,
  lang = "en-US",
}: VoiceButtonProps) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const text = useRef("");
  const cb = useRef(onTranscript);
  cb.current = onTranscript;

  useEffect(() => {
    setSupported(voiceInputSupported());
    return () => rec.current?.abort();
  }, []);

  if (!supported) return null;

  function start() {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    setError(null);
    text.current = "";
    const r = new Ctor();
    r.lang = lang;
    r.interimResults = true;
    r.continuous = false;
    r.onresult = (e) => {
      let finalText = "";
      let interim = "";
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText += res[0].transcript;
        else interim += res[0].transcript;
      }
      text.current = (finalText + interim).trim();
      cb.current(text.current, false);
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed")
        setError("Microphone blocked. Allow it in your browser's site settings to talk to your tutor.");
      else if (e.error === "no-speech") setError("I didn't hear anything. Tap the mic and try again.");
      else if (e.error !== "aborted") setError("Voice input stopped. Try again.");
    };
    r.onend = () => {
      setListening(false);
      rec.current = null;
      if (text.current) cb.current(text.current, true);
    };
    rec.current = r;
    try {
      r.start();
      setListening(true);
      onStart?.();
    } catch {
      setError("Voice input couldn't start. Try again.");
    }
  }

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        disabled={disabled}
        onClick={() => (listening ? rec.current?.stop() : start())}
        aria-pressed={listening}
        aria-label={listening ? "Stop listening" : "Speak your message"}
        title={listening ? "Stop listening" : "Speak your message"}
        className={cn(
          "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-50",
          listening ? "animate-pulse bg-red-600 text-white" : "hover:bg-surface-2 text-muted hover:text-text",
          className,
        )}
      >
        <MicIcon />
      </button>
      {error && (
        <span
          role="alert"
          className="bg-surface border-border absolute bottom-12 left-0 z-10 w-64 rounded-lg border p-2 text-xs shadow"
        >
          {error}
        </span>
      )}
    </span>
  );
}

function MicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" strokeLinecap="round" />
    </svg>
  );
}
