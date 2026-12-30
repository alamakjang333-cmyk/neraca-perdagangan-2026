import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { PARTNERS, type Partner } from '@/data/presentation';
import { Section, SectionHeading, Reveal } from '@/components/ui';

type Filter = 'semua' | 'surplus' | 'defisit';

// Posisi node mitra dagang pada viewBox 1000x520 (equirectangular stylized)
const NODE_POS: Record<string, { x: number; y: number }> = {
  as: { x: 185, y: 195 },
  asean: { x: 755, y: 300 },
  india: { x: 665, y: 255 },
  tiongkok: { x: 790, y: 225 },
  australia: { x: 835, y: 415 },
  taiwan: { x: 815, y: 245 },
};
const IDN = { x: 775, y: 305 };

function WorldMapSvg({
  filter,
  selectedId,
  onSelect,
}: {
  filter: Filter;
  selectedId: string | null;
  onSelect: (p: Partner) => void;
}) {
  const visible = PARTNERS.filter((p) => filter === 'semua' || p.type === filter);

  return (
    <svg viewBox="0 0 1000 520" className="h-auto w-full" role="img" aria-label="Peta mitra dagang Indonesia">
      <defs>
        <radialGradient id="mapGlow" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#0B1B33" />
          <stop offset="100%" stopColor="#040814" />
        </radialGradient>
        <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1000" height="520" fill="url(#mapGlow)" rx="16" />

      {/* Stylized continents — simplified blobs */}
      <g fill="#122644" stroke="#1e3a5f" strokeWidth="1">
        {/* Amerika Utara & Selatan */}
        <path d="M80 110 Q 190 60 290 100 Q 300 150 250 180 Q 230 240 200 300 Q 180 350 160 320 Q 130 260 110 200 Q 85 150 80 110 Z" />
        <path d="M225 310 Q 255 330 250 390 Q 245 450 220 470 Q 205 430 210 380 Q 212 340 225 310 Z" />
        {/* Eropa */}
        <path d="M470 100 Q 540 75 590 95 Q 595 130 560 150 Q 510 160 480 145 Q 462 120 470 100 Z" />
        {/* Afrika */}
        <path d="M480 175 Q 555 160 590 200 Q 600 260 570 320 Q 545 370 520 355 Q 495 300 485 240 Q 476 200 480 175 Z" />
        {/* Asia */}
        <path d="M600 90 Q 720 55 830 95 Q 880 130 860 180 Q 830 230 790 260 Q 745 275 710 265 Q 660 250 630 210 Q 600 150 600 90 Z" />
        {/* Australia */}
        <path d="M790 380 Q 855 355 905 390 Q 915 430 880 455 Q 830 470 795 445 Q 780 410 790 380 Z" />
        {/* Indonesia archipelago */}
        <path d="M735 295 Q 775 285 815 300 Q 840 310 820 320 Q 780 325 750 318 Q 728 308 735 295 Z" fill="#10B981" fillOpacity="0.35" stroke="#10B981" />
      </g>

      {/* Graticule hints */}
      <g stroke="#94a3b8" strokeOpacity="0.07">
        {[130, 260, 390].map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} />
        ))}
        {[250, 500, 750].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="520" />
        ))}
      </g>

      {/* Routes from Indonesia */}
      {visible.map((p, i) => {
        const pos = NODE_POS[p.id];
        if (!pos) return null;
        const isSurplus = p.type === 'surplus';
        const color = isSurplus ? '#10B981' : '#F97316';
        const mx = (IDN.x + pos.x) / 2;
        const my = Math.min(IDN.y, pos.y) - 60;
        const selected = selectedId === p.id;
        return (
          <g key={p.id}>
            <motion.path
              d={`M ${IDN.x} ${IDN.y} Q ${mx} ${my} ${pos.x} ${pos.y}`}
              fill="none"
              stroke={color}
              strokeWidth={selected ? 2.4 : 1.3}
              strokeOpacity={selected ? 0.95 : 0.55}
              strokeDasharray="5 7"
              className="animate-dash-flow"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.15 + i * 0.12 }}
            />
            <circle r="2.5" fill={color} filter="url(#softGlow)">
              <animateMotion
                dur={`${3 + i * 0.4}s`}
                repeatCount="indefinite"
                path={`M ${IDN.x} ${IDN.y} Q ${mx} ${my} ${pos.x} ${pos.y}`}
              />
            </circle>
          </g>
        );
      })}

      {/* Indonesia origin node */}
      <g filter="url(#softGlow)">
        <circle cx={IDN.x} cy={IDN.y} r="14" fill="#10B981" fillOpacity="0.25">
          <animate attributeName="r" values="10;18;10" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx={IDN.x} cy={IDN.y} r="6" fill="#10B981" stroke="#f8fafc" strokeWidth="1.5" />
      </g>
      <text x={IDN.x - 10} y={IDN.y + 34} fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        INDONESIA
      </text>

      {/* Partner nodes */}
      {visible.map((p) => {
        const pos = NODE_POS[p.id];
        if (!pos) return null;
        const color = p.type === 'surplus' ? '#10B981' : '#F97316';
        const selected = selectedId === p.id;
        return (
          <g
            key={p.id}
            transform={`translate(${pos.x}, ${pos.y})`}
            onClick={() => onSelect(p)}
            className="cursor-pointer"
            role="button"
            aria-label={`Detail ${p.name}`}
          >
            <circle r={selected ? 16 : 12} fill={color} fillOpacity="0.18">
              <animate attributeName="r" values="9;17;9" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle r={selected ? 9 : 7} fill={color} stroke="#040814" strokeWidth="2" filter="url(#softGlow)" />
            <text
              y="30"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={selected ? '#f8fafc' : '#cbd5e1'}
              fontFamily="Plus Jakarta Sans, sans-serif"
              className="pointer-events-none"
            >
              {p.name.split(' ')[0]}
            </text>
            <text
              y="44"
              textAnchor="middle"
              fontSize="11"
              fill={color}
              fontFamily="JetBrains Mono, monospace"
              className="pointer-events-none"
            >
              {p.balanceLabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function PartnerMapSection() {
  const [filter, setFilter] = useState<Filter>('semua');
  const [selected, setSelected] = useState<Partner | null>(null);

  const visiblePartners = PARTNERS.filter((p) => filter === 'semua' || p.type === filter);

  return (
    <Section id="mitra" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Peta Mitra"
          title="Dengan Siapa Kita Berdagang?"
          subtitle="Klik titik negara di peta atau kartu di bawah untuk melihat rincian Ekspor, Impor, dan Saldo (Jan–Okt 2026)."
          accent="#10B981"
        />

        {/* Filter tabs */}
        <Reveal delay={0.15} className="mt-8">
          <div className="glass inline-flex rounded-full p-1">
            {(
              [
                ['semua', 'Semua'],
                ['surplus', 'Surplus (+)'],
                ['defisit', 'Defisit (−)'],
              ] as [Filter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`rounded-full px-5 py-2 font-mono text-xs transition-all duration-300 ${
                  filter === key
                    ? key === 'surplus'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : key === 'defisit'
                        ? 'bg-orange-500/20 text-orange-300'
                        : 'bg-slate-700/60 text-slate-100'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Map */}
        <Reveal delay={0.2} className="mt-8">
          <div className="glass overflow-hidden rounded-2xl">
            <WorldMapSvg
              filter={filter}
              selectedId={selected?.id ?? null}
              onSelect={(p) => setSelected(p === selected ? null : p)}
            />
          </div>
        </Reveal>

        {/* Country cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePartners.map((p, i) => {
            const isSurplus = p.type === 'surplus';
            return (
              <Reveal key={p.id} delay={i * 0.08}>
                <motion.button
                  onClick={() => setSelected(p)}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className={`glass w-full rounded-xl p-5 text-left transition-shadow duration-300 ${
                    isSurplus
                      ? 'hover:shadow-[0_0_32px_rgba(16,185,129,0.25)]'
                      : 'hover:shadow-[0_0_32px_rgba(249,115,22,0.25)]'
                  } ${selected?.id === p.id ? (isSurplus ? 'ring-1 ring-emerald-400/60' : 'ring-1 ring-orange-400/60') : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{p.flag}</span>
                      <p className="font-bold text-slate-100">{p.name}</p>
                    </div>
                    {isSurplus ? (
                      <ArrowUpRight size={18} className="text-emerald-400" />
                    ) : (
                      <ArrowDownLeft size={18} className="text-orange-400" />
                    )}
                  </div>
                  <p
                    className={`mt-3 font-mono text-2xl font-bold tabular-nums ${
                      isSurplus ? 'text-emerald-300' : 'text-orange-300'
                    }`}
                  >
                    {p.balanceLabel}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    Ekspor {p.ekspor} · Impor {p.impor}
                  </p>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[70] bg-obsidian-950/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="glass-strong fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col p-8"
              role="dialog"
              aria-label={`Detail perdagangan ${selected.name}`}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Tutup panel"
                className="glass absolute right-5 top-5 rounded-full p-2 text-slate-400 transition hover:text-slate-100"
              >
                <X size={18} />
              </button>

              <span className="text-5xl">{selected.flag}</span>
              <h3 className="mt-4 text-2xl font-extrabold text-slate-50">{selected.name}</h3>
              <span
                className={`mt-3 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-mono text-xs ${
                  selected.type === 'surplus'
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-orange-500/15 text-orange-300'
                }`}
              >
                {selected.type === 'surplus' ? 'MITRA SURPLUS' : 'MITRA DEFISIT'}
              </span>

              <div className="mt-8 rounded-2xl border border-slate-700/50 bg-obsidian-900/60 p-6">
                <p className="font-mono text-[11px] tracking-widest text-slate-400 uppercase">Saldo (Jan–Okt 2026)</p>
                <p
                  className={`mt-2 font-mono text-4xl font-bold tabular-nums ${
                    selected.type === 'surplus' ? 'text-emerald-300 text-glow-emerald' : 'text-orange-300 text-glow-coral'
                  }`}
                >
                  {selected.balanceLabel}
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
                    <span className="flex items-center gap-2 text-sm text-slate-300">
                      <ArrowUpRight size={15} className="text-emerald-400" /> Ekspor
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-slate-100">US$ {selected.ekspor}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
                    <span className="flex items-center gap-2 text-sm text-slate-300">
                      <ArrowDownLeft size={15} className="text-orange-400" /> Impor
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-slate-100">US$ {selected.impor}</span>
                  </div>
                </div>
              </div>

              {selected.note && <p className="mt-6 text-sm leading-[150%] text-slate-400">{selected.note}</p>}

              <p className="mt-auto pt-8 font-mono text-[10px] text-slate-500">
                Sumber: BPS — Berita Resmi Statistik No. 118/12, 1 Desember 2026
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </Section>
  );
}
