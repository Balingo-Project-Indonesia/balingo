import Image from "next/image";

import { RiveAnimation } from "@/components/rive-animation";

export function MotivationSection() {
  return (
    <section className="mx-auto grid w-full max-w-300 items-center gap-6 px-6 pt-16 lg:grid-cols-[29.5rem_minmax(0,1fr)] lg:gap-0 lg:pt-6">
      <div className="relative z-10 text-center lg:text-left">
        <h2 className="text-3xl leading-tight font-bold text-brand sm:text-4xl lg:text-5xl">
          Tetap termotivasi
        </h2>
        <p className="mx-auto mt-4 max-w-118 lg:mx-0">
          Kami memudahkan untuk membentuk kebiasaan belajar aksara Bali dengan
          fitur seperti game, tantangan seru, dan pengingat dari maskot ramah
          kami.
        </p>
      </div>
      {/* In the reference the illustration tucks 100px under the text column and bleeds 123px past the container. */}
      <RiveAnimation
        src="/assets/animations/nala-reading.riv"
        stateMachine="landing2SM"
        label="Nala membaca buku sambil aksara Bali beterbangan di sekitarnya"
        className="mx-auto aspect-square w-full max-w-xl lg:-ml-25 lg:w-[calc(100%+223px)] lg:max-w-[903px]"
        fallback={
          <Image
            src="/assets/mascots/balingo-nala-reading.webp"
            alt="Nala membaca buku sambil aksara Bali beterbangan di sekitarnya"
            width={903}
            height={903}
            className="mx-auto w-full max-w-xl lg:-ml-25 lg:w-[calc(100%+223px)] lg:max-w-[903px]"
          />
        }
      />
    </section>
  );
}
