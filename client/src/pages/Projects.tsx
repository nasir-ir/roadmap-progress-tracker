/**
 * Projects page
 * Presents portfolio projects with feature-level completion checklists.
 * It exists to connect the curriculum with practical, demonstrable engineering work.
 */
import { projects } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';
import { ProgressBar } from '../components/common/ProgressBar';

interface ProjectsProps {
  features: Record<number, boolean[]>;
  toggleFeature: (projectIndex: number, featureIndex: number, checked: boolean) => void;
}

export function Projects({ features, toggleFeature }: ProjectsProps) {
  return <>
    <PageHeading kicker="BUILD WHAT YOU LEARN" title="Turn knowledge into proof." description="These projects are designed to become portfolio pieces. Build them as you reach the relevant topics rather than trying to complete everything at once." />
    <div className="grid project-grid">
      {projects.map((project, projectIndex) => {
        const completed = (features[projectIndex] || []).filter(Boolean).length;
        const percent = Math.round((completed / project.features.length) * 100);
        return <article className="card project-card" key={project.name}>
          <div className="project-banner" />
          <div className="project-body">
            <div className="project-meta"><span className="tag">{project.level}</span><span className="stat-note">{completed}/{project.features.length} complete</span></div>
            <h2>{project.name}</h2><p>{project.desc}</p>
            <div className="stack-items">{project.stack.map((technology) => <span className="stack-chip" key={technology}>{technology}</span>)}</div>
            <div className="project-progress"><span>FEATURE PROGRESS</span><strong>{percent}%</strong></div>
            <ProgressBar value={percent} />
            <div className="feature-list">{project.features.map((feature, featureIndex) => {
              const checked = Boolean(features[projectIndex]?.[featureIndex]);
              return <label className={checked ? 'feature-row done' : 'feature-row'} key={feature}>
                <input type="checkbox" checked={checked} onChange={(event) => toggleFeature(projectIndex, featureIndex, event.target.checked)} /><span>{feature}</span>
              </label>;
            })}</div>
          </div>
        </article>;
      })}
    </div>
  </>;
}
