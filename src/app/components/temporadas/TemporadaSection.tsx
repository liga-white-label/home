"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Close } from "@mui/icons-material";
import { Campeonato, CampeonatoTypeEnum } from "@/app/models/Campeonato";
import { SEASON_SECTION_ID } from "@/app/utils/seasons";
import LigaTemporadaCard from "./LigaTemporadaCard";
import TorneoTemporadaCard from "./TorneoTemporadaCard";

interface TemporadaSectionProps {
  year: number;
  campeonatos: Campeonato[];
}

// Home section listing every tournament of a previous season.
const TemporadaSection = ({ year, campeonatos }: TemporadaSectionProps) => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);

  const delAnio = campeonatos.filter((c) => Number(c.year) === year);
  const ligas = delAnio.filter((c) => c.type === CampeonatoTypeEnum.REGULAR);
  const otros = delAnio.filter((c) => c.type !== CampeonatoTypeEnum.REGULAR);

  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [year]);

  return (
    <section
      id={SEASON_SECTION_ID}
      ref={sectionRef}
      className="w-full scroll-mt-20 px-6 py-8 md:px-10"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-[var(--color-text)]">Temporada {year}</h2>
        <button
          aria-label="Cerrar"
          onClick={() => router.push("/")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-hover)]"
        >
          <Close />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ligas.map((liga) => (
          <LigaTemporadaCard key={liga.id} liga={liga} />
        ))}
        {otros.map((torneo) => (
          <TorneoTemporadaCard key={torneo.id} torneo={torneo} />
        ))}
      </div>
    </section>
  );
};

export default TemporadaSection;
