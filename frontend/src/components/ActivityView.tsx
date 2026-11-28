import React, { useState } from 'react';
import { Heart, MessageCircle, Repeat2, UserPlus, CheckCheck } from 'lucide-react';
import { NotificationItem } from '../types';
import { MOCK_NOTIFICATIONS } from '../data/mockData';

interface ActivityViewProps {
  onSelectPost?: (postId: string) => void;
}

export const ActivityView: React.FC<ActivityViewProps> = ({ onSelectPost }) => {
  const [filter, setFilter] = useState<'all' | 'replies' | 'mentions' | 'verified'>('all');
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'like':
        return <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />;
      case 'reply':
        return <MessageCircle className="w-3.5 h-3.5 text-[#0095F6]" />;
      case 'repost':
        return <Repeat2 className="w-3.5 h-3.5 text-emerald-400" />;
      case 'follow':
        return <UserPlus className="w-3.5 h-3.5 text-purple-400" />;
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-4">
      {/* Activity Filter Pills (matching Threads) */}
      <div className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {(['all', 'replies', 'mentions', 'verified'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                filter === tab
                  ? 'bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white shadow-sm'
                  : 'bg-[#1e1e1e] dark:bg-[#1e1e1e] light:bg-gray-100 text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          onClick={markAllRead}
          className="text-xs text-gray-500 hover:text-white flex items-center gap-1 shrink-0 ml-2"
          title="Mark all as read"
        >
          <CheckCheck className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Mark read</span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-[#222222] dark:divide-[#222222] light:divide-gray-100">
        {notifications.map(item => (
          <div
            key={item.id}
            onClick={() => item.postRefId && onSelectPost?.(item.postRefId)}
            className={`flex items-start gap-3.5 py-3.5 px-2 rounded-2xl transition-colors cursor-pointer ${
              !item.read ? 'bg-[#181818]/60 dark:bg-[#181818]/60 light:bg-blue-50/40' : 'hover:bg-[#161616]'
            }`}
          >
            {/* Avatar with action badge */}
            <div className="relative shrink-0">
              <img
                src={item.actor.avatar}
                alt={item.actor.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#181818] border border-[#2e2e2e] flex items-center justify-center">
                {getNotificationIcon(item.type)}
              </div>
            </div>

            {/* Notification Text */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white dark:text-white light:text-black">
                  {item.actor.name}
                </span>
                <span className="text-[11px] text-gray-500">{item.timestamp}</span>
              </div>
              <p className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700 mt-0.5 leading-relaxed">
                {item.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
