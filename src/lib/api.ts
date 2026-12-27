// Single data layer. Uses Supabase when configured, otherwise in-memory demo data.
import { BADGES, CATEGORIES, DEMO_USER, POSTS, PROVERBS, STORIES } from './seed';
import { supabase } from './supabase';
import type { Badge, Category, Post, Profile, Proverb, Story } from './types';

const STORY_SELECT = '*, author:profiles!stories_author_id_fkey(username, display_name)';

// in-memory stores for demo mode
const demo = {
  stories: [...STORIES],
  proverbs: [...PROVERBS],
  posts: [...POSTS],
  liked: new Set<string>(),
};

function must<T>(data: T | null, error: { message: string } | null): T {
  if (error) throw new Error(error.message);
  return data as T;
}

export async function getCategories(): Promise<Category[]> {
  if (!supabase) return CATEGORIES;
  const { data, error } = await supabase.from('categories').select('*').order('sort');
  return must(data, error);
}

export async function getStories(opts: { category?: string; search?: string; limit?: number; sort?: 'new' | 'popular' } = {}): Promise<Story[]> {
  const { category, search, limit = 50, sort = 'new' } = opts;
  if (!supabase) {
    let list = demo.stories.filter((s) => s.status === 'published');
    if (category) list = list.filter((s) => s.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((s) => [s.title, s.summary, s.culture, s.country].some((f) => f?.toLowerCase().includes(q)));
    }
    list.sort((a, b) => (sort === 'popular' ? b.read_count - a.read_count : b.created_at.localeCompare(a.created_at)));
    return list.slice(0, limit);
  }
  let q = supabase.from('stories').select(STORY_SELECT).eq('status', 'published').limit(limit);
  if (category) q = q.eq('category', category);
  if (search) {
    const t = search.replace(/[,()%*\\]/g, ' ').trim();
    if (t) q = q.or(`title.ilike.%${t}%,summary.ilike.%${t}%,culture.ilike.%${t}%,country.ilike.%${t}%`);
  }
  q = sort === 'popular' ? q.order('read_count', { ascending: false }) : q.order('created_at', { ascending: false });
  const { data, error } = await q;
  return must(data, error);
}

export async function getStory(id: string): Promise<Story | null> {
  if (!supabase) return demo.stories.find((s) => s.id === id) ?? null;
  const { data, error } = await supabase.from('stories').select(STORY_SELECT).eq('id', id).maybeSingle();
  return must(data, error);
}

export async function getProverbs(): Promise<Proverb[]> {
  if (!supabase) return demo.proverbs.filter((p) => p.status === 'published');
  const { data, error } = await supabase.from('proverbs').select('*').eq('status', 'published').order('created_at', { ascending: false });
  return must(data, error);
}

/** Same proverb for everyone on a given day. */
export function proverbOfTheDay(list: Proverb[]): Proverb | null {
  if (!list.length) return null;
  const day = Math.floor(Date.now() / 86_400_000);
  return list[day % list.length];
}

export async function recordRead(storyId: string) {
  if (!supabase) return;
  await supabase.rpc('record_read', { sid: storyId });
}

export async function isLiked(storyId: string): Promise<boolean> {
  if (!supabase) return demo.liked.has(storyId);
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return false;
  const { data } = await supabase.from('likes').select('story_id').eq('story_id', storyId).eq('user_id', u.user.id).maybeSingle();
  return !!data;
}

export async function toggleLike(storyId: string): Promise<boolean> {
  if (!supabase) {
    const s = demo.stories.find((x) => x.id === storyId);
    if (demo.liked.has(storyId)) {
      demo.liked.delete(storyId);
      if (s) s.like_count--;
      return false;
    }
    demo.liked.add(storyId);
    if (s) s.like_count++;
    return true;
  }
  const { data, error } = await supabase.rpc('toggle_like', { sid: storyId });
  return must(data, error) as boolean;
}

export type NewStory = Pick<Story, 'title' | 'summary' | 'body' | 'category' | 'culture' | 'country' | 'language' | 'moral' | 'source'>;

export async function submitStory(input: NewStory, authorId: string, coverUri?: string | null) {
  if (!supabase) {
    demo.stories.unshift({
      ...input,
      id: `s${Date.now()}`,
      author_id: authorId,
      status: 'pending',
      cover_url: coverUri ?? null,
      read_count: 0,
      like_count: 0,
      created_at: new Date().toISOString(),
    });
    return;
  }
  let cover_url: string | null = null;
  if (coverUri) cover_url = await uploadCover(coverUri, authorId);
  const { error } = await supabase.from('stories').insert({ ...input, author_id: authorId, cover_url, status: 'pending' });
  if (error) throw new Error(error.message);
}

async function uploadCover(uri: string, userId: string): Promise<string> {
  const res = await fetch(uri);
  const buf = await res.arrayBuffer();
  const path = `${userId}/${Date.now()}.jpg`;
  const { error } = await supabase!.storage.from('covers').upload(path, buf, { contentType: 'image/jpeg' });
  if (error) throw new Error(error.message);
  return supabase!.storage.from('covers').getPublicUrl(path).data.publicUrl;
}

export type NewProverb = Pick<Proverb, 'text' | 'original_text' | 'language' | 'culture' | 'country' | 'meaning'>;

export async function submitProverb(input: NewProverb, authorId: string) {
  if (!supabase) {
    demo.proverbs.unshift({ ...input, id: `p${Date.now()}`, author_id: authorId, status: 'pending', like_count: 0, created_at: new Date().toISOString() });
    return;
  }
  const { error } = await supabase.from('proverbs').insert({ ...input, author_id: authorId, status: 'pending' });
  if (error) throw new Error(error.message);
}

export async function createPost(input: Pick<Post, 'title' | 'body'>, authorId: string) {
  if (!supabase) {
    demo.posts.unshift({ ...input, id: `b${Date.now()}`, author_id: authorId, created_at: new Date().toISOString() });
    return;
  }
  const { error } = await supabase.from('posts').insert({ ...input, author_id: authorId });
  if (error) throw new Error(error.message);
}

export type ProfileBundle = {
  profile: Profile;
  stories: Story[];
  posts: Post[];
  badges: (Badge & { earned: boolean })[];
  earningsAvailable: number; // in major units (₦)
};

export async function getProfileBundle(userId: string): Promise<ProfileBundle | null> {
  if (!supabase) {
    return {
      profile: DEMO_USER,
      stories: demo.stories.filter((s) => s.author_id === userId),
      posts: demo.posts.filter((p) => p.author_id === userId),
      badges: BADGES.map((b) => ({ ...b, earned: ['first-tale', 'listener'].includes(b.slug) })),
      earningsAvailable: 4250,
    };
  }
  const [p, s, po, b, ub, e] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('stories').select(STORY_SELECT).eq('author_id', userId).order('created_at', { ascending: false }),
    supabase.from('posts').select('*').eq('author_id', userId).order('created_at', { ascending: false }),
    supabase.from('badges').select('*').order('threshold'),
    supabase.from('user_badges').select('badge_slug').eq('user_id', userId),
    supabase.from('earnings').select('amount').eq('user_id', userId).neq('status', 'paid'),
  ]);
  if (!p.data) return null;
  const earned = new Set((ub.data ?? []).map((r) => r.badge_slug));
  return {
    profile: p.data,
    stories: s.data ?? [],
    posts: po.data ?? [],
    badges: (b.data ?? []).map((x) => ({ ...x, earned: earned.has(x.slug) })),
    earningsAvailable: (e.data ?? []).reduce((sum, r) => sum + r.amount, 0) / 100,
  };
}

// ============ ADMIN / MODERATION ============
export type Pending = { stories: Story[]; proverbs: Proverb[] };

export async function getPending(): Promise<Pending> {
  if (!supabase) {
    return {
      stories: demo.stories.filter((s) => s.status === 'pending'),
      proverbs: demo.proverbs.filter((p) => p.status === 'pending'),
    };
  }
  const [s, p] = await Promise.all([
    supabase.from('stories').select(STORY_SELECT).eq('status', 'pending').order('created_at'),
    supabase.from('proverbs').select('*').eq('status', 'pending').order('created_at'),
  ]);
  if (s.error) throw new Error(s.error.message);
  if (p.error) throw new Error(p.error.message);
  return { stories: s.data ?? [], proverbs: p.data ?? [] };
}

export async function moderate(kind: 'story' | 'proverb', id: string, status: 'published' | 'rejected') {
  if (!supabase) {
    const list: { id: string; status: string }[] = kind === 'story' ? demo.stories : demo.proverbs;
    const item = list.find((x) => x.id === id);
    if (item) item.status = status;
    return;
  }
  const { error } = await supabase.from(kind === 'story' ? 'stories' : 'proverbs').update({ status }).eq('id', id);
  if (error) throw new Error(error.message);
}
