import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PlayCircle, Star } from 'lucide-react';
import { company, hero } from '../data/content';

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-20 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 gradient-radial" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-1.5 shadow-sm">
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-700">{hero.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand text-balance leading-[1.05]">
              {hero.title}
            </h1>
            <p className="mt-6 text-lg text-slate-600 text-balance max-w-2xl">{hero.subtitle}</p>

            <p className="mt-5 text-sm font-semibold tracking-wide uppercase text-accent-dark">
              {company.baseline}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand text-white font-semibold shadow-lg shadow-brand/20 hover:bg-brand-light transition"
              >
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-slate-300 bg-white text-brand font-semibold hover:bg-slate-50 transition"
              >
                <PlayCircle className="h-5 w-5" />
                {hero.secondaryCta.label}
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {hero.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <HeroMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/20 via-sky-200/40 to-violet-200/30 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-brand/10 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-slate-50">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 text-xs text-slate-500 font-medium">app.declaro.fr · Pilotage cabinet</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Campagnes en cours</p>
              <h3 className="text-lg font-bold text-brand mt-0.5">Février 2026 — Vue cabinet</h3>
            </div>
            <span className="text-xs font-semibold text-accent-dark bg-accent-light px-2.5 py-1 rounded-full">
              En direct
            </span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: 'Bordereaux', value: '412', tone: 'text-brand' },
              { label: 'Envoyés', value: '376', tone: 'text-emerald-600' },
              { label: 'À traiter', value: '36', tone: 'text-amber-600' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                <p className="text-[11px] uppercase tracking-wide text-slate-500">{s.label}</p>
                <p className={`mt-1 text-2xl font-bold ${s.tone}`}>{s.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2">
            {[
              { name: 'Cabinet Maréchal', meta: 'Formation · SYNTEC', state: 'Payé', color: 'bg-emerald-100 text-emerald-700' },
              { name: 'NovaTech', meta: 'Fléchage SOLTéA · 12 000 €', state: 'En attente', color: 'bg-amber-100 text-amber-700' },
              { name: 'Atlas SAS', meta: 'Paritarisme', state: 'Envoyé', color: 'bg-sky-100 text-sky-700' },
              { name: 'SARL Bertin', meta: 'Formation conventionnelle', state: 'Préparé', color: 'bg-violet-100 text-violet-700' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3.5 py-2.5 hover:border-slate-200 transition">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-brand truncate">{row.name}</p>
                  <p className="text-xs text-slate-500 truncate">{row.meta}</p>
                </div>
                <span className={`shrink-0 text-[11px] font-semibold px-2 py-1 rounded-full ${row.color}`}>
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
