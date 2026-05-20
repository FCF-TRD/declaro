import { motion } from 'framer-motion';
import { benefits } from '../data/content';

export default function Benefits() {
  return (
    <section id="avantages" className="py-20 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-accent-dark">Avantages</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand text-balance">
            Tout ce dont votre cabinet a besoin, rien de superflu.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Conçu avec et pour des experts-comptables : chaque fonctionnalité répond à un irritant identifié sur le terrain.
          </p>
        </motion.div>

        <ul className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((benefit, i) => (
            <motion.li
              key={benefit.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:border-slate-300"
            >
              <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-accent-light text-accent-dark group-hover:bg-accent group-hover:text-white transition">
                <benefit.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand">{benefit.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
