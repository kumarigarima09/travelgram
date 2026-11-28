import React, { useState } from 'react';
import { Search, MapPin, Navigation as GpsIcon, X, Check, Users } from 'lucide-react';
import { CityInfo } from '../types';
import { CITIES } from '../data/mockData';

interface CitySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity: CityInfo;
  onSelectCity: (city: CityInfo) => void;
}

export const CitySelectorModal: React.FC<CitySelectorModalProps> = ({
  isOpen,
  onClose,
  selectedCity,
  onSelectCity
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [detectingGps, setDetectingGps] = useState(false);

  if (!isOpen) return null;

  const filteredCities = CITIES.filter(
    c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.popularPlaces.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleUseGps = () => {
    setDetectingGps(true);
    // Simulate smart GPS detection (defaulting to Meerut / Nearest city)
    setTimeout(() => {
      setDetectingGps(false);
      onSelectCity(CITIES[0]); // Meerut
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-[#181818] dark:bg-[#181818] light:bg-white border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#262626] dark:border-[#262626] light:border-gray-200">
          <div>
            <h3 className="font-bold text-base text-white dark:text-white light:text-black">
              Select Destination City
            </h3>
            <p className="text-xs text-gray-400">
              Travelgram organizes all discussions city-first
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#252525] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar & GPS Auto-detect */}
        <div className="p-4 space-y-2 border-b border-[#262626] dark:border-[#262626] light:border-gray-200">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search city, state or attraction..."
              className="w-full bg-[#202020] dark:bg-[#202020] light:bg-gray-100 border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-xl pl-9.5 pr-4 py-2 text-xs text-white dark:text-white light:text-black placeholder-gray-500 outline-none focus:border-[#0095F6]"
            />
          </div>

          <button
            onClick={handleUseGps}
            disabled={detectingGps}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#202020] hover:bg-[#282828] dark:hover:bg-[#282828] light:hover:bg-gray-100 text-xs font-semibold text-[#0095F6] transition-colors"
          >
            <GpsIcon className={`w-3.5 h-3.5 ${detectingGps ? 'animate-spin' : ''}`} />
            <span>{detectingGps ? 'Detecting current city location...' : 'Use My Current Location (GPS)'}</span>
          </button>
        </div>

        {/* Cities List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredCities.map(city => {
            const isSelected = selectedCity.id === city.id;
            return (
              <div
                key={city.id}
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`flex items-center gap-3 p-2.5 rounded-2xl cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#222222] dark:bg-[#222222] light:bg-gray-100 ring-1 ring-[#0095F6]/40'
                    : 'hover:bg-[#1f1f1f] dark:hover:bg-[#1f1f1f] light:hover:bg-gray-50'
                }`}
              >
                <img
                  src={city.coverImage}
                  alt={city.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-white dark:text-white light:text-black flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0095F6]" />
                      <span>{city.name}</span>
                      <span className="text-gray-500 text-xs font-normal">· {city.state}</span>
                    </h4>
                    {isSelected && <Check className="w-4 h-4 text-[#0095F6]" />}
                  </div>

                  <p className="text-[11px] text-gray-400 truncate mt-0.5">
                    {city.tagline}
                  </p>

                  <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#0095F6]" />
                      <span>{city.activeTravellersCount} active travellers</span>
                    </span>
                    <span>• {city.popularPlaces.length} key spots</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
