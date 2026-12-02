/**
 * Projects
 *
 * Shows the portfolio projects that support the learning roadmap.
 * Each project has a feature checklist connected to the shared progress state.
 */
import { projects } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';
import { ProgressBar } from '../components/common/ProgressBar';

interface ProjectsProps {
  features: Record<number, boolean[]>;
  toggleFeature: (
    projectIndex: number,
    featureIndex: number,
    isComplete: boolean,
  ) => void;
}

export function Projects({
  features,
  toggleFeature,
}: ProjectsProps) {
  return (
    <>
      <PageHeading
        kicker="BUILD WHAT YOU LEARN"
        title="Turn knowledge into proof."
        description="These projects are designed to become portfolio pieces. Build them as you reach the relevant topics rather than trying to complete everything at once."
      />

      <div className="grid project-grid">
        {projects.map((project, projectIndex) => {
          const completedFeatures = features[projectIndex] ?? [];
          const completedCount = completedFeatures.filter(Boolean).length;
          const totalFeatureCount = project.features.length;

          const completionPercent = totalFeatureCount === 0
            ? 0
            : Math.round((completedCount / totalFeatureCount) * 100);

          return (
            <article className="card project-card" key={project.name}>
              <div className="project-banner" />

              <div className="project-body">
                <div className="project-meta">
                  <span className="tag">{project.level}</span>
                  <span className="stat-note">
                    {completedCount}/{totalFeatureCount} complete
                  </span>
                </div>

                <h2>{project.name}</h2>
                <p>{project.desc}</p>

                <div className="stack-items">
                  {project.stack.map((technology) => (
                    <span className="stack-chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-progress">
                  <span>FEATURE PROGRESS</span>
                  <strong>{completionPercent}%</strong>
                </div>

                <ProgressBar value={completionPercent} />

                <div className="feature-list">
                  {project.features.map((feature, featureIndex) => {
                    const isComplete = Boolean(
                      completedFeatures[featureIndex],
                    );

                    const rowClassName = isComplete
                      ? 'feature-row done'
                      : 'feature-row';

                    return (
                      <label className={rowClassName} key={feature}>
                        <input
                          type="checkbox"
                          checked={isComplete}
                          onChange={(event) => {
                            toggleFeature(
                              projectIndex,
                              featureIndex,
                              event.target.checked,
                            );
                          }}
                        />

                        <span>{feature}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
