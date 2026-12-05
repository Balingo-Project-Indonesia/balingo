import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { LANDING_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * Hero section introducing Balingo with primary CTA to /login and Nala mascot illustration.
 */
export function HeroSection() {
  return (
    <section id="hero" className="border-b border-[#AFA9A9]">
      <div className="mx-auto grid max-w-[1152px] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[680px] lg:grid-cols-12 lg:gap-10 lg:px-6 lg:py-20">
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <h1 className="max-w-[460px] text-[30px] font-bold leading-[1.2] tracking-tight text-[#353B45] sm:text-[38px] lg:text-[45px]">
            Cara gratis, seru, dan mudah untuk belajar aksara Bali!
          </h1>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "balingo", size: "hero" }),
              "mt-7 sm:mt-9",
            )}
          >
            MULAI BELAJAR
          </Link>
        </div>

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <Image
            src={LANDING_ASSETS.nalaHero}
            alt="Nala, maskot Balingo menyapa dengan ramah"
            width={570}
            height={570}
            priority
            fetchPriority="high"
            className="h-auto w-[240px] object-contain sm:w-[340px] lg:w-[480px] xl:w-[540px]"
          />
        </div>
      </div>
    </section>
  );
}
