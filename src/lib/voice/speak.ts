"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pickVoice, speechChunks, stripMarkdown } from "./speech-text";

/** Text-to-speech of tutor replies with the browser's built-in voices (no paid API). */

export const speechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

const RATE_KEY = "sippa.voice.rate";
export const RATES = [0.8, 1, 1.2, 1.5] as const;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  const now = synth.getVoices();
  if (now.length) return Promise.resolve(now);
  // Chrome fills the list asynchronously.
  return new Promise((resolve) => {
    const done = () => resolve(synth.getVoices());
    synth.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1500);
  });
}

/** Speaks a reply (Markdown/LaTeX stripped) in the tutor's voice. Stops on unmount. */
export function useSpeaker(tutorId: string) {
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRateState] = useState<number>(1);
  const token = useRef(0);

  useEffect(() => {
    const saved = Number(localStorage.getItem(RATE_KEY));
    if (RATES.includes(saved as (typeof RATES)[number])) setRateState(saved);
    return () => {
      if (speechSupported()) window.speechSynthesis.cancel();
    };
  }, []);

  const setRate = useCallback((r: number) => {
    setRateState(r);
    localStorage.setItem(RATE_KEY, String(r));
  }, []);

  const stop = useCallback(() => {
    token.current++;
    if (speechSupported()) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    async (markdown: string) => {
      if (!speechSupported()) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const mine = ++token.current;
      const voice = pickVoice(await loadVoices(), tutorId);
      if (mine !== token.current) return;
      const chunks = speechChunks(stripMarkdown(markdown));
      if (!chunks.length) return;
      setSpeaking(true);
      chunks.forEach((text, i) => {
        const u = new SpeechSynthesisUtterance(text);
        if (voice) {
          u.voice = voice;
          u.lang = voice.lang;
        } else u.lang = "en-US";
        u.rate = rate;
        if (i === chunks.length - 1) u.onend = u.onerror = () => mine === token.current && setSpeaking(false);
        synth.speak(u);
      });
    },
    [tutorId, rate],
  );

  return { speak, stop, speaking, rate, setRate, supported: speechSupported() };
}
