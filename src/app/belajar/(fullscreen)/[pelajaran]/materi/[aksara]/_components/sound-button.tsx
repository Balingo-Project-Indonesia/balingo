import { Volume2 } from "lucide-react";

// TODO(audio): enable once verified recordings exist; playback needs a client component.
export function SoundButton({ latin }: { latin: string }) {
  return (
    <button
      type="button"
      disabled
      aria-label={`Suara ${latin} belum tersedia`}
      title="Suara belum tersedia"
      className="flex size-14 items-center justify-center rounded-full bg-sound-button text-sound-button-foreground opacity-50 shadow-[0_4px_0_var(--sound-button-edge)] md:size-32 md:shadow-[0_8px_0_var(--sound-button-edge)]"
    >
      <Volume2 aria-hidden="true" strokeWidth={2.5} className="size-7 md:size-16" />
    </button>
  );
}
