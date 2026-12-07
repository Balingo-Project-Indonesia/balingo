import Image from "next/image";
import Link from "next/link";

import { RiveAnimation } from "@/components/rive-animation";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section>
      <div className="mx-auto grid w-full max-w-300 items-center gap-10 px-6 pt-12 pb-16 lg:grid-cols-2 lg:gap-0 lg:pt-4 lg:pb-44">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="max-w-[26rem] text-3xl leading-[1.2] font-bold sm:text-4xl lg:text-[2.75rem]">
            Cara gratis, seru, dan mudah untuk belajar aksara Bali!
          </h1>
          <Button asChild variant="brand" size="xl" className="mt-10 lg:mt-21">
            <Link href="/belajar">Mulai belajar</Link>
          </Button>
        </div>
        <RiveAnimation
          src="/assets/animations/nala-hero.riv"
          stateMachine="Nala1"
          label="Nala, maskot kura-kura Balingo, tersenyum"
          className="mx-auto aspect-square w-full max-w-80 sm:max-w-md lg:mr-0 lg:max-w-[570px]"
          fallback={
            <Image
              src="/assets/mascots/balingo-nala.webp"
              alt="Nala, maskot kura-kura Balingo, tersenyum"
              width={570}
              height={570}
              className="mx-auto w-full max-w-80 sm:max-w-md lg:mr-0 lg:max-w-[570px]"
            />
          }
        />
      </div>
    </section>
  );
}
