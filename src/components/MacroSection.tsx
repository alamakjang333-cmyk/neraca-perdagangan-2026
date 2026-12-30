import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, Activity, Landmark, ArrowLeftRight, Factory, Leaf, Globe2 } from 'lucide-react';
import { MACRO_NODES, STRATEGI } from '@/data/presentation';
import { Section, SectionHeading, Reveal } from '@/components/ui';

const NODE_ICONS: Record<string, typeof Scale> = {
  scale: Scale,
  activity: Activity,
  landmark: Landmark,
};

const STRATEGI_ICONS: Record<string, typeof Factory> = {
  factory: Factory,
  leaf: Leaf,
  globe: Globe2,
};

export default function MacroSection() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const active = MACRO_NODES.find((n) => n.id === activeNode);

  const nodePos: Record<string, string> = {
    neraca: 'translate(0%, 0%)',
    kurs: 'translate(230%, 0%)',
    devisa: 'translate(115%, 200%)',
  };

  return (
    <Section id="dampak" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Dampak Makroekonomi"
          title="Satu Surplus, Tiga Efek Berantai"
          subtitle="Klik setiap simpul untuk memahami mekanisme sebab-akibatnya."
        />

        {/* Cycle diagram */}
        <Reveal delay={0.15} className="mt-14">
          <div className="glass relative overflow-hidden rounded-2xl p-8 md:p-12">
            <div className="relative mx-auto max-w-2xl" style={{ minHeight: 340 }}>
              {/* Connecting cycle lines */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 340" fill="none" aria-hidden>
                <defs>
                  <linearGradient id="cycleGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="300"
                  cy="170"
                  rx="200"
                  ry="120"
                  stroke="url(#cycleGrad)"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  className="animate-dash-flow"
                />
              </svg>

              {/* Nodes */}
              {(
                [
                  { id: 'neraca', pos: 'left-0 top-0', node: MACRO_NODES[0] },
                  { id: 'kurs', pos: 'right-0 top-0', node: MACRO_NODES[1] },
                  { id: 'devisa', pos: 'left-1/2 -translate-x-1/2 bottom-0', node: MACRO_NODES[2] },
                ] as const
              ).map(({ id, pos, node }) => {
                const Icon = NODE_ICONS[node.icon] ?? Scale;
                const isActive = activeNode === id;
                return (
                  <motion.button
                    key={id}
                    onClick={() => setActiveNode(isActive ? null : id)}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    className={`glass-strong absolute ${pos} z-10 flex w-36 flex-col items-center gap-2 rounded-2xl p-4 transition-shadow duration-300 md:w-44 ${
                      isActive
                        ? 'border-emerald-400/60 shadow-[0_0_36px_rgba(16,185,129,0.4)]'
                        : 'hover:shadow-[0_0_24px_rgba(16,185,129,0.25)]'
                    }`}
                  >
                    <span
                      className={`rounded-full p-2.5 transition-colors ${
                        isActive ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-700/50 text-slate-300'
                      }`}
                    >
                      <Icon size={22} />
                    </span>
                    <span className="text-center text-xs font-bold leading-tight text-slate-100 md:text-sm">
                      {node.title}
                    </span>
                  </motion.button>
                );
              })}

              {/* Center icon */}
              <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2">
                <ArrowLeftRight size={30} className="animate-float-slow text-slate-600" />
              </div>
            </div>

            {/* Mechanism explanation */}
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mx-auto mt-8 max-w-2xl rounded-xl border border-emerald-400/30 bg-emerald-500/[0.07] p-5"
                >
                  <p className="font-mono text-[11px] tracking-widest text-emerald-300 uppercase">
                    Mekanisme — {active.title}
                  </p>
                  <p className="mt-2 text-sm leading-[170%] text-slate-300">{active.mechanism}</p>
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-8 text-center font-mono text-xs text-slate-500"
                >
                  ↑ Klik simpul di atas untuk melihat penjelasan kausal
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Strategy cards */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-xl font-bold text-slate-100 md:text-2xl">3 Pilar Strategi Ke Depan</h3>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {STRATEGI.map((s, i) => {
              const Icon = STRATEGI_ICONS[s.icon] ?? Factory;
              return (
                <Reveal key={s.title} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group glass relative h-full overflow-hidden rounded-2xl p-7"
                  >
                    <span className="pointer-events-none absolute right-4 top-3 font-mono text-6xl font-extrabold text-slate-700/30 transition-colors duration-500 group-hover:text-emerald-500/15">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="inline-block rounded-xl bg-emerald-500/12 p-3 text-emerald-400">
                      <Icon size={26} strokeWidth={1.8} />
                    </span>
                    <h4 className="mt-5 text-lg font-bold leading-snug text-slate-100">{s.title}</h4>
                    <p className="mt-3 text-sm leading-[170%] text-slate-400">{s.desc}</p>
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
