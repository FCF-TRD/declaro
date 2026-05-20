import { motion } from 'framer-motion';
import { Mail, ShieldCheck } from 'lucide-react';
import { company, security } from '../data/content';

export default function Security() {
  return (
    <section id="securite" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-accent-dark">{security.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand text-balance">
            {security.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{security.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {security.pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 hover:bg-white hover:shadow-md transition"
            >
              <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-brand text-white">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand">{pillar.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-4 items-stretch">
          {security.certifications.map((cert) => (
            <div
              key={cert.label}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="grid place-items-center h-14 w-14 rounded-2xl bg-accent-light text-accent-dark shrink-0">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <div>
                <p className="text-base font-bold text-brand">{cert.label}</p>
                <p className="text-sm text-slate-600">{cert.sub}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-brand text-white p-5 shadow-sm">
            <div className="grid place-items-center h-14 w-14 rounded-2xl bg-white/10 text-white shrink-0">
              <Mail className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white/70">Contact DPO</p>
              <a
                href={`mailto:${company.dpoEmail}`}
                className="text-base font-bold text-white hover:text-accent transition break-all"
              >
                {company.dpoEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
