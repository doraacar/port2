import { ShieldCheck, Globe2, Clock, Users, Award } from 'lucide-react';

const badges = [
  {
    icon: <Award className="w-6 h-6" />,
    title: 'RELIABLE QUALITY',
    text: 'High quality products from reliable global partners.',
  },
  {
    icon: <Globe2 className="w-6 h-6" />,
    title: 'GLOBAL SOURCING',
    text: 'Worldwide network and strategic partnerships.',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'ON-TIME DELIVERY',
    text: 'Commitment to timely delivery and efficiency.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'CUSTOMER FOCUS',
    text: 'Tailored solutions to meet your business needs.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'SAFETY FIRST',
    text: 'Commitment to HSE and international standards.',
  },
];

export default function TrustBadges() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {badges.map((badge, i) => (
            <div
              key={badge.title}
              className={`group flex flex-col items-center text-center px-6 py-8 border-r border-slate-200 last:border-r-0 hover:bg-navy-900 transition-all duration-300 ${
                i === 0 ? '' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gold-500/10 group-hover:bg-gold-500/20 flex items-center justify-center text-gold-500 mb-4 transition-colors">
                {badge.icon}
              </div>
              <h3 className="text-navy-900 group-hover:text-gold-400 font-bold text-xs tracking-widest uppercase mb-2 transition-colors">
                {badge.title}
              </h3>
              <p className="text-slate-500 group-hover:text-slate-300 text-xs leading-relaxed transition-colors">
                {badge.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
