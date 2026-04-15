import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

export default function Navbar() {
  const { locale, t, toggleLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.stack, href: '#tech' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-surface/90 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.05)]'
            : 'bg-surface/70 backdrop-blur-xl'
        }`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-8 py-5 md:py-6">
          <span className="text-xl font-bold tracking-tighter text-white font-headline uppercase">
            Architectural Ledger
          </span>

          {/* Mobile: language + hamburger */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleLocale}
              className="flex items-center gap-2 text-white/60 active:text-white transition-colors"
              aria-label="Toggle language"
            >
              <span className="material-symbols-outlined text-sm">language</span>
              <span className="font-headline tracking-tight text-[10px] font-bold uppercase">
                {locale.toUpperCase()}
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className="material-symbols-outlined text-white">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-8 list-none font-headline tracking-tight text-sm uppercase">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <a
                    className={`transition-colors duration-300 pb-1 ${
                      i === 0
                        ? 'text-white border-b border-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
              <button
                onClick={toggleLocale}
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">language</span>
                <span className="font-headline tracking-tight text-xs uppercase font-bold">
                  {locale.toUpperCase()}
                </span>
              </button>
              <a
                className="bg-white text-on-primary px-6 py-2 font-headline font-bold uppercase text-[10px] tracking-widest hover:bg-neutral-200 transition-all"
                href="#contact"
              >
                {t.nav.connect}
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-surface/95 backdrop-blur-2xl pt-24 px-8 md:hidden"
          >
            <ul className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white font-headline text-3xl font-bold uppercase tracking-tight"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
