import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dataProvider } from '../lib/dataProvider';
import type { Destination } from '../types';

export default function Destinations() {
  const [dests, setDests] = useState<Destination[]>([]);
  useEffect(() => { dataProvider.destinations.list().then(setDests); }, []);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold">Popular destinations</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-6">
        {dests.map(d => (
          <Link key={d.id} to={`/hotels?city=${encodeURIComponent(d.city)}`} className="group relative aspect-[3/4] rounded-2xl overflow-hidden">
            <img src={d.image} alt={d.city} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="font-display text-xl font-bold">{d.city}</div>
              <div className="text-sm text-slate-200">{d.country} · {d.hotelCount} hotels</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
