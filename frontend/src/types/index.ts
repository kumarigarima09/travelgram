export type PostCategory =
  | 'travelling'
  | 'food_places'
  | 'rest_areas_hotels'
  | 'break_points'
  | 'help_points';

export type BranchType = 'global' | 'user';

export type ViewTab = 'feed' | 'search' | 'create' | 'activity' | 'profile';

export type FeedSubTab = 'global' | 'user' | 'radar';

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface CityInfo {
  id: string;
  name: string;
  state: string;
  country: string;
  coverImage: string;
  tagline: string;
  activeTravellersCount: number;
  popularPlaces: string[];
}

export interface Author {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  badge?: 'Local Guide' | 'Verified Explorer' | 'Top Contributor' | 'MIET Traveller';
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
}

export interface ThreadReplyItem {
  id: string;
  author: Author;
  text: string;
  timestamp: string;
  likesCount: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  branch: BranchType; // Global Branch or User Branch
  category: PostCategory;
  author: Author;
  title: string;
  description: string;
  images: string[];
  cityName: string;
  placeName: string;
  coordinates?: LocationCoordinates;
  timestamp: string;
  likesCount: number;
  commentsCount: number;
  repostsCount: number;
  savesCount: number;
  isLiked?: boolean;
  isReposted?: boolean;
  isSaved?: boolean;
  replies?: ThreadReplyItem[];
  rating?: number;
  practicalTips?: string;
  isHelpPointVerified?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'reply' | 'repost' | 'follow';
  actor: Author;
  content: string;
  timestamp: string;
  read: boolean;
  postRefId?: string;
}

export interface CategoryMeta {
  key: PostCategory;
  label: string;
  emoji: string;
  colorClass: string;
  desc: string;
}
