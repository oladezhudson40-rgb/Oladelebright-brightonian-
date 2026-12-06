import {FaLinkedin} from 'react-icons/fa';
import {SiGmail, SiInstagram, SiWhatsapp} from 'react-icons/si';
import {SITE_CONFIG} from '../data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#0A0A0A] pb-24 pt-12 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              <span className="text-[#F5A623]">{SITE_CONFIG.brandPrefix}</span>
              <span>{SITE_CONFIG.brandSuffix}</span>
            </a>
            <p className="mt-2 text-sm text-neutral-400">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-300"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#F5A623] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              aria-label="Email Brightonain"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-neutral-300 transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              <SiGmail className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Brightonain on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-neutral-300 transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              <SiWhatsapp className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Brightonain on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-neutral-300 transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              <SiInstagram className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Brightonain on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-neutral-300 transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-6 text-xs text-neutral-500">
          <p>{SITE_CONFIG.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
