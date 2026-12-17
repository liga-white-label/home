export const tenantConfig = {
  brand: {
    name: process.env.NEXT_PUBLIC_BRAND_NAME ?? "Liga CUBB",
    subtitle:
      process.env.NEXT_PUBLIC_BRAND_SUBTITLE ??
      "Club Universitario de Bahía Blanca",
    // Short phrase shown under the brand in the footer. Optional.
    tagline: process.env.NEXT_PUBLIC_BRAND_TAGLINE ?? null,
    // "||" (no "??"): valores hex como "#000000" quedan vacíos si el .env no
    // los envuelve en comillas (dotenv corta desde el "#" como si fuera un
    // comentario) — "??" no cae al default ante un string vacío, "||" sí.
    primaryColor: process.env.NEXT_PUBLIC_PRIMARY_COLOR || "#A60000",
    secondaryColor: process.env.NEXT_PUBLIC_SECONDARY_COLOR || "#0C0C0C",
    gradientColor: process.env.NEXT_PUBLIC_GRADIENT_COLOR || "180,0,0",
    logoPath:
      process.env.NEXT_PUBLIC_LOGO_PATH ?? "/assets/logo_2025.png",
    logoWidth: Number(process.env.NEXT_PUBLIC_LOGO_WIDTH ?? 200),
    logoHeight: Number(process.env.NEXT_PUBLIC_LOGO_HEIGHT ?? 100),
    // Íconos usados al instalar el sitio como app (PWA). Deben ser PNG
    // cuadrados de exactamente estos tamaños, con "safe zone" para maskable.
    pwaIcon192Path:
      process.env.NEXT_PUBLIC_PWA_ICON_192 ??
      "/web-app-manifest-192x192.png",
    pwaIcon512Path:
      process.env.NEXT_PUBLIC_PWA_ICON_512 ??
      "/web-app-manifest-512x512.png",
  },
  contact: {
    instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "ligacubb",
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
      "https://www.instagram.com/ligacubb",
    email: process.env.NEXT_PUBLIC_EMAIL ?? "ligacubb@gmail.com",
  },
  home: {
    heroVideoPath:
      process.env.NEXT_PUBLIC_HERO_VIDEO_PATH ?? null,
    heroBannerPath:
      process.env.NEXT_PUBLIC_HERO_BANNER_PATH ?? null,
    categoryBannerPath:
      process.env.NEXT_PUBLIC_CATEGORY_BANNER_PATH ??
      "/assets/category_banner.jpg",
    seasonLabel:
      process.env.NEXT_PUBLIC_SEASON_LABEL ?? "Temporada",
    /**
     * Slides shown on the home page carousel.
     * Each entry maps to a category by name + gender as they come from the API.
     * Set NEXT_PUBLIC_HOME_SLIDES to a JSON array to override, e.g.:
     * '[{"title":"Cat A Masculina","imagePath":"/assets/cat_a_mas.jpg","categoryName":"A","gender":"male"}]'
     */
    slides: parseSlides(process.env.NEXT_PUBLIC_HOME_SLIDES),
  },
  meta: {
    siteTitle: process.env.NEXT_PUBLIC_SITE_TITLE ?? "Liga CUBB",
    copyrightYear: process.env.NEXT_PUBLIC_COPYRIGHT_YEAR ?? "2025",
  },
};

export interface HomeSlide {
  title: string;
  imagePath: string;
  categoryName: string;
  gender: "male" | "female";
  link?: string;
}

function parseSlides(raw: string | undefined): HomeSlide[] {
  if (raw) {
    try {
      return JSON.parse(raw) as HomeSlide[];
    } catch {
      console.warn("NEXT_PUBLIC_HOME_SLIDES is not valid JSON — using category defaults");
    }
  }
  return [];
}
