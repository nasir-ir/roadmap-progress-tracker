/**
 * TechStack page
 * Groups the roadmap technologies into a quick reference.
 * It exists to show the overall toolset without requiring learners to browse every module.
 */
import { stack } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';

const documentation: Record<string, string> = {
  HTML5: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  CSS3: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'JavaScript ES6+': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  TypeScript: 'https://www.typescriptlang.org/docs/',
  React: 'https://react.dev/learn',
  'Next.js': 'https://nextjs.org/docs',
  'Tailwind CSS': 'https://tailwindcss.com/docs',
  'Node.js': 'https://nodejs.org/docs/latest/api/',
  'Express.js': 'https://expressjs.com/',
  PostgreSQL: 'https://www.postgresql.org/docs/',
  Redis: 'https://redis.io/docs/',
  Git: 'https://git-scm.com/doc',
  GitHub: 'https://docs.github.com/',
  Docker: 'https://docs.docker.com/',
  AWS: 'https://docs.aws.amazon.com/',
};

export function TechStack() {
  return <>
    <PageHeading kicker="TOOLS AND TECHNOLOGIES" title="Your engineering toolkit." description="The languages, frameworks and tools covered throughout the roadmap. Treat this as a reference map, not a checklist to rush through." />
    <div className="grid stack-grid">
      {(stack as readonly (readonly [string, readonly string[]])[]).map(([category, technologies], index) => <section className="card stack-card" key={category}>
        <div className="project-meta"><h2 className="card-title">{category}</h2><span className="tag">{String(index + 1).padStart(2, '0')}</span></div>
        <div className="stack-items">{technologies.map((technology) => documentation[technology]
          ? <a className="stack-chip stack-link" href={documentation[technology]} target="_blank" rel="noreferrer" key={technology}>{technology}<span className="stack-external">↗</span></a>
          : <span className="stack-chip" key={technology}>{technology}</span>)}</div>
      </section>)}
    </div>
    <p className="card-subtitle stack-note">Some tools are alternatives or optional extensions. Follow the roadmap sequence rather than trying to learn every option at once.</p>
  </>;
}
