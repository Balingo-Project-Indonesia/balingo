import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { WatermarkBackground } from "@/components/landing/watermark-background";
import { TopNavbar } from "@/components/layout/top-navbar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LoginPlaceholderPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white text-balingo-ink">
      <WatermarkBackground />
      <TopNavbar />

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-2xl border-2 border-balingo-divider bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-balingo-green/10 text-balingo-green">
            <LockKeyhole className="h-7 w-7" aria-hidden="true" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-balingo-green sm:text-3xl">
            Masuk ke Balingo
          </h1>

          <p className="mt-3 text-[15px] leading-relaxed text-balingo-ink sm:text-[17px]">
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
