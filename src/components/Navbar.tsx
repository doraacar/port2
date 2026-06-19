import { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { Menu, X, Globe, ChevronDown, Phone, Mail, Linkedin, Facebook } from 'lucide-react';

const languages = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
] as const;

const navLinks = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'OUR SERVICES', href: '#services' },
  { label: 'PRODUCTS & SOLUTIONS', href: '#services' },
  { label: 'INDUSTRIES', href: '#industries' },
  { label: 'CONTACT US', href: '#contact' },
];

export default function Navbar() {
  const { language, setLanguage, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.lang-switcher')) setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setMobileOpen(false); }
  };

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-9">
            <div className={`flex items-center gap-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <a href="mailto:info@porttrade.com" className="flex items-center gap-1.5 text-slate-300 hover:text-gold-400 text-xs transition-colors">
                <Mail className="w-3 h-3" />
                info@porttrade.com
              </a>
              <a href="tel:+902166060610" className="flex items-center gap-1.5 text-slate-300 hover:text-gold-400 text-xs transition-colors">
                <Phone className="w-3 h-3" />
                +90 212 337 37 44
              </a>
            </div>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <a href="#" onClick={e => e.preventDefault()} className="text-slate-400 hover:text-gold-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} className="text-slate-400 hover:text-gold-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} className="text-slate-400 hover:text-gold-400 transition-colors" aria-label="Global">
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md border-b border-slate-200' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`flex items-center justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>

            {/* Logo */}
            <a href="#hero" onClick={e => scrollTo(e, '#hero')} className="shrink-0">
              <img
                src="/images/logo/portlogo.png"
                alt="PORT Trade & Consultancy"
                className="h-11 w-auto object-contain"
              />
            </a>

            {/* Desktop nav links */}
            <div className="hidden xl:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  onClick={e => scrollTo(e, link.href)}
                  className="px-3 py-2 text-xs font-semibold tracking-wide text-slate-700 hover:text-gold-500 transition-colors whitespace-nowrap uppercase"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right: Lang + Mobile */}
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="relative lang-switcher hidden lg:block">
                <button
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-sm font-medium text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                  aria-label="Select language"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="uppercase">{language}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {langMenuOpen && (
                  <div className={`absolute top-full mt-1 py-1 rounded-lg bg-white shadow-lg border border-slate-200 min-w-[90px] z-50 ${isRTL ? 'right-0' : 'left-0'}`}>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code); setLangMenuOpen(false); }}
                        className={`w-full text-left px-3 py-1.5 text-sm font-medium transition-colors hover:bg-slate-50 ${
                          language === lang.code ? 'text-gold-500 bg-amber-50/50' : 'text-slate-600'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#contact"
                onClick={e => scrollTo(e, '#contact')}
                className="hidden lg:inline-flex items-center px-4 py-2 text-xs font-bold tracking-wider uppercase bg-gold-500 hover:bg-gold-600 text-white rounded transition-colors"
              >
                GET A QUOTE
              </a>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  onClick={e => scrollTo(e, link.href)}
                  className="block px-3 py-2.5 text-sm font-semibold uppercase tracking-wide text-slate-600 hover:text-gold-500 hover:bg-slate-50 rounded transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                      language === lang.code ? 'bg-navy-900 text-gold-400' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
