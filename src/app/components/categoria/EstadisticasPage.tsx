"use client";
import { useEffect, useState } from "react";
import { TablaEstadisticas } from "../TablaEstadisticas";
import LoadingScreen from "../loading/Loading";
import { useGoleadoresCategoriaQuery } from "@/repositories/CategoriaRepository";
import { useAccumulatedScorersQuery } from "@/repositories/SeasonRepository";
import { GoleadoresMapper } from "@/app/models/FaseCampeonato";
import { STATS_PAGE_SIZE } from "@/app/models/PageResponse";

interface EstadisticasPageProps {
  categoryId: string;
  // Cuando la categoría forma parte de una temporada Apertura/Clausura, los
  // goleadores se muestran acumulados entre ambos torneos (ver
  // season/accumulated-scorers), en vez de solo los del torneo actual.
  seasonInfo?: {
    aperturaId: string;
    clausuraId: string;
  } | null;
  categoryName?: string;
}

export const EstadisticasPage: React.FC<EstadisticasPageProps> = ({
  categoryId = "",
  seasonInfo = null,
  categoryName = "",
}) => {
  const isSeason = !!seasonInfo?.aperturaId && !!seasonInfo?.clausuraId;
  const [page, setPage] = useState(0);

  // Back to the first page whenever the source of the table changes.
  useEffect(() => {
    setPage(0);
  }, [categoryId, isSeason, categoryName]);

  const { data: goleadoresCategoria, isLoading: goleadoresCategoriaLoading } =
    useGoleadoresCategoriaQuery(!isSeason ? categoryId : "", page);

  const { data: goleadoresSeason, isLoading: goleadoresSeasonLoading } =
    useAccumulatedScorersQuery(
      {
        aperturaLeagueId: isSeason ? seasonInfo!.aperturaId : "",
        clausuraLeagueId: isSeason ? seasonInfo!.clausuraId : "",
        categoryName,
      },
      page
    );

  const goleadores = isSeason ? goleadoresSeason : goleadoresCategoria;
  const goleadoresLoading = isSeason
    ? goleadoresSeasonLoading
    : goleadoresCategoriaLoading;

  if (goleadoresLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex flex-col h-full w-full gap-5">
      <TablaEstadisticas
        data={(goleadores?.content ?? []).map(GoleadoresMapper)}
        tipo="goleadores"
        page={page}
        pageSize={STATS_PAGE_SIZE}
        totalPages={goleadores?.totalPages ?? 1}
        onPageChange={setPage}
      />
    </div>
  );
};
