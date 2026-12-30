import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, animate, useScroll, useSpring, useTransform } from 'framer-motion';

// ------------------------------------------------------------
// AnimatedCounter — animasi angka dari 0 saat elemen masuk viewport
// ------------------------------------------------------------
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 2,
  className = '',
  formatIndonesian = true,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  formatIndonesian?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (formatIndonesian) {
          const parts = v.toFixed(decimals).split('.');
          parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
          setDisplay(parts.join(','));
        } else {
          setDisplay(v.toFixed(decimals));
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, formatIndonesian]);

  return (
    <span ref={ref} className={`font-tabular ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

// ------------------------------------------------------------
// Section — wrapper section dengan scroll reveal
// ------------------------------------------------------------
export function Section({
  id,
  children,
  className = '',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 ${className}`}>
      {children}
    </section>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ------------------------------------------------------------
// SectionHeading — label kecil + judul display + subtitle
// ------------------------------------------------------------
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  accent = '#10B981',
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.2em] uppercase"
          style={{
            color: accent,
            borderColor: `${accent}44`,
            background: `${accent}0d`,
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full animate-pulse-glow" style={{ background: accent }} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight leading-[120%] text-slate-50">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p className="mt-4 text-base md:text-lg leading-[150%] text-slate-400">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

// ------------------------------------------------------------
// ProgressIndicator — bar tipis di atas layar
// ------------------------------------------------------------
export function ProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <motion.div
      style={{ scaleX, opacity }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)]"
    />
  );
}

// ------------------------------------------------------------
// AmbientGlow — latar radial glow cyan/emerald
// ------------------------------------------------------------
export function AmbientGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-emerald-500/[0.07] blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.06] blur-[100px]" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[600px] rounded-full bg-emerald-600/[0.04] blur-[120px]" />
      <div className="absolute inset-0 grid-bg opacity-60" />
    </div>
  );
}

// ------------------------------------------------------------
// Number formatting kecil
// ------------------------------------------------------------
export function formatID(value: number, decimals = 1) {
  const parts = value.toFixed(decimals).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return parts.join(',');
}
