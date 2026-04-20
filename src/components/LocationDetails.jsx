import React from 'react';
import { Plane, Compass, Info } from 'lucide-react';

const LocationDetails = ({ location }) => {
  // Construct a TripAdvisor search URL based on the location name
  const tripAdvisorUrl = `https://www.tripadvisor.com/Search?q=${encodeURIComponent(location.name)}`;

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 shadow-2xl animate-slideUp border border-slate-700/50 flex flex-col gap-4 max-w-2xl mx-auto w-full">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1 flex items-center gap-2">
            <Compass className="w-6 h-6 text-emerald-400" />
            {location.name}
          </h2>
          <span className="text-sm font-medium px-3 py-1 bg-slate-800 text-blue-300 rounded-full">
            {location.category}
          </span>
        </div>
      </div>

      <div className="bg-slate-800/80 p-4 rounded-xl flex gap-3 text-slate-200 mt-2">
        <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <p className="text-sm leading-relaxed">
          {location.fact}
        </p>
      </div>

      <a 
        href={tripAdvisorUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-2 flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl transition-all hover:scale-[1.02] shadow-lg hover:shadow-indigo-500/25"
      >
        <Plane className="w-5 h-5" />
        Plan a Trip to {location.name}
      </a>
    </div>
  );
};

export default LocationDetails;
