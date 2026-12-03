export type FooterLink = { label: string; href: string };

export const FOOTER_NAV: { title: string; links: FooterLink[] }[] = [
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
