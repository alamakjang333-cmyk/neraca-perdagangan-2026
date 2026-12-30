import { motion } from 'framer-motion';
import { Flame, Droplets, Layers, Fuel, Scale, Equal, Trophy } from 'lucide-react';
import { COMMODITIES } from '@/data/presentation';
import { Section, SectionHeading, Reveal, AnimatedCounter } from '@/components/ui';

const ICONS: Record<string, typeof Flame> = {
  flame: Flame,
  droplet: Droplets,
  layers: Layers,
  fuel: Fuel,
  oil: Fuel,
};

function TugBar({
  label,
  sub,
  amountM,
  maxAbs,
  side,
  delay,
}: {
  label: string;
  sub: string;
  amountM: number;
  maxAbs: number;
  side: 'left' | 'right';
  delay: number;
}) {
  const pct = (Math.abs(amountM) / maxAbs) * 100;
  const isSurplus = amountM > 0;
  return (
    <div className={`flex flex-col ${side === 'right' ? 'items-end' : 'items-start'}`}>
      <div className={`mb-2 ${side === 'right' ? 'text-right' : ''}`}>
        <p className={`font-mono text-sm font-bold ${isSurplus ? 'text-emerald-300' : 'text-orange-300'}`}>
          {label}
        </p>
        <p className="font-mono text-[11px] text-slate-500">{sub}</p>
      </div>
      <div className="relative h-14 w-full overflow-hidden rounded-xl bg-slate-800/40">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute top-0 ${side === 'left' ? 'left-0' : 'right-0'} h-full rounded-xl`}
          style={{
            background: isSurplus
              ? 'linear-gradient(90deg, #065f46, #10B981)'
              : 'linear-gradient(270deg, #7c2d12, #F97316)',
            boxShadow: isSurplus
              ? '0 0 30px rgba(16,185,129,0.35)'
              : '0 0 30px rgba(249,115,22,0.35)',
          }}
        />
        <div
          className={`absolute top-0 flex h-full items-center px-4 font-mono text-lg font-bold text-white md:text-xl ${
            side === 'right' ? 'right-3' : 'left-3'
          }`}
        >
          {amountM > 0 ? '+' : '−'}US$ {Math.abs(amountM).toFixed(2).replace('.', ',')} M
        </div>
      </div>
    </div>
  );
}

export default function TugOfWarSection() {
  const maxAbs = 40.02;

  return (
    <Section id="struktur-migas" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tarik Tambang"
          title="Nonmigas vs Migas"
          subtitle="Surplus nonmigas yang tebal nyaris tenggelam oleh defisit migas — inilah struktur di balik angka US$ 12,26 M."
          accent="#F97316"
        />

        {/* Diverging bars */}
        <Reveal delay={0.15} className="mt-14">
          <div className="glass rounded-2xl p-6 md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
              <TugBar
                label="SURPLUS NONMIGAS"
                sub="Ekspor 239.017,0 jt − Impor 198.997,1 jt"
                amountM={40.02}
                maxAbs={maxAbs}
                side="left"
                delay={0.2}
              />
              <div className="flex flex-col items-center gap-2">
                <Scale size={28} className="animate-float-slow text-slate-400" />
                <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase">vs</span>
              </div>
              <TugBar
                label="DEFISIT MIGAS"
                sub="Ekspor 10.052,1 jt − Impor 37.812,0 jt"
                amountM={-27.76}
                maxAbs={maxAbs}
                side="right"
                delay={0.35}
              />
            </div>

            <div className="mt-8 flex flex-col items-center gap-3 border-t border-slate-700/40 pt-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-slate-500 uppercase">
                <Equal size={14} /> Hasil Bersih
              </span>
              <div className="animate-pulse-glow rounded-full border border-emerald-400/40 bg-emerald-500/10 px-8 py-3 font-mono text-2xl font-bold text-emerald-300 md:text-3xl">
                +US$ 12,26 M
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bento grid commodities */}
        <div className="mt-14">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-slate-100 md:text-2xl">
              <Trophy size={22} className="text-emerald-400" />
              Komoditas Kunci Jan–Okt 2026
            </h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {COMMODITIES.surplus.map((c, i) => {
              const Icon = ICONS[c.icon] ?? Flame;
              return (
                <Reveal key={c.label} delay={i * 0.1} className={i === 2 ? 'md:col-span-1' : ''}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="group relative h-full overflow-hidden rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-6 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.25)]"
                  >
                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="inline-block rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] tracking-widest text-emerald-300 uppercase">
                      Penyumbang Surplus
                    </span>
                    <Icon size={30} className="mt-5 text-emerald-400" strokeWidth={1.8} />
                    <p className="mt-4 text-lg font-bold text-slate-100">{c.label}</p>
                    <p className="mt-1.5 text-sm leading-[150%] text-slate-400">{c.desc}</p>
                  </motion.div>
                </Reveal>
              );
            })}
            {COMMODITIES.defisit.map((c, i) => {
              const Icon = ICONS[c.icon] ?? Fuel;
              return (
                <Reveal key={c.label} delay={(i + 3) * 0.1}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="group relative h-full overflow-hidden rounded-2xl border border-orange-400/20 bg-orange-500/[0.06] p-6 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]"
                  >
                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="inline-block rounded-md bg-orange-500/15 px-2 py-0.5 font-mono text-[10px] tracking-widest text-orange-300 uppercase">
                      Penyebab Defisit Migas
                    </span>
                    <Icon size={30} className="mt-5 text-orange-400" strokeWidth={1.8} />
                    <p className="mt-4 text-lg font-bold text-slate-100">{c.label}</p>
                    <p className="mt-1.5 text-sm leading-[150%] text-slate-400">{c.desc}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
