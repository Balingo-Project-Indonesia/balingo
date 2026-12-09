import Image from "next/image";
import Link from "next/link";

import { type RiveCrop, RiveAnimation } from "@/components/rive-animation";
import { Button } from "@/components/ui/button";

// Shapes and offsets come from the reference design, measured on a 1452 × 1083 stage.
const WAVE_PATH =
  "M-6.87 3419.77C131.475 3456.84 236.298 3531.7 345.901 3604.55C455.342 3677.29 569.581 3748.05 726.834 3777.36C854.914 3757.92 982.521 3684.89 1106.55 3608.99C1230.83 3532.95 1351.53 3454.02 1465.37 3423.52L1466 3423.35V3783H-7.5V3419.6Z";
const BOOK_REST_PATH = "M422.5 3783H1031.5V3680H422.5Z";

// A square view of the 1114 × 711 artboard that puts the book exactly where the square
// illustration had it (cover edge spanning 29.5%–70.5% wide, bottom at 75.3%), on the book rest.
const AKSARA_BOOK_CROP: RiveCrop = {
  artboard: { width: 1114, height: 711 },
  view: { x: -15, y: -176, width: 1143, height: 1143 },
};

export function CtaSection() {
  return (
    <section className="relative mt-4 overflow-hidden lg:mt-0 lg:aspect-1452/1083">
      <div className="relative z-10 mx-auto flex w-full max-w-300 flex-col items-center px-6 pt-16 text-center lg:pt-[14.53%]">
        <h2 className="text-4xl leading-[1.15] font-bold text-brand sm:text-5xl lg:text-[4rem]">
          <span className="sm:block">Belajar aksara Bali</span>{" "}
          <span className="sm:block">kapan saja, di mana saja</span>
        </h2>
        <Button
          asChild
          variant="brand"
          size="xl"
          className="mt-8 lg:w-full lg:max-w-[489px] lg:rounded-2xl lg:py-5 lg:text-[1.75rem]"
        >
          <Link href="/login">Mulai belajar</Link>
        </Button>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-[-10%] aspect-1452/1083 lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto"
      >
        <svg
          viewBox="-7.5 3419.6 1473.5 363.4"
          overflow="visible"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-px h-[calc(33.6%+1px)] w-full text-primary"
        >
          <path d={WAVE_PATH} fill="currentColor" />
          <path d={BOOK_REST_PATH} fill="currentColor" />
        </svg>
        <RiveAnimation
          src="/assets/animations/aksara-book.riv"
          stateMachine="landing4SM"
          crop={AKSARA_BOOK_CROP}
          className="absolute top-0 left-[3.75%] w-[92.5%]"
          fallback={
            <Image
              src="/assets/illustrations/balingo-aksara-book.webp"
              alt=""
              width={1343}
              height={1343}
              sizes="(min-width: 1452px) 1343px, 92vw"
              className="absolute top-0 left-[3.75%] w-[92.5%]"
            />
          }
        />
      </div>
    </section>
  );
}
