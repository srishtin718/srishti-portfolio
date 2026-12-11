import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About', accent: false },
  { href: '#education', id: 'education', label: 'Education', accent: false },
  { href: '#skills', id: 'skills', label: 'Skills', accent: false },
  { href: '#projects', id: 'projects', label: 'Projects', accent: false },
  { href: '#certifications', id: 'certifications', label: 'Certifications', accent: false },
  { href: '#contact', id: 'contact', label: 'Contact', accent: true },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(targetId);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-wine-black/85 backdrop-blur-md border-b border-champagne/15 print:hidden">
      <div className="max-w-[1200px] mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="flex items-center gap-gutter-sm group shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm"
        >
          <span className="w-8 h-8 rounded-full bg-burgundy border border-champagne/40 flex items-center justify-center font-display text-title-md text-champagne transition-colors duration-200 group-hover:bg-rose-red group-hover:text-warm-ivory">
            S
          </span>
          <span className="font-headline text-title-md text-warm-ivory tracking-tight whitespace-nowrap">
            Srishti Navin
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm ${
                  isActive
                    ? 'text-champagne underline'
                    : link.accent
                      ? 'text-champagne/90 hover:text-warm-ivory'
                      : 'text-on-surface-variant hover:text-champagne'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-burgundy/70 text-champagne border border-champagne/40 transition-colors duration-200 hover:bg-burgundy hover:border-champagne whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <span className="font-body text-label-lg">Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-burgundy text-champagne border border-champagne/25 transition-colors duration-200 hover:bg-rose-red hover:text-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-champagne/15 bg-wine-black/95 px-gutter-lg py-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`font-body text-label-lg py-2 transition-colors ${
                    isActive
                      ? 'text-champagne font-medium'
                      : link.accent
                        ? 'text-champagne hover:text-warm-ivory'
                        : 'text-on-surface-variant hover:text-champagne'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
