import { ArrowRight } from 'lucide-react';

export default function Partners() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-navy-900 relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(201,154,61,0.3) 40px, rgba(201,154,61,0.3) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(201,154,61,0.3) 40px, rgba(201,154,61,0.3) 41px)',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight">
              LET'S BUILD A STRONGER FUTURE TOGETHER
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              We are ready to support your business with our reliable supply solutions,
              dedicated procurement team and global network of trusted partners.
            </p>
          </div>
          <div className="shrink-0">
            <button
              onClick={() => scrollTo('#contact')}
              className="group flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-sm tracking-wider uppercase transition-all duration-200"
            >
              CONTACT US
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
