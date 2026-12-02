/**
 * TechStack
 *
 * Lists the technologies covered by the roadmap and links to their documentation.
 * The resource map keeps each technology's destination and optional icon together.
 */
import { stack } from '../data/roadmap';
import { PageHeading } from '../components/common/PageHeading';

interface TechnologyResource {
  url: string;
  icon?: string;
}

// Documentation destinations and Simple Icons slugs for the technologies in the roadmap.
const technologyResources: Record<string, TechnologyResource> = {
  HTML5: {
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    icon: 'html5',
  },
  CSS3: {
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    icon: 'css3',
  },
  'JavaScript ES6+': {
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    icon: 'javascript',
  },
  'Browser APIs': {
    url: 'https://developer.mozilla.org/en-US/docs/Web/API',
    icon: 'webapi',
  },
  'Responsive design': {
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
  },
  TypeScript: {
    url: 'https://www.typescriptlang.org/docs/',
    icon: 'typescript',
  },
  React: {
    url: 'https://react.dev/learn',
    icon: 'react',
  },
  'Next.js': {
    url: 'https://nextjs.org/docs',
    icon: 'nextjs',
  },
  'Tailwind CSS': {
    url: 'https://tailwindcss.com/docs',
    icon: 'tailwindcss',
  },
  'TanStack Query': {
    url: 'https://tanstack.com/query/latest/docs/framework/react/overview',
  },
  'Redux Toolkit': {
    url: 'https://redux-toolkit.js.org/introduction/getting-started',
  },
  'React Router': {
    url: 'https://reactrouter.com/start/library/installation',
  },
  Zod: {
    url: 'https://zod.dev/',
    icon: 'zod',
  },
  'Node.js': {
    url: 'https://nodejs.org/docs/latest/api/',
    icon: 'nodejs',
  },
  'Express.js': {
    url: 'https://expressjs.com/',
    icon: 'express',
  },
  'REST APIs': {
    url: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
  },
  'Socket.IO': {
    url: 'https://socket.io/docs/v4/',
    icon: 'socketio',
  },
  'NestJS (later / optional)': {
    url: 'https://docs.nestjs.com/',
    icon: 'nestjs',
  },
  PostgreSQL: {
    url: 'https://www.postgresql.org/docs/',
    icon: 'postgresql',
  },
  SQL: {
    url: 'https://www.postgresql.org/docs/current/tutorial.html',
  },
  'Prisma or Drizzle': {
    url: 'https://orm.drizzle.team/docs/overview',
  },
  Redis: {
    url: 'https://redis.io/docs/latest/',
    icon: 'redis',
  },
  pgvector: {
    url: 'https://github.com/pgvector/pgvector',
    icon: 'postgresql',
  },
  'MongoDB (optional)': {
    url: 'https://www.mongodb.com/docs/',
    icon: 'mongodb',
  },
  'Vitest / Jest': {
    url: 'https://vitest.dev/guide/',
    icon: 'vitest',
  },
  'React Testing Library': {
    url: 'https://testing-library.com/docs/react-testing-library/intro/',
  },
  Supertest: {
    url: 'https://github.com/ladjs/supertest',
  },
  Playwright: {
    url: 'https://playwright.dev/docs/intro',
    icon: 'playwright',
  },
  ESLint: {
    url: 'https://eslint.org/docs/latest/',
    icon: 'eslint',
  },
  Prettier: {
    url: 'https://prettier.io/docs/',
    icon: 'prettier',
  },
  Git: {
    url: 'https://git-scm.com/doc',
    icon: 'git',
  },
  GitHub: {
    url: 'https://docs.github.com/',
    icon: 'github',
  },
  Linux: {
    url: 'https://www.kernel.org/doc/html/latest/',
    icon: 'linux',
  },
  Docker: {
    url: 'https://docs.docker.com/',
    icon: 'docker',
  },
  'Docker Compose': {
    url: 'https://docs.docker.com/compose/',
    icon: 'docker',
  },
  'GitHub Actions': {
    url: 'https://docs.github.com/en/actions',
    icon: 'githubactions',
  },
  AWS: {
    url: 'https://docs.aws.amazon.com/',
    icon: 'amazonaws',
  },
  WebSockets: {
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  },
  'RabbitMQ / Kafka': {
    url: 'https://www.rabbitmq.com/tutorials',
    icon: 'rabbitmq',
  },
  'OpenAI API': {
    url: 'https://platform.openai.com/docs/overview',
    icon: 'openai',
  },
  Embeddings: {
    url: 'https://platform.openai.com/docs/guides/embeddings',
  },
  RAG: {
    url: 'https://platform.openai.com/docs/guides/retrieval',
  },
  'LangChain / LangGraph': {
    url: 'https://docs.langchain.com/',
    icon: 'langchain',
  },
};

/**
 * Builds the Simple Icons CDN URL for a technology icon.
 */
function getTechnologyIconUrl(iconName: string) {
  return `https://cdn.simpleicons.org/${iconName}`;
}

export function TechStack() {
  return (
    <>
      <PageHeading
        kicker="TOOLS AND TECHNOLOGIES"
        title="Your engineering toolkit."
        description="The languages, frameworks and tools covered throughout the roadmap. Treat this as a reference map, not a checklist to rush through."
      />

      <div className="grid stack-grid">
        {stack.map(([category, technologies], categoryIndex) => {
          const categoryNumber = String(categoryIndex + 1).padStart(2, '0');

          return (
            <section className="card stack-card" key={category}>
              <div className="project-meta">
                <h2 className="card-title">{category}</h2>
                <span className="tag">{categoryNumber}</span>
              </div>

              <div className="stack-items">
                {technologies.map((technology) => {
                  const resource = technologyResources[technology];

                  // Every listed technology should have a destination in the resource map.
                  if (!resource) {
                    return (
                      <span className="stack-chip" key={technology}>
                        {technology}
                      </span>
                    );
                  }

                  return (
                    <a
                      className="stack-chip stack-link"
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      key={technology}
                    >
                      {resource.icon ? (
                        <img
                          className="tech-icon"
                          src={getTechnologyIconUrl(resource.icon)}
                          alt=""
                          loading="lazy"
                        />
                      ) : (
                        <span
                          className="tech-icon-fallback"
                          aria-hidden="true"
                        >
                          ◇
                        </span>
                      )}

                      <span>{technology}</span>
                      <span className="stack-external" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="card-subtitle stack-note">
        Some tools are alternatives or optional extensions. Follow the roadmap
        sequence rather than trying to learn every option at once.
      </p>
    </>
  );
}
