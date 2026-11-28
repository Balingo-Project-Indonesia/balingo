import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LANDING_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

export default function LoginPlaceholderPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white text-[#353B45]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-repeat-y bg-top opacity-100"
        style={{
          backgroundImage: `url(${LANDING_ASSETS.bgPattern})`,
          backgroundSize: "min(100%, 1452px) auto",
        }}
      />

      <header className="relative z-10 border-b border-[#AFA9A9]">
        <div className="mx-auto flex h-[72px] max-w-[1152px] items-center px-5 sm:h-[89px] sm:px-8 lg:px-6">
          <Link
            href="/"
            aria-label="Beranda Balingo"
            className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#609E39] focus-visible:ring-offset-2"
          >
            <Image
              src={LANDING_ASSETS.logoGreen}
              alt="Balingo"
              width={171}
              height={52}
              priority
              className="h-9 w-auto sm:h-11 lg:h-[50px]"
            />
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-2xl border-2 border-[#AFA9A9] bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#609E39]/10 text-[#609E39]">
            <LockKeyhole className="h-7 w-7" aria-hidden="true" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#609E39] sm:text-3xl">
            Masuk ke Balingo
          </h1>

          <p className="mt-3 text-[15px] leading-relaxed text-[#353B45] sm:text-[17px]">
            Halaman autentikasi siswa menggunakan akun{" "}
            <span className="font-semibold">Username / NIS dan PIN</span>{" "}
            sedang disiapkan untuk tahap integrasi berikutnya.
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "balingo", size: "default" }),
                "w-full gap-2 rounded-[15px] py-3.5 text-base",
              )}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
