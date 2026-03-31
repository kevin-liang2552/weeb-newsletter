import React from 'react';
import type { Topic } from '../../shared/types';

interface Props {
  topics: Topic[];
  activeTopic: string | null;
  onSelect: (topicId: string | null) => void;
}

function TopicFilter({ topics, activeTopic, onSelect }: Props) {
  return (
    <nav className="topic-filter">
      <button
        className={`topic-btn${activeTopic === null ? ' active' : ''}`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {topics.map((topic) => (
        <button
          key={topic.id}
          className={`topic-btn${activeTopic === topic.id ? ' active' : ''}`}
          onClick={() => onSelect(topic.id)}
        >
          {topic.label}
        </button>
      ))}
    </nav>
  );
}

export default TopicFilter;
