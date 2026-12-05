import { ArrowLeft, LockKeyhole } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Masuk | Balingo",
};

// Placeholder until student sign-in (Username / NIS and PIN) is built.
export default function LoginPlaceholderPage() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip bg-[url(/assets/backgrounds/background-balingo.webp)] bg-size-[1452px_auto] bg-top bg-repeat">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-2xl border-2 border-divider bg-card p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <LockKeyhole className="size-7" aria-hidden="true" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-brand sm:text-3xl">Masuk ke Balingo</h1>

          <p className="mt-3 text-[15px] leading-relaxed sm:text-[17px]">
            Halaman autentikasi siswa menggunakan akun{" "}
            <span className="font-semibold">Username / NIS dan PIN</span> sedang disiapkan untuk
            tahap integrasi berikutnya.
          </p>

          <Button asChild variant="brand" size="xl" className="mt-7 w-full gap-2">
            <Link href="/">
              <ArrowLeft className="size-5" aria-hidden="true" />
              Kembali ke Beranda
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
