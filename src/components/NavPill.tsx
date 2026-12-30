import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'intro', label: 'Intro' },
  { id: 'kpis', label: 'Tren' },
  { id: 'tren', label: 'Sektor' },
  { id: 'mitra', label: 'Peta Mitra' },
  { id: 'struktur', label: 'Struktur' },
  { id: 'kuis', label: 'Kuis' },
];

export default function NavPill() {
  const [active, setActive] = useState('intro');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Muncul setelah area video terlewati supaya tidak menimpa video.
    const onScroll = () => {
      const intro = document.getElementById('intro');
      setVisible(!!intro && intro.getBoundingClientRect().bottom < window.innerHeight * 0.5);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -20 }}
      transition={{ duration: 0.4 }}
      className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 ${visible ? '' : 'pointer-events-none'}`}
      aria-label="Navigasi presentasi"
    >
      <div className="glass-strong flex items-center gap-1 rounded-full p-1.5">
        {NAV_ITEMS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => jump(id)}
            className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wide transition-all duration-300 md:px-4 md:text-xs ${
              active === id
                ? 'bg-emerald-500/20 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
