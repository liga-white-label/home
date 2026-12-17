"use client";
import Link from "next/link";
import { tenantConfig } from "@/config/tenant";
import { useActiveCampeonatos } from "@/app/hooks/useActiveCampeonatos";
import { useAllEquiposQuery } from "@/repositories/EquipoRepository";
import { TabsEnum } from "@/app/components/categoria/CategoriaPageBase";
import { Team } from "@/app/models/Equipo";

const DARK_SHADE = "color-mix(in srgb, var(--color-primary) 78%, black)";

const developers = [
  { name: "Joaquin Franciscutti", link: "https://linkedin.com/in/jfranciscutti" },
  { name: "Julian Acttis", link: "https://linkedin.com/in/julian-acttis" },
];

// Teams are registered once per category: keep one entry per club shield.
const uniqueClubs = (teams: Team[] | undefined): Team[] => {
  const seen = new Set<string>();
  return (teams ?? []).filter((team) => {
    if (!team.logoUrl || seen.has(team.logoUrl)) return false;
    seen.add(team.logoUrl);
    return true;
  });
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-sm font-bold mb-2.5 pb-1.5 border-b-2 border-white inline-block">
    {children}
  </h2>
);

export const Footer = () => {
  const { name, subtitle, tagline } = tenantConfig.brand;
  const { instagramHandle, instagramUrl, email } = tenantConfig.contact;
  const { ligaActual, categorias } = useActiveCampeonatos();
  const { data: teams } = useAllEquiposQuery();

  const clubs = uniqueClubs(teams);
  const firstCategory = categorias[0];
  const categoryHref = (tab: TabsEnum) =>
    ligaActual && firstCategory
      ? `/campeonatos/${ligaActual.id}/categorias/${firstCategory.id}?tab=${tab}`
      : null;

  const competitionLinks = [
    { label: "Fixture", href: categoryHref(TabsEnum.FIXTURE) },
    { label: "Posiciones", href: categoryHref(TabsEnum.POSICIONES) },
    { label: "Goleadores", href: categoryHref(TabsEnum.ESTADISTICAS) },
    { label: "Clubes", href: clubs.length ? "#clubes" : null },
  ].filter((l): l is { label: string; href: string } => l.href !== null);

  return (
    <footer
      className="relative overflow-hidden text-white text-sm"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      <svg
        className="absolute pointer-events-none"
        style={{ right: -60, top: -40, width: 280 }}
        viewBox="0 0 260 260"
        fill="none"
        stroke="white"
        strokeOpacity={0.14}
        strokeWidth={3}
        aria-hidden="true"
      >
        <circle cx="130" cy="130" r="90" />
        <path d="M130 0v260" />
        <circle cx="130" cy="130" r="4" />
      </svg>

      <div className="relative max-w-[1000px] mx-auto px-6 pt-14 pb-10">
        <div className="flex flex-wrap gap-8 justify-between">
          <div className="flex-[1_1_220px]">
            <b className="block text-[26px]">{name}</b>
            {subtitle}
            {tagline && <p className="mt-3">{tagline}</p>}
          </div>

          {competitionLinks.length > 0 && (
            <nav>
              <SectionTitle>Competencia</SectionTitle>
              <ul className="leading-8">
                {competitionLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {(instagramUrl || email) && (
            <div>
              <SectionTitle>Seguinos</SectionTitle>
              {instagramUrl && (
                <p className="my-3">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-white px-4 py-2 rounded-lg font-bold hover:underline"
                    style={{ color: DARK_SHADE }}
                  >
                    @{instagramHandle}
                  </a>
                </p>
              )}
              {email && (
                <p className="my-3">
                  <a href={`mailto:${email}`} className="hover:underline">
                    {email}
                  </a>
                </p>
              )}
            </div>
          )}
        </div>

        {clubs.length > 0 && (
          <div
            id="clubes"
            className="flex flex-wrap gap-3.5 justify-center mt-7 pt-5 border-t border-white/30"
          >
            {clubs.map((club) => (
              <span
                key={club.id}
                title={club.name}
                className="w-[42px] h-[42px] rounded-full grid place-items-center overflow-hidden"
                style={{ backgroundColor: DARK_SHADE }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={club.logoUrl}
                  alt={`Escudo de ${club.name}`}
                  className="w-7 h-7 object-contain"
                  loading="lazy"
                />
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative text-xs" style={{ backgroundColor: DARK_SHADE }}>
        <div className="max-w-[1000px] mx-auto px-6 py-3.5 flex flex-wrap gap-2 justify-between">
          <span>
            &copy; {new Date().getFullYear()} {name}. Todos los derechos reservados.
          </span>
          <span>
            Desarrollado por{" "}
            {developers.map((developer, index) => (
              <span key={developer.name}>
                <a
                  href={developer.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {developer.name}
                </a>
                {index < developers.length - 1 && " · "}
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
};
