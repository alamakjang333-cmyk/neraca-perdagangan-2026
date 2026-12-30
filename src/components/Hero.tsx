import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, ChevronDown, Radio } from 'lucide-react';
import VideoFrame, { getYouTubeId } from '@/components/VideoFrame';
import { INTRO_VIDEO_URL, TICKER_HEADLINES } from '@/data/presentation';

function PlaceholderBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Radar world glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <svg width="900" height="900" viewBox="0 0 900 900" className="opacity-70">
          <defs>
            <radialGradient id="radarCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#10B981" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="450" cy="450" r="420" fill="url(#radarCore)" />
          {[140, 240, 340, 430].map((r) => (
            <circle
              key={r}
              cx="450"
              cy="450"
              r={r}
              fill="none"
              stroke="#155e75"
              strokeOpacity="0.35"
              strokeDasharray="3 7"
            />
          ))}
          <line x1="30" y1="450" x2="870" y2="450" stroke="#155e75" strokeOpacity="0.3" />
          <line x1="450" y1="30" x2="450" y2="870" stroke="#155e75" strokeOpacity="0.3" />
          {/* radar sweep */}
          <g className="origin-center animate-radar-sweep" style={{ transformOrigin: '450px 450px' }}>
            <path d="M450 450 L450 20 A430 430 0 0 1 655 92 Z" fill="#10B981" fillOpacity="0.06" />
            <line x1="450" y1="450" x2="450" y2="20" stroke="#34d399" strokeOpacity="0.5" strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      {/* Trade-route arcs */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {[
          'M 720 480 Q 420 200 120 260',
          'M 720 480 Q 1020 180 1340 240',
          'M 720 480 Q 520 680 180 720',
          'M 720 480 Q 980 700 1300 660',
          'M 720 480 Q 700 250 980 140',
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={i % 2 === 0 ? '#10B981' : '#22d3ee'}
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="6 10"
            className="animate-dash-flow"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.4, delay: 0.4 + i * 0.35, ease: 'easeOut' }}
          />
        ))}
        {[
          [120, 260],
          [1340, 240],
          [180, 720],
          [1300, 660],
          [980, 140],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="4"
            fill="#10B981"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0.4], scale: [0, 1.4, 1] }}
            transition={{ duration: 2.5, delay: 1.2 + i * 0.3, repeat: Infinity, repeatType: 'reverse' }}
          />
        ))}
      </svg>

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian-950/70 via-transparent to-obsidian-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#040814_100%)]" />
    </div>
  );
}

function NewsTicker() {
  const items = [...TICKER_HEADLINES, ...TICKER_HEADLINES];
  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-slate-700/40 bg-obsidian-950/80 backdrop-blur-sm">
      <div className="flex items-center">
        <div className="flex shrink-0 items-center gap-2 bg-red-600/90 px-3 py-2 font-mono text-[10px] font-bold tracking-widest text-white md:text-[11px]">
          <Radio size={12} className="animate-pulse" />
          LIVE
        </div>
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="flex w-max animate-ticker-scroll gap-10 whitespace-nowrap font-mono text-[11px] text-slate-300 md:text-xs">
            {items.map((h, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="h-1 w-1 rounded-full bg-emerald-400" />
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [videoId] = useState(() => getYouTubeId(INTRO_VIDEO_URL));

  const scrollToStory = () => {
    document.getElementById('kpis')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="intro" className="relative">
      {/* Judul di luar bingkai video */}
      <header className="relative z-10 flex flex-col items-center px-6 pb-10 pt-16 text-center md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] text-emerald-300 md:text-xs"
        >
          <Film size={13} />
          KELOMPOK 5 • DATA RESMI BPS &amp; BI (JAN–OKT 2026)
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="mt-8 max-w-5xl text-4xl font-extrabold leading-[115%] tracking-tight text-slate-50 md:text-7xl"
        >
          Analisis Neraca Perdagangan
          <br />
          <span className="text-glow-emerald bg-gradient-to-r from-emerald-300 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
            Indonesia 2026
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-6 max-w-2xl text-base leading-[150%] text-slate-400 md:text-xl"
        >
          Surplus Kumulatif US$ 12,26 Miliar — Tinjauan Kinerja Ekspor dan Impor Nasional
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.95 }}
          onClick={scrollToStory}
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-8 py-4 text-base font-bold text-obsidian-950 shadow-[0_0_40px_rgba(16,185,129,0.45)] transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_60px_rgba(16,185,129,0.65)]"
        >
          Mulai Eksplorasi Data
          <ChevronDown size={20} className="transition-transform duration-300 group-hover:translate-y-1" />
        </motion.button>
      </header>

      {/* Ruang scroll 150vh, video menempel (sticky) */}
      <div className="relative z-10 h-[150vh] px-4 md:px-6">
        <div className="sticky top-6">
          <div
            className="relative mx-auto aspect-video w-full overflow-hidden rounded-2xl border border-slate-700/40 bg-obsidian-950 shadow-[0_0_60px_rgba(16,185,129,0.15)]"
            style={{ maxWidth: 'min(72rem, calc((100vh - 3rem) * 16 / 9))' }}
          >
            {videoId ? (
              <VideoFrame videoId={videoId} />
            ) : (
              <>
                <PlaceholderBackground />
                <NewsTicker />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
