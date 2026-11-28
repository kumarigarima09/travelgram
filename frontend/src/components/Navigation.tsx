import React from 'react';
import { Home, Search, Plus, Heart, User } from 'lucide-react';
import { ViewTab } from '../types';
import { TravelgramLogo } from './TravelgramLogo';

interface NavigationProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  onOpenCreate: () => void;
  unreadCount?: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  onOpenCreate,
  unreadCount = 2
}) => {
  return (
    <>
      {/* Desktop Left / Floating Navigation Bar */}
      <aside className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-5 p-3 rounded-2xl bg-[#181818]/90 dark:bg-[#181818]/90 light:bg-white/90 backdrop-blur-md border border-[#262626] dark:border-[#262626] light:border-gray-200 shadow-2xl z-40">
        {/* Brand glyph */}
        <button
          onClick={() => setActiveTab('feed')}
          className="w-11 h-11 rounded-xl flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          title="Travelgram Home"
        >
          <TravelgramLogo size={34} className="shadow-md shadow-[#0095F6]/30 rounded-xl" />
        </button>

        <div className="w-6 h-[1px] bg-[#262626] dark:bg-[#262626] light:bg-gray-200 my-1" />

        {/* Home */}
        <button
          onClick={() => setActiveTab('feed')}
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
            activeTab === 'feed'
              ? 'bg-[#262626] dark:bg-[#262626] light:bg-gray-100 text-white dark:text-white light:text-black scale-105'
              : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#222222] dark:hover:bg-[#222222] light:hover:bg-gray-100'
          }`}
          title="Travel Feed"
        >
          <Home className="w-5 h-5" />
        </button>

        {/* Search / Explore */}
        <button
          onClick={() => setActiveTab('search')}
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
            activeTab === 'search'
              ? 'bg-[#262626] dark:bg-[#262626] light:bg-gray-100 text-white dark:text-white light:text-black scale-105'
              : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#222222] dark:hover:bg-[#222222] light:hover:bg-gray-100'
          }`}
          title="Explore Places & Cities"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* New Thread (+) */}
        <button
          onClick={onOpenCreate}
          className="w-11 h-11 rounded-xl bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-white/10 cursor-pointer"
          title="Start a Travel Thread"
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Activity / Notifications */}
        <button
          onClick={() => setActiveTab('activity')}
          className={`w-11 h-11 rounded-xl flex items-center justify-center relative transition-all ${
            activeTab === 'activity'
              ? 'bg-[#262626] dark:bg-[#262626] light:bg-gray-100 text-white dark:text-white light:text-black scale-105'
              : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#222222] dark:hover:bg-[#222222] light:hover:bg-gray-100'
          }`}
          title="Activity & Notifications"
        >
          <Heart className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF4444]" />
          )}
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
            activeTab === 'profile'
              ? 'bg-[#262626] dark:bg-[#262626] light:bg-gray-100 text-white dark:text-white light:text-black scale-105'
              : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#222222] dark:hover:bg-[#222222] light:hover:bg-gray-100'
          }`}
          title="My Profile & Stamped Places"
        >
          <User className="w-5 h-5" />
        </button>
      </aside>

      {/* Mobile Bottom Tab Bar (matching Threads app) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#101010]/95 dark:bg-[#101010]/95 light:bg-white/95 backdrop-blur-lg border-t border-[#262626] dark:border-[#262626] light:border-gray-200 flex items-center justify-around h-14 px-2">
        <button
          onClick={() => setActiveTab('feed')}
          className={`p-2 transition-transform ${activeTab === 'feed' ? 'text-white dark:text-white light:text-black scale-110' : 'text-gray-400'}`}
        >
          <Home className="w-6 h-6" />
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`p-2 transition-transform ${activeTab === 'search' ? 'text-white dark:text-white light:text-black scale-110' : 'text-gray-400'}`}
        >
          <Search className="w-6 h-6" />
        </button>

        <button
          onClick={onOpenCreate}
          className="w-10 h-10 rounded-xl bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white flex items-center justify-center active:scale-90 transition-transform shadow-md"
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </button>

        <button
          onClick={() => setActiveTab('activity')}
          className={`p-2 relative transition-transform ${activeTab === 'activity' ? 'text-white dark:text-white light:text-black scale-110' : 'text-gray-400'}`}
        >
          <Heart className="w-6 h-6" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF4444]" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`p-2 transition-transform ${activeTab === 'profile' ? 'text-white dark:text-white light:text-black scale-110' : 'text-gray-400'}`}
        >
          <User className="w-6 h-6" />
        </button>
      </nav>
    </>
  );
};
