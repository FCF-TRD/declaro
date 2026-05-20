import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { company, nav } from '../data/content';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-lg border-b border-slate-200/70 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a href="#" className="flex items-center gap-2 group" aria-label="Retour à l'accueil Déclaro">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white font-bold shadow-md group-hover:shadow-lg transition">
              D
            </span>
            <span className="text-xl font-bold tracking-tight text-brand">{company.name}</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
            {nav.slice(0, 4).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand transition relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${company.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent transition"
            >
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
            <a
              href="#rdv"
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-brand hover:bg-slate-50 transition"
            >
              Se connecter
            </a>
            <a
              href="#rdv"
              className="px-4 py-2 rounded-xl bg-brand text-white text-sm font-semibold shadow-md hover:bg-brand-light transition"
            >
              Accéder au logiciel
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-slate-200 bg-white text-brand"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
          >
            <AnimatePresence initial={false} mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-200"
          >
            <div className="px-4 sm:px-6 py-4 flex flex-col gap-2">
              {nav.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`tel:${company.phone.replace(/\s/g, '')}`}
                className="px-3 py-3 rounded-xl text-base font-semibold text-brand flex items-center gap-2"
              >
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
              <a
                href="#rdv"
                onClick={() => setOpen(false)}
                className="mt-1 px-3 py-3 rounded-xl bg-brand text-white text-center text-base font-semibold"
              >
                Accéder au logiciel
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
