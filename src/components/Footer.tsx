import { MapPin, Phone, Mail, Linkedin, Facebook, Globe } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#031020' }} className="text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded bg-navy-900 border border-gold-500/30 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="#c99a3d" opacity="0.9"/>
                  <path d="M12 6l-6 3.5v7L12 20l6-3.5v-7L12 6z" fill="#031020"/>
                  <path d="M12 10l-3 1.75v3.5L12 17l3-1.75v-3.5L12 10z" fill="#c99a3d"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-sm tracking-tight">PORT FOREIGN TRADE</div>
                <div className="text-gold-500 font-semibold text-xs tracking-widest">&amp; ENERGY INC.</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your trusted partner for global supply, procurement and consulting services
              in oil, gas, energy and industrial sectors since 2019.
            </p>
            <div className="flex items-center gap-2">
              <a href="#" onClick={e => e.preventDefault()} aria-label="LinkedIn"
                className="w-8 h-8 rounded border border-slate-700 flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} aria-label="Facebook"
                className="w-8 h-8 rounded border border-slate-700 flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} aria-label="Global"
                className="w-8 h-8 rounded border border-slate-700 flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5 pb-2 border-b border-slate-800">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={e => handleClick(e, link.href)}
                    className="text-slate-400 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-px bg-slate-600 group-hover:w-3 group-hover:bg-gold-500 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5 pb-2 border-b border-slate-800">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {['Industrial & Technical Supplies', 'HSE & Safety Solutions', 'Workwear & Uniforms', 'Office Supplies', 'General Procurement'].map((s) => (
                <li key={s}>
                  <a href="#services" onClick={e => handleClick(e, '#services')}
                    className="text-slate-400 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-px bg-slate-600 group-hover:w-3 group-hover:bg-gold-500 transition-all duration-200" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5 pb-2 border-b border-slate-800">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  Duvarci Sokak No1 D3 34347<br />Ortakoy ISTANBUL / Turkey
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="tel:+902166060610" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                  +90 212 337 37 44
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:info@porttrade.com" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                  info@porttrade.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} PORT Foreign Trade &amp; Energy Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" onClick={e => e.preventDefault()} className="text-slate-500 hover:text-slate-400 text-xs transition-colors">Privacy Policy</a>
            <a href="#" onClick={e => e.preventDefault()} className="text-slate-500 hover:text-slate-400 text-xs transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
