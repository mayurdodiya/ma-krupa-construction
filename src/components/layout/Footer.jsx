import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { site, telLink, mailLink } from '@/lib/site';
import { Reveal } from '@/components/common/Reveal';

const SOCIAL = [
  { key: 'instagram', Icon: Instagram, label: 'Instagram' },
  { key: 'facebook', Icon: Facebook, label: 'Facebook' },
  { key: 'linkedin', Icon: Linkedin, label: 'LinkedIn' },
  { key: 'youtube', Icon: Youtube, label: 'YouTube' },
];

const QUICK_LINKS = [
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/** Deliberately minimal: logo + socials, a few links, and how to reach us. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="curtain-top relative -mt-8 overflow-hidden border-t border-white/[0.07] bg-ink-900 text-white">
      <div className="container-x relative">
        <div className="grid gap-10 py-12 md:grid-cols-3 lg:py-14">
          {/* Brand */}
          <Reveal>
            <Link to="/" aria-label={`${site.name} home`} className="inline-block">
              <span className="inline-flex items-center rounded-xl bg-white px-4 py-3 shadow-soft ring-1 ring-ink-950/5">
                <img src={site.logo} alt={site.name} className="h-14 w-auto" />
              </span>
            </Link>

            <div className="mt-5 flex gap-2">
              {SOCIAL.map(({ key, Icon, label }) => (
                <a
                  key={key}
                  href={site.social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Links */}
          <Reveal delay={0.05}>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky-300">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.1}>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky-300">Reach Us</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span className="leading-relaxed">{site.address.full}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <a href={telLink} className="transition-colors hover:text-white">{site.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <a href={mailLink} className="break-all transition-colors hover:text-white">{site.email}</a>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="border-t border-white/10 py-5 text-xs text-white/50">
          <p>
            &copy; {year} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
