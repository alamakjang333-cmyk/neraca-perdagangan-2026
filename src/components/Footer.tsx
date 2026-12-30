import { Database, Landmark, FileText, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/ui';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/60 px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <Database size={15} className="text-emerald-400" />
                Badan Pusat Statistik (BRS No. 118/12, 1 Desember 2026)
              </span>
              <span className="hidden h-4 w-px bg-slate-700 md:block" />
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <Landmark size={15} className="text-emerald-400" />
                Bank Indonesia
              </span>
              <span className="hidden h-4 w-px bg-slate-700 md:block" />
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <FileText size={15} className="text-emerald-400" />
                Satu Data Perdagangan (Kemendag)
              </span>
            </div>

            <div className="glass inline-flex items-center gap-2.5 rounded-full px-5 py-2.5">
              <GraduationCap size={18} className="text-emerald-300" />
              <span className="font-mono text-xs tracking-wide text-slate-300">
                Kelompok 5 — Presentasi Interaktif 2026
              </span>
            </div>

            <p className="font-mono text-[10px] tracking-widest text-slate-600 uppercase">
              Analisis Neraca Perdagangan Indonesia • Januari–Oktober 2026
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
