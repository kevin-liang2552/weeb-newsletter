export interface Post {
  id: string;
  title: string;
  url: string;
  source: string;
  topic: string;
  score: number;
  publishedAt: string;
  excerpt?: string;
}

export interface Source {
  id: string;
  name: string;
  url: string;
  type: 'rss' | 'scrape' | 'api';
}

export interface Topic {
  id: string;
  label: string;
  sources: Source[];
}
