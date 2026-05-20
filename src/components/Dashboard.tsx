import { motion } from 'framer-motion';
import { dashboard } from '../data/content';

export default function Dashboard() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-accent-dark">{dashboard.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand text-balance">
            {dashboard.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{dashboard.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            {dashboard.arguments.map((arg, i) => (
              <motion.div
                key={arg.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 hover:shadow-md hover:bg-white transition"
              >
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-light text-accent-dark">
                  <arg.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-brand">{arg.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{arg.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  const collaborators = [
    { name: 'Émilie L.', total: 84, done: 77, color: 'bg-emerald-500' },
    { name: 'Karim B.', total: 71, done: 55, color: 'bg-sky-500' },
    { name: 'Sophie R.', total: 66, done: 36, color: 'bg-amber-500' },
    { name: 'Marc D.', total: 53, done: 12, color: 'bg-violet-500' },
    { name: 'Inès P.', total: 47, done: 41, color: 'bg-rose-500' },
  ];

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-accent/15 via-sky-200/30 to-violet-200/30 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <p className="text-sm font-bold text-brand">Tableau de bord cabinet</p>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-slate-500">Live</span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Dossiers', value: '412', delta: '+18' },
              { label: 'Traités', value: '321', delta: '+47' },
              { label: 'Taux paiement', value: '94 %', delta: '+3 pts' },
              { label: 'Temps moyen', value: '2 j', delta: '−1 j' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                <p className="text-[11px] uppercase tracking-wide text-slate-500">{s.label}</p>
                <p className="mt-1 text-xl font-bold text-brand">{s.value}</p>
                <p className="text-[11px] font-semibold text-emerald-600 mt-0.5">{s.delta} cette semaine</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-brand">Avancement par collaborateur</p>
              <span className="text-xs text-slate-500">Mise à jour il y a 12 s</span>
            </div>
            <div className="space-y-3">
              {collaborators.map((c) => {
                const pct = Math.round((c.done / c.total) * 100);
                return (
                  <div key={c.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">{c.name}</span>
                      <span className="text-slate-500 text-xs">
                        {c.done} / {c.total} · {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className={`h-full rounded-full ${c.color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
