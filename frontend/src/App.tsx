import React, { useState } from 'react';
import {
  CityInfo,
  Post,
  PostCategory,
  ViewTab,
  FeedSubTab,
  Author,
  BranchType
} from './types';
import {
  CITIES,
  CATEGORIES,
  CURRENT_USER,
  INITIAL_POSTS
} from './data/mockData';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ThreadCard } from './components/ThreadCard';
import { NewThreadModal } from './components/NewThreadModal';
import { CitySelectorModal } from './components/CitySelectorModal';
import { LocationRadarModal } from './components/LocationRadarModal';
import { ReportModal } from './components/ReportModal';
import { ExploreView } from './components/ExploreView';
import { ActivityView } from './components/ActivityView';
import { ProfileView } from './components/ProfileView';
import { MapPin, X, Sparkles, AlertCircle } from 'lucide-react';

export const App: React.FC = () => {
  // Navigation & State
  const [currentCity, setCurrentCity] = useState<CityInfo>(CITIES[0]); // Default to Meerut (Home base)
  const [activeTab, setActiveTab] = useState<ViewTab>('feed');
  const [activeFeedSubTab, setActiveFeedSubTab] = useState<FeedSubTab>('global');
  const [selectedCategory, setSelectedCategory] = useState<PostCategory | 'all'>('all');
  const [selectedPlaceFilter, setSelectedPlaceFilter] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [currentUser, setCurrentUser] = useState<Author>(CURRENT_USER);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Modals State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [isRadarModalOpen, setIsRadarModalOpen] = useState(false);
  const [reportTargetPost, setReportTargetPost] = useState<Post | null>(null);

  // Theme Toggle
  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
      return next;
    });
  };

  // Interactions
  const handleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likesCount: isLiked ? p.likesCount + 1 : p.likesCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleSave = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isSaved = !p.isSaved;
          return {
            ...p,
            isSaved,
            savesCount: isSaved ? p.savesCount + 1 : p.savesCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleRepost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isReposted = !p.isReposted;
          return {
            ...p,
            isReposted,
            repostsCount: isReposted ? p.repostsCount + 1 : p.repostsCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleAddReply = (postId: string, text: string) => {
    const newReply = {
      id: `rep_${Date.now()}`,
      author: currentUser,
      text,
      timestamp: 'Just now',
      likesCount: 0
    };

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            replies: [newReply, ...(p.replies || [])]
          };
        }
        return p;
      })
    );
  };

  const handlePublishNewThread = (data: {
    branch: BranchType;
    category: PostCategory;
    title: string;
    description: string;
    cityName: string;
    placeName: string;
    images: string[];
    practicalTips?: string;
  }) => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      branch: data.branch,
      category: data.category,
      author: currentUser,
      title: data.title,
      description: data.description,
      images: data.images,
      cityName: data.cityName,
      placeName: data.placeName,
      timestamp: 'Just now',
      likesCount: 0,
      commentsCount: 0,
      repostsCount: 0,
      savesCount: 0,
      isLiked: false,
      isReposted: false,
      isSaved: false,
      practicalTips: data.practicalTips,
      replies: []
    };

    setPosts(prev => [newPost, ...prev]);
    // Switch to feed
    setActiveTab('feed');
    if (data.branch === 'user') {
      setActiveFeedSubTab('user');
    } else {
      setActiveFeedSubTab('global');
    }
  };

  // Filter posts based on current city, branch, and category
  const filteredCityPosts = posts.filter(post => {
    // 1. City Match (case-insensitive)
    const matchesCity = post.cityName.toLowerCase() === currentCity.name.toLowerCase();
    if (!matchesCity) return false;

    // 2. Branch Match (Global vs User)
    if (activeFeedSubTab === 'global' && post.branch !== 'global') return false;
    if (activeFeedSubTab === 'user' && post.branch !== 'user') return false;

    // 3. Category Match
    if (selectedCategory !== 'all' && post.category !== selectedCategory) return false;

    // 4. Place Filter
    if (selectedPlaceFilter && post.placeName.toLowerCase() !== selectedPlaceFilter.toLowerCase()) return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-[#101010] dark:bg-[#101010] light:bg-white text-[#F3F5F7] dark:text-[#F3F5F7] light:text-[#000000] transition-colors pb-20 md:pb-8">
      {/* Top Header */}
      <Header
        currentCity={currentCity}
        onOpenCitySelector={() => setIsCityModalOpen(true)}
        activeFeedSubTab={activeFeedSubTab}
        setActiveFeedSubTab={setActiveFeedSubTab}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onOpenRadar={() => setIsRadarModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="max-w-2xl mx-auto pt-2">
        {/* TAB 1: FEED */}
        {activeTab === 'feed' && (
          <div>
            {/* Category Filter Pills (Threads horizontal scroller) */}
            <div className="px-4 py-2 border-b border-[#222222] dark:border-[#222222] light:border-gray-200">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                {/* 'All' category pill */}
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                    selectedCategory === 'all'
                      ? 'bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white shadow-sm'
                      : 'bg-[#202020] dark:bg-[#202020] light:bg-gray-100 text-gray-400 light:text-gray-600 hover:text-white light:hover:text-black'
                  }`}
                >
                  All Categories
                </button>

                {/* 5 Travel Categories */}
                {CATEGORIES.map(cat => {
                  const isSelected = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategory(cat.key)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
                        isSelected
                          ? 'bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white shadow-sm scale-105'
                          : 'bg-[#202020] dark:bg-[#202020] light:bg-gray-100 text-gray-400 light:text-gray-600 hover:text-white light:hover:text-black'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Place Filter Tag Banner (if user filtered by specific place) */}
              {selectedPlaceFilter && (
                <div className="flex items-center justify-between mt-2 px-3 py-1.5 rounded-xl bg-[#0095F6]/15 border border-[#0095F6]/30 text-xs text-[#60A5FA]">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Filtering by spot: <strong>{selectedPlaceFilter}</strong></span>
                  </div>
                  <button
                    onClick={() => setSelectedPlaceFilter(null)}
                    className="p-1 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Quick Composer Prompt (Threads style "Start a thread...") */}
            <div
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-3 px-4 py-3 border-b border-[#222222] dark:border-[#222222] light:border-gray-200 cursor-pointer hover:bg-[#161616]/50 light:hover:bg-gray-50 transition-colors"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover"
              />
              <span className="text-sm text-gray-500 font-medium">
                Start a travel thread about {currentCity.name}...
              </span>
              <button
                type="button"
                className="ml-auto px-4 py-1.5 rounded-full bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white text-xs font-bold"
              >
                Post
              </button>
            </div>

            {/* Feed Threads List */}
            {filteredCityPosts.length === 0 ? (
              <div className="py-16 text-center px-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#1e1e1e] light:bg-gray-100 flex items-center justify-center text-gray-400 mx-auto">
                  <MapPin className="w-6 h-6 text-[#0095F6]" />
                </div>
                <h3 className="font-bold text-base text-white dark:text-white light:text-black">
                  No {selectedCategory !== 'all' ? selectedCategory.replace('_', ' ') : ''} threads in {currentCity.name} yet
                </h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  Be the first explorer to share a route, food recommendation, rest area, or emergency help point for {currentCity.name}.
                </p>
                <button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-5 py-2 rounded-full bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white text-xs font-bold hover:scale-105 transition-transform"
                >
                  Create First Thread
                </button>
              </div>
            ) : (
              <div>
                {filteredCityPosts.map(post => (
                  <ThreadCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onSave={handleSave}
                    onRepost={handleRepost}
                    onAddReply={handleAddReply}
                    onOpenReport={p => setReportTargetPost(p)}
                    onFilterCategory={cat => setSelectedCategory(cat as PostCategory)}
                    onSelectPlace={place => setSelectedPlaceFilter(place)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: EXPLORE / SEARCH */}
        {activeTab === 'search' && (
          <ExploreView
            allPosts={posts}
            onSelectCity={city => {
              setCurrentCity(city);
              setActiveTab('feed');
            }}
            onFilterCategory={cat => {
              setSelectedCategory(cat);
              setActiveTab('feed');
            }}
            onSelectPlace={place => {
              setSelectedPlaceFilter(place);
              setActiveTab('feed');
            }}
          />
        )}

        {/* TAB 3: ACTIVITY / NOTIFICATIONS */}
        {activeTab === 'activity' && (
          <ActivityView
            onSelectPost={postId => {
              const target = posts.find(p => p.id === postId);
              if (target) {
                const targetCity = CITIES.find(c => c.name.toLowerCase() === target.cityName.toLowerCase());
                if (targetCity) setCurrentCity(targetCity);
                setActiveTab('feed');
              }
            }}
          />
        )}

        {/* TAB 4: PROFILE */}
        {activeTab === 'profile' && (
          <ProfileView
            currentUser={currentUser}
            userPosts={posts.filter(p => p.author.id === currentUser.id)}
            savedPosts={posts.filter(p => p.isSaved)}
            onLike={handleLike}
            onSave={handleSave}
            onRepost={handleRepost}
            onAddReply={handleAddReply}
            onOpenReport={p => setReportTargetPost(p)}
            onUpdateBio={newBio => setCurrentUser(prev => ({ ...prev, bio: newBio }))}
          />
        )}
      </main>

      {/* Navigation Bars (Desktop Sidebar + Mobile Bottom Tab Bar) */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreate={() => setIsCreateModalOpen(true)}
      />

      {/* MODALS */}
      <NewThreadModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        currentUser={currentUser}
        currentCity={currentCity}
        onPublish={handlePublishNewThread}
      />

      <CitySelectorModal
        isOpen={isCityModalOpen}
        onClose={() => setIsCityModalOpen(false)}
        selectedCity={currentCity}
        onSelectCity={city => {
          setCurrentCity(city);
          setSelectedPlaceFilter(null);
        }}
      />

      <LocationRadarModal
        isOpen={isRadarModalOpen}
        onClose={() => setIsRadarModalOpen(false)}
        city={currentCity}
        onSelectCategoryFilter={cat => {
          setSelectedCategory(cat);
          setActiveTab('feed');
        }}
        onSelectPlaceFilter={place => {
          setSelectedPlaceFilter(place);
          setActiveTab('feed');
        }}
      />

      <ReportModal
        isOpen={Boolean(reportTargetPost)}
        onClose={() => setReportTargetPost(null)}
        post={reportTargetPost}
      />
    </div>
  );
};

export default App;
