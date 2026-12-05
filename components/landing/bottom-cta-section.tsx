import Image from "next/image";
import Link from "next/link";
import { HillTransition } from "@/components/landing/hill-transition";
import { buttonVariants } from "@/components/ui/button";
import { LANDING_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * Bottom CTA section with open-book Aksara Bali composition and hill transition into Footer.
 */
export function BottomCtaSection() {
  return (
    <section id="mulai-belajar" className="pt-14 sm:pt-20 lg:pt-28">
      <div className="relative z-20 mx-auto flex max-w-[900px] flex-col items-center px-5 text-center sm:px-8">
        <h2 className="text-[32px] font-bold leading-[1.14] text-[#609E39] sm:text-[46px] lg:text-[65px]">
          belajar aksara Bali <br className="hidden sm:inline" />
          kapan saja, di mana saja
        </h2>
        <Link
          href="/login"
          className={cn(
            buttonVariants({ variant: "balingo", size: "ctaLarge" }),
            "mt-7 sm:mt-10",
          )}
        >
          MULAI BELAJAR
        </Link>
      </div>

      <div className="relative mt-2 sm:-mt-6 lg:-mt-[340px] xl:-mt-[400px]">
        <div className="pointer-events-none relative z-10 mx-auto aspect-[100/77] w-full max-w-[420px] select-none overflow-hidden sm:max-w-[680px] lg:max-w-[1080px] xl:max-w-[1260px]">
          <Image
            src={LANDING_ASSETS.openBook}
            alt="Buku terbuka dengan aksara Bali yang melayang"
            fill
            sizes="(max-width: 640px) 420px, (max-width: 1024px) 680px, 1260px"
            className="object-cover object-top"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
          <HillTransition />
        </div>
      </div>
    </section>
  );
}
