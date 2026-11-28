const ASSET_BASE_URL = (process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

/**
 * Resolves a relative asset key (e.g. `assets/landing/nala-hero.png`) into a
 * public URL (`/assets/landing/nala-hero.png` or a configured CDN base URL).
 */
export function resolveAssetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, "");
  return ASSET_BASE_URL ? `${ASSET_BASE_URL}/${cleanPath}` : `/${cleanPath}`;
}

export const LANDING_ASSET_KEYS = {
  logoGreen: "assets/landing/logo-green.svg",
  logoWhite: "assets/landing/logo-white.svg",
  nalaHero: "assets/landing/nala-hero.png",
  nalaTrees: "assets/landing/nala-trees.png",
  nalaBook: "assets/landing/nala-book.png",
  openBook: "assets/landing/open-book.png",
  bgPattern: "assets/landing/bg-pattern.png",
} as const;

export const LANDING_ASSETS = {
  logoGreen: resolveAssetUrl(LANDING_ASSET_KEYS.logoGreen),
  logoWhite: resolveAssetUrl(LANDING_ASSET_KEYS.logoWhite),
  nalaHero: resolveAssetUrl(LANDING_ASSET_KEYS.nalaHero),
  nalaTrees: resolveAssetUrl(LANDING_ASSET_KEYS.nalaTrees),
  nalaBook: resolveAssetUrl(LANDING_ASSET_KEYS.nalaBook),
  openBook: resolveAssetUrl(LANDING_ASSET_KEYS.openBook),
  bgPattern: resolveAssetUrl(LANDING_ASSET_KEYS.bgPattern),
} as const;
