import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { Package, Factory, ShoppingCart } from 'lucide-react';
import { IMPORT_STRUCTURE } from '@/data/presentation';
import { Section, SectionHeading, Reveal, AnimatedCounter } from '@/components/ui';

const CATEGORY_ICONS = [Package, Factory, ShoppingCart];

function DonutTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="glass-strong rounded-xl px-4 py-2.5">
      <p className="text-sm font-semibold text-slate-100">{d.name}</p>
      <p className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
        {d.value.toFixed(2).replace('.', ',')}%
      </p>
    </div>
  );
}

export default function ImportStructureSection() {
  return (
    <Section id="struktur" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Donut */}
        <Reveal>
          <div className="glass relative rounded-2xl p-6 md:p-10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
            <ResponsiveContainer width="100%" height={380}>
              <PieChart>
                <Pie
                  data={IMPORT_STRUCTURE}
                  dataKey="value"
                  nameKey="label"
                  innerRadius="62%"
                  outerRadius="88%"
                  paddingAngle={3}
                  startAngle={90}
                  endAngle={-270}
                  animationDuration={1500}
                  stroke="none"
                >
                  {IMPORT_STRUCTURE.map((s) => (
                    <Cell key={s.label} fill={s.color} fillOpacity={0.9} />
                  ))}
                </Pie>
                <Tooltip content={<DonutTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Center callout */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <AnimatedCounter
                value={91.25}
                decimals={2}
                suffix="%"
                duration={2}
                className="font-mono text-4xl font-bold text-emerald-300 text-glow-emerald md:text-5xl"
              />
              <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">Impor Produktif</p>
            </div>
          </div>
        </Reveal>

        {/* Narrative + legend */}
        <div>
          <SectionHeading
            eyebrow="Pembongkar Mitos"
            title="Impor Itu Bukan Pemborosan"
            subtitle="Sebagian besar impor Indonesia adalah bahan baku dan barang modal yang justru menopang produksi dalam negeri — bukan barang konsumsi mewah."
          />

          <div className="mt-8 space-y-4">
            {IMPORT_STRUCTURE.map((s, i) => {
              const Icon = CATEGORY_ICONS[i] ?? Package;
              return (
                <Reveal key={s.label} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="glass flex items-center gap-4 rounded-xl p-4"
                  >
                    <span
                      className="rounded-lg p-2.5"
                      style={{ background: `${s.color}1f`, color: s.color }}
                    >
                      <Icon size={20} />
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-100">{s.label}</p>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-700/40">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ background: s.color }}
                        />
                      </div>
                    </div>
                    <span className="font-mono text-xl font-bold tabular-nums" style={{ color: s.color }}>
                      {s.value.toFixed(2).replace('.', ',')}%
                    </span>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.35}>
            <p className="mt-8 rounded-xl border border-slate-700/40 bg-obsidian-900/50 p-5 text-sm leading-[170%] text-slate-400">
              Defisit terhadap mitra seperti <span className="font-semibold text-slate-200">Tiongkok</span> terutama
              digerakkan oleh masuknya <span className="text-emerald-300">bahan baku industri dan mesin</span> — input
              untuk memproduksi barang ekspor, bukan sekadar konsumsi. Artinya, impor hari ini adalah kapasitas produksi
              ekspor esok hari.
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-500">
              Sumber: Tabel 9, BRS BPS No. 118/12 (1 Desember 2026)
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
