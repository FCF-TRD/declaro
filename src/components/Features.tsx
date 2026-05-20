import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { features, type Feature } from '../data/content';

export default function Features() {
  return (
    <section id="fonctionnalites" className="py-20 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-accent-dark">Fonctionnalités</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand text-balance">
            Trois modules. Un même objectif : éliminer les tâches administratives répétitives.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Déclaro couvre le cycle complet des déclarations annuelles produites par votre cabinet pour le compte de vos clients.
          </p>
        </motion.div>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {features.map((feature, idx) => (
            <FeatureBlock key={feature.id} feature={feature} reverse={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({ feature, reverse }: { feature: Feature; reverse: boolean }) {
  return (
    <div
      id={feature.id}
      className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
        reverse ? 'lg:[&>div:first-child]:order-2' : ''
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: reverse ? 24 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="lg:col-span-6"
      >
        <span
          className={`inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full ${feature.eyebrowColor}`}
        >
          {feature.eyebrow}
        </span>
        <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-brand text-balance">
          {feature.title}
        </h3>
        <p className="mt-4 text-slate-600 text-lg">{feature.description}</p>
        {feature.paragraphs?.map((p, i) => (
          <p key={i} className="mt-3 text-slate-600">
            {p}
          </p>
        ))}

        <ul className="mt-6 flex flex-wrap gap-2">
          {feature.tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm"
            >
              <Check className="h-3.5 w-3.5 text-accent" />
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={feature.cta.href}
          className="group mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand text-white font-semibold shadow-md hover:bg-brand-light transition"
        >
          {feature.cta.label}
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reverse ? -24 : 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="lg:col-span-6"
      >
        <FeatureMockup feature={feature} />
      </motion.div>
    </div>
  );
}

function FeatureMockup({ feature }: { feature: Feature }) {
  const toneClass: Record<string, string> = {
    ok: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    info: 'bg-sky-100 text-sky-700',
  };

  return (
    <div className="relative">
      <div
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-slate-200/60 via-white to-accent/10 blur-xl"
        aria-hidden="true"
      />
      <div className="relative rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-brand">{feature.mockupTitle}</p>
            <p className="text-xs text-slate-500">{feature.mockupMeta}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent-dark bg-accent-light px-2 py-1 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-dark animate-pulse" />
            Synchronisé
          </span>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-3 gap-3 mb-4">
            <Stat label="Total" value={`${(Math.random() * 200 + 200) | 0}`} accent="text-brand" />
            <Stat label="Traités" value="78 %" accent="text-emerald-600" />
            <Stat label="Restants" value="22 %" accent="text-amber-600" />
          </div>
          <div className="space-y-2.5">
            {feature.mockupRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5 hover:border-slate-200 transition"
              >
                <p className="text-sm font-medium text-slate-700 truncate">{row.label}</p>
                <span
                  className={`shrink-0 ml-3 text-[11px] font-semibold px-2 py-1 rounded-full ${toneClass[row.tone]}`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
      <p className="text-[11px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className={`mt-1 text-xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}
