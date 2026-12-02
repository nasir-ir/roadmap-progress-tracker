/**
 * Roadmap
 *
 * Displays the learning modules, their topic groups and practical checkpoints.
 * This page explains the learning sequence; topic completion is handled in Topic Tracker.
 */
import { useState } from 'react';

import { modules } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';
import { ProgressBar } from '../components/common/ProgressBar';

interface RoadmapProps {
  modulePercent: (index: number) => number;
  onOpenTracker: () => void;
}

export function Roadmap({
  modulePercent,
  onOpenTracker,
}: RoadmapProps) {
  const [expandedModules, setExpandedModules] = useState<number[]>([0]);

  /**
   * Opens a closed module or closes an open one.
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

  return (
    <>
      <PageHeading
        kicker="THE LEARNING PLAN"
        title="A roadmap from foundations to production."
        description="Work through the modules in sequence. Each module groups related topics and ends with a practical checkpoint."
      />

      <div className="module-list">
        {modules.map((module, moduleIndex) => {
          const completionPercent = modulePercent(moduleIndex);
          const isExpanded = expandedModules.includes(moduleIndex);

          const topicCount = Object.values(module.groups).reduce(
            (total, topicsInGroup) => total + topicsInGroup.length,
            0,
          );

          const moduleNumber = String(moduleIndex + 1).padStart(2, '0');
          const chevronClassName = isExpanded
            ? 'module-toggle-chevron is-open'
            : 'module-toggle-chevron';

          return (
            <section className="module-card" key={module.title}>
              <button
                className="module-top module-toggle-row"
                onClick={() => toggleModule(moduleIndex)}
                aria-expanded={isExpanded}
              >
                <span className="module-number">{moduleNumber}</span>

                <span className="module-info">
                  <strong>{module.title}</strong>
                  <small>{module.desc}</small>
                </span>

                <span className="module-progress">
                  <ProgressBar value={completionPercent} />
                  <small>
                    {completionPercent}% · {topicCount} topics
                  </small>
                </span>

                <span className="module-toggle" aria-hidden="true">
                  <span className={chevronClassName} />
                </span>
              </button>

              {isExpanded && (
                <div className="module-details">
                  {Object.entries(module.groups).map(([groupName, topics]) => (
                    <div key={groupName}>
                      <strong>{groupName}</strong>

                      <ul>
                        {topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="checkpoint">
                    <strong>Practical checkpoint</strong>
                    <br />
                    {module.checkpoint}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="section-head">
        <h2>Ready to mark progress?</h2>
      </div>

      <p className="card-subtitle">
        Use Topic Tracker to mark individual topics as completed.
        Your overview and module progress update automatically.
      </p>

      <button className="primary-btn" onClick={onOpenTracker}>
        Open topic tracker →
      </button>
    </>
  );
}
