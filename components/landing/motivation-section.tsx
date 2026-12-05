import Image from "next/image";
import { LANDING_ASSETS } from "@/lib/assets";

/**
 * Two-column motivation section pairing habit-building copy with Nala reading illustration.
 */
export function MotivationSection() {
  return (
    <section id="tetap-termotivasi">
      <div className="mx-auto grid max-w-[1152px] grid-cols-1 items-center gap-6 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:px-6 lg:py-24">
        <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
          <h2 className="text-[32px] font-bold leading-[1.15] text-[#609E39] sm:text-[42px] lg:text-[50px]">
            tetap termotivasi
          </h2>
          <p className="mt-4 max-w-[470px] text-[15px] leading-[1.55] text-[#353B45] sm:text-[17px]">
            Kami memudahkan untuk membentuk kebiasaan belajar aksara Bali dengan
            fitur seperti game, tantangan seru, dan pengingat dari maskot ramah
            kami.
          </p>
        </div>

        <div className="flex justify-center lg:col-span-7 lg:justify-end">
          <Image
            src={LANDING_ASSETS.nalaBook}
            alt="Nala membaca buku aksara Bali"
            width={903}
            height={903}
            className="-my-6 h-auto w-full max-w-[340px] object-contain sm:-my-10 sm:max-w-[480px] lg:-my-16 lg:max-w-[680px] xl:max-w-[740px]"
          />
        </div>
      </div>
    </section>
  );
}
