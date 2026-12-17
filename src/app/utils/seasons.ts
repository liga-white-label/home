import { Campeonato } from "@/app/models/Campeonato";

export const SEASON_SECTION_ID = "temporadas-anteriores";

// The "current" season year: the year of the tournament marked as current,
// or the calendar year when none is marked.
export const getReferenceYear = (campeonatos: Campeonato[]): number => {
  const current = campeonatos.find((c) => c.current);
  return current ? Number(current.year) : new Date().getFullYear();
};

export const getPreviousYears = (campeonatos: Campeonato[]): number[] => {
  const referenceYear = getReferenceYear(campeonatos);
  const years = new Set<number>();
  campeonatos.forEach((c) => {
    const year = Number(c.year);
    if (Number.isInteger(year) && year < referenceYear) {
      years.add(year);
    }
  });
  return Array.from(years).sort((a, b) => b - a);
};

export const isPreviousYear = (
  year: number,
  campeonatos: Campeonato[]
): boolean => getPreviousYears(campeonatos).includes(year);

export const parseAnioParam = (value: string | null): number | null => {
  if (!value || !/^\d{4}$/.test(value)) {
    return null;
  }
  return parseInt(value, 10);
};
