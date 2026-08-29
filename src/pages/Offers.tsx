import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const OFFERS = [
  { t:'Weekend escapes', s:'Save up to 25% on 2-night stays', c:'from-brand-600 to-brand-800', p:'25%' },
  { t:'Early bird',      s:'Book 30+ days ahead & save',      c:'from-emerald-600 to-emerald-800', p:'20%' },
  { t:'Luxury packages', s:'Spa + dining + suite upgrades',   c:'from-amber-600 to-amber-800', p:'15%' },
  { t:'Family deals',    s:'Kids stay free on select hotels', c:'from-rose-600 to-rose-800', p:'30%' },
  { t:'Business travel', s:'Corporate rates & flexible terms', c:'from-slate-700 to-slate-900', p:'10%' },
  { t:'Seasonal offers', s:'Limited-time destination deals',  c:'from-indigo-600 to-indigo-800', p:'20%' }
];

export default function Offers() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold">Special offers</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {OFFERS.map((o,i) => (
          <div key={i} className={`relative rounded-2xl p-8 text-white bg-gradient-to-br ${o.c} overflow-hidden`}>
            <div className="absolute -top-6 -end-6 w-32 h-32 rounded-full bg-white/10" />
            <div className="relative">
              <div className="text-4xl font-bold font-display">{o.p} OFF</div>
              <div className="mt-2 text-xl font-semibold">{o.t}</div>
              <div className="mt-1 text-sm text-white/80">{o.s}</div>
              <Link to="/hotels"><Button variant="outline" size="sm" className="mt-5 bg-white/10 border-white/30 text-white hover:bg-white/20">Explore</Button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
