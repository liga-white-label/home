"use client";
import Link from "next/link";
import { Campeonato, Liga } from "@/app/models/Campeonato";
import { useCampeonatoQuery } from "@/repositories/CampeonatoRepository";
import MiniLoading from "../loading/MiniLoading";

interface LigaTemporadaCardProps {
  liga: Campeonato;
}

const GENDER_LABEL: Record<string, string> = {
  male: "Masculino",
  female: "Femenino",
};

// Card for a past league: lists its categories as links.
const LigaTemporadaCard = ({ liga }: LigaTemporadaCardProps) => {
  const { data, isLoading, isError } = useCampeonatoQuery(liga.id);
  const categorias = (data as Liga | undefined)?.categories || [];

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-4">
          <MiniLoading />
        </div>
      );
    }
    if (isError) {
      return (
        <p className="text-sm text-[var(--color-text-secondary)]">
          No se pudieron cargar las categorías
        </p>
      );
    }
    if (categorias.length === 0) {
      return <p className="text-sm text-[var(--color-text-secondary)]">Sin categorías</p>;
    }
    return (
      <ul className="flex flex-col gap-1">
        {categorias.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/campeonatos/${liga.id}/categorias/${cat.id}`}
              className="block rounded-md px-3 py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text)]"
            >
              {cat.name}
              {GENDER_LABEL[cat.gender] ? ` - ${GENDER_LABEL[cat.gender]}` : ""}
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="flex h-full min-w-0 flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <h3 className="mb-1 break-words text-lg font-semibold text-[var(--color-text)]">
        {liga.name.trim()}
      </h3>
      {liga.discipline && (
        <p className="mb-3 text-xs uppercase tracking-wide text-[var(--color-text-secondary)]">
          {liga.discipline}
        </p>
      )}
      {renderContent()}
    </div>
  );
};

export default LigaTemporadaCard;
