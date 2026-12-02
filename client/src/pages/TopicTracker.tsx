/**
 * TopicTracker page
 * Provides searchable, filterable completion checklists for roadmap topics.
 * It exists as the main interface for recording learning progress at topic level.
 */
import { useMemo, useState } from 'react';
import { modules } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';

interface TopicTrackerProps {
  topics: { id: string; name: string; module: number; group: string }[];
  completedTopics: number;
  totalTopics: number;
  progress: { topics: Record<string, boolean> };
  toggleTopic: (id: string, checked: boolean) => void;
  modulePercent: (index: number) => number;
}

export function TopicTracker({ topics, completedTopics, totalTopics, progress, toggleTopic, modulePercent }: TopicTrackerProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState<number[]>([0]);

  const visibleTopics = useMemo(() => topics.filter((topic) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = topic.name.toLowerCase().includes(term) || topic.group.toLowerCase().includes(term) || modules[topic.module].title.toLowerCase().includes(term);
    const complete = Boolean(progress.topics[topic.id]);
    const matchesFilter = filter === 'all' || (filter === 'completed' ? complete : !complete);
    return matchesSearch && matchesFilter;
  }), [topics, search, filter, progress.topics]);
  const visibleIds = new Set(visibleTopics.map((topic) => topic.id));
  const toggle = (index: number) => setExpanded((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);

  return <>
    <PageHeading kicker="YOUR PROGRESS, TOPIC BY TOPIC" title="Make every learning session count." description="Search the curriculum, filter what remains and mark a topic complete when you can explain or use it—not just because you watched a video." extra={<span className="date-pill">{completedTopics} / {totalTopics} COMPLETED</span>} />
    <div className="tracker-controls">
      <input className="search-input" type="search" placeholder="Search topics, groups or modules…" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search topics" />
      <select className="filter-select" value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter topics">
        <option value="all">All topics</option><option value="incomplete">Not completed</option><option value="completed">Completed</option>
      </select>
    </div>
    {modules.map((module, moduleIndex) => {
      const moduleTopics = topics.filter((topic) => topic.module === moduleIndex && visibleIds.has(topic.id));
      if (!moduleTopics.length) return null;
      const isOpen = expanded.includes(moduleIndex) || search.length > 0 || filter !== 'all';
      return <section className="tracker-module" key={module.title}>
        <button className="tracker-module-head" onClick={() => toggle(moduleIndex)} aria-expanded={isOpen}>
          <span className="module-number">{String(moduleIndex + 1).padStart(2, '0')}</span><strong>{module.title}</strong>
          <small>{modulePercent(moduleIndex)}% complete · {moduleTopics.length} shown</small><span className={isOpen ? "chevron is-open" : "chevron"} aria-hidden="true" />
        </button>
        {isOpen && Object.entries(module.groups).map(([group, names], groupIndex) => {
          const groupTopics = names.map((name, topicIndex) => ({ id: moduleIndex + ':' + groupIndex + ':' + topicIndex, name })).filter((topic) => visibleIds.has(topic.id));
          if (!groupTopics.length) return null;
          return <div className="topic-group" key={group}>
            <div className="topic-group-title">{group}</div>
            {groupTopics.map((topic) => {
              const checked = Boolean(progress.topics[topic.id]);
              return <label className={checked ? 'topic-row done' : 'topic-row'} key={topic.id}>
                <input type="checkbox" checked={checked} onChange={(event) => toggleTopic(topic.id, event.target.checked)} /><span>{topic.name}</span>
              </label>;
            })}
          </div>;
        })}
      </section>;
    })}
    {visibleTopics.length === 0 && <div className="empty-state"><strong>No matching topics.</strong>Try a different search term or filter.</div>}
  </>;
}
