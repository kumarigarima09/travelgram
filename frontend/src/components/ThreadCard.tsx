import React, { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Repeat2,
  Send,
  Bookmark,
  MapPin,
  MoreHorizontal,
  Star,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { Post, CategoryMeta } from '../types';
import { CATEGORIES } from '../data/mockData';
import { ThreadReply } from './ThreadReply';

interface ThreadCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onSave: (postId: string) => void;
  onRepost: (postId: string) => void;
  onAddReply: (postId: string, text: string) => void;
  onOpenReport: (post: Post) => void;
  onFilterCategory?: (categoryKey: string) => void;
  onSelectPlace?: (placeName: string) => void;
}

export const ThreadCard: React.FC<ThreadCardProps> = ({
  post,
  onLike,
  onSave,
  onRepost,
  onAddReply,
  onOpenReport,
  onFilterCategory,
  onSelectPlace
}) => {
  const [showReplies, setShowReplies] = useState(false);
  const [replyInput, setReplyInput] = useState('');
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [isFollowing, setIsFollowing] = useState(post.author.isFollowing || false);
  const [showMenu, setShowMenu] = useState(false);

  const categoryMeta: CategoryMeta = CATEGORIES.find(c => c.key === post.category) || CATEGORIES[0];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
    setShowMenu(false);
  };

  const submitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyInput.trim()) return;
    onAddReply(post.id, replyInput.trim());
    setReplyInput('');
    setShowReplies(true);
  };

  return (
    <article className="relative border-b border-[#262626] dark:border-[#262626] light:border-gray-200 px-4 py-4 hover:bg-[#141414]/50 dark:hover:bg-[#141414]/50 light:hover:bg-gray-50/60 transition-colors">
      <div className="flex gap-3">
        {/* Left Column: Author Avatar & Threads Vertical Connector */}
        <div className="flex flex-col items-center">
          <div className="relative group">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#222222] dark:ring-[#222222] light:ring-gray-200"
            />
            {/* Quick follow mini badge */}
            {!isFollowing && (
              <button
                onClick={() => setIsFollowing(true)}
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white flex items-center justify-center text-[10px] font-bold shadow-md hover:scale-110 transition-transform"
                title="Follow creator"
              >
                +
              </button>
            )}
          </div>

          {/* Continuous vertical thread hairline */}
          <div className="w-[2px] flex-1 my-2 bg-[#262626] dark:bg-[#262626] light:bg-gray-200 rounded-full" />

          {/* Mini reply avatar indicator at the base of thread connector */}
          {post.replies && post.replies.length > 0 && (
            <div className="flex -space-x-1 mb-1">
              {post.replies.slice(0, 2).map((r, idx) => (
                <img
                  key={idx}
                  src={r.author.avatar}
                  alt={r.author.name}
                  className="w-4 h-4 rounded-full object-cover ring-1 ring-[#101010] dark:ring-[#101010] light:ring-white"
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Post Content & Actions */}
        <div className="flex-1 min-w-0">
          {/* Header Row: Author, Badges, Time, Location & More */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-sm text-white dark:text-white light:text-black hover:underline cursor-pointer">
                {post.author.name}
              </span>

              {/* Verified / Role Badges */}
              {post.author.badge && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#0095F6]/15 text-[#60A5FA] border border-[#0095F6]/30">
                  {post.author.badge}
                </span>
              )}

              <span className="text-xs text-gray-500">@{post.author.username}</span>
              <span className="text-gray-600 text-xs">·</span>
              <span className="text-xs text-gray-500">{post.timestamp}</span>
            </div>

            {/* Menu Options & More */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 rounded-full text-gray-500 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-[#222222] dark:hover:bg-[#222222] light:hover:bg-gray-100 transition-colors"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {showMenu && (
                <div className="absolute right-0 top-6 w-44 rounded-xl bg-[#202020] dark:bg-[#202020] light:bg-white border border-[#303030] dark:border-[#303030] light:border-gray-200 shadow-xl py-1 z-30 text-xs">
                  <button
                    onClick={handleCopyLink}
                    className="w-full text-left px-3 py-2 text-gray-200 dark:text-gray-200 light:text-gray-800 hover:bg-[#282828] dark:hover:bg-[#282828] light:hover:bg-gray-100 flex items-center gap-2"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Copy thread link</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsFollowing(!isFollowing);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-gray-200 dark:text-gray-200 light:text-gray-800 hover:bg-[#282828] dark:hover:bg-[#282828] light:hover:bg-gray-100 flex items-center gap-2"
                  >
                    <span>{isFollowing ? 'Unfollow' : 'Follow'} @{post.author.username}</span>
                  </button>
                  <div className="h-[1px] bg-[#303030] dark:bg-[#303030] light:bg-gray-100 my-1" />
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onOpenReport(post);
                    }}
                    className="w-full text-left px-3 py-2 text-rose-400 hover:bg-[#282828] dark:hover:bg-[#282828] light:hover:bg-rose-50 flex items-center gap-2"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Report thread</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Location & Category Badges Row */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {/* Location Tag */}
            <button
              onClick={() => onSelectPlace?.(post.placeName)}
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#202020] dark:bg-[#202020] light:bg-gray-100 text-gray-300 dark:text-gray-300 light:text-gray-700 hover:bg-[#2a2a2a] dark:hover:bg-[#2a2a2a] light:hover:bg-gray-200 transition-colors"
            >
              <MapPin className="w-3 h-3 text-[#0095F6]" />
              <span className="truncate max-w-[200px]">{post.placeName}</span>
              <span className="text-gray-500 text-[10px]">({post.cityName})</span>
            </button>

            {/* Category Tag */}
            <button
              onClick={() => onFilterCategory?.(post.category)}
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full transition-transform hover:scale-105 ${categoryMeta.colorClass}`}
            >
              <span>{categoryMeta.emoji}</span>
              <span>{categoryMeta.label}</span>
            </button>

            {/* Branch Label */}
            <span className="text-[10px] text-gray-500 uppercase tracking-wider">
              {post.branch === 'global' ? '• Global City Thread' : '• Creator Branch'}
            </span>
          </div>

          {/* Post Title */}
          {post.title && (
            <h3 className="text-base font-bold text-white dark:text-white light:text-black mt-2.5 leading-snug">
              {post.title}
            </h3>
          )}

          {/* Post Body Description */}
          <div className="text-sm text-gray-200 dark:text-gray-200 light:text-gray-800 mt-1.5 whitespace-pre-line leading-relaxed">
            {post.description}
          </div>

          {/* Practical Tips Box (if present) */}
          {post.practicalTips && (
            <div className="mt-3 p-3 rounded-xl bg-[#1c1c1c] dark:bg-[#1c1c1c] light:bg-amber-50/60 border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-amber-200/60 flex items-start gap-2.5 text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-amber-300 dark:text-amber-300 light:text-amber-800 mr-1.5">
                  Traveller Tip:
                </span>
                <span>{post.practicalTips}</span>
              </div>
            </div>
          )}

          {/* Required Disclaimer for Help Points (Section 10 Risk Mitigation) */}
          {post.category === 'help_points' && (
            <div className="mt-3 p-2.5 rounded-xl bg-red-950/20 dark:bg-red-950/20 light:bg-red-50 border border-red-900/30 dark:border-red-900/30 light:border-red-200 flex items-center gap-2 text-[11px] text-red-300 dark:text-red-300 light:text-red-700">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>
                <strong>Safety Disclaimer:</strong> Community help point for informational guidance. Does not replace official police or medical emergency numbers.
              </span>
            </div>
          )}

          {/* Image Gallery / Visual Carousel */}
          {post.images && post.images.length > 0 && (
            <div className={`mt-3 grid gap-2 rounded-2xl overflow-hidden ${post.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {post.images.map((imgUrl, i) => (
                <div key={i} className="relative aspect-video sm:aspect-[16/10] bg-[#202020] overflow-hidden group">
                  <img
                    src={imgUrl}
                    alt={`${post.placeName} photo ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.dataset.fallbackApplied) return;
                      target.dataset.fallbackApplied = 'true';
                      target.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80';
                    }}
                  />
                  {post.rating && i === 0 && (
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-amber-300 flex items-center gap-1 text-[11px] font-bold">
                      <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                      <span>{post.rating}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Threads Action Bar */}
          <div className="flex items-center justify-between mt-3 pt-1">
            <div className="flex items-center gap-4 text-gray-400">
              {/* Like (Heart) */}
              <button
                onClick={() => onLike(post.id)}
                className={`flex items-center gap-1.5 p-1 -ml-1 rounded-full transition-transform active:scale-125 ${
                  post.isLiked ? 'text-rose-500' : 'hover:text-rose-500'
                }`}
                title="Like"
              >
                <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span className="text-xs font-medium">{post.likesCount}</span>
              </button>

              {/* Reply / Comment */}
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-1.5 p-1 rounded-full hover:text-[#0095F6] transition-colors"
                title="Replies"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-xs font-medium">{post.commentsCount}</span>
              </button>

              {/* Repost */}
              <button
                onClick={() => onRepost(post.id)}
                className={`flex items-center gap-1.5 p-1 rounded-full transition-colors ${
                  post.isReposted ? 'text-emerald-500' : 'hover:text-emerald-500'
                }`}
                title="Repost Thread"
              >
                <Repeat2 className="w-4 h-4" />
                <span className="text-xs font-medium">{post.repostsCount}</span>
              </button>

              {/* Share */}
              <button
                onClick={handleCopyLink}
                className="p-1 rounded-full hover:text-white dark:hover:text-white light:hover:text-black transition-colors"
                title="Share link"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Save / Bookmark to trips */}
            <button
              onClick={() => onSave(post.id)}
              className={`p-1 rounded-full transition-colors ${
                post.isSaved ? 'text-amber-400' : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
              title="Save to Trips"
            >
              <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          </div>

          {/* Copied Link Toast */}
          {copiedNotification && (
            <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1 animate-pulse">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Link copied to clipboard</span>
            </div>
          )}

          {/* Nested Replies Section */}
          {showReplies && (
            <div className="mt-3 pt-2">
              {/* Existing Replies List */}
              {post.replies && post.replies.length > 0 && (
                <div className="space-y-1">
                  {post.replies.map((reply, idx) => (
                    <ThreadReply
                      key={reply.id}
                      reply={reply}
                      isLast={idx === (post.replies?.length ?? 1) - 1}
                    />
                  ))}
                </div>
              )}

              {/* Inline Quick Reply Input */}
              <form onSubmit={submitReply} className="mt-3 flex items-center gap-2">
                <input
                  type="text"
                  value={replyInput}
                  onChange={e => setReplyInput(e.target.value)}
                  placeholder={`Reply to ${post.author.name}...`}
                  className="flex-1 bg-[#1c1c1c] dark:bg-[#1c1c1c] light:bg-gray-100 border border-[#282828] dark:border-[#282828] light:border-gray-200 rounded-full px-3.5 py-1.5 text-xs text-white dark:text-white light:text-black placeholder-gray-500 outline-none focus:border-[#0095F6] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!replyInput.trim()}
                  className="px-3 py-1.5 rounded-full bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white text-xs font-bold disabled:opacity-30 transition-opacity"
                >
                  Reply
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
