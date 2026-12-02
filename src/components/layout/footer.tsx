import Image from "next/image";
import Link from "next/link";

import { Logo } from "@/components/logo";

type FooterLink = { label: string; href: string };

const FOOTER_NAV: { title: string; links: FooterLink[] }[] = [
  {
    title: "Tentang Kami",
    links: [
      { label: "Misi Kami", href: "/misi" },
      { label: "Fitur-fitur", href: "/fitur" },
      { label: "Kurikulum", href: "/kurikulum" },
    ],
  },
  {
    title: "Dukungan",
    links: [
      { label: "Pusat Bantuan", href: "/bantuan" },
      { label: "Komunitas", href: "/komunitas" },
      { label: "Hubungi Kami", href: "/kontak" },
      { label: "Kebijakan Privasi", href: "/privasi" },
    ],
  },
];

// TODO(content): replace "#" with Balingo's real social media URLs.
const SOCIAL_LINKS: { label: string; href: string; icon: string }[] = [
  { label: "Balingo di Facebook", href: "#", icon: "/assets/icons/facebook.svg" },
  { label: "Balingo di Instagram", href: "#", icon: "/assets/icons/instagram.svg" },
  { label: "Balingo di LinkedIn", href: "#", icon: "/assets/icons/linkedin.svg" },
];

const linkFocus =
  "rounded-sm focus-visible:ring-3 focus-visible:ring-primary-foreground/60 focus-visible:outline-none";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto w-full max-w-300 px-6 pt-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <Logo className="h-[34px] w-auto" />
            <p className="mt-6 max-w-68 leading-snug">
              Platform untuk belajar aksara Bali secara komprehensif dengan
              perpaduan budaya dan edukasi yang modern.
            </p>
            <ul className="mt-6 -ml-[13px] flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className={`flex size-11 items-center justify-center opacity-90 hover:opacity-100 ${linkFocus}`}
                  >
                    <Image src={icon} alt="" width={18} height={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="grid grid-cols-2 gap-x-14 gap-y-8 md:mt-3"
          >
            {FOOTER_NAV.map((group) => (
              <div key={group.title}>
                <h2 className="font-semibold">{group.title}</h2>
                <ul className="mt-3 md:mt-6 md:space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`inline-block py-2.5 underline-offset-4 hover:underline md:py-0 ${linkFocus}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-7 border-t border-primary-foreground/40 py-8 text-[13px]">
          © 2026 balingo. All rights reserved. Made with Love for Balinese
          culture.
        </p>
      </div>
    </footer>
  );
}
