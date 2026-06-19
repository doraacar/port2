import { CheckCircle2, ArrowRight, Globe2, Flame, FlaskConical, Zap, Anchor, Factory } from 'lucide-react';
import { useScrollAnimation } from '../lib/useScrollAnimation';

const whyChooseList = [
  'Extensive global supplier network',
  'Competitive pricing & cost efficiency',
  'Strict quality control & inspection',
  'Professional & dedicated team',
  'Efficient logistics & freight',
  'Long-term partnership approach',
];

const industries = [
  { icon: <Flame className="w-5 h-5" />, label: 'OIL & GAS' },
  { icon: <Factory className="w-5 h-5" />, label: 'REFINERIES' },
  { icon: <FlaskConical className="w-5 h-5" />, label: 'PETROCHEMICAL' },
  { icon: <Zap className="w-5 h-5" />, label: 'ENERGY & POWER' },
  { icon: <Anchor className="w-5 h-5" />, label: 'MARINE' },
  { icon: <Factory className="w-5 h-5" />, label: 'INDUSTRIAL' },
];

export default function About() {
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.1);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={sectionRef}
          className={`grid grid-cols-1 lg:grid-cols-3 gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left: About Us */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">About Us</span>
            </div>
            <h2 className="text-2xl font-bold text-navy-900 mb-4 leading-tight">
              Your Trusted Partner in <span className="text-gold-500">Energy & Trade</span>
            </h2>

            {/* Engineers photo */}
            <div className="relative rounded-lg overflow-hidden mb-5 aspect-[4/3]">
              <img
                src="/images/about/partner.webp"
                alt="Industrial engineers in hard hats on site"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={e => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-navy-900/80 backdrop-blur-sm border border-gold-500/30 rounded px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                <span className="text-white text-xs font-semibold">Est. 2019</span>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Established in 2019, PORT Foreign Trade &amp; Energy Inc. is a diversified procurement
              and supply company operating in oil &amp; gas, refining, petrochemical and energy industries.
              Based in Istanbul, we serve markets across Europe, the Middle East and Asia.
            </p>

            <button
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center gap-2 text-gold-500 hover:text-gold-600 font-bold text-sm uppercase tracking-wider transition-colors"
            >
              READ MORE
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Center: Why Choose Port */}
          <div className="lg:col-span-1 bg-f4f7fb rounded-xl p-7" style={{ background: '#f4f7fb' }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">Why Choose Us</span>
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-6 leading-snug">
              Why Choose<br /><span className="text-gold-500">PORT?</span>
            </h3>

            <ul className="space-y-3 mb-8">
              {whyChooseList.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Spinning globe graphic */}
            <div className="flex justify-end">
              <div className="relative w-16 h-16">
                <Globe2 className="w-16 h-16 text-navy-800/10 animate-spin-slow" strokeWidth={0.8} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe2 className="w-8 h-8 text-gold-500/60" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Industries We Serve */}
          <div id="industries" className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">Sectors</span>
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-6 leading-snug">
              Industries<br /><span className="text-gold-500">We Serve</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {industries.map((ind) => (
                <div
                  key={ind.label}
                  className="group flex flex-col items-center justify-center gap-2 p-4 bg-white border border-slate-200 rounded-lg hover:border-gold-400 hover:bg-navy-900 transition-all duration-200 cursor-default"
                >
                  <div className="text-gold-500 group-hover:text-gold-400 transition-colors">{ind.icon}</div>
                  <span className="text-navy-900 group-hover:text-white font-bold text-xs tracking-wider text-center transition-colors">
                    {ind.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
