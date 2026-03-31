import { Router } from 'express';
import type { Post } from '../../shared/types';

const router = Router();

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Spring 2026 anime season preview',
    url: 'https://example.com/post/1',
    source: 'MyAnimeList',
    topic: 'anime',
    score: 98,
    publishedAt: new Date().toISOString(),
    excerpt: 'A breakdown of every new show airing this season and which ones are worth watching.',
  },
  {
    id: '2',
    title: 'Dungeon Meshi volume 14 review',
    url: 'https://example.com/post/2',
    source: 'MangaDex',
    topic: 'manga',
    score: 91,
    publishedAt: new Date().toISOString(),
    excerpt: 'The finale chapter hits harder than expected — a satisfying conclusion to a great run.',
  },
  {
    id: '3',
    title: 'Elden Ring DLC expansion discussion',
    url: 'https://example.com/post/3',
    source: 'Reddit',
    topic: 'games',
    score: 87,
    publishedAt: new Date().toISOString(),
    excerpt: 'Community roundup of the most interesting builds and lore discoveries.',
  },
];

router.get('/', (_req, res) => {
  res.json(mockPosts);
});

export default router;
