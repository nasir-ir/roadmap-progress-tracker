/**
 * Overview
 *
 * Summarizes learning progress, weekly activity and the next suggested action.
 * It gives the learner a quick picture of where they are and what to work on next.
 */
import { useMemo } from 'react';

import { dsa, modules } from '../data/roadmap';
import type { View } from '../components/layout/Sidebar';
import { PageHeading } from '../components/common/PageHeading';
import { ProgressBar } from '../components/common/ProgressBar';

interface OverviewProps {
  progress: {
    topics: Record<string, boolean>;
    dsa: Record<number, boolean>;
    completionDates: Record<string, string>;
  };
  completedTopics: number;
  totalTopics: number;
  totalPercent: number;
  modulePercent: (index: number) => number;
  projectFeatureCount: number;
  totalFeatures: number;
  onNavigate: (view: View) => void;
}

interface DailyActivity {
  key: string;
  label: string;
  count: number;
  isToday: boolean;
}

/**
 * Converts a date into a local YYYY-MM-DD key.
 * Using local date parts keeps the weekly chart aligned with the user's timezone.
 */
function getLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Returns the seven dates in the current week, starting on Monday,
 * with the number of topics completed on each date.
 */
function getWeeklyActivity(completionDates: Record<string, string>): DailyActivity[] {
  const today = new Date();

  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  // JavaScript treats Sunday as day 0. This converts the week to Monday-first.
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);

  const activity: DailyActivity[] = [];

  for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + dayOffset);

    const dateKey = getLocalDateKey(date);

    const completedCount = Object.values(completionDates).filter((completedAt) => {
      if (!completedAt) {
        return false;
      }

      const completionDate = new Date(completedAt);
      return getLocalDateKey(completionDate) === dateKey;
    }).length;

    activity.push({
      key: dateKey,
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
      count: completedCount,
      isToday: dateKey === getLocalDateKey(today),
    });
  }

  return activity;
}

/**
 * Finds the first incomplete topic in the first incomplete module.
 */
function getNextTopic(
  moduleIndex: number,
  moduleGroups: Record<string, string[]>,
  completedTopics: Record<string, boolean>,
) {
  const topicGroups = Object.entries(moduleGroups);

  for (let groupIndex = 0; groupIndex < topicGroups.length; groupIndex += 1) {
    const [, topicNames] = topicGroups[groupIndex];

    for (let topicIndex = 0; topicIndex < topicNames.length; topicIndex += 1) {
      const topicId = `${moduleIndex}:${groupIndex}:${topicIndex}`;

      if (!completedTopics[topicId]) {
        return topicNames[topicIndex];
      }
    }
  }

  return undefined;
}

export function Overview({
  progress,
  completedTopics,
  totalTopics,
  totalPercent,
  modulePercent,
  projectFeatureCount,
  totalFeatures,
  onNavigate,
}: OverviewProps) {
  const startedModules = modules.filter((_, moduleIndex) => {
    return modulePercent(moduleIndex) > 0;
  }).length;

  const projectPercent = totalFeatures === 0
    ? 0
    : Math.round((projectFeatureCount / totalFeatures) * 100);

  const weeklyActivity = useMemo(() => {
    return getWeeklyActivity(progress.completionDates);
  }, [progress.completionDates]);

  const weeklyTotal = weeklyActivity.reduce((total, day) => {
    return total + day.count;
  }, 0);

  const maximumDailyActivity = Math.max(
    1,
    ...weeklyActivity.map((day) => day.count),
  );

  const nextModuleIndex = modules.findIndex((_, moduleIndex) => {
    return modulePercent(moduleIndex) < 100;
  });

  const nextModule = nextModuleIndex === -1
    ? undefined
    : modules[nextModuleIndex];

  const nextTopic = nextModule
    ? getNextTopic(
      nextModuleIndex,
      nextModule.groups,
      progress.topics,
    )
    : undefined;

  const completedDsaTopics = dsa.filter((_, topicIndex) => {
    return Boolean(progress.dsa[topicIndex]);
  }).length;

  const dsaPercent = dsa.length === 0
    ? 0
    : Math.round((completedDsaTopics / dsa.length) * 100);

  const primaryTechnologies = [
    'React',
    'TypeScript',
    'Node.js',
    'Express',
    'PostgreSQL',
  ];

  const supportingTechnologies = [
    'Redis',
    'Docker',
    'AWS',
  ];

  return (
    <>
      <PageHeading
        kicker="YOUR LEARNING WORKSPACE"
        title="Build your engineering skills."
        description="A practical path from web foundations to production-ready full-stack development."
        extra={
          <span className="date-pill">
            NODE.JS SPECIALIZATION · V2.0
          </span>
        }
      />

      <div className="grid stats-grid">
        <article className="card">
          <span className="stat-icon">◉</span>
          <div className="stat-label">Overall topic progress</div>
          <div className="stat-value">{totalPercent}%</div>
          <div className="stat-note">Across all {modules.length} modules</div>
        </article>

        <article className="card">
          <span className="stat-icon">✓</span>
          <div className="stat-label">Topics completed</div>
          <div className="stat-value">
            {completedTopics}
            <span className="stat-denominator"> / {totalTopics}</span>
          </div>
          <div className="stat-note">Validated learning items</div>
        </article>

        <article className="card">
          <span className="stat-icon">⌁</span>
          <div className="stat-label">Modules started</div>
          <div className="stat-value">
            {startedModules}
            <span className="stat-denominator"> / {modules.length}</span>
          </div>
          <div className="stat-note">At least one topic completed</div>
        </article>

        <article className="card">
          <span className="stat-icon">▣</span>
          <div className="stat-label">Project features</div>
          <div className="stat-value">
            {projectFeatureCount}
            <span className="stat-denominator"> / {totalFeatures}</span>
          </div>
          <div className="stat-note">
            {projectPercent}% project checklist progress
          </div>
        </article>
      </div>

      <div className="grid overview-grid">
        <section className="card">
          <h2 className="card-title">Roadmap progress</h2>
          <div className="card-subtitle">
            Your overall progress is calculated from completed topics in the Tracker.
          </div>

          <div className="progress-big">
            {totalPercent}<span>%</span>
          </div>

          <ProgressBar value={totalPercent} />

          <div className="progress-meta">
            <span>{completedTopics} topics completed</span>
            <span>{totalTopics - completedTopics} remaining</span>
          </div>

          <div className="section-head">
            <h2>Module breakdown</h2>
            <span>TOPIC COMPLETION</span>
          </div>

          <div className="module-bars">
            {modules.map((module, moduleIndex) => {
              const completionPercent = modulePercent(moduleIndex);
              const moduleNumber = String(moduleIndex + 1).padStart(2, '0');

              return (
                <div className="module-bar-row" key={module.title}>
                  <span>
                    {moduleNumber} · {module.title}
                  </span>

                  <div className="mini-track">
                    <div
                      className="mini-fill"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>

                  <em>{completionPercent}%</em>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">Your learning direction</h2>
          <div className="card-subtitle">
            The core stack and supporting engineering tracks.
          </div>

          <div className="section-head">
            <h2>Primary stack</h2>
            <span>CORE</span>
          </div>

          <div className="stack-items">
            {primaryTechnologies.map((technology) => (
              <span className="stack-chip primary" key={technology}>
                {technology}
              </span>
            ))}

            {supportingTechnologies.map((technology) => (
              <span className="stack-chip" key={technology}>
                {technology}
              </span>
            ))}
          </div>

          <div className="section-head">
            <h2>Continuous tracks</h2>
            <span>ONGOING</span>
          </div>

          <div className="module-bars">
            <div className="module-bar-row">
              <span>DSA · Java</span>

              <div className="mini-track">
                <div
                  className="mini-fill"
                  style={{ width: `${dsaPercent}%` }}
                />
              </div>

              <em>{completedDsaTopics}/{dsa.length}</em>
            </div>

            <div className="module-bar-row">
              <span>Computer science</span>

              <div className="mini-track">
                <div
                  className="mini-fill"
                  style={{ width: `${modulePercent(8)}%` }}
                />
              </div>

              <em>Ongoing</em>
            </div>

            <div className="module-bar-row">
              <span>System design</span>

              <div className="mini-track">
                <div
                  className="mini-fill"
                  style={{ width: `${modulePercent(8)}%` }}
                />
              </div>

              <em>Ongoing</em>
            </div>
          </div>

          <div className="section-head">
            <h2>Suggested next step</h2>
          </div>

          <p className="card-subtitle">
            {nextModule
              ? `Continue ${nextModule.title}. First up: ${nextTopic ?? 'Review the checkpoint'}.`
              : 'All roadmap topics are marked complete. Review your projects and keep practicing.'}
          </p>

          <button
            className="primary-btn"
            onClick={() => onNavigate('tracker')}
          >
            Open topic tracker →
          </button>
        </section>
      </div>

      <section className="card weekly-card">
        <div className="weekly-head">
          <div>
            <h2 className="card-title">This week</h2>
            <div className="card-subtitle">
              Roadmap topics you completed this week
            </div>
          </div>

          <div className="weekly-total">
            <strong>{weeklyTotal}</strong>
            <span>COMPLETED</span>
          </div>
        </div>

        <div
          className="weekly-chart"
          role="img"
          aria-label="Daily topic completions this week"
        >
          {weeklyActivity.map((day) => {
            const barHeight = day.count === 0
              ? 4
              : Math.max(8, (day.count / maximumDailyActivity) * 100);

            const barClassName = day.isToday
              ? 'weekly-bar today'
              : 'weekly-bar';

            const labelClassName = day.isToday
              ? 'weekly-label today'
              : 'weekly-label';

            return (
              <div className="weekly-day" key={day.key}>
                <div className="weekly-bar-wrap">
                  <span className="weekly-count">
                    {day.count || ''}
                  </span>

                  <div
                    className={barClassName}
                    style={{ height: `${barHeight}%` }}
                  />
                </div>

                <span className={labelClassName}>
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>

        <p className="weekly-footnote">
          Activity tracking starts when this feature is installed. Your existing
          completed topics stay intact; earlier completion dates cannot be reconstructed.
        </p>
      </section>

      <div className="section-head">
        <h2>Quick access</h2>
        <span>JUMP BACK IN</span>
      </div>

      <div className="grid quick-grid">
        <button
          className="quick-link"
          onClick={() => onNavigate('roadmap')}
        >
          <span>
            <strong>Explore the roadmap</strong>
            <small>Review modules, prerequisites and checkpoints</small>
          </span>

          <span className="arrow">↗</span>
        </button>

        <button
          className="quick-link"
          onClick={() => onNavigate('projects')}
        >
          <span>
            <strong>Work on your projects</strong>
            <small>Track deliverables across four portfolio projects</small>
          </span>

          <span className="arrow">↗</span>
        </button>
      </div>
    </>
  );
}
