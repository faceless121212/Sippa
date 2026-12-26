"use client";

import { useEffect, useState } from "react";
import { RATES, speechSupported } from "@/lib/voice/speak";
import { voiceInputSupported } from "./VoiceButton";
import { cn } from "@/lib/utils";

const KEY = "sippa.voice.mode";

/** Persisted on/off switch for voice mode (spoken questions auto-send, replies are read aloud). */
export function useVoiceMode(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(localStorage.getItem(KEY) === "1"), []);
  return [
    on,
    (v: boolean) => {
      setOn(v);
      localStorage.setItem(KEY, v ? "1" : "0");
    },
  ];
}

export type VoiceModeToggleProps = {
  on: boolean;
  onChange: (on: boolean) => void;
  /** Reading speed, from useSpeaker(). */
  rate: number;
  onRateChange: (rate: number) => void;
  speaking?: boolean;
  onStopSpeaking?: () => void;
  className?: string;
};

/** Header control: voice mode on/off, reading speed, and a stop button while the tutor speaks. */
export function VoiceModeToggle({
  on,
  onChange,
  rate,
  onRateChange,
  speaking,
  onStopSpeaking,
  className,
}: VoiceModeToggleProps) {
  const [supported, setSupported] = useState(false);
  useEffect(() => setSupported(speechSupported() || voiceInputSupported()), []);
  if (!supported) return null;
  return (
    <div className={cn("flex items-center gap-1 text-xs", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => onChange(!on)}
        title="Voice mode: speak your questions and hear the answers"
        className={cn(
          "flex h-8 items-center gap-1.5 rounded-full border px-3 font-semibold",
          on ? "border-primary bg-primary text-black" : "border-border hover:bg-surface-2",
        )}
      >
        <span aria-hidden="true">🎙️</span> Voice {on ? "on" : "off"}
      </button>
      {on && (
        <label className="text-muted flex items-center gap-1">
          <span className="sr-only">Reading speed</span>
          <select
            value={rate}
            onChange={(e) => onRateChange(Number(e.target.value))}
            className="border-border bg-surface h-8 rounded-full border px-2"
          >
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
        </label>
      )}
      {speaking && onStopSpeaking && (
        <button
          type="button"
          onClick={onStopSpeaking}
          className="border-border hover:bg-surface-2 h-8 rounded-full border px-3 font-semibold"
        >
          Stop reading
        </button>
      )}
    </div>
  );
}
