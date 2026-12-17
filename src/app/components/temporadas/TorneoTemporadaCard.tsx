"use client";
import Link from "next/link";
import { Campeonato } from "@/app/models/Campeonato";

interface TorneoTemporadaCardProps {
  torneo: Campeonato;
}

// Card for a past cup or zonal tournament: links to the tournament page.
const TorneoTemporadaCard = ({ torneo }: TorneoTemporadaCardProps) => (
  <Link
    href={`/campeonatos/${torneo.id}`}
    className="flex h-full min-w-0 flex-col gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:bg-[var(--color-surface-hover)]"
  >
    <h3 className="break-words text-lg font-semibold text-[var(--color-text)]">
      {torneo.name.trim()}
    </h3>
    {torneo.discipline && (
      <span
        className="w-fit rounded-full px-3 py-1 text-xs font-medium text-white"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        {torneo.discipline}
      </span>
    )}
  </Link>
);

export default TorneoTemporadaCard;
