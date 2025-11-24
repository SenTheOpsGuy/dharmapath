import { useState } from 'react';
import RitualCard from '../components/rituals/RitualCard';
import ritualsData from '../data/rituals.json';
import type { Ritual } from '../types';

export default function Rituals() {
  const [rituals] = useState<Ritual[]>(ritualsData as Ritual[]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Sacred Rituals
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Choose from 10 traditional spiritual practices to begin your journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rituals.map((ritual) => (
          <RitualCard key={ritual.ritual_id} ritual={ritual} />
        ))}
      </div>
    </div>
  );
}
