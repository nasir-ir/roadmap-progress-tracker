/**
 * Overview page
 * Summarizes roadmap progress, weekly activity and suggested next steps.
 * It gives learners one place to understand their current progress and choose what to do next.
 */
import { useMemo } from 'react';
import { dsa, modules } from '../data/roadmap';
import type { View } from '../components/layout/Sidebar';
import { PageHeading } from '../components/common/PageHeading';
import { ProgressBar } from '../components/common/ProgressBar';
interface OverviewProps {
  progress: { topics: Record<string, boolean>; dsa: Record<number, boolean>; completionDates: Record<string, string> };
  completedTopics: number; totalTopics: number; totalPercent: number; modulePercent: (index: number) => number;
  projectFeatureCount: number; totalFeatures: number; onNavigate: (view: View) => void;
}
function localDateKey(date: Date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
export function Overview({ progress, completedTopics, totalTopics, totalPercent, modulePercent, projectFeatureCount, totalFeatures, onNavigate }: OverviewProps) {
  const startedModules = modules.filter((_, index) => modulePercent(index) > 0).length;
  const projectPercent = totalFeatures ? Math.round((projectFeatureCount / totalFeatures) * 100) : 0;
  const activity = useMemo(() => {
    const today = new Date(); const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday); date.setDate(monday.getDate() + index); const key = localDateKey(date);
      const count = Object.values(progress.completionDates).filter((value) => value && localDateKey(new Date(value)) === key).length;
      return { key, count, today: key === localDateKey(today), label: date.toLocaleDateString(undefined, { weekday: 'short' }) };
    });
  }, [progress.completionDates]);
  const maxActivity = Math.max(1, ...activity.map((day) => day.count));
  const nextModuleIndex = modules.findIndex((_, index) => modulePercent(index) < 100);
  const nextModule = nextModuleIndex < 0 ? null : modules[nextModuleIndex];
  const nextTopic = nextModule && Object.entries(nextModule.groups).flatMap(([, items], groupIndex) => items.map((name, topicIndex) => ({ name, id: `${nextModuleIndex}:${groupIndex}:${topicIndex}` }))).find((topic) => !progress.topics[topic.id]);
  const dsaCount = dsa.filter((_, index) => progress.dsa[index]).length;
  return <>
    <PageHeading kicker="YOUR LEARNING WORKSPACE" title="Build your engineering skills." description="A practical path from web foundations to production-ready full-stack development." extra={<span className="date-pill">NODE.JS SPECIALIZATION · V2.0</span>} />
    <div className="grid stats-grid">
      <article className="card"><span className="stat-icon">◉</span><div className="stat-label">Overall topic progress</div><div className="stat-value">{totalPercent}%</div><div className="stat-note">Across all 11 modules</div></article>
      <article className="card"><span className="stat-icon">✓</span><div className="stat-label">Topics completed</div><div className="stat-value">{completedTopics}<span className="stat-denominator"> / {totalTopics}</span></div><div className="stat-note">Validated learning items</div></article>
      <article className="card"><span className="stat-icon">⌁</span><div className="stat-label">Modules started</div><div className="stat-value">{startedModules}<span className="stat-denominator"> / 11</span></div><div className="stat-note">At least one topic completed</div></article>
      <article className="card"><span className="stat-icon">▣</span><div className="stat-label">Project features</div><div className="stat-value">{projectFeatureCount}<span className="stat-denominator"> / {totalFeatures}</span></div><div className="stat-note">{projectPercent}% project checklist progress</div></article>
    </div>
    <div className="grid overview-grid">
      <section className="card"><h2 className="card-title">Roadmap progress</h2><div className="card-subtitle">Your overall progress is calculated from completed topics in the Tracker.</div><div className="progress-big">{totalPercent}<span>%</span></div><ProgressBar value={totalPercent} /><div className="progress-meta"><span>{completedTopics} topics completed</span><span>{totalTopics - completedTopics} remaining</span></div><div className="section-head"><h2>Module breakdown</h2><span>TOPIC COMPLETION</span></div><div className="module-bars">{modules.map((module, index) => <div className="module-bar-row" key={module.title}><span>{String(index + 1).padStart(2, '0')} · {module.title}</span><div className="mini-track"><div className="mini-fill" style={{ width: `${modulePercent(index)}%` }} /></div><em>{modulePercent(index)}%</em></div>)}</div></section>
      <section className="card"><h2 className="card-title">Your learning direction</h2><div className="card-subtitle">The core stack and supporting engineering tracks.</div><div className="section-head"><h2>Primary stack</h2><span>CORE</span></div><div className="stack-items">{['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker', 'AWS'].map((tech) => <span className={`stack-chip ${['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'].includes(tech) ? 'primary' : ''}`} key={tech}>{tech}</span>)}</div><div className="section-head"><h2>Continuous tracks</h2><span>ONGOING</span></div><div className="module-bars"><div className="module-bar-row"><span>DSA · Java</span><div className="mini-track"><div className="mini-fill" style={{ width: `${(dsaCount / dsa.length) * 100}%` }} /></div><em>{dsaCount}/{dsa.length}</em></div><div className="module-bar-row"><span>Computer science</span><div className="mini-track"><div className="mini-fill" style={{ width: `${modulePercent(8)}%` }} /></div><em>Ongoing</em></div><div className="module-bar-row"><span>System design</span><div className="mini-track"><div className="mini-fill" style={{ width: `${modulePercent(8)}%` }} /></div><em>Ongoing</em></div></div><div className="section-head"><h2>Suggested next step</h2></div><p className="card-subtitle">{nextModule ? `Continue ${nextModule.title}. First up: ${nextTopic?.name ?? 'Review the checkpoint'}.` : 'All roadmap topics are marked complete. Review your projects and keep practicing.'}</p><button className="primary-btn" onClick={() => onNavigate('tracker')}>Open topic tracker →</button></section>
    </div>
    <section className="card weekly-card"><div className="weekly-head"><div><h2 className="card-title">This week</h2><div className="card-subtitle">Roadmap topics you completed this week</div></div><div className="weekly-total"><strong>{activity.reduce((sum, day) => sum + day.count, 0)}</strong><span>COMPLETED</span></div></div><div className="weekly-chart" role="img" aria-label="Daily topic completions this week">{activity.map((day) => <div className="weekly-day" key={day.key}><div className="weekly-bar-wrap"><span className="weekly-count">{day.count || ''}</span><div className={`weekly-bar ${day.today ? 'today' : ''}`} style={{ height: `${day.count ? Math.max(8, (day.count / maxActivity) * 100) : 4}%` }} /></div><span className={`weekly-label ${day.today ? 'today' : ''}`}>{day.label}</span></div>)}</div><p className="weekly-footnote">Activity tracking starts when this feature is installed. Your existing completed topics stay intact; earlier completion dates cannot be reconstructed.</p></section>
    <div className="section-head"><h2>Quick access</h2><span>JUMP BACK IN</span></div><div className="grid quick-grid"><button className="quick-link" onClick={() => onNavigate('roadmap')}><span><strong>Explore the roadmap</strong><small>Review modules, prerequisites and checkpoints</small></span><span className="arrow">↗</span></button><button className="quick-link" onClick={() => onNavigate('projects')}><span><strong>Work on your projects</strong><small>Track deliverables across four portfolio projects</small></span><span className="arrow">↗</span></button></div>
  </>;
}
