import React, { useEffect, useState } from 'react';
import type { Post, Topic } from '../../shared/types';
import { fetchFeed, fetchTopics } from '../api';
import PostCard from '../components/PostCard';
import TopicFilter from '../components/TopicFilter';

function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchFeed(), fetchTopics()]).then(([feedData, topicsData]) => {
      setPosts(feedData);
      setTopics(topicsData);
      setLoading(false);
    });
  }, []);

  const filteredPosts = activeTopic
    ? posts.filter((p) => p.topic === activeTopic)
    : posts;

  if (loading) return <div className="loading">Loading feed...</div>;

  return (
    <div className="feed-page">
      <TopicFilter topics={topics} activeTopic={activeTopic} onSelect={setActiveTopic} />
      <div className="feed">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default FeedPage;
