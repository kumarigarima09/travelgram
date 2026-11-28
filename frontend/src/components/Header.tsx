import React from 'react';
import { MapPin, ChevronDown, Compass, Moon, Sun } from 'lucide-react';
import { CityInfo, FeedSubTab } from '../types';
import { TravelgramLogo } from './TravelgramLogo';

interface HeaderProps {
  currentCity: CityInfo;
  onOpenCitySelector: () => void;
  activeFeedSubTab: FeedSubTab;
  setActiveFeedSubTab: (tab: FeedSubTab) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenRadar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCity,
  onOpenCitySelector,
  activeFeedSubTab,
  setActiveFeedSubTab,
  isDarkMode,
  onToggleTheme,
  onOpenRadar
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#101010]/90 dark:bg-[#101010]/90 light:bg-white/90 backdrop-blur-md border-b border-[#262626] dark:border-[#262626] light:border-gray-200 transition-colors">
      <div className="max-w-2xl mx-auto px-4">
        {/* Top bar with Logo & City Picker */}
        <div className="h-14 flex items-center justify-between">
          {/* Left: Quick Radar / Map Action */}
          <button
            onClick={onOpenRadar}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#202020] dark:hover:bg-[#202020] light:hover:bg-gray-100 transition-all"
            title="Open City Spots Radar"
          >
            <Compass className="w-4 h-4 text-[#0095F6]" />
            <span className="hidden sm:inline">Radar</span>
          </button>

          {/* Center: Monogram & City Dropdown */}
          <div className="flex flex-col items-center">
            {/* Minimalist Threads-style monogram with Travelgram compass-pin logo */}
            <div className="flex items-center gap-2">
              <TravelgramLogo size={22} className="shadow-sm" />
              <span className="text-xl font-black tracking-tight text-white dark:text-white light:text-black">
                travelgram
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-sm bg-[#0095F6]/20 text-[#0095F6]">
                city-first
              </span>
            </div>

            {/* City Selector Pill */}
            <button
              onClick={onOpenCitySelector}
              className="flex items-center gap-1 mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-medium text-gray-300 dark:text-gray-300 light:text-gray-700 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#262626]/60 dark:hover:bg-[#262626]/60 light:hover:bg-gray-100 transition-all cursor-pointer group"
              title="Change City"
            >
              <MapPin className="w-3 h-3 text-[#0095F6] group-hover:scale-110 transition-transform" />
              <span className="font-semibold text-white dark:text-white light:text-black">{currentCity.name}</span>
              <span className="text-gray-500 text-[11px]">({currentCity.state})</span>
              <ChevronDown className="w-3 h-3 text-gray-400 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Right: Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#202020] dark:hover:bg-[#202020] light:hover:bg-gray-100 transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-700" />}
          </button>
        </div>

        {/* Branch Tabs: Global Branch vs User Branch */}
        <div className="grid grid-cols-2 border-t border-[#262626] dark:border-[#262626] light:border-gray-200 text-center">
          <button
            onClick={() => setActiveFeedSubTab('global')}
            className={`py-3 text-sm font-bold relative transition-colors ${
              activeFeedSubTab === 'global'
                ? 'text-white dark:text-white light:text-black'
                : 'text-gray-500 hover:text-gray-300 dark:hover:text-gray-300 light:hover:text-gray-700'
            }`}
          >
            <span>Global City Branch</span>
            <span className="ml-1.5 text-[10px] font-normal text-gray-500">({currentCity.activeTravellersCount})</span>
            {activeFeedSubTab === 'global' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white dark:bg-white light:bg-black" />
            )}
          </button>

          <button
            onClick={() => setActiveFeedSubTab('user')}
            className={`py-3 text-sm font-bold relative transition-colors ${
              activeFeedSubTab === 'user'
                ? 'text-white dark:text-white light:text-black'
                : 'text-gray-500 hover:text-gray-300 dark:hover:text-gray-300 light:hover:text-gray-700'
            }`}
          >
            <span>User & Creator Branch</span>
            {activeFeedSubTab === 'user' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white dark:bg-white light:bg-black" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
