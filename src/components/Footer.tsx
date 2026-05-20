import { Mail, MapPin, Phone } from 'lucide-react';
import { company, footer } from '../data/content';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white font-bold">
                D
              </span>
              <span className="text-2xl font-bold tracking-tight text-white">{company.name}</span>
            </div>
            <p className="mt-4 text-slate-400 max-w-md">{footer.baseline}</p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-white transition">
                  {company.phone} <span className="text-slate-500">· {company.phoneLabel}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-white transition">
                  {company.email}
                </a>
              </li>
            </ul>

            <a
              href={company.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn Déclaro"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition text-sm font-semibold text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              Suivez-nous sur LinkedIn
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-bold text-white uppercase tracking-wider">Menu</p>
            <ul className="mt-4 space-y-2.5">
              {footer.menu.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-bold text-white uppercase tracking-wider">Liens utiles</p>
            <ul className="mt-4 space-y-2.5">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© {year} {company.name}. Tous droits réservés.</p>
          <p className="text-xs text-slate-500">
            Partenaire de communication de l’Ordre des Experts-Comptables.
          </p>
        </div>
      </div>
    </footer>
  );
}
