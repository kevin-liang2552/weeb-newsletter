import { Router } from 'express';
import type { Topic } from '../../shared/types';

const router = Router();

const mockTopics: Topic[] = [
  { id: 'anime', label: 'Anime', sources: [] },
  { id: 'manga', label: 'Manga', sources: [] },
  { id: 'games', label: 'Games', sources: [] },
];

router.get('/', (_req, res) => {
  res.json(mockTopics);
});

export default router;
