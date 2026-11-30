"use client";

import { useLang } from "@/i18n/context";
import { AiCard } from "./ai-card";
import { KpiCard } from "./kpi-card";
import { LabCard } from "./lab-card";
import { ProfileCard } from "./profile-card";

const QUALITY_FROM = 83;
const QUALITY_TO = 95;

// Entrada em cascata: cada card começa 60ms depois do anterior.
const stagger = (index: number) => ({ animationDelay: `${index * 60}ms` });

/**
 * Primeira dobra do Bento OS.
 * Desktop (lg): grid 6×3 encaixado na viewport, abaixo da top bar.
 * Tablet (md): 4 colunas. Mobile: 2 colunas, a página rola.
 */
export function BentoGrid() {
  const { t } = useLang();
  const b = t.bento;
  const k = b.kpis;

  return (
    <section
      id="impacto"
      aria-label={b.name}
      className="mx-auto max-w-[1280px] px-4 pt-4 pb-24 lg:px-10 lg:pt-6 lg:pb-28"
    >
      <div className="grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:min-h-[calc(100dvh-11.5rem)] lg:grid-cols-6 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)_auto]">
        <ProfileCard className="col-span-2 md:col-span-4 lg:col-span-3 lg:row-span-2" />

        <KpiCard
          {...k.scale}
          unlockedLabel={b.unlocked}
          className="col-span-2 md:col-span-2 lg:col-span-2"
          style={stagger(1)}
        />
        <KpiCard
          {...k.years}
          unlockedLabel={b.unlocked}
          className="col-span-1 md:col-span-2 lg:col-span-1"
          style={stagger(2)}
        />
        <KpiCard
          {...k.quality}
          unlockedLabel={b.unlocked}
          className="col-span-2 md:col-span-2 lg:col-span-2"
          style={stagger(3)}
        >
          <div
            className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-surface-raised"
            role="img"
            aria-label={`${QUALITY_FROM}% → ${QUALITY_TO}%`}
          >
            <span
              className="absolute inset-y-0 left-0 bg-white/15"
              style={{ width: `${QUALITY_FROM}%` }}
            />
            <span
              className="absolute inset-y-0 bg-emerald"
              style={{ left: `${QUALITY_FROM}%`, width: `${QUALITY_TO - QUALITY_FROM}%` }}
            />
          </div>
        </KpiCard>
        <KpiCard
          {...k.team}
          unlockedLabel={b.unlocked}
          className="col-span-1 md:col-span-2 lg:col-span-1"
          style={stagger(4)}
        />

        <KpiCard
          {...k.tutor}
          unlockedLabel={b.unlocked}
          className="col-span-2 md:col-span-2 lg:col-span-2"
          style={stagger(5)}
        />
        <AiCard className="col-span-2 md:col-span-2 lg:col-span-2" style={stagger(6)} />
        <LabCard className="col-span-2 md:col-span-4 lg:col-span-2" style={stagger(7)} />
      </div>
    </section>
  );
}
