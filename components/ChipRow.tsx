"use client";

import { motion } from "framer-motion";

export function ChipRow({
  value,
  onChange,
  options,
  suffix,
  hint,
}: {
  value: number | null;
  onChange: (v: number | null) => void;
  options: number[];
  suffix: string;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <motion.button
              key={opt}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange(active ? null : opt)}
              className={[
                "rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm ring-1 transition-all",
                active
                  ? "bg-gradient-to-r from-[#F59AC8] to-[#B79CFF] text-white ring-transparent"
                  : "bg-white text-[#6B5870] ring-pink-200 hover:bg-pink-50",
              ].join(" ")}
              type="button"
            >
              {opt} {suffix}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-2 text-xs text-[#6B5870]">
        {value ? (
          <>
            Selecionado:{" "}
            <span className="font-semibold">
              {value} {suffix}
            </span>
            {hint ? <span className="ml-2 opacity-80">• {hint}</span> : null}
          </>
        ) : (
          <span>Toque para selecionar (opcional).</span>
        )}
      </div>
    </div>
  );
}
