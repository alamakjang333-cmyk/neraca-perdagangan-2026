import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, ArrowDown } from 'lucide-react';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="intro" className="relative bg-slate-950 text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-wider uppercase mb-4">
            <span>KELOMPOK 5 • DATA RESMI BPS &amp; BI (JAN–OKT 2026)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            Analisis Neraca Perdagangan Indonesia 2026
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            Surplus Kumulatif <span className="text-emerald-400 font-semibold">US$ 12,26 Miliar</span> — Tinjauan Kinerja Ekspor dan Impor Nasional
          </p>
        </div>

        <div className="relative h-[135vh]">
          <div className="sticky top-20 z-10">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/80 shadow-2xl shadow-black/80">
              <video
                ref={videoRef}
                src="/video-dokumenter.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20">
                <button
                  onClick={togglePlay}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-950/80 hover:bg-slate-900 text-white text-xs font-medium backdrop-blur-md border border-white/15 transition"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
                </button>
                <button
                  onClick={toggleMute}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-950/80 hover:bg-slate-900 text-white text-xs font-medium backdrop-blur-md border border-white/15 transition"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                  <span>{isMuted ? 'Nyalakan Suara' : 'Bisukan'}</span>
                </button>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <a
                href="#macro"
                className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition"
              >
                <span>GULIR KE BAWAH UNTUK DATA LENGKAP</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
