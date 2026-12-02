/**
 * TopicTracker
 *
 * Provides the searchable checklist used to record topic-level learning progress.
 * The visible topics are derived from the roadmap and the current search/filter settings.
 */
import { useMemo, useState } from 'react';

import { modules } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';

interface Topic {
  id: string;
  name: string;
  module: number;
  group: string;
}

interface TopicTrackerProps {
  topics: Topic[];
  completedTopics: number;
  totalTopics: number;
  progress: {
    topics: Record<string, boolean>;
  };
  toggleTopic: (topicId: string, isComplete: boolean) => void;
  modulePercent: (index: number) => number;
}

type TopicFilter = 'all' | 'incomplete' | 'completed';

export function TopicTracker({
  topics,
  completedTopics,
  totalTopics,
  progress,
  toggleTopic,
  modulePercent,
}: TopicTrackerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<TopicFilter>('all');
  const [expandedModules, setExpandedModules] = useState<number[]>([0]);

  /**
   * Returns only topics that match both the search term and selected filter.
   */
  const visibleTopics = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return topics.filter((topic) => {
      const moduleName = modules[topic.module]?.title ?? '';
      const matchesSearch = (
        topic.name.toLowerCase().includes(normalizedSearch)
        || topic.group.toLowerCase().includes(normalizedSearch)
        || moduleName.toLowerCase().includes(normalizedSearch)
      );

      const isComplete = Boolean(progress.topics[topic.id]);

      let matchesFilter = true;

      if (selectedFilter === 'completed') {
        matchesFilter = isComplete;
      } else if (selectedFilter === 'incomplete') {
        matchesFilter = !isComplete;
      }

      return matchesSearch && matchesFilter;
    });
  }, [topics, searchTerm, selectedFilter, progress.topics]);

  // A Set makes it quick to check whether each roadmap topic should be displayed.
  const visibleTopicIds = new Set(
    visibleTopics.map((topic) => topic.id),
  );

  /**
   * Opens or closes one module in the tracker.
   */
  function toggleModule(moduleIndex: number) {
    setExpandedModules((currentModules) => {
      const isAlreadyExpanded = currentModules.includes(moduleIndex);

      if (isAlreadyExpanded) {
        return currentModules.filter((index) => index !== moduleIndex);
      }

      return [...currentModules, moduleIndex];
    });
  }

  const shouldForceModulesOpen = searchTerm.length > 0
    || selectedFilter !== 'all';

  return (
    <>
      <PageHeading
        kicker="YOUR PROGRESS, TOPIC BY TOPIC"
        title="Make every learning session count."
        description="Search the curriculum, filter what remains and mark a topic complete when you can explain or use it—not just because you watched a video."
        extra={
          <span className="date-pill">
            {completedTopics} / {totalTopics} COMPLETED
          </span>
        }
      />

      <div className="tracker-controls">
        <input
          className="search-input"
          type="search"
          placeholder="Search topics, groups or modules…"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Search topics"
        />

        <select
          className="filter-select"
          value={selectedFilter}
          onChange={(event) => {
            setSelectedFilter(event.target.value as TopicFilter);
          }}
          aria-label="Filter topics"
        >
          <option value="all">All topics</option>
          <option value="incomplete">Not completed</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {modules.map((module, moduleIndex) => {
        const moduleTopics = visibleTopics.filter((topic) => {
          return topic.module === moduleIndex;
        });

        if (moduleTopics.length === 0) {
          return null;
        }

        const isExpanded = expandedModules.includes(moduleIndex)
          || shouldForceModulesOpen;

        const moduleNumber = String(moduleIndex + 1).padStart(2, '0');
        const chevronClassName = isExpanded
          ? 'chevron is-open'
          : 'chevron';

        return (
          <section className="tracker-module" key={module.title}>
            <button
              className="tracker-module-head"
              onClick={() => toggleModule(moduleIndex)}
              aria-expanded={isExpanded}
            >
              <span className="module-number">{moduleNumber}</span>
              <strong>{module.title}</strong>

              <small>
                {modulePercent(moduleIndex)}% complete · {moduleTopics.length} shown
              </small>

              <span
                className={chevronClassName}
                aria-hidden="true"
              />
            </button>

            {isExpanded && (
              <div>
                {Object.entries(module.groups).map(([groupName, topicNames], groupIndex) => {
                  const groupTopics = topicNames
                    .map((topicName, topicIndex) => ({
                      name: topicName,
                      id: `${moduleIndex}:${groupIndex}:${topicIndex}`,
                    }))
                    .filter((topic) => visibleTopicIds.has(topic.id));

                  if (groupTopics.length === 0) {
                    return null;
                  }

                  return (
                    <div className="topic-group" key={groupName}>
                      <div className="topic-group-title">
                        {groupName}
                      </div>

                      {groupTopics.map((topic) => {
                        const isComplete = Boolean(
                          progress.topics[topic.id],
                        );

                        const rowClassName = isComplete
                          ? 'topic-row done'
                          : 'topic-row';

                        return (
                          <label className={rowClassName} key={topic.id}>
                            <input
                              type="checkbox"
                              checked={isComplete}
                              onChange={(event) => {
                                toggleTopic(topic.id, event.target.checked);
                              }}
                            />

                            <span>{topic.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}

      {visibleTopics.length === 0 && (
        <div className="empty-state">
          <strong>No matching topics.</strong>
          Try a different search term or filter.
        </div>
      )}
    </>
  );
}
