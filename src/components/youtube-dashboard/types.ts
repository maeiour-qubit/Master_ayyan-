export interface VideoData {
  id: string;
  title: string;
  channelTitle: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  tags: string[];
  description: string;
  publishedAt: string;
  duration: string;
}

export interface CommentItem {
  id: string;
  author: string;
  text: string;
  likes: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  cluster: string;
  x?: number; // PCA projection x
  y?: number; // PCA projection y
}

export interface DashboardModuleState {
  id: string;
  title: string;
  letter: string;
  keywords: string[];
  isOpen: boolean;
  isFocused: boolean;
  category: 'analytics' | 'modeling' | 'metadata' | 'optimization';
}
