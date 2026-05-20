import { motion } from 'framer-motion';
import { ArrowRight, CalendarClock, CheckCircle2, Phone } from 'lucide-react';
import { booking, company } from '../data/content';

export default function Booking() {
  return (
    <section id="rdv" className="py-20 sm:py-24 bg-brand text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-widest uppercase text-accent">{booking.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              {booking.title}
            </h2>
            <p className="mt-4 text-lg text-slate-300">{booking.subtitle}</p>

            <ul className="mt-7 space-y-3">
              {booking.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#rdv"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-accent text-white font-semibold shadow-lg shadow-accent/30 hover:bg-accent-dark transition"
              >
                {booking.cta.label}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </a>
              <a
                href={`tel:${company.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 transition"
              >
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 sm:p-8 min-h-[420px] flex flex-col">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="grid place-items-center h-10 w-10 rounded-xl bg-accent/20 text-accent">
                  <CalendarClock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Module de réservation</p>
                  <p className="text-xs text-slate-300">Intégration Calendly / HubSpot</p>
                </div>
              </div>

              <div className="flex-1 mt-6 grid place-items-center text-center">
                <div className="w-full">
                  <div className="grid grid-cols-7 gap-1.5 text-xs font-medium text-slate-400 mb-2">
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                      <span key={`${d}-${i}`} className="text-center py-1.5">
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {Array.from({ length: 35 }).map((_, i) => {
                      const day = i - 2;
                      const isCurrent = day > 0 && day <= 31;
                      const isAvailable = isCurrent && [4, 6, 11, 13, 18, 20, 25, 27].includes(day);
                      const isSelected = day === 13;
                      return (
                        <div
                          key={i}
                          className={`aspect-square grid place-items-center rounded-lg text-sm font-medium ${
                            !isCurrent
                              ? 'text-slate-600'
                              : isSelected
                              ? 'bg-accent text-white'
                              : isAvailable
                              ? 'bg-white/10 text-white hover:bg-white/20'
                              : 'text-slate-500'
                          }`}
                        >
                          {isCurrent ? day : ''}
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-6 text-xs uppercase tracking-widest text-slate-400">
                    Créneaux disponibles
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 justify-center">
                    {['09:30', '11:00', '14:00', '15:30', '17:00'].map((slot) => (
                      <span
                        key={slot}
                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-400">
                Zone prête à recevoir votre widget Calendly ou HubSpot Meetings.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
