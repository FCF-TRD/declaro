import { motion } from 'framer-motion';
import { socialProof } from '../data/content';

export default function SocialProof() {
  const loop = [...socialProof.logos, ...socialProof.logos];

  return (
    <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-accent-dark">Ils nous font confiance</p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-brand text-balance">
            {socialProof.title}
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">{socialProof.subtitle}</p>
        </motion.div>

        <div
          className="relative mt-10 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
          }}
          aria-label="Cabinets comptables partenaires"
        >
          <div className="flex w-max gap-12 animate-marquee">
            {loop.map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="shrink-0 flex items-center gap-2.5 px-6 py-3 rounded-xl border border-slate-200 bg-slate-50/60"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-brand to-accent" />
                <span className="text-base font-semibold tracking-tight text-slate-500">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
