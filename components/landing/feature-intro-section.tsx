import Image from "next/image";
import { LANDING_ASSETS } from "@/lib/assets";

/**
 * Centered value proposition section highlighting bite-sized, leveled Aksara Bali lessons.
 */
export function FeatureIntroSection() {
  return (
    <section id="gratis-seru-mudah">
      <div className="mx-auto flex max-w-288 flex-col items-center px-5 pt-14 pb-12 text-center sm:px-8 sm:pt-24 sm:pb-16 lg:px-6 lg:pt-28 lg:pb-20">
        <Image
          src={LANDING_ASSETS.nalaTrees}
          alt="Nala bersemangat di antara pepohonan"
          width={875}
          height={573}
          className="h-auto w-full max-w-[330px] object-contain sm:max-w-140 lg:max-w-195 xl:max-w-[850px]"
        />
        <h2 className="mt-6 text-[32px] font-bold leading-[1.15] text-balingo-green sm:mt-8 sm:text-[42px] lg:text-[50px]">
          gratis. seru. mudah
        </h2>
        <p className="mt-4 max-w-lg text-[15px] leading-[1.55] text-balingo-ink sm:text-[17px]">
          Belajar dengan balingo itu seru! Dengan pelajaran singkat, kamu akan
          mendapat poin dan membuka level baru sambil belajar aksara Bali yang
          sesungguhnya.
        </p>
      </div>
    </section>
  );
}
