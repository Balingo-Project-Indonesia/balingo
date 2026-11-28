import Image from "next/image";
import Link from "next/link";
import { HillTransition } from "@/components/landing/hill-transition";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/landing/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { LANDING_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

const ABOUT_LINKS = [
  { label: "Misi Kami", href: "#gratis-seru-mudah" },
  { label: "Fitur-fitur", href: "#tetap-termotivasi" },
  { label: "Kurikulum", href: "#mulai-belajar" },
] as const;

const SUPPORT_LINKS = [
  { label: "Pusat Bantuan", href: "#dukungan" },
  { label: "Komunitas", href: "#dukungan" },
  { label: "Hubungi Kami", href: "#dukungan" },
  { label: "Kebijakan Privasi", href: "#dukungan" },
] as const;

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-[#353B45]">
      {/* Sections 1-5 wrapped together so the Aksara Bali watermark covers the light canvas only */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-repeat-y bg-top opacity-100"
          style={{
            backgroundImage: `url(${LANDING_ASSETS.bgPattern})`,
            backgroundSize: "min(100%, 1452px) auto",
          }}
        />

        {/* 1. Top Navbar */}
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

        <main className="relative z-10">
          {/* 2. Hero Section */}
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
                  className="h-auto w-[240px] object-contain sm:w-[340px] lg:w-[480px] xl:w-[540px]"
                />
              </div>
            </div>
          </section>

          {/* 3. Section "gratis. seru. mudah" */}
          <section id="gratis-seru-mudah">
            <div className="mx-auto flex max-w-[1152px] flex-col items-center px-5 pt-14 pb-12 text-center sm:px-8 sm:pt-24 sm:pb-16 lg:px-6 lg:pt-28 lg:pb-20">
              <Image
                src={LANDING_ASSETS.nalaTrees}
                alt="Nala bersemangat di antara pepohonan"
                width={875}
                height={573}
                className="h-auto w-full max-w-[330px] object-contain sm:max-w-[560px] lg:max-w-[780px] xl:max-w-[850px]"
              />
              <h2 className="mt-6 text-[32px] font-bold leading-[1.15] text-[#609E39] sm:mt-8 sm:text-[42px] lg:text-[50px]">
                gratis. seru. mudah
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.55] text-[#353B45] sm:text-[17px]">
                Belajar dengan balingo itu seru! Dengan pelajaran singkat, kamu
                akan mendapat poin dan membuka level baru sambil belajar aksara
                Bali yang sesungguhnya.
              </p>
            </div>
          </section>

          {/* 4. Section "tetap termotivasi" */}
          <section id="tetap-termotivasi">
            <div className="mx-auto grid max-w-[1152px] grid-cols-1 items-center gap-6 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:px-6 lg:py-24">
              <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
                <h2 className="text-[32px] font-bold leading-[1.15] text-[#609E39] sm:text-[42px] lg:text-[50px]">
                  tetap termotivasi
                </h2>
                <p className="mt-4 max-w-[470px] text-[15px] leading-[1.55] text-[#353B45] sm:text-[17px]">
                  Kami memudahkan untuk membentuk kebiasaan belajar aksara Bali
                  dengan fitur seperti game, tantangan seru, dan pengingat dari
                  maskot ramah kami.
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

          {/* 5. Bottom CTA + Hill Transition */}
          <section id="mulai-belajar" className="pt-14 sm:pt-20 lg:pt-28">
            <div className="relative z-20 mx-auto flex max-w-[820px] flex-col items-center px-5 text-center sm:px-8">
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
        </main>
      </div>

      {/* 6. Footer */}
      <footer id="dukungan" className="relative z-10 -mt-px bg-[#596A5F] text-white">
        <div className="mx-auto max-w-[1152px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-6 lg:pt-14 lg:pb-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand & Social */}
            <div className="md:col-span-5 lg:col-span-6">
              <Link
                href="/"
                aria-label="Beranda Balingo"
                className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#596A5F]"
              >
                <Image
                  src={LANDING_ASSETS.logoWhite}
                  alt="Balingo"
                  width={117}
                  height={35}
                  className="h-9 w-auto"
                />
              </Link>
              <p className="mt-4 max-w-[290px] text-[15px] leading-[1.45] text-white sm:text-[17px]">
                Platform untuk belajar aksara Bali secara komprehensif dengan
                perpaduan budaya dan edukasi yang modern.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#dukungan"
                  aria-label="Facebook Balingo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="#dukungan"
                  aria-label="Instagram Balingo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="#dukungan"
                  aria-label="LinkedIn Balingo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>

            {/* Footer Columns */}
            <nav
              aria-label="Navigasi Footer"
              className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end lg:col-span-6"
            >
              <div>
                <h3 className="mb-3 text-[17px] font-bold text-[#211F1F]">
                  Tentang Kami
                </h3>
                <ul className="space-y-1">
                  {ABOUT_LINKS.map((item) => (
                    <li key={item.label} className="-my-1.5">
                      <a
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center text-[15px] text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-[17px]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 text-[17px] font-bold text-[#211F1F]">
                  Dukungan
                </h3>
                <ul className="space-y-1">
                  {SUPPORT_LINKS.map((item) => (
                    <li key={item.label} className="-my-1.5">
                      <a
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center text-[15px] text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-[17px]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          <div className="mt-8 border-t border-white/30 pt-6">
            <p className="text-[13px] text-white">
              © 2026 balingo. All rights reserved. Made with Love for Balinese
              culture.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
