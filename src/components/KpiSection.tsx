import { motion, AnimatePresence } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowDown, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { KPIS } from '@/data/presentation';
import { AnimatedCounter, Section, SectionHeading, Reveal } from '@/components/ui';

const deltaStyles = {
  positive: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  warning: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  negative: 'text-orange-300 border-orange-400/30 bg-orange-400/10',
};

export default function KpiSection() {
  return (
    <Section id="kpis" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Angka Kunci"
          title="Tiga Angka yang Menentukan Arah"
          subtitle="Perdagangan luar negeri Indonesia, Januari–Oktober 2026. Sumber: BPS & Bank Indonesia."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {KPIS.map((kpi, i) => (
            <Reveal key={kpi.id} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="glass group relative overflow-hidden rounded-2xl p-7 md:p-8"
              >
                <div
                  className="absolute inset-x-0 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${kpi.accent}88, transparent)` }}
                />
                <div
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{ background: kpi.accent }}
                />
                <p className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">{kpi.label}</p>
                <div className="mt-4 font-mono text-4xl font-bold tracking-tight text-slate-50 md:text-[2.75rem] md:leading-tight">
                  <AnimatedCounter
                    value={kpi.value}
                    decimals={kpi.decimals}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                    duration={2.2}
                    formatIndonesian={kpi.decimals === 0}
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${deltaStyles[kpi.deltaTone]}`}
                  >
                    {kpi.deltaTone === 'positive' ? (
                      <TrendingUp size={12} />
                    ) : kpi.deltaTone === 'warning' ? (
                      <TrendingDown size={12} />
                    ) : (
                      <AlertTriangle size={12} />
                    )}
                    {kpi.delta}
                  </span>
                  {kpi.note && (
                    <span className="font-mono text-[11px] text-slate-500">{kpi.note}</span>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-10 flex justify-center">
          <p className="flex items-center gap-2 font-mono text-xs text-slate-500">
            <ArrowDown size={14} className="animate-bounce text-emerald-400" />
            Gulir ke bawah — ada plot twist di tengah tahun
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
