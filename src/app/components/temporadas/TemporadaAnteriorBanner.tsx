"use client";
import { FC } from "react";
import Link from "next/link";
import { useAllCampeonatosQuery } from "@/repositories/CampeonatoRepository";
import { isPreviousYear } from "@/app/utils/seasons";

interface TemporadaAnteriorBannerProps {
  campeonatoId: string;
}

// Notice shown on tournament pages that belong to a previous season.
export const TemporadaAnteriorBanner: FC<TemporadaAnteriorBannerProps> = ({
  campeonatoId,
}) => {
  const { data } = useAllCampeonatosQuery();
  const campeonato = data?.find((c) => c.id === campeonatoId);
  const year = Number(campeonato?.year);

  if (!data || !campeonato || !isPreviousYear(year, data)) {
    return null;
  }

  return (
    <div className="w-full px-4 md:px-10 py-2 text-center text-sm bg-[var(--color-surface-2)] text-[var(--color-text-secondary)] border-b border-[var(--color-border)]">
      Estás viendo la temporada {year} ·{" "}
      <Link
        href={`/?anio=${year}`}
        className="font-bold underline hover:opacity-80"
        style={{ color: "var(--color-text)" }}
      >
        Volver a la temporada {year}
      </Link>
    </div>
  );
};
