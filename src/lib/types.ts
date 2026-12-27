export type Status = 'pending' | 'published' | 'rejected';

export type Category = { slug: string; name: string; description: string; emoji: string };

export type Profile = {
  id: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  country: string | null;
  points: number;
  is_admin?: boolean;
};

export type Story = {
  id: string;
  author_id: string | null;
  title: string;
  summary: string | null;
  body: string;
  category: string;
  culture: string | null;
  country: string | null;
  language: string | null;
  moral: string | null;
  cover_url: string | null;
  source: string | null;
  status: Status;
  read_count: number;
  like_count: number;
  created_at: string;
  author?: Pick<Profile, 'username' | 'display_name'> | null;
};

export type Proverb = {
  id: string;
  author_id: string | null;
  text: string;
  original_text: string | null;
  language: string | null;
  culture: string | null;
  country: string | null;
  meaning: string | null;
  status: Status;
  like_count: number;
  created_at: string;
};

export type Post = { id: string; author_id: string; title: string; body: string; created_at: string };

export type Badge = { slug: string; name: string; description: string; icon: string };
