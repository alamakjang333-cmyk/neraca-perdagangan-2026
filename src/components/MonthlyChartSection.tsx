import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { Sparkles, RotateCcw } from 'lucide-react';
import { MONTHLY_BALANCE } from '@/data/presentation';
import { Section, SectionHeading, Reveal, formatID } from '@/components/ui';

interface TooltipPayloadItem {
  active?: boolean;
  payload?: { month: string; value: number }[];
}

function CustomTooltip({ active, payload }: TooltipPayloadItem) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  const isDeficit = d.value < 0;
  return (
    <div className="glass-strong rounded-xl px-4 py-3 shadow-2xl">
      <p className="font-mono text-[11px] tracking-widest text-slate-400 uppercase">{d.month} 2026</p>
      <p
        className={`mt-1 font-mono text-xl font-bold tabular-nums ${isDeficit ? 'text-red-400' : 'text-emerald-300'}`}
      >
        {isDeficit ? '−' : '+'}US$ {formatID(Math.abs(d.value))} jt
      </p>
      <p className="mt-0.5 text-[11px] text-slate-500">
        {isDeficit ? 'Defisit bulanan' : 'Surplus bulanan'}
      </p>
    </div>
  );
}

export default function MonthlyChartSection() {
  const [highlightDeficit, setHighlightDeficit] = useState(false);

  const data = useMemo(
    () =>
      MONTHLY_BALANCE.map((d) => ({
        ...d,
        dimmed: highlightDeficit && !d.deficit && d.month !== 'Agt' && d.month !== 'Sep',
        rebound: highlightDeficit && (d.month === 'Agt' || d.month === 'Sep'),
      })),
    [highlightDeficit],
  );

  const barColor = (entry: (typeof data)[number]) => {
    if (entry.dimmed) return entry.value < 0 ? '#7f1d1d55' : '#134e4a55';
    if (entry.value < 0) return '#EF4444';
    if (entry.rebound) return '#34d399';
    return '#10B981';
  };

  return (
    <Section id="tren" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tren Bulanan"
          title="“Surplus, Tapi Sempat Tergelincir”"
          subtitle="Saldo perdagangan bulanan dalam Juta US$. Mei dan Juni 2026 tercatat defisit — lalu rebound kuat di Agustus–September."
          accent="#22d3ee"
        />

        <Reveal delay={0.2} className="mt-8">
          <button
            onClick={() => setHighlightDeficit((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-300 ${
              highlightDeficit
                ? 'border-red-400/60 bg-red-500/15 text-red-300 shadow-[0_0_24px_rgba(239,68,68,0.3)]'
                : 'border-slate-600/50 bg-slate-800/40 text-slate-300 hover:border-red-400/40 hover:text-red-300'
            }`}
          >
            {highlightDeficit ? <RotateCcw size={14} /> : <Sparkles size={14} />}
            {highlightDeficit ? 'Tampilkan Semua Bulan' : 'Sorot Momen Defisit (Mei–Jun)'}
          </button>
        </Reveal>

        <Reveal delay={0.28} className="mt-8">
          <div className="glass relative overflow-hidden rounded-2xl p-4 pb-2 md:p-8">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
            <ResponsiveContainer width="100%" height={420}>
              <AreaChart data={data} margin={{ top: 24, right: 16, left: 8, bottom: 4 }}>
                <defs>
                  <linearGradient id="surplusFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="deficitFill" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#EF4444" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#EF4444" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#94a3b818" strokeDasharray="3 6" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} dy={8} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => formatID(v / 1000, 1) + 'k'}
                  width={52}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#94a3b8', strokeOpacity: 0.25 }} />
                <ReferenceLine y={0} stroke="#94a3b8" strokeOpacity={0.4} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  fill="url(#surplusFill)"
                  animationDuration={1600}
                />
                <Area
                  type="monotone"
                  dataKey={(d: { value: number }) => (d.value < 0 ? d.value : null)}
                  stroke="#EF4444"
                  strokeWidth={2.5}
                  fill="url(#deficitFill)"
                  animationDuration={1600}
                />
              </AreaChart>
            </ResponsiveContainer>

            <p className="mb-3 mt-1 text-center font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              Saldo per bulan — Juta US$
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.34} className="mt-6">
          <div className="glass rounded-2xl p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Surplus bulanan
              </span>
              <span className="flex items-center gap-2 text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Defisit Mei–Jun
              </span>
              {highlightDeficit && (
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-emerald-300"
                >
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-300" />
                  Rebound Agt–Sep: +US$ 3,55 M & +US$ 3,36 M — terbesar sepanjang periode
                </motion.span>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
