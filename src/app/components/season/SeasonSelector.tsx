"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAllCampeonatosQuery } from "@/repositories/CampeonatoRepository";
import { getPreviousYears } from "@/app/utils/seasons";
import { useGoToSeason } from "@/app/hooks/useGoToSeason";
import { useClickOutside } from "@/app/hooks/useClickOutside";

const ChevronDown = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="inline ml-1">
    <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Desktop navbar button that lists the previous seasons (years) and opens
// the selected one on the home page.
export const SeasonSelector = () => {
  const { data: campeonatos, isLoading, isError } = useAllCampeonatosQuery();
  const goToSeason = useGoToSeason();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));

  const years = getPreviousYears(campeonatos ?? []);
  const disabled = isLoading || isError || years.length === 0;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        disabled={disabled}
        className="text-base font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Temporadas anteriores <ChevronDown />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="temporadas-dropdown"
            className="absolute right-0 z-[100] min-w-[160px] overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)]"
            style={{ top: "calc(100% + 12px)", boxShadow: "0 8px 32px rgba(0,0,0,0.6)" }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            {years.map((year) => (
              <button
                key={year}
                className="block w-full px-5 py-2.5 text-left text-[15px] font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-hover)] transition-colors"
                onClick={() => {
                  setOpen(false);
                  goToSeason(year);
                }}
              >
                {year}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
