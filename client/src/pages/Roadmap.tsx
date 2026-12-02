/**
 * Roadmap page
 * Displays modules, topic groups and practical checkpoints in expandable sections.
 * It exists to explain the curriculum sequence; topic completion happens in Topic Tracker.
 */
import { useState } from 'react';
import { modules } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';
import { ProgressBar } from '../components/common/ProgressBar';

interface RoadmapProps {
  modulePercent: (index: number) => number;
  onOpenTracker: () => void;
}

export function Roadmap({ modulePercent, onOpenTracker }: RoadmapProps) {
  const [expanded, setExpanded] = useState<number[]>([0]);
  const toggle = (index: number) => setExpanded((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);

  return <>
    <PageHeading kicker="THE LEARNING PLAN" title="A roadmap from foundations to production." description="Work through the modules in sequence. Each module groups related topics and ends with a practical checkpoint." />
    <div className="module-list">
      {modules.map((module, index) => {
        const percent = modulePercent(index);
        const count = Object.values(module.groups).reduce((total, topics) => total + topics.length, 0);
        const isOpen = expanded.includes(index);
        return <section className="module-card" key={module.title}>
          <button className="module-top module-toggle-row" onClick={() => toggle(index)} aria-expanded={isOpen}>
            <span className="module-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="module-info"><strong>{module.title}</strong><small>{module.desc}</small></span>
            <span className="module-progress"><ProgressBar value={percent} /><small>{percent}% · {count} topics</small></span>
            <span className="module-toggle" aria-hidden="true"><span className={`module-toggle-chevron${isOpen ? " is-open" : ""}`} /></span>
          </button>
          {isOpen && <div className="module-details">
            {Object.entries(module.groups).map(([group, topics]) => <div key={group}><strong>{group}</strong><ul>{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></div>)}
            <div className="checkpoint"><strong>Practical checkpoint</strong><br />{module.checkpoint}</div>
          </div>}
        </section>;
      })}
    </div>
    <div className="section-head"><h2>Ready to mark progress?</h2></div>
    <p className="card-subtitle">Use Topic Tracker to mark individual topics as completed. Your overview and module progress update automatically.</p>
    <button className="primary-btn" onClick={onOpenTracker}>Open topic tracker →</button>
  </>;
}
