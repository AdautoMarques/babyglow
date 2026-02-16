"use client";

import { motion } from "framer-motion";
import type { Key, TriState } from "../app/lib/types";
import { triColor, triLabel } from "../app/lib/utils";

export function TriList({
  items,
  tri,
  onToggle,
}: {
  items: { key: Key; label: string; icon: string }[];
  tri: Record<Key, TriState>;
  onToggle: (key: Key) => void;
}) {
  return (
    <div className="space-y-3">
      {items.map((it) => {
        const v = tri[it.key] ?? "NO";
        return (
          <motion.div
            key={it.key}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-between rounded-3xl bg-white/90 p-4 shadow-sm ring-1 ring-pink-200"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 ring-1 ring-pink-200">
                <span className="text-xl">{it.icon}</span>
              </div>
              <div>
                <div className="font-semibold text-[#3D2D40]">{it.label}</div>
                <div className="text-xs text-[#6B5870]">{triLabel(v)}</div>
              </div>
            </div>

            <motion.button
              onClick={() => onToggle(it.key)}
              animate={v === "YES" ? { scale: [1, 1.18, 1] } : { scale: 1 }}
              transition={{ duration: 0.25 }}
              className={`h-12 w-12 rounded-full ${triColor(v)} shadow-sm ring-1 ring-white/60`}
              title="Toque para alternar (Não → Sim → Parcial)"
              aria-label="Alternar"
              type="button"
            />
          </motion.div>
        );
      })}
    </div>
  );
}
