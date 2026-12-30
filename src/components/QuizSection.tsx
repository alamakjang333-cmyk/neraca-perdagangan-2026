import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, HelpCircle, Lightbulb, Check, X, PartyPopper, Box } from 'lucide-react';
import { QUIZ_1_ANSWER, QUIZ_2_OPTIONS, QUIZ_2_EXPLANATION } from '@/data/presentation';
import { Section, SectionHeading, Reveal } from '@/components/ui';

function Quiz1() {
  const [revealed, setRevealed] = useState(false);

  return (
    <Reveal>
      <div className="glass rounded-2xl p-7 md:p-9">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-cyan-500/15 p-2.5 text-cyan-300">
            <Box size={22} />
          </span>
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-300 uppercase">Soal 1 — Rebutan Mystery Box</p>
            <p className="font-mono text-[10px] text-slate-500">Analisis komparatif mitra dagang</p>
          </div>
        </div>

        <p className="mt-6 text-base leading-[170%] text-slate-200 md:text-lg">
          “Surplus nonmigas Indonesia ke Amerika Serikat (<span className="font-mono font-bold text-emerald-300">+US$ 19,43 M</span>)
          jauh lebih besar daripada India (<span className="font-mono font-bold text-emerald-300">+US$ 12,23 M</span>),
          padahal penduduk India jauh lebih banyak dan borong komoditas kita. Mengapa keuntungan kita di AS lebih tebal?”
        </p>

        <div className="relative mt-8" style={{ minHeight: 0 }}>
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.button
                key="locked"
                onClick={() => setRevealed(true)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                exit={{ opacity: 0, rotateY: 90, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative w-full overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-obsidian-800/80 to-obsidian-900/80 px-8 py-10"
              >
                <div className="absolute inset-0 animate-pulse-glow bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.12),transparent_70%)]" />
                <div className="relative flex flex-col items-center gap-3">
                  <Lock size={30} className="text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />
                  <span className="text-base font-bold text-slate-100">Buka Kunci Jawaban</span>
                  <span className="font-mono text-[11px] text-slate-500">klik untuk mengungkap analisis</span>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, rotateY: -90, scale: 0.92 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/[0.08] to-obsidian-900/60 p-7"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="flex items-center gap-2.5">
                  <Unlock size={20} className="text-cyan-300" />
                  <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">Kunci Jawaban Terbuka</p>
                </div>
                <p className="mt-4 flex gap-3 text-sm leading-[170%] text-slate-200 md:text-base">
                  <Lightbulb size={20} className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{QUIZ_1_ANSWER}</span>
                </p>
                <button
                  onClick={() => setRevealed(false)}
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 transition hover:text-slate-300"
                >
                  <Lock size={11} /> Kunci kembali
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}

function Quiz2() {
  const [picked, setPicked] = useState<string | null>(null);
  const pickedOption = QUIZ_2_OPTIONS.find((o) => o.id === picked);

  return (
    <Reveal delay={0.1}>
      <div className="glass rounded-2xl p-7 md:p-9">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-emerald-500/15 p-2.5 text-emerald-300">
            <HelpCircle size={22} />
          </span>
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-emerald-300 uppercase">Soal 2 — Analisis Makro</p>
            <p className="font-mono text-[10px] text-slate-500">Pilih satu jawaban terbaik</p>
          </div>
        </div>

        <p className="mt-6 text-base leading-[170%] text-slate-200 md:text-lg">
          “Bagaimana mekanisme surplus neraca perdagangan{' '}
          <span className="font-mono font-bold text-emerald-300">US$ 12,26 Miliar</span> memperkuat stabilitas nilai tukar
          Rupiah?”
        </p>

        <div className="mt-7 space-y-3">
          {QUIZ_2_OPTIONS.map((opt) => {
            const isPicked = picked === opt.id;
            const isCorrect = opt.correct;
            const stateClass =
              picked === null
                ? 'border-slate-700/50 hover:border-emerald-400/40 hover:bg-emerald-500/[0.05]'
                : isPicked && isCorrect
                  ? 'border-emerald-400/70 bg-emerald-500/[0.1] shadow-[0_0_32px_rgba(16,185,129,0.35)]'
                  : isPicked && !isCorrect
                    ? 'border-red-400/60 bg-red-500/[0.08]'
                    : isCorrect
                      ? 'border-emerald-400/40 bg-emerald-500/[0.04]'
                      : 'border-slate-700/40 opacity-55';
            return (
              <motion.button
                key={opt.id}
                onClick={() => setPicked(opt.id)}
                disabled={picked !== null}
                whileHover={picked === null ? { x: 5 } : undefined}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${stateClass}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                    picked !== null && isCorrect
                      ? 'bg-emerald-500 text-obsidian-950'
                      : picked !== null && isPicked
                        ? 'bg-red-500 text-white'
                        : 'bg-slate-700/60 text-slate-300'
                  }`}
                >
                  {picked !== null && isCorrect ? <Check size={15} /> : picked !== null && isPicked ? <X size={15} /> : opt.id}
                </span>
                <span className="text-sm leading-[160%] text-slate-200 md:text-[15px]">{opt.text}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {pickedOption && (
            <motion.div
              key={pickedOption.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className={`mt-6 rounded-xl border p-5 ${
                pickedOption.correct
                  ? 'border-emerald-400/40 bg-emerald-500/[0.08]'
                  : 'border-orange-400/40 bg-orange-500/[0.07]'
              }`}
            >
              <div className="flex items-center gap-2">
                {pickedOption.correct ? (
                  <>
                    <PartyPopper size={18} className="text-emerald-300" />
                    <p className="font-mono text-xs font-bold tracking-widest text-emerald-300 uppercase">
                      Tepat sekali!
                    </p>
                  </>
                ) : (
                  <>
                    <X size={18} className="text-orange-300" />
                    <p className="font-mono text-xs font-bold tracking-widest text-orange-300 uppercase">
                      Belum tepat — coba pahami jalurnya
                    </p>
                  </>
                )}
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="mt-3 text-sm leading-[170%] text-slate-300"
              >
                {pickedOption.correct ? QUIZ_2_EXPLANATION : 'Jawaban yang benar adalah pilihan A — surplus membawa pasokan dolar yang melimpah, memperkuat cadangan devisa dan menstabilkan Rupiah.'}
              </motion.p>
              <button
                onClick={() => setPicked(null)}
                className="mt-4 font-mono text-[11px] text-slate-500 transition hover:text-slate-300"
              >
                Coba jawab lagi
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function QuizSection() {
  return (
    <Section id="kuis" className="relative z-10 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Kuis Evaluasi"
          title="Uji Pemahaman Kamu"
          subtitle="Dua pertanyaan interaktif dari Kelompok 5 — jawab, buka, dan diskusikan bersama."
          accent="#22d3ee"
        />
        <div className="mt-12 space-y-8">
          <Quiz1 />
          <Quiz2 />
        </div>
      </div>
    </Section>
  );
}
