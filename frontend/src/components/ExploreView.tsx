import React, { useState } from 'react';
import { Search, MapPin, Users, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { CityInfo, Post, Author, PostCategory } from '../types';
import { CITIES, CATEGORIES } from '../data/mockData';

interface ExploreViewProps {
  onSelectCity: (city: CityInfo) => void;
  onFilterCategory: (categoryKey: PostCategory) => void;
  onSelectPlace: (placeName: string) => void;
  allPosts: Post[];
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  onSelectCity,
  onFilterCategory,
  onSelectPlace,
  allPosts
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [followedUsers, setFollowedUsers] = useState<Record<string, boolean>>({});

  const toggleFollow = (userId: string) => {
    setFollowedUsers(prev => ({ ...prev, [userId]: !prev[userId] }));
  };

  // Extract featured creators
  const featuredCreators: Author[] = [
    {
      id: 'usr_vishal',
      name: 'Vishal Verma',
      username: 'vishal_routes',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
      bio: 'Heritage walks & highway trails | Meerut local explorer',
      badge: 'Local Guide',
      followersCount: 2310,
      followingCount: 390
    },
    {
      id: 'usr_arjun',
      name: 'Arjun Sen',
      username: 'himalayan_wander',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      bio: 'Slow travel across Western Himalayas | Route maps & cliff camp coordinator',
      badge: 'Verified Explorer',
      followersCount: 12500,
      followingCount: 420
    },
    {
      id: 'usr_ria',
      name: 'Ria Dsouza',
      username: 'goan_stories',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
      bio: 'Culinary researcher & local chronicler in Panjim | Coastal heritage & secret taverns',
      badge: 'Local Guide',
      followersCount: 18400,
      followingCount: 350
    },
    {
      id: 'usr_vashu',
      name: 'Vashu Dev Singhwal',
      username: 'vashu_eats',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
      bio: 'Highway dhabas & authentic street corners across Northern India 🍲',
      badge: 'Top Contributor',
      followersCount: 4890,
      followingCount: 512
    }
  ];

  const filteredPlaces = allPosts.filter(p =>
    p.placeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.cityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-6">
      {/* Search Bar matching Threads */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search cities, travel spots, foods, or creators..."
          className="w-full bg-[#1e1e1e] dark:bg-[#1e1e1e] light:bg-gray-100 border border-[#2c2c2c] dark:border-[#2c2c2c] light:border-gray-200 rounded-2xl pl-11 pr-4 py-3 text-sm text-white dark:text-white light:text-black placeholder-gray-500 outline-none focus:border-[#0095F6] transition-colors"
        />
      </div>

      {/* 5 Travel Categories Quick Filter Carousel */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#0095F6]" />
          <span>Browse By Travel Category</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => onFilterCategory(cat.key)}
              className="p-3.5 rounded-2xl bg-[#181818] dark:bg-[#181818] light:bg-white border border-[#262626] dark:border-[#262626] light:border-gray-200 hover:border-gray-500 text-left transition-all group"
            >
              <div className="text-2xl mb-1.5 group-hover:scale-110 transition-transform">{cat.emoji}</div>
              <div className="font-bold text-xs text-white dark:text-white light:text-black">
                {cat.label}
              </div>
              <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">
                {cat.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Suggested Travel Creators */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          <span>Suggested Creators & Local Guides</span>
        </h3>
        <div className="space-y-3">
          {featuredCreators.map(creator => {
            const isFollowing = followedUsers[creator.id] || false;
            return (
              <div
                key={creator.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-[#181818] dark:bg-[#181818] light:bg-white border border-[#262626] dark:border-[#262626] light:border-gray-200"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-white dark:text-white light:text-black truncate">
                        {creator.name}
                      </span>
                      {creator.badge && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#0095F6]/15 text-[#60A5FA]">
                          {creator.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500 block">@{creator.username}</span>
                    <p className="text-[11px] text-gray-400 truncate max-w-xs mt-0.5">{creator.bio}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleFollow(creator.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                    isFollowing
                      ? 'bg-transparent border border-gray-600 text-gray-300 hover:border-red-500 hover:text-red-400'
                      : 'bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white hover:opacity-90'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trending Travel Destinations */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-rose-400" />
          <span>Trending Destination Hubs</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CITIES.slice(0, 4).map(city => (
            <div
              key={city.id}
              onClick={() => onSelectCity(city)}
              className="relative h-28 rounded-2xl overflow-hidden cursor-pointer group shadow-md"
            >
              <img
                src={city.coverImage}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0095F6]" />
                    <span>{city.name}</span>
                  </h4>
                  <span className="text-[10px] text-gray-300">{city.activeTravellersCount} travellers</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Searched Results if user typed something */}
      {searchTerm && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
            Search Matches ({filteredPlaces.length})
          </h3>
          <div className="space-y-2">
            {filteredPlaces.length === 0 ? (
              <p className="text-xs text-gray-500 py-4 text-center">No travel threads found matching "{searchTerm}"</p>
            ) : (
              filteredPlaces.map(post => (
                <div
                  key={post.id}
                  onClick={() => onSelectPlace(post.placeName)}
                  className="p-3 rounded-xl bg-[#181818] border border-[#262626] hover:bg-[#202020] cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <span className="font-bold text-xs text-white block">{post.placeName}</span>
                    <span className="text-[11px] text-gray-400">{post.title}</span>
                  </div>
                  <span className="text-xs text-[#0095F6]">View →</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
