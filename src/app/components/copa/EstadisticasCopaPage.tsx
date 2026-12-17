"use client";
import { useEffect, useState } from "react";
import { TablaEstadisticas } from "../TablaEstadisticas";
import LoadingScreen from "../loading/Loading";
import { useGoleadoresCopaQuery } from "@/repositories/CampeonatoRepository";
import { GoleadoresMapper } from "@/app/models/FaseCampeonato";
import { STATS_PAGE_SIZE } from "@/app/models/PageResponse";

interface EstadisticasCopaPageProps {
  cupId: string;
}

export const EstadisticasCopaPage: React.FC<EstadisticasCopaPageProps> = ({
  cupId = "",
}) => {
  const [page, setPage] = useState(0);

  useEffect(() => {
    setPage(0);
  }, [cupId]);

  const { data: goleadores, isLoading: goleadoresLoading } =
    useGoleadoresCopaQuery(cupId, page);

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
