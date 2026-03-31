import React from 'react';
import type { Post } from '../../shared/types';

interface Props {
  post: Post;
}

function PostCard({ post }: Props) {
  return (
    <article className="post-card">
      <div className="post-meta">
        <span className="post-source">{post.source}</span>
        <span className="post-topic">{post.topic}</span>
      </div>
      <h2 className="post-title">
        <a href={post.url} target="_blank" rel="noopener noreferrer">
          {post.title}
        </a>
      </h2>
      {post.excerpt && <p className="post-excerpt">{post.excerpt}</p>}
      <div className="post-footer">
        <span className="post-score">Score: {post.score}</span>
        <time className="post-date">{new Date(post.publishedAt).toLocaleDateString()}</time>
      </div>
    </article>
  );
}

export default PostCard;
