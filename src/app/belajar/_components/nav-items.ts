export type NavItem = {
  label: string;
  href: string;
  // Display size per icon, measured from the reference design; the sources differ in aspect ratio.
  icon: { src: string; width: number; height: number };
};

// TODO(routes): /latihan and /misi do not exist yet, and the footer's "Misi Kami" also uses /misi.
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Belajar",
    href: "/belajar",
    icon: { src: "/assets/icons/belajar-icon.webp", width: 38, height: 34 },
  },
  {
    label: "Latihan",
    href: "/latihan",
    icon: { src: "/assets/icons/latihan-icon.webp", width: 28, height: 28 },
  },
  {
    label: "Misi",
    href: "/misi",
    icon: { src: "/assets/icons/misi-icon.webp", width: 26, height: 26 },
  },
];

export function isCurrentSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
