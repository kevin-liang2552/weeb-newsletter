import type { Post, Topic } from '../shared/types';

export async function fetchFeed(): Promise<Post[]> {
  const res = await fetch('/api/feed');
  if (!res.ok) throw new Error('Failed to fetch feed');
  return res.json();
}

export async function fetchTopics(): Promise<Topic[]> {
  const res = await fetch('/api/topics');
  if (!res.ok) throw new Error('Failed to fetch topics');
  return res.json();
}
