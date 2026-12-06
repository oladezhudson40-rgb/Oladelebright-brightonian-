import {FaLinkedin} from 'react-icons/fa';
import {SiGmail, SiInstagram, SiWhatsapp} from 'react-icons/si';
import {SITE_CONFIG} from '../data/siteContent';

const CONTACT_CHANNELS = [
  {
    id: 'gmail',
    label: 'Gmail',
    href: `mailto:${SITE_CONFIG.contact.email}`,
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(234,67,53,0.6)]',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: SITE_CONFIG.contact.whatsappUrl,
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(37,211,102,0.6)]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: SITE_CONFIG.contact.instagramUrl,
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(225,48,108,0.6)]',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: SITE_CONFIG.contact.linkedinUrl,
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(10,102,194,0.6)]',
  },
] as const;

export function FixedContactBar() {
  return (
    <aside
      aria-label="Direct contact channels"
      className="fixed right-2.5 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-2.5 sm:right-4 sm:gap-3"
    >
      {/* Hidden SVG gradient definition for official Instagram gradient mark */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient
            id="brightonain-ig-gradient"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#FCAF45" />
            <stop offset="30%" stopColor="#F77737" />
            <stop offset="65%" stopColor="#E1306C" />
            <stop offset="100%" stopColor="#833AB4" />
          </linearGradient>
        </defs>
      </svg>

      {CONTACT_CHANNELS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={`group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-110 sm:h-11 sm:w-11 ${item.hoverShadow}`}
        >
          {item.id === 'gmail' && (
            <SiGmail className="h-5 w-5 text-[#EA4335]" aria-hidden="true" />
          )}
          {item.id === 'whatsapp' && (
            <SiWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
          )}
          {item.id === 'instagram' && (
            <SiInstagram
              className="h-5 w-5"
              style={{fill: 'url(#brightonain-ig-gradient)'}}
              aria-hidden="true"
            />
          )}
          {item.id === 'linkedin' && (
            <FaLinkedin className="h-5 w-5 text-[#0A66C2]" aria-hidden="true" />
          )}

          {/* Hover tooltip label */}
          <span
            role="tooltip"
            className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md border border-white/12 bg-[#141414] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
          >
            {item.label}
          </span>
        </a>
      ))}
    </aside>
  );
}
