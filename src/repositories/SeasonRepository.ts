import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  PageParams,
  PageResponse,
  STATS_PAGE_SIZE,
} from "@/app/models/PageResponse";
import { httpClient } from "@/app/utils/httpClient";
import { getPositionsMapper, TablePosition } from "@/app/models/FaseCampeonato";
import { faseFinalMapper, PhaseSeasonFinal } from "@/app/models/FaseFinal";

interface AccumulatedTableParams {
  aperturaLeagueId: string;
  clausuraLeagueId: string;
  categoryName: string;
}

export class SeasonRepository {
  keys = {
    accumulatedTable: ({
      aperturaLeagueId,
      clausuraLeagueId,
      categoryName,
    }: AccumulatedTableParams) => [
      "season-tabla-general",
      aperturaLeagueId,
      clausuraLeagueId,
      categoryName,
    ],
    accumulatedScorers: (
      { aperturaLeagueId, clausuraLeagueId, categoryName }: AccumulatedTableParams,
      { page, size }: PageParams
    ) => [
      "season-goleadores",
      aperturaLeagueId,
      clausuraLeagueId,
      categoryName,
      page,
      size,
    ],
    seasonFinal: (phaseId: string) => ["season-final", phaseId],
  };

  getAccumulatedTable = async ({
    aperturaLeagueId,
    clausuraLeagueId,
    categoryName,
  }: AccumulatedTableParams) => {
    const { data } = await httpClient.get<any[]>(
      `season/accumulated-general-table?aperturaLeagueId=${aperturaLeagueId}&clausuraLeagueId=${clausuraLeagueId}&categoryName=${encodeURIComponent(
        categoryName
      )}`
    );
    return data.map(getPositionsMapper);
  };

  getAccumulatedScorers = async (
    { aperturaLeagueId, clausuraLeagueId, categoryName }: AccumulatedTableParams,
    { page, size }: PageParams
  ) => {
    const { data } = await httpClient.get<PageResponse<any>>(
      `season/accumulated-scorers`,
      {
        params: { aperturaLeagueId, clausuraLeagueId, categoryName, page, size },
      }
    );
    return data;
  };

  getSeasonFinal = async (phaseId: string) => {
    const { data } = await httpClient.get<any>(
      `season/get-phase-season-final?phaseId=${phaseId}`
    );
    return faseFinalMapper(data);
  };
}

const repo = new SeasonRepository();

export const useAccumulatedTableQuery = (params: AccumulatedTableParams) =>
  useQuery<TablePosition[]>({
    queryKey: repo.keys.accumulatedTable(params),
    queryFn: () => repo.getAccumulatedTable(params),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    enabled:
      !!params.aperturaLeagueId &&
      !!params.clausuraLeagueId &&
      !!params.categoryName,
  });

export const useAccumulatedScorersQuery = (
  params: AccumulatedTableParams,
  page: number,
  size: number = STATS_PAGE_SIZE
) =>
  useQuery<PageResponse<any>>({
    queryKey: repo.keys.accumulatedScorers(params, { page, size }),
    queryFn: () => repo.getAccumulatedScorers(params, { page, size }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    enabled:
      !!params.aperturaLeagueId &&
      !!params.clausuraLeagueId &&
      !!params.categoryName,
  });

export const useSeasonFinalQuery = (phaseId: string) =>
  useQuery<PhaseSeasonFinal>({
    queryKey: repo.keys.seasonFinal(phaseId),
    queryFn: () => repo.getSeasonFinal(phaseId),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    enabled: phaseId !== "",
  });
