export type Video = {
  _id: string;
  videoId: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  publishedAt?: string;
  channelTitle?: string;
  isFeatured?: boolean;
};

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage?: string;
  author?: { name: string; email: string } | string;
  status: 'Draft' | 'Published';
  category?: { name: string; slug: string } | string;
  tags?: string[];
  isFeatured?: boolean;
  createdAt?: string;
};

export type Comment = {
  _id: string;
  postId: string;
  authorName: string;
  authorEmail?: string;
  content: string;
  isApproved: boolean;
  createdAt?: string;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  role: 'User' | 'Admin';
  createdAt?: string;
  updatedAt?: string;
};

export type Review = {
  _id: string;
  title: string;
  content: string;
  rating: number;
  author?: { name: string } | string;
  status: 'Pending' | 'Approved' | 'Rejected';
  category?: string;
  createdAt?: string;
};

export type Feedback = {
  _id: string;
  subject: string;
  message: string;
  type: 'Bug Report' | 'Feature Request' | 'General' | 'Complaint';
  author?: { name: string } | string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed';
  response?: string;
  adminResponse?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type NewsTicker = {
  _id: string;
  text: string;
  isActive: boolean;
  priority: number;
  expiresAt?: string;
  author?: { name: string } | string;
  createdAt?: string;
};
