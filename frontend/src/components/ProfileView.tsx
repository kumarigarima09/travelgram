import React, { useState } from 'react';
import { Settings, Share2, MapPin, Bookmark, MessageCircle, Repeat2, CheckCircle2, Shield, X } from 'lucide-react';
import { Author, Post } from '../types';
import { ThreadCard } from './ThreadCard';

interface ProfileViewProps {
  currentUser: Author;
  userPosts: Post[];
  savedPosts: Post[];
  onLike: (postId: string) => void;
  onSave: (postId: string) => void;
  onRepost: (postId: string) => void;
  onAddReply: (postId: string, text: string) => void;
  onOpenReport: (post: Post) => void;
  onUpdateBio?: (newBio: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentUser,
  userPosts,
  savedPosts,
  onLike,
  onSave,
  onRepost,
  onAddReply,
  onOpenReport,
  onUpdateBio
}) => {
  const [activeTab, setActiveTab] = useState<'threads' | 'replies' | 'reposts' | 'saved'>('threads');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [bioInput, setBioInput] = useState(currentUser.bio || '');
  const [copied, setCopied] = useState(false);

  const handleShareProfile = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateBio?.(bioInput);
    setIsEditModalOpen(false);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-5">
      {/* Profile Header (Threads style) */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-white dark:text-white light:text-black tracking-tight">
              {currentUser.name}
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-mono">@{currentUser.username}</span>
              {currentUser.badge && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0095F6]/20 text-[#60A5FA] border border-[#0095F6]/40">
                  {currentUser.badge}
                </span>
              )}
            </div>
          </div>

          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-2 ring-[#262626] shadow-lg"
          />
        </div>

        {/* Bio */}
        <p className="text-xs sm:text-sm text-gray-200 dark:text-gray-200 light:text-gray-800 leading-relaxed">
          {currentUser.bio}
        </p>

        {/* Followers / Travel Stats bar */}
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span>
            <strong className="text-white dark:text-white light:text-black font-bold">
              {currentUser.followersCount}
            </strong>{' '}
            followers
          </span>
          <span>•</span>
          <span>
            <strong className="text-white dark:text-white light:text-black font-bold">
              {currentUser.followingCount}
            </strong>{' '}
            following
          </span>
          <span>•</span>
          <span className="text-[#0095F6] flex items-center gap-1 font-medium">
            <MapPin className="w-3 h-3" />
            <span>Meerut Base</span>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="py-2 px-4 rounded-xl border border-[#2c2c2c] dark:border-[#2c2c2c] light:border-gray-200 text-xs font-bold text-white dark:text-white light:text-black hover:bg-[#1f1f1f] transition-colors"
          >
            Edit Profile
          </button>
          <button
            onClick={handleShareProfile}
            className="py-2 px-4 rounded-xl border border-[#2c2c2c] dark:border-[#2c2c2c] light:border-gray-200 text-xs font-bold text-white dark:text-white light:text-black hover:bg-[#1f1f1f] transition-colors flex items-center justify-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Copied Link!' : 'Share Profile'}</span>
          </button>
        </div>
      </div>

      {/* Profile Tabs (Threads style) */}
      <div className="flex border-b border-[#262626] dark:border-[#262626] light:border-gray-200 text-center">
        {(['threads', 'replies', 'reposts', 'saved'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold capitalize relative transition-colors ${
              activeTab === tab
                ? 'text-white dark:text-white light:text-black'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab === 'saved' ? 'Saved Places' : tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white dark:bg-white light:bg-black" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="divide-y divide-[#262626] -mx-4">
        {activeTab === 'threads' && (
          userPosts.length === 0 ? (
            <div className="py-12 text-center text-gray-500 text-xs">
              No travel threads published yet. Click the + button to share your first journey.
            </div>
          ) : (
            userPosts.map(post => (
              <ThreadCard
                key={post.id}
                post={post}
                onLike={onLike}
                onSave={onSave}
                onRepost={onRepost}
                onAddReply={onAddReply}
                onOpenReport={onOpenReport}
              />
            ))
          )
        )}

        {activeTab === 'saved' && (
          savedPosts.length === 0 ? (
            <div className="py-12 text-center text-gray-500 text-xs">
              No saved travel threads. Bookmark spots to quickly access them during trips.
            </div>
          ) : (
            savedPosts.map(post => (
              <ThreadCard
                key={post.id}
                post={post}
                onLike={onLike}
                onSave={onSave}
                onRepost={onRepost}
                onAddReply={onAddReply}
                onOpenReport={onOpenReport}
              />
            ))
          )
        )}

        {activeTab === 'replies' && (
          <div className="py-12 text-center text-gray-500 text-xs">
            All your community replies and travel advice appear here.
          </div>
        )}

        {activeTab === 'reposts' && (
          <div className="py-12 text-center text-gray-500 text-xs">
            Reposted threads from other creators and cities appear here.
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-[#181818] border border-[#2e2e2e] rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#282828]">
              <h3 className="font-bold text-sm text-white">Edit Travelgram Profile</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBio} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Travel Bio</label>
                <textarea
                  rows={3}
                  value={bioInput}
                  onChange={e => setBioInput(e.target.value)}
                  className="w-full bg-[#202020] border border-[#2c2c2c] rounded-xl p-3 text-xs text-white placeholder-gray-500 outline-none focus:border-[#0095F6]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-1.5 text-xs font-semibold text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-full bg-white text-black text-xs font-bold hover:opacity-90"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
