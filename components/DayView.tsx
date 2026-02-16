"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import type { Key, TriState } from "../app/lib/types";
import { nextTri, prettyDateBR } from "../app/lib/utils";
import { Section } from "./Section";
import { MiniCard } from "./MiniCard";
import { TriList } from "./TriList";
import { ChipRow } from "./ChipRow";

const MORNING: { key: Key; label: string; icon: string }[] = [
  { key: "cafe", label: "Café da manhã", icon: "🥣" },
  { key: "almoco", label: "Almoço", icon: "🍽️" },
  { key: "cuidadosM", label: "Cuidados pessoais (troca/banho)", icon: "🧼" },
];

const AFTERNOON: { key: Key; label: string; icon: string }[] = [
  { key: "mamadeira", label: "Mamadeira após descanso", icon: "🍼" },
  { key: "cuidadosT1", label: "Cuidados pessoais", icon: "🧸" },
  { key: "jantar", label: "Jantar", icon: "🍲" },
  { key: "cuidadosT2", label: "Cuidados pessoais (troca/banho)", icon: "🛁" },
  { key: "lanchinho", label: "Lanchinho da tarde", icon: "🍓" },
];

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function initialTri(): Record<Key, TriState> {
  return {
    cafe: "NO",
    almoco: "NO",
    cuidadosM: "NO",
    // Mantemos esse key no front apenas pra cálculo de progresso e UI,
    // mas o valor real do descanso vem de "descansoMin".
    descanso: "NO",

    mamadeira: "NO",
    cuidadosT1: "NO",
    jantar: "NO",
    cuidadosT2: "NO",
    lanchinho: "NO",
  };
}

export function DayView() {
  // Dia selecionado
  const [date, setDate] = useState<string>(todayISO());

  // Child
  const [childId, setChildId] = useState<string | null>(null);

  // flags UI
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Faltou
  const [absent, setAbsent] = useState(false);

  // TriState (itens)
  const [tri, setTri] = useState<Record<Key, TriState>>(initialTri());

  // Durações
  const [sonecaMMin, setSonecaMMin] = useState<number | null>(null); // 30/40
  const [sonecaTMin, setSonecaTMin] = useState<number | null>(null); // 30/40
  const [descansoMin, setDescansoMin] = useState<number | null>(90); // ~90

  // Anotações (por enquanto só cocô)
  const [cocoTotal, setCocoTotal] = useState<number>(0);

  const dayLabel = useMemo(() => prettyDateBR(date), [date]);

  const toggleTri = (key: Key) => {
    if (absent) return;

    // "descanso" no front é controlado por descansoMin (chips),
    // então não alternamos por toque no botão.
    if (key === "descanso") return;

    setTri((prev) => {
      const current = prev[key] ?? "NO";
      return { ...prev, [key]: nextTri(current) };
    });
  };

  const progress = useMemo(() => {
    const triKeys: Key[] = [
      "cafe",
      "almoco",
      "cuidadosM",
      "mamadeira",
      "cuidadosT1",
      "jantar",
      "cuidadosT2",
      "lanchinho",
    ];

    const triTotal = triKeys.length;
    const triDone = triKeys.filter((k) => tri[k] === "YES").length;

    // extras: soneca manhã + descansoMin + soneca tarde
    const extrasTotal = 3;
    const extrasDone =
      (sonecaMMin ? 1 : 0) + (descansoMin ? 1 : 0) + (sonecaTMin ? 1 : 0);

    const total = triTotal + extrasTotal;
    const done = triDone + extrasDone;

    return { done, total, pct: total ? done / total : 0 };
  }, [tri, sonecaMMin, descansoMin, sonecaTMin]);

  const isPerfectDay = progress.pct === 1 && !absent;

  const resetToDefault = () => {
    setAbsent(false);
    setTri(initialTri());
    setSonecaMMin(null);
    setSonecaTMin(null);
    setDescansoMin(90);
    setCocoTotal(0);
  };

  // 1) garantir Child Catharina (via /api/child)
  useEffect(() => {
    (async () => {
      const r = await fetch("/api/child");
      const child = await r.json();
      setChildId(child.id);
    })();
  }, []);

  // 2) carregar log do dia quando date ou childId mudar
  useEffect(() => {
    if (!childId) return;

    (async () => {
      setLoading(true);
      try {
        const r = await fetch(`/api/daylog?childId=${childId}&date=${date}`);
        const data = await r.json();

        if (!data) {
          resetToDefault();
          return;
        }

        setAbsent(!!data.absent);

        setTri({
          cafe: data.cafe ?? "NO",
          almoco: data.almoco ?? "NO",
          cuidadosM: data.cuidadosM ?? "NO",

          // "descanso" no front é só visual; definimos YES se tem descansoMin
          descanso: data.descansoMin ? "YES" : "NO",

          mamadeira: data.mamadeira ?? "NO",
          cuidadosT1: data.cuidadosT1 ?? "NO",
          jantar: data.jantar ?? "NO",
          cuidadosT2: data.cuidadosT2 ?? "NO",
          lanchinho: data.lanchinho ?? "NO",
        });

        setSonecaMMin(data.sonecaMMin ?? null);
        setSonecaTMin(data.sonecaTMin ?? null);
        setDescansoMin(data.descansoMin ?? 90);
        setCocoTotal(data.cocoTotal ?? 0);
      } finally {
        setLoading(false);
      }
    })();
  }, [date, childId]);

  // 3) salvar
  const save = async () => {
    if (!childId) return;

    setSaving(true);
    try {
      const payload = {
        childId,
        date, // yyyy-mm-dd
        absent,

        cafe: tri.cafe,
        sonecaMMin,
        almoco: tri.almoco,
        cuidadosM: tri.cuidadosM,
        descansoMin,

        mamadeira: tri.mamadeira,
        cuidadosT1: tri.cuidadosT1,
        jantar: tri.jantar,
        sonecaTMin,
        cuidadosT2: tri.cuidadosT2,
        lanchinho: tri.lanchinho,

        cocoTotal,
        notes: null,
      };

      const r = await fetch("/api/daylog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!r.ok) throw new Error("Falha ao salvar");

      setToast("Salvo! 💖");
      setTimeout(() => setToast(null), 1400);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF7FB] via-[#F7F1FF] to-[#F2FBFF] p-5 sm:p-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#C63B7C]">
                Rotina da Catharina
              </h1>
              <span className="text-2xl">👑</span>
            </div>
            <p className="mt-1 text-sm text-[#6B5870]">
              {dayLabel} • Berçário I 🎀
            </p>
          </div>

          <div className="rounded-2xl bg-white/70 px-3 py-2 shadow-sm ring-1 ring-pink-200">
            <div className="text-xs text-[#6B5870]">Progresso</div>
            <div className="text-sm font-semibold text-[#C63B7C]">
              {progress.done}/{progress.total}
            </div>
          </div>
        </div>

        {/* Top controls */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-pink-200">
            <span className="text-sm font-semibold text-[#6B5870]">Dia:</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl bg-white px-3 py-2 text-sm text-[#3D2D40] ring-1 ring-pink-200"
            />
            {loading && (
              <span className="text-xs text-[#6B5870]">Carregando…</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAbsent((v) => !v)}
              className={[
                "rounded-2xl px-4 py-3 text-sm font-bold shadow-sm ring-1 transition-all",
                absent
                  ? "bg-rose-500 text-white ring-rose-200"
                  : "bg-white/80 text-[#C63B7C] ring-pink-200 hover:bg-pink-50",
              ].join(" ")}
            >
              {absent ? "Faltou ✅" : "Marcar Faltou"}
            </button>

            <button
              type="button"
              onClick={save}
              disabled={saving || !childId}
              className="rounded-2xl bg-gradient-to-r from-[#F59AC8] to-[#B79CFF] px-5 py-3 text-sm font-extrabold text-white shadow-sm disabled:opacity-60"
            >
              {saving ? "Salvando…" : "Salvar 💾"}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="h-4 overflow-hidden rounded-full bg-pink-200/70 shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-[#F59AC8] to-[#B79CFF]"
              animate={{ width: `${progress.pct * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <AnimatePresence>
            {isPerfectDay && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.95 }}
                className="mt-3 rounded-2xl bg-white/80 p-3 text-center shadow-sm ring-1 ring-yellow-200"
              >
                <div className="text-lg font-bold text-[#C4A100]">
                  Dia Perfeito! ✨👑✨
                </div>
                <div className="text-sm text-[#6B5870]">
                  Tudo preenchido direitinho 💖
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Body disabled when absent */}
        <div className={absent ? "opacity-50 pointer-events-none" : ""}>
          <Section title="Manhã" emoji="☀️">
            <TriList items={MORNING} tri={tri} onToggle={toggleTri} />

            <MiniCard title="Soneca (30–40 min)" icon="🌙">
              <ChipRow
                value={sonecaMMin}
                onChange={setSonecaMMin}
                options={[30, 40]}
                suffix="min"
              />
            </MiniCard>

            <MiniCard title="Descanso entre períodos (≈ 1h30)" icon="⏳">
              <ChipRow
                value={descansoMin}
                onChange={setDescansoMin}
                options={[60, 90, 120]}
                suffix="min"
                hint="90 min = 1h30"
              />
            </MiniCard>
          </Section>

          <Section title="Tarde" emoji="🌸">
            <TriList items={AFTERNOON} tri={tri} onToggle={toggleTri} />

            <MiniCard title="Soneca (30–40 min)" icon="🌙">
              <ChipRow
                value={sonecaTMin}
                onChange={setSonecaTMin}
                options={[30, 40]}
                suffix="min"
              />
            </MiniCard>
          </Section>

          <Section title="Anotações" emoji="📝">
            <MiniCard title="Trocas de cocô (no dia)" icon="🧷">
              <div className="flex items-center justify-between">
                <div className="text-sm text-[#6B5870]">
                  Total de trocas registradas
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="h-10 w-10 rounded-full bg-white shadow-sm ring-1 ring-pink-200 text-xl font-bold text-[#C63B7C]"
                    onClick={() => setCocoTotal((v) => Math.max(0, v - 1))}
                    type="button"
                  >
                    –
                  </motion.button>

                  <motion.div
                    key={cocoTotal}
                    initial={{ scale: 0.9, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="min-w-[52px] rounded-2xl bg-white/80 px-4 py-2 text-center text-lg font-extrabold text-[#C63B7C] shadow-sm ring-1 ring-pink-200"
                  >
                    {cocoTotal}
                  </motion.div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="h-10 w-10 rounded-full bg-[#F59AC8] shadow-sm text-xl font-bold text-white"
                    onClick={() => setCocoTotal((v) => v + 1)}
                    type="button"
                  >
                    +
                  </motion.button>
                </div>
              </div>
            </MiniCard>
          </Section>
        </div>

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#C63B7C] shadow-lg ring-1 ring-pink-200"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
