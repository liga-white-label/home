"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SEASON_SECTION_ID, parseAnioParam } from "@/app/utils/seasons";

// Navigates to the home section of a previous season (/?anio=YYYY). If that
// season is already open, it just scrolls back to it.
export const useGoToSeason = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return useCallback(
    (year: number) => {
      if (
        pathname === "/" &&
        parseAnioParam(searchParams.get("anio")) === year
      ) {
        document
          .getElementById(SEASON_SECTION_ID)
          ?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      router.push(`/?anio=${year}`);
    },
    [pathname, searchParams, router]
  );
};
