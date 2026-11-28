import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { ThreadReplyItem } from '../types';

interface ThreadReplyProps {
  reply: ThreadReplyItem;
  isLast?: boolean;
}

export const ThreadReply: React.FC<ThreadReplyProps> = ({ reply, isLast = false }) => {
  const [isLiked, setIsLiked] = useState(reply.isLiked || false);
  const [likesCount, setLikesCount] = useState(reply.likesCount);

  const toggleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikesCount(prev => prev - 1);
    } else {
      setIsLiked(true);
      setLikesCount(prev => prev + 1);
    }
  };

  return (
    <div className="relative flex gap-3 pt-3">
      {/* Hairline connector line if not last */}
      {!isLast && (
        <div className="absolute left-5 top-11 bottom-0 w-[2px] bg-[#262626] dark:bg-[#262626] light:bg-gray-200" />
      )}

      {/* Avatar */}
      <img
        src={reply.author.avatar}
        alt={reply.author.name}
        className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-[#101010] dark:ring-[#101010] light:ring-white z-10"
      />

      {/* Reply Body */}
      <div className="flex-1 pb-3 border-b border-[#222222] dark:border-[#222222] light:border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-xs text-white dark:text-white light:text-black">
              {reply.author.name}
            </span>
            <span className="text-gray-500 text-xs">@{reply.author.username}</span>
            <span className="text-gray-600 text-xs">·</span>
            <span className="text-gray-500 text-xs">{reply.timestamp}</span>
          </div>

          <button
            onClick={toggleLike}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-rose-500 transition-colors p-1"
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            {likesCount > 0 && <span>{likesCount}</span>}
          </button>
        </div>

        <p className="text-sm text-gray-200 dark:text-gray-200 light:text-gray-800 mt-1 leading-relaxed">
          {reply.text}
        </p>
      </div>
    </div>
  );
};
