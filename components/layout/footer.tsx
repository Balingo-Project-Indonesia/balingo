import Image from "next/image";
import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/landing/social-icons";
import { LANDING_ASSETS } from "@/lib/assets";

const ABOUT_LINKS = [
  { label: "Misi Kami", href: "#gratis-seru-mudah" },
  { label: "Fitur-fitur", href: "#tetap-termotivasi" },
  { label: "Kurikulum", href: "#mulai-belajar" },
] as const;

const SUPPORT_ITEMS = [
  "Pusat Bantuan",
  "Komunitas",
  "Hubungi Kami",
  "Kebijakan Privasi",
] as const;

/**
 * Sage-green (#596A5F) site footer with white brand logo, section links, and support info.
 */
export function Footer() {
  return (
    <footer id="dukungan" className="relative z-10 -mt-px bg-balingo-sage text-white">
      <div className="mx-auto max-w-288 px-5 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-6 lg:pt-14 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand & Social */}
          <div className="md:col-span-5 lg:col-span-6">
            <Link
              href="/"
              aria-label="Beranda Balingo"
              className="inline-flex min-h-11 min-w-11 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-balingo-sage"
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
            {/* TODO: Ubah menjadi tautan <a> setelah URL akun media sosial resmi Balingo tersedia */}
            <div className="mt-5 flex items-center gap-4 text-white">
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10"
                aria-label="Facebook Balingo (segera hadir)"
                title="Facebook Balingo (segera hadir)"
              >
                <FacebookIcon />
              </span>
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10"
                aria-label="Instagram Balingo (segera hadir)"
                title="Instagram Balingo (segera hadir)"
              >
                <InstagramIcon />
              </span>
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10"
                aria-label="LinkedIn Balingo (segera hadir)"
                title="LinkedIn Balingo (segera hadir)"
              >
                <LinkedInIcon />
              </span>
            </div>
          </div>

          {/* Footer Columns */}
          <nav
            aria-label="Navigasi Footer"
            className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end lg:col-span-6"
          >
            <div>
              <h3 className="mb-3 text-[17px] font-bold text-balingo-footer-heading">
                Tentang Kami
              </h3>
              <ul className="space-y-1">
                {ABOUT_LINKS.map((item) => (
                  <li key={item.label} className="-my-1.5">
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-[15px] text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-[17px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[17px] font-bold text-balingo-footer-heading">
                Dukungan
              </h3>
              {/* TODO: Ubah menjadi <Link> setelah halaman Pusat Bantuan, Komunitas, Hubungi Kami, dan Kebijakan Privasi dibuat */}
              <ul className="space-y-2.5">
                {SUPPORT_ITEMS.map((label) => (
                  <li
                    key={label}
                    className="text-[15px] text-white sm:text-[17px]"
                  >
                    {label}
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
  );
}
