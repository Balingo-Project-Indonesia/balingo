import { LANDING_ASSETS } from "@/lib/assets";

/**
 * Subtle Aksara Bali watermark pattern layered behind light-surface sections.
 */
export function WatermarkBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 bg-repeat-y bg-top opacity-100"
      style={{
        backgroundImage: `url(${LANDING_ASSETS.bgPattern})`,
        backgroundSize: "min(100%, 1452px) auto",
      }}
    />
  );
}
