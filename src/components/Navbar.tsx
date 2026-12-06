import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {SITE_CONFIG} from '../data/siteContent';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:gap-6 lg:px-8">
        {/* Brand wordmark + tagline */}
        <a
          href="#top"
          className="flex min-w-0 shrink-0 flex-col leading-tight"
        >
          <span className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap">
            <span className="text-[#F5A623]">{SITE_CONFIG.brandPrefix}</span>
            <span>{SITE_CONFIG.brandSuffix}</span>
          </span>
          <span className="hidden text-[11px] font-normal text-neutral-400 sm:block whitespace-nowrap">
            {SITE_CONFIG.tagline}
          </span>
        </a>

        {/* Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-neutral-300 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-[#F5A623] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Primary CTA & mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="#contact"
            className="hidden rounded-lg bg-[#F5A623] px-4 py-2.5 text-xs font-bold text-[#0A0A0A] transition-all duration-200 hover:bg-[#FFB845] hover:shadow-[0_0_20px_rgba(245,166,35,0.4)] sm:inline-flex whitespace-nowrap shrink-0"
          >
            Let's Work Together
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-neutral-200 transition-colors hover:border-[#F5A623]/50 hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/8 bg-[#0A0A0A] px-4 pb-5 pt-3 lg:hidden">
          <p className="px-3 pb-2 text-xs text-neutral-400 sm:hidden">
            {SITE_CONFIG.tagline}
          </p>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-neutral-200 transition-colors hover:bg-[#141414] hover:text-[#F5A623]"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#F5A623] px-4 py-2.5 text-sm font-bold text-[#0A0A0A] transition-all hover:bg-[#FFB845]"
            >
              Let's Work Together
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
