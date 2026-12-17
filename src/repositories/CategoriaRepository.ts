import { Categoria } from "@/app/models/Categoria";
import { GeneroEnum } from "@/app/utils/enums/GeneroEnum";
import {
  keepPreviousData,
  useQueries,
  useQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
import {
  PageParams,
  PageResponse,
  STATS_PAGE_SIZE,
} from "@/app/models/PageResponse";
import { httpClient } from "@/app/utils/httpClient";
import { MatchStatus, partidoMapper, SimplifiedMatch } from "@/app/models/Match";
import { Team } from "@/app/models/Equipo";
import {
  playoffFaseMapper,
  getPositionsMapper,
  RoundCup,
} from "@/app/models/FaseCampeonato";

export const getCategoriaMapper = (x: any): Categoria => ({
  ...x,
  gender: x.gender as GeneroEnum,
});

export const faseMapper = (data: any) => {
  return {
    equipoLocal: {
      id: data.homeTeamId,
      name: data.homeTeamName,
      logoUrl: data.homeTeamLogo,
      gender: GeneroEnum.MASCULINO,
    },
    equipoVisitante: {
      id: data.awayTeamId,
      name: data.awayTeamName,
      logoUrl: data.awayTeamLogo,
      gender: GeneroEnum.MASCULINO,
    },
  };
};

export class CategoriaRepository {
  keys = {
    all: () => ["categorias"],
    one: (idCat: string) => ["categorias", idCat],
    fases: (idCat: string) => ["fases", idCat],
    oneFase: (idFase: string, fecha?: number) => ["fases", idFase + fecha],
    partido: (idPartido: string, dateNumber?: number) => [idPartido + dateNumber],
    lastTeams: (idFase: string) => ["lastTeams", idFase],
    goleadores: (idFase: string, page: number, size: number) => [
      "goleadores",
      idFase,
      page,
      size,
    ],
    amarillas: (idFase: string, page: number, size: number) => [
      "amarillas",
      idFase,
      page,
      size,
    ],
    currentDate: (idCat: string) => ["currentDate" + idCat],
    currentDateGroup: (phaseId: string) => ["currentDateGroup" + phaseId],
    groupMatches: (phaseId: string, fecha?: number) => ["groupMatches", phaseId + fecha],
    datesCount: (phaseId: string) => ["datesCount", phaseId],
  };

  allFases = async (categoryId: string) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/get-phases?categoryId=${categoryId}`
    );
    return data;
  };

  getAllLeagueMatches = async (faseId: string, fecha: number) => {
    const { data } = await httpClient.get<SimplifiedMatch[]>(
      `tournament/league/categories/phase-general/get-all-matches?phaseId=${faseId}&dateNumber=${
        fecha || 1
      }`
    );
    return data;
  };

  getOnePartido = async ({
    homeTeamId,
    awayTeamId,
    faseId,
    dateNumber,
  }: {
    homeTeamId: string;
    awayTeamId: string;
    faseId: string;
    dateNumber: number;
  }) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/phase-general/get-match?phaseId=${faseId}&homeTeamId=${homeTeamId}&awayTeamId=${awayTeamId}&dateNumber=${dateNumber}`
    );
    return partidoMapper(data);
  };

  getOnePartidoDescenso = async (
    faseId: string,
    homeTeamId: string,
    awayTeamId: string
  ) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/phase-relegated/get-match?phaseId=${faseId}&homeTeamId=${homeTeamId}&awayTeamId=${awayTeamId}`
    );
    return partidoMapper(data);
  };

  getOneFasePlayoff = async (faseId: string) => {
    const { data } = await httpClient.get<RoundCup[]>(
      `tournament/league/categories/phase-playoff/get-rounds?phaseId=${faseId}`
    );
    return data.map(playoffFaseMapper);
  };

  getPositionsFaseRegular = async (faseId: string) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/phase-general/get-positions?phaseId=${faseId}`
    );
    return data.map(getPositionsMapper);
  };

  getLastTeamsOfPhase = async (faseId: string) => {
    const { data } = await httpClient.get<Team[]>(
      `tournament/league/categories/phase-general/get-last-four-teams?phaseId=${faseId}`
    );
    return data;
  };

  getFaseCuadrangular = async (faseId: string) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/phase-cuadrangular/get-groups?phaseId=${faseId}`
    );
    return data;
  };

  getGoleadores = async (categoryId: string, { page, size }: PageParams) => {
    const { data } = await httpClient.get<PageResponse<any>>(
      `tournament/league/categories/get-scorers`,
      { params: { categoryId, page, size } }
    );
    return data;
  };

  getAmarillas = async (categoryId: string, { page, size }: PageParams) => {
    const { data } = await httpClient.get<PageResponse<any>>(
      `tournament/league/categories/get-yellow-cards`,
      { params: { categoryId, page, size } }
    );
    return data;
  };

  getCurrentDate = async (phaseId: string) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/phase-general/get-actual-date`,
      {
        params: {
          phaseId: phaseId,
        },
      }
    );
    return data;
  };

  getCurrentDateGroup = async (phaseId: string) => {
    const { data } = await httpClient.get<any>(
      `tournament/league/categories/phase-group/get-actual-date-group`,
      {
        params: {
          phaseId: phaseId,
        },
      }
    );
    return data;
  };

  getGroupMatchesByPhase = async (faseId: string, dateNumber: number) => {
    const { data } = await httpClient.get<any[]>(
      `tournament/phase/get-all-groups-matches?phaseId=${faseId}&dateNumber=${dateNumber}`
    );
    return data;
  };

  getDatesCount = async (phaseId: string): Promise<number> => {
    const { data } = await httpClient.get<number>(
      `tournament/league/categories/phase-general/get-dates-count`,
      {
        params: {
          phaseId: phaseId,
        },
      }
    );
    return data;
  };
}

const repo = new CategoriaRepository();

export const useAllFasesByCategory = (id: string) =>
  useSuspenseQuery({
    queryKey: repo.keys.fases(id),
    queryFn: () => repo.allFases(id),
  });

export const useAllMatchesByFaseQuery = (id: string, fecha: number) =>
  useSuspenseQuery({
    queryKey: repo.keys.oneFase(id, fecha),
    queryFn: () => repo.getAllLeagueMatches(id, fecha),
  });

export const useOnePartidoQuery = (
  localId: string,
  awayId: string,
  faseId: string,
  enabled: boolean,
  dateNumber?: number
) =>
  useQuery({
    queryKey: repo.keys.partido(localId + awayId + faseId, dateNumber),
    queryFn: () =>
      repo.getOnePartido({
        homeTeamId: localId,
        awayTeamId: awayId,
        faseId: faseId,
        dateNumber: dateNumber!,
      }),
    enabled: enabled && !!dateNumber,
  });

// Fetches per-match detail (goal scorers included) for played/live matches
// coming from getAllLeagueMatches, which only returns the summary shape.
export const useGeneralMatchesDetailQuery = (
  matches: SimplifiedMatch[],
  faseId: string
) =>
  useQueries({
    queries: matches.map((m) => {
      const isLive = m.status === MatchStatus.JUGANDO;
      const isPlayed = m.status === MatchStatus.JUGADO;
      const refetchInterval: number | false = isLive ? 30 * 1000 : false;
      return {
        queryKey: repo.keys.partido(
          m.homeTeamId + m.awayTeamId + faseId,
          m.dateNumber
        ),
        queryFn: () =>
          repo.getOnePartido({
            homeTeamId: m.homeTeamId,
            awayTeamId: m.awayTeamId,
            faseId,
            dateNumber: m.dateNumber,
          }),
        enabled: !!faseId && !!m.dateNumber && (isPlayed || isLive),
        staleTime: isLive ? 30 * 1000 : 5 * 60 * 1000,
        refetchInterval,
        refetchOnWindowFocus: false,
      };
    }),
  });

// Varias fases tipo playoff a la vez (ej. todas las fases de partido único de una categoría).
// Comparte cache con useOneFasePlayoffQuery.
export const useFasesPlayoffQueries = (ids: string[]) =>
  useQueries({
    queries: ids.map((id) => ({
      queryKey: repo.keys.oneFase(id),
      queryFn: () => repo.getOneFasePlayoff(id),
    })),
  });

export const useOneFasePlayoffQuery = ({
  id,
  enabled = true,
}: {
  id: string;
  enabled?: boolean;
}) =>
  useQuery({
    queryKey: repo.keys.oneFase(id),
    queryFn: () => repo.getOneFasePlayoff(id),
    enabled: enabled,
  });

export const useGetPositionsFaseRegular = (faseId: string) =>
  useQuery({
    queryKey: repo.keys.oneFase(faseId),
    queryFn: () => repo.getPositionsFaseRegular(faseId),
    enabled: !!faseId,
  });

export const useLastTeamsOfPhaseQuery = (faseId: string) =>
  useQuery({
    queryKey: repo.keys.lastTeams(faseId),
    queryFn: () => repo.getLastTeamsOfPhase(faseId),
    enabled: !!faseId,
  });

export const useGetFaseCuadrangularQuery = (faseId: string) =>
  useSuspenseQuery({
    queryKey: repo.keys.oneFase(faseId),
    queryFn: () => repo.getFaseCuadrangular(faseId),
  });

export const useGoleadoresCategoriaQuery = (
  id: string,
  page: number,
  size: number = STATS_PAGE_SIZE
) => {
  return useQuery({
    queryKey: repo.keys.goleadores(id, page, size),
    queryFn: () => repo.getGoleadores(id, { page, size }),
    placeholderData: keepPreviousData,
    enabled: id !== "",
  });
};

export const useAmarillasCategoriaQuery = (
  id: string,
  page: number,
  size: number = STATS_PAGE_SIZE
) => {
  return useQuery({
    queryKey: repo.keys.amarillas(id, page, size),
    queryFn: () => repo.getAmarillas(id, { page, size }),
    placeholderData: keepPreviousData,
    enabled: id !== "",
  });
};

export const useOnePartidoDescensoQuery = (
  homeTeamId: string,
  awayTeamId: string,
  faseId: string,
  enabled: boolean
) =>
  useQuery({
    queryKey: repo.keys.partido(homeTeamId + awayTeamId + faseId),
    queryFn: () => repo.getOnePartidoDescenso(faseId, homeTeamId, awayTeamId),
    enabled: enabled,
  });

export const useCurrentDateQuery = (phaseId: string) =>
  useQuery({
    queryKey: repo.keys.currentDate(phaseId),
    queryFn: () => repo.getCurrentDate(phaseId),
    enabled: !!phaseId,
  });

export const useCurrentDateGroupQuery = (phaseId: string) =>
  useQuery({
    queryKey: repo.keys.currentDateGroup(phaseId),
    queryFn: () => repo.getCurrentDateGroup(phaseId),
    enabled: !!phaseId,
  });

export const useDatesCountQuery = (phaseId: string) =>
  useQuery({
    queryKey: repo.keys.datesCount(phaseId),
    queryFn: () => repo.getDatesCount(phaseId),
    enabled: !!phaseId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

// Non-suspense versions used by the home page summary section
export const useAllFasesByCategoryQuery = (id: string) =>
  useQuery({
    queryKey: repo.keys.fases(id),
    queryFn: () => repo.allFases(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

export const useLeagueMatchesQuery = (
  id: string,
  fecha: number | undefined
) =>
  useQuery({
    queryKey: repo.keys.oneFase(id, fecha),
    queryFn: () => repo.getAllLeagueMatches(id, fecha!),
    enabled: !!id && !!fecha,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

export const useLeagueGroupMatchesQuery = (
  phaseId: string,
  dateNumber: number | undefined
) =>
  useQuery({
    queryKey: repo.keys.groupMatches(phaseId, dateNumber),
    queryFn: () => repo.getGroupMatchesByPhase(phaseId, dateNumber!),
    enabled: !!phaseId && !!dateNumber,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
