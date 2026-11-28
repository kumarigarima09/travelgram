import React, { useState } from 'react';
import { X, Image as ImageIcon, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import { Author, BranchType, PostCategory, CityInfo } from '../types';
import { CATEGORIES } from '../data/mockData';

interface NewThreadModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: Author;
  currentCity: CityInfo;
  onPublish: (newPostData: {
    branch: BranchType;
    category: PostCategory;
    title: string;
    description: string;
    cityName: string;
    placeName: string;
    images: string[];
    practicalTips?: string;
  }) => void;
}

export const NewThreadModal: React.FC<NewThreadModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  currentCity,
  onPublish
}) => {
  const [branch, setBranch] = useState<BranchType>('global');
  const [category, setCategory] = useState<PostCategory>('travelling');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [placeName, setPlaceName] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [practicalTips, setPracticalTips] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !placeName.trim()) return;

    onPublish({
      branch,
      category,
      title: title.trim(),
      description: description.trim(),
      cityName: currentCity.name,
      placeName: placeName.trim(),
      images: imageUrl.trim() ? [imageUrl.trim()] : [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
      ],
      practicalTips: practicalTips.trim() ? practicalTips.trim() : undefined
    });

    // Reset and close
    setTitle('');
    setDescription('');
    setPlaceName('');
    setImageUrl('');
    setPracticalTips('');
    setShowImageInput(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-[#181818] dark:bg-[#181818] light:bg-white border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#262626] dark:border-[#262626] light:border-gray-200">
          <button
            onClick={onClose}
            className="text-sm font-medium text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black transition-colors"
          >
            Cancel
          </button>
          <span className="font-bold text-sm text-white dark:text-white light:text-black">
            New Travel Thread
          </span>
          <div className="w-12" /> {/* Balancer */}
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Target Branch Selector */}
          <div className="flex items-center justify-between p-1 bg-[#202020] dark:bg-[#202020] light:bg-gray-100 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setBranch('global')}
              className={`flex-1 py-1.5 rounded-lg transition-all ${
                branch === 'global'
                  ? 'bg-white text-black shadow-sm font-bold'
                  : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
            >
              🌐 Global City Thread
            </button>
            <button
              type="button"
              onClick={() => setBranch('user')}
              className={`flex-1 py-1.5 rounded-lg transition-all ${
                branch === 'user'
                  ? 'bg-white text-black shadow-sm font-bold'
                  : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
            >
              👤 My Creator Branch
            </button>
          </div>

          {/* Author avatar & Threads layout */}
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#222222]"
              />
              <div className="w-[2px] flex-1 my-2 bg-[#262626] light:bg-gray-200 rounded-full min-h-[40px]" />
            </div>

            <div className="flex-1 space-y-3">
              {/* User info & City confirmation */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-white dark:text-white light:text-black">
                    {currentUser.name}
                  </span>
                  <span className="text-xs text-gray-500 ml-1.5">@{currentUser.username}</span>
                </div>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#60A5FA] bg-[#0095F6]/10 px-2 py-0.5 rounded-full border border-[#0095F6]/25">
                  <MapPin className="w-3 h-3 text-[#0095F6]" />
                  <span>{currentCity.name}</span>
                </div>
              </div>

              {/* 5 Categories Selector */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Travel Category
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setCategory(cat.key)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
                        category === cat.key
                          ? 'bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white scale-105 shadow-sm'
                          : 'bg-[#222222] dark:bg-[#222222] light:bg-gray-100 text-gray-400 light:text-gray-600 hover:text-white light:hover:text-black hover:bg-[#2a2a2a] light:hover:bg-gray-200'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Place Name Input */}
              <div>
                <input
                  type="text"
                  required
                  value={placeName}
                  onChange={e => setPlaceName(e.target.value)}
                  placeholder="Specific location/spot (e.g. Augarnath Temple, Old Manali Cafe)"
                  className="w-full bg-[#202020] dark:bg-[#202020] light:bg-gray-100 border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-xl px-3.5 py-2 text-xs text-white dark:text-white light:text-black placeholder-gray-500 outline-none focus:border-[#0095F6]"
                />
              </div>

              {/* Thread Title (Optional/Highlight) */}
              <div>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Thread title or journey headline (optional)"
                  className="w-full bg-transparent border-b border-[#282828] py-1 text-sm font-bold text-white dark:text-white light:text-black placeholder-gray-500 outline-none focus:border-white"
                />
              </div>

              {/* Main Thread Content */}
              <div>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder={`Start your travel thread about ${currentCity.name}... Share route conditions, food must-tries, rest tips, or emergency assistance.`}
                  className="w-full bg-transparent resize-none text-sm text-gray-100 dark:text-gray-100 light:text-black placeholder-gray-500 outline-none leading-relaxed"
                />
              </div>

              {/* Practical Tip field */}
              <div>
                <input
                  type="text"
                  value={practicalTips}
                  onChange={e => setPracticalTips(e.target.value)}
                  placeholder="💡 Practical tip for travellers (e.g. Visit before 8 AM for easy parking)"
                  className="w-full bg-[#202020] dark:bg-[#202020] light:bg-gray-100 border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-xl px-3 py-1.5 text-xs text-gray-300 light:text-black placeholder-gray-500 outline-none focus:border-[#0095F6]"
                />
              </div>

              {/* Optional Photo Attachment */}
              {showImageInput ? (
                <div className="space-y-2 pt-1">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={e => setImageUrl(e.target.value)}
                      placeholder="Paste image URL (https://...)"
                      className="flex-1 bg-[#202020] border border-[#2e2e2e] rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-500 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowImageInput(false)}
                      className="p-1.5 text-gray-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {imageUrl && (
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black max-h-36">
                      <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowImageInput(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
                >
                  <ImageIcon className="w-4 h-4 text-emerald-400" />
                  <span>Attach photograph URL</span>
                </button>
              )}

              {/* Help Point Disclaimer Note */}
              {category === 'help_points' && (
                <div className="p-2.5 rounded-xl bg-red-950/20 border border-red-900/30 text-[11px] text-red-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>
                    Help point posts are community verified information for fellow travellers. Do not post inaccurate emergency numbers.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-3 border-t border-[#262626]">
            <span className="text-[11px] text-gray-500">
              Anyone on Travelgram can view & reply
            </span>

            <button
              type="submit"
              disabled={!description.trim() || !placeName.trim()}
              className="px-5 py-2 rounded-full bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white text-xs font-bold hover:opacity-90 disabled:opacity-30 transition-all cursor-pointer shadow-md"
            >
              Post Thread
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
