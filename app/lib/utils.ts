import type { TriState } from "./types";

export const triOrder: TriState[] = ["NO", "YES", "PARTIAL"];

export function nextTri(current: TriState): TriState {
  const idx = triOrder.indexOf(current);
  return triOrder[(idx + 1) % triOrder.length];
}

export function triLabel(v: TriState) {
  if (v === "YES") return "Fez ✅";
  if (v === "PARTIAL") return "Parcial ➖";
  return "Não ❌";
}

export function triColor(v: TriState) {
  if (v === "YES") return "bg-emerald-400";
  if (v === "PARTIAL") return "bg-amber-300";
  return "bg-pink-200";
}

export function prettyDateBR(isoDate: string) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const local = new Date(y, m - 1, d); // DATA LOCAL (sem UTC)
  return local.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
}
