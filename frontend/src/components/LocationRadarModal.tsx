import React from 'react';
import { X, Compass, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { CityInfo, PostCategory } from '../types';
import { CATEGORIES } from '../data/mockData';

interface LocationRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
  city: CityInfo;
  onSelectCategoryFilter: (categoryKey: PostCategory) => void;
  onSelectPlaceFilter: (placeName: string) => void;
}

export const LocationRadarModal: React.FC<LocationRadarModalProps> = ({
  isOpen,
  onClose,
  city,
  onSelectCategoryFilter,
  onSelectPlaceFilter
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg bg-[#181818] dark:bg-[#181818] light:bg-white border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Cover image header */}
        <div className="relative h-36 bg-black">
          <img
            src={city.coverImage}
            alt={city.name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/40" />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <div>
              <div className="flex items-center gap-1 text-[#0095F6] text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                <span>City Discovery Radar</span>
              </div>
              <h3 className="text-xl font-black text-white">
                {city.name}, {city.state}
              </h3>
            </div>
            <span className="text-xs text-gray-300 font-medium bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-sm">
              {city.activeTravellersCount} live travellers
            </span>
          </div>
        </div>

        {/* Radar Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Quick Category Filter Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
              Filter City Threads by Category
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => {
                    onSelectCategoryFilter(cat.key);
                    onClose();
                  }}
                  className="p-3 rounded-2xl bg-[#202020] dark:bg-[#202020] light:bg-gray-100 hover:bg-[#282828] dark:hover:bg-[#282828] light:hover:bg-gray-200 text-left transition-all border border-[#2c2c2c] dark:border-[#2c2c2c] light:border-gray-200 group"
                >
                  <div className="text-xl mb-1 group-hover:scale-110 transition-transform">{cat.emoji}</div>
                  <div className="text-xs font-bold text-white dark:text-white light:text-black">
                    {cat.label}
                  </div>
                  <div className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">
                    {cat.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Key Location Spots in City */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
              Prominent Location Checkpoints
            </h4>
            <div className="space-y-2">
              {city.popularPlaces.map((place, index) => (
                <div
                  key={index}
                  onClick={() => {
                    onSelectPlaceFilter(place);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#202020] dark:bg-[#202020] light:bg-gray-50 hover:bg-[#262626] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#2a2a2a] flex items-center justify-center text-[#0095F6] text-xs font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white dark:text-white light:text-black">
                        {place}
                      </span>
                      <span className="text-[10px] text-gray-500 block">Verified location tag</span>
                    </div>
                  </div>

                  <span className="text-[11px] text-[#0095F6] font-medium flex items-center gap-1">
                    <span>View threads</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Session Notice / Safe Travelgram Guarantee */}
          <div className="p-3.5 rounded-2xl bg-[#202020] dark:bg-[#202020] light:bg-blue-50/50 border border-[#2b2b2b] dark:border-[#2b2b2b] light:border-blue-200 flex items-start gap-2.5 text-xs text-gray-400 dark:text-gray-400 light:text-blue-900">
            <ShieldCheck className="w-4 h-4 text-[#0095F6] shrink-0 mt-0.5" />
            <div className="leading-relaxed text-[11px]">
              <strong>Travelgram Location-First Architecture:</strong> Content is strictly grouped into Global City Thread, Creator Threads, and the 5 Travel Categories for verified navigation and discovery.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
