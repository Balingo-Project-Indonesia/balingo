import { Volume2 } from "lucide-react";

// TODO(audio): enable once verified recordings exist; playback needs a client component.
// Sized in cqw against the flashcard, like the step buttons.
export function SoundButton({ latin }: { latin: string }) {
  return (
    <button
      type="button"
      disabled
      aria-label={`Suara ${latin} belum tersedia`}
      title="Suara belum tersedia"
      className="flex size-[19cqw] items-center justify-center rounded-full bg-sound-button text-sound-button-foreground opacity-50 shadow-[0_1.2cqw_0_var(--sound-button-edge)]"
    >
      <Volume2 aria-hidden="true" strokeWidth={2.5} className="size-1/2" />
    </button>
  );
}
