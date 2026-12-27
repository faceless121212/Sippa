"use client";

import { useRef, useState } from "react";
import { ImageIcon } from "@/components/icons";
import { downscaleImage, type DownscaledImage } from "@/lib/image-downscale";
import { VoiceButton } from "./VoiceButton";

export type PendingPhoto = DownscaledImage;

/**
 * Buttons beside the chat input. Add new composer tools here (e.g. a voice button that calls
 * `onText(transcript)`), so ChatView only passes callbacks and doesn't grow.
 */
export function ComposerTools({
  busy,
  photosEnabled,
  onPhoto,
  onVoiceStart,
  onVoiceFinal,
}: {
  busy: boolean;
  /** Homework photos are for tutors only. */
  photosEnabled: boolean;
  onPhoto: (photo: PendingPhoto) => void;
  /** Inserts text into the input (for tools that produce text, like voice). */
  onText: (text: string) => void;
  /** Mic started: stop reading the last reply aloud. */
  onVoiceStart?: () => void;
  /** A finished voice transcript. */
  onVoiceFinal?: (text: string) => void;
}) {
  const file = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(false);

  const pick = async (f: File | undefined) => {
    if (!f) return;
    setError(null);
    setWorking(true);
    try {
      onPhoto(await downscaleImage(f));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setWorking(false);
      if (file.current) file.current.value = "";
    }
  };

  const voice = onVoiceFinal ? (
    <VoiceButton
      disabled={busy}
      onStart={onVoiceStart}
      onTranscript={(t, final) => {
        if (final) onVoiceFinal(t);
      }}
    />
  ) : null;
  if (!photosEnabled) return voice;
  return (
    <div className="relative flex shrink-0 items-end">
      {voice}
      <input
        ref={file}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => pick(e.target.files?.[0])}
      />
      <button
        type="button"
        disabled={busy || working}
        onClick={() => file.current?.click()}
        aria-label="Add a photo of your homework"
        title="Photo of your homework"
        className="text-muted hover:text-text hover:bg-surface-2 flex h-10 w-10 items-center justify-center rounded-xl disabled:opacity-40"
      >
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </button>
      {error && (
        <p
          role="alert"
          className="bg-surface border-border absolute bottom-12 left-0 w-60 rounded-lg border p-2 text-xs"
        >
          {error}
        </p>
      )}
    </div>
  );
}
