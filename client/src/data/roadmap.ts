/**
 * Roadmap Data
 *
 * Contains the learning modules, project checklists and technology categories
 * displayed throughout the application.
 *
 * Keep the order of modules, groups and topics stable. Progress is currently
 * stored using their indexes, so reordering these items can affect saved progress.
 */
interface RoadmapModule {
  title: string;
  desc: string;
  groups: Record<string, string[]>;
  checkpoint: string;
}

export const modules: RoadmapModule[] =
[
  {
    title: 'Web Development Foundations',
    desc: 'Build a strong understanding of the browser, HTML, CSS and the development environment.',
    groups: {
      'Development environment': [
        'VS Code setup and extensions',
        'Node.js installation and version management',
        'npm fundamentals',
        'Terminal and command-line basics',
        'File system navigation',
        'Git installation and configuration',
        'GitHub account and SSH setup',
        'Project folder organization',
        'Browser developer tools'
      ],
      'HTML': [
        'HTML document structure',
        'Semantic HTML',
        'Headings, paragraphs and text elements',
        'Links, images and media',
        'Lists and tables',
        'Forms and input elements',
        'Form validation',
        'Accessibility fundamentals',
        'SEO fundamentals and metadata',
        'ARIA basics'
      ],
      'CSS': [
        'Selectors and specificity',
        'Box model',
        'Display and positioning',
        'Flexbox',
        'CSS Grid',
        'Responsive design',
        'Media queries',
        'Units and sizing',
        'Pseudo-classes and pseudo-elements',
        'Transitions and animations',
        'CSS variables',
        'CSS architecture and organization',
        'Mobile-first development'
      ],
      'Browser fundamentals': [
        'DOM and DOM manipulation',
        'Browser rendering pipeline',
        'CSSOM',
        'Event propagation',
        'Event delegation',
        'LocalStorage and SessionStorage',
        'Cookies',
        'Same-origin policy',
        'Browser caching',
        'Accessibility tree concepts'
      ]
    },
    checkpoint: 'Build a responsive multi-page website with semantic HTML, accessible forms, mobile and desktop layouts, and no CSS framework.'
  },
  {
    title: 'JavaScript and TypeScript',
    desc: 'Master the language fundamentals shared by your frontend and Node.js backend.',
    groups: {
      'JavaScript fundamentals': [
        'Variables: let, const and scope',
        'Primitive and reference types',
        'Type coercion',
        'Operators and expressions',
        'Conditionals and loops',
        'Functions and arrow functions',
        'Arrays and objects',
        'Destructuring',
        'Spread and rest operators',
        'Template literals',
        'Array methods: map, filter, reduce, find, some, every',
        'Map, Set, WeakMap and WeakSet',
        'Error handling and try/catch'
      ],
      'Intermediate and advanced JavaScript': [
        'Execution context',
        'Call stack',
        'Scope and lexical environment',
        'Closures',
        'Hoisting',
        'this keyword',
        'Prototypes and prototypal inheritance',
        'Classes and inheritance',
        'Higher-order functions',
        'Callback functions',
        'Pure functions',
        'Immutability',
        'Modules and imports/exports',
        'Garbage collection and memory basics'
      ],
      'Asynchronous JavaScript': [
        'Synchronous vs asynchronous execution',
        'Callbacks',
        'Promises',
        'Promise chaining',
        'Promise combinators',
        'Async/await',
        'Event loop',
        'Microtasks and macrotasks',
        'Fetch API',
        'AbortController',
        'Asynchronous error handling',
        'Concurrent vs sequential execution'
      ],
      'TypeScript': [
        'Type annotations',
        'Primitive and object types',
        'Arrays and tuples',
        'Interfaces and type aliases',
        'Union and intersection types',
        'Type narrowing',
        'Literal types',
        'Enums and alternatives',
        'Optional properties',
        'Function typing',
        'Generics',
        'Utility types: Pick, Omit, Partial, Required, Record',
        'Type guards',
        'Discriminated unions',
        'unknown, never and any',
        'Modules and namespaces',
        'tsconfig',
        'Strict mode',
        'Declaration files and third-party typings'
      ]
    },
    checkpoint: 'Build a vanilla JavaScript application, consume a public REST API, then convert the application to TypeScript. Explain closures, prototypes and the event loop.'
  },
  {
    title: 'Frontend Engineering',
    desc: 'Move from writing components to designing maintainable, accessible frontend applications.',
    groups: {
      'React fundamentals': [
        'React mental model',
        'JSX',
        'Functional components',
        'Props and state',
        'Event handling',
        'Conditional rendering',
        'Lists and keys',
        'Controlled and uncontrolled components',
        'Forms and validation',
        'Component composition',
        'Lifting state up',
        'Context API',
        'useState',
        'useEffect',
        'useRef',
        'useMemo',
        'useCallback',
        'useReducer',
        'Custom hooks',
        'React error boundaries'
      ],
      'React architecture': [
        'Component architecture',
        'Reusable component design',
        'Separation of concerns',
        'Feature-based folder structure',
        'State management principles',
        'Server state vs client state',
        'TanStack Query',
        'Redux Toolkit fundamentals',
        'React Router',
        'API integration',
        'Loading, error and empty states',
        'Form management',
        'Zod validation',
        'Error handling patterns'
      ],
      'Modern frontend development': [
        'TypeScript with React',
        'Tailwind CSS',
        'CSS Modules',
        'Component libraries',
        'Design systems',
        'Responsive UI architecture',
        'Accessibility and keyboard navigation',
        'Web performance',
        'Code splitting',
        'Lazy loading',
        'Memoization',
        'Image optimization',
        'Bundle optimization'
      ],
      'Next.js': [
        'Next.js fundamentals',
        'App Router',
        'File-based routing',
        'Layouts and nested routes',
        'Server Components',
        'Client Components',
        'Server-side rendering',
        'Static rendering',
        'Dynamic rendering',
        'Streaming and Suspense',
        'Route handlers',
        'Data fetching and caching',
        'Metadata and SEO',
        'Middleware and request interception',
        'Authentication integration',
        'Deployment'
      ]
    },
    checkpoint: 'Build a typed, responsive multi-page dashboard with authentication UI, analytics, tables, filtering, forms, reusable components and proper loading/error states.'
  },
  {
    title: 'Backend Engineering with Node.js',
    desc: 'Understand the Node runtime, HTTP, Express, API architecture, authentication and security.',
    groups: {
      'Node.js fundamentals': [
        'What Node.js is and how it works',
        'V8 engine fundamentals',
        'Node.js runtime architecture',
        'Event loop and libuv',
        'Node.js asynchronous I/O',
        'CommonJS vs ES Modules',
        'npm and package management',
        'package.json and lockfiles',
        'Environment variables',
        'Process and process management',
        'File system module',
        'Path module',
        'Events module',
        'Streams and buffers',
        'HTTP module',
        'Worker threads fundamentals',
        'Child processes fundamentals',
        'Memory management',
        'Error handling'
      ],
      'HTTP and API fundamentals': [
        'Client-server architecture',
        'HTTP request/response lifecycle',
        'HTTP methods',
        'Status codes',
        'Headers',
        'Cookies',
        'JSON serialization',
        'REST principles',
        'Resource-oriented API design',
        'Query and path parameters',
        'Pagination',
        'Filtering and sorting',
        'API versioning',
        'Rate limiting',
        'CORS',
        'Idempotency',
        'API documentation with Swagger/OpenAPI'
      ],
      'Express.js': [
        'Express application structure',
        'Routing',
        'Middleware',
        'Request and response objects',
        'Controllers',
        'Services',
        'Error-handling middleware',
        'Route parameters',
        'Request validation',
        'Async error handling',
        'Centralized error management',
        'File uploads',
        'Static files',
        'Logging',
        'Configuration management',
        'Clean architecture basics'
      ],
      'Backend architecture': [
        'MVC architecture',
        'Layered architecture',
        'Controller-service-repository pattern',
        'Separation of business logic',
        'Dependency management',
        'Dependency injection concepts',
        'Modular monolith architecture',
        'Design patterns',
        'Domain modeling',
        'Background jobs',
        'Event-driven programming'
      ],
      'Authentication and authorization': [
        'Authentication vs authorization',
        'Password hashing with bcrypt or Argon2',
        'Session-based authentication',
        'JWT authentication',
        'Access and refresh tokens',
        'Cookies and cookie security',
        'OAuth 2.0 fundamentals',
        'OpenID Connect fundamentals',
        'Role-based access control',
        'Permission-based authorization',
        'Password reset flows',
        'Email verification',
        'Multi-factor authentication concepts',
        'Session invalidation and token rotation'
      ],
      'Backend security': [
        'Input validation and sanitization',
        'SQL injection',
        'Cross-site scripting',
        'CSRF',
        'SSRF',
        'Broken access control',
        'Secure HTTP headers',
        'Rate limiting',
        'Brute-force protection',
        'Secrets management',
        'Dependency vulnerability management',
        'OWASP Top 10',
        'Secure file uploads'
      ]
    },
    checkpoint: 'Build a documented REST API for project management with registration, login, RBAC, CRUD, validation, pagination, centralized errors and logging.'
  },
  {
    title: 'Database and Data Engineering',
    desc: 'Design relational data models, write efficient SQL and understand caching.',
    groups: {
      'SQL and relational databases': [
        'Relational database concepts',
        'Tables, rows and columns',
        'Primary and foreign keys',
        'Constraints',
        'Data types',
        'SELECT, INSERT, UPDATE and DELETE',
        'WHERE, ORDER BY and GROUP BY',
        'Aggregate functions',
        'Inner, left, right and full joins',
        'Subqueries',
        'CTEs',
        'Window functions',
        'Views',
        'Normalization: 1NF, 2NF and 3NF',
        'Transactions',
        'ACID properties',
        'Isolation levels',
        'Locks and deadlocks'
      ],
      'PostgreSQL': [
        'PostgreSQL setup and configuration',
        'Database and schema management',
        'Data modeling',
        'Relationships',
        'Indexes',
        'Composite indexes',
        'Query execution plans',
        'EXPLAIN and EXPLAIN ANALYZE',
        'Query optimization',
        'Database migrations',
        'Connection pooling',
        'Backup and restore',
        'Transactions and concurrency'
      ],
      'ORM and database integration': [
        'Database drivers',
        'Prisma or Drizzle',
        'Models and schema definitions',
        'Migrations',
        'Relations',
        'Transactions through the ORM',
        'Raw SQL',
        'N+1 query problem',
        'ORM performance trade-offs',
        'Database seeding'
      ],
      'Redis': [
        'Key-value data structures',
        'Strings, lists, sets and hashes',
        'Expiration and TTL',
        'Caching strategies',
        'Cache invalidation',
        'Session storage',
        'Rate limiting with Redis',
        'Pub/Sub fundamentals',
        'Redis persistence basics'
      ]
    },
    checkpoint: 'Design a SaaS database, write complex SQL, explain normalization and transactions, optimize queries with indexes, and connect PostgreSQL to Node.'
  },
  {
    title: 'Full-stack Integration',
    desc: 'Connect frontend, backend and data into a complete application with real product features.',
    groups: {
      'Application integration': [
        'Connect React/Next.js to Node APIs',
        'Manage API requests',
        'Handle authentication state',
        'Protected routes',
        'Frontend and backend validation',
        'Error handling across layers',
        'Loading and empty states',
        'File uploads and storage',
        'Pagination and filtering',
        'Search',
        'Email integration',
        'Third-party API integration'
      ],
      'Advanced application features': [
        'Real-time communication fundamentals',
        'WebSockets',
        'Socket.IO',
        'Notifications',
        'Background processing',
        'Scheduled jobs',
        'Email queues',
        'Payment gateway integration',
        'Webhook handling',
        'Idempotent operations',
        'Multi-tenancy',
        'Audit logs',
        'Soft deletion',
        'Data export'
      ]
    },
    checkpoint: 'Build a multi-user project management SaaS with organizations, teams, projects, roles, notifications, uploads, PostgreSQL and a deployed responsive frontend.'
  },
  {
    title: 'Testing and Quality Assurance',
    desc: 'Make application behavior reliable and changes safer through automated testing.',
    groups: {
      'Testing fundamentals': [
        'Why software testing matters',
        'Unit testing',
        'Integration testing',
        'End-to-end testing',
        'Regression testing',
        'Test-driven development concepts',
        'Test coverage',
        'Mocking and stubbing',
        'Test fixtures',
        'Test environments'
      ],
      'Testing tools': [
        'Vitest or Jest',
        'React Testing Library',
        'Supertest',
        'Playwright',
        'API testing with Postman',
        'Database testing',
        'Mock external APIs'
      ],
      'Quality practices': [
        'ESLint',
        'Prettier',
        'TypeScript strict mode',
        'Code reviews',
        'Git branching',
        'Pull requests',
        'Meaningful commits',
        'Documentation',
        'Debugging techniques'
      ]
    },
    checkpoint: 'Create unit, API integration, database, component and end-to-end tests. Demonstrate that your tests catch an intentionally introduced bug.'
  },
  {
    title: 'Deployment, DevOps and Cloud',
    desc: 'Ship applications safely and understand the infrastructure that runs them.',
    groups: {
      'Linux and networking basics': [
        'Linux filesystem',
        'File permissions',
        'Users and groups',
        'Processes',
        'Services',
        'Shell commands',
        'Environment variables',
        'SSH',
        'DNS',
        'TCP/IP',
        'Ports',
        'Firewalls',
        'Reverse proxies',
        'TLS/HTTPS',
        'Load balancing fundamentals'
      ],
      'Docker': [
        'Containers vs virtual machines',
        'Images and containers',
        'Dockerfile',
        'Image layers',
        'Volumes',
        'Networks',
        'Environment variables',
        'Docker Compose',
        'Multi-stage builds',
        'Container logs',
        'Container debugging'
      ],
      'CI/CD': [
        'Continuous integration concepts',
        'Continuous delivery vs deployment',
        'GitHub Actions',
        'Automated tests',
        'Build pipelines',
        'Environment separation',
        'Deployment workflows',
        'Secrets in CI/CD',
        'Rollbacks',
        'Database migration workflows'
      ],
      'AWS': [
        'Cloud computing fundamentals',
        'IAM and permissions',
        'EC2',
        'S3',
        'RDS',
        'VPC fundamentals',
        'Security groups',
        'Load balancers',
        'CloudWatch',
        'Route 53',
        'CloudFront',
        'Secrets Manager',
        'Basic cost management'
      ],
      'Production operations': [
        'Application logging',
        'Error monitoring',
        'Metrics',
        'Health checks',
        'Uptime monitoring',
        'Performance monitoring',
        'Database backups',
        'Disaster recovery basics',
        'Production debugging',
        'Incident response fundamentals'
      ]
    },
    checkpoint: 'Containerize the backend, configure production data and secrets, build CI/CD, deploy to cloud with HTTPS, health checks, logs and backups.'
  },
  {
    title: 'Computer Science and System Design',
    desc: 'Build the conceptual depth needed to reason about software beyond individual frameworks.',
    groups: {
      'Operating systems': [
        'Processes and threads',
        'Concurrency and parallelism',
        'Context switching',
        'Memory management',
        'Stack and heap',
        'Virtual memory',
        'Deadlocks',
        'Scheduling fundamentals'
      ],
      'Networking': [
        'OSI model',
        'TCP/IP',
        'DNS resolution',
        'HTTP and HTTPS',
        'TLS handshake',
        'TCP vs UDP',
        'WebSockets',
        'REST communication',
        'Proxies and reverse proxies',
        'CDN fundamentals'
      ],
      'Database internals': [
        'Relational database architecture',
        'Indexing internals',
        'B-trees and hash indexes',
        'Query planning',
        'Transactions',
        'ACID',
        'Isolation levels',
        'Concurrency control',
        'Replication',
        'Sharding fundamentals'
      ],
      'OOP and software engineering': [
        'Classes and objects',
        'Encapsulation',
        'Abstraction',
        'Inheritance',
        'Polymorphism',
        'Composition vs inheritance',
        'Interfaces',
        'SOLID principles',
        'Common design patterns',
        'Data structures',
        'Algorithms',
        'Time complexity',
        'Space complexity',
        'Clean code',
        'Separation of concerns',
        'Coupling and cohesion',
        'Refactoring',
        'Technical debt'
      ],
      'System design fundamentals': [
        'Functional requirements',
        'Non-functional requirements',
        'Scalability',
        'Availability',
        'Reliability',
        'Maintainability',
        'Latency and throughput',
        'Horizontal vs vertical scaling',
        'Stateless vs stateful services',
        'Load balancing',
        'Caching',
        'Database replication',
        'Database sharding',
        'CAP theorem',
        'Consistency models',
        'Message queues',
        'Synchronous vs asynchronous communication'
      ],
      'Application architecture': [
        'Monolithic architecture',
        'Modular monolith',
        'Microservices fundamentals',
        'API gateway',
        'Service discovery',
        'Event-driven architecture',
        'Message brokers',
        'Distributed transactions',
        'Saga pattern',
        'Circuit breakers',
        'Retry strategies',
        'Idempotency',
        'Rate limiting',
        'Observability',
        'Fault tolerance'
      ],
      'System design practice': [
        'URL shortener',
        'Authentication service',
        'File storage system',
        'Notification service',
        'Chat application',
        'E-commerce backend',
        'Rate limiter',
        'Social media feed',
        'Multi-tenant SaaS application'
      ]
    },
    checkpoint: 'Complete five written system-design exercises and two architecture diagrams. Explain requirements, APIs, data models, bottlenecks, scaling, security and trade-offs.'
  },
  {
    title: 'Advanced Engineering and AI',
    desc: 'Specialize after the core stack is working: performance, distributed workflows and AI-powered products.',
    groups: {
      'Advanced backend engineering': [
        'Advanced Node.js performance',
        'Worker threads and CPU-intensive work',
        'Streams and backpressure',
        'Memory profiling',
        'Connection pooling',
        'Redis caching patterns',
        'Message queues',
        'RabbitMQ or Kafka fundamentals',
        'Distributed job processing',
        'Webhook reliability',
        'Microservices fundamentals',
        'Service-to-service authentication'
      ],
      'Advanced frontend engineering': [
        'Advanced React rendering',
        'React concurrency concepts',
        'Performance profiling',
        'Advanced state architecture',
        'Next.js caching strategies',
        'Server Actions',
        'Streaming UI',
        'Frontend security',
        'Large application architecture',
        'Accessibility auditing'
      ],
      'LLM fundamentals': [
        'LLM APIs',
        'Tokens and context windows',
        'System and user prompts',
        'Structured outputs',
        'Function and tool calling',
        'Streaming responses',
        'Token and cost management',
        'Retry and fallback strategies',
        'Output validation'
      ],
      'Embeddings and RAG': [
        'Embeddings',
        'Semantic similarity',
        'Vector databases',
        'pgvector',
        'Chunking strategies',
        'Retrieval',
        'Reranking',
        'RAG architecture',
        'Retrieval evaluation',
        'Hallucination mitigation'
      ],
      'AI agents': [
        'Tool calling',
        'Multi-step workflows',
        'Agent state',
        'Workflow orchestration',
        'LangChain fundamentals',
        'LangGraph fundamentals',
        'Human-in-the-loop workflows',
        'Agent evaluation',
        'Guardrails and permissions'
      ]
    },
    checkpoint: 'Build an AI knowledge platform with document ingestion, embeddings, pgvector, grounded retrieval, cited answers, evaluation and cost/error tracking.'
  },
  {
    title: 'Professional Readiness',
    desc: 'Package your work, communicate your engineering decisions and prepare for hiring processes.',
    groups: {
      'Portfolio': [
        'Personal portfolio',
        'Strong project descriptions',
        'Live project links',
        'GitHub repositories',
        'Screenshots and demonstrations',
        'Architecture diagrams',
        'Database diagrams',
        'API documentation',
        'Clear READMEs',
        'Setup instructions'
      ],
      'Resume and professional profile': [
        'Skills-based resume',
        'Technical project descriptions',
        'GitHub profile cleanup',
        'LinkedIn profile',
        'Professional introduction',
        'Project walkthrough preparation',
        'Problem-solving examples'
      ],
      'Interview preparation': [
        'JavaScript fundamentals',
        'TypeScript fundamentals',
        'React interview questions',
        'Node.js interview questions',
        'REST API design',
        'SQL queries',
        'Database concepts',
        'Authentication and security',
        'System design',
        'DSA',
        'Debugging exercises',
        'Coding interviews',
        'Behavioural interviews'
      ],
      'Job application process': [
        'Identify target roles',
        'Analyse job descriptions',
        'Maintain an application tracker',
        'Apply to suitable roles',
        'Prepare for technical screenings',
        'Review interview feedback',
        'Improve weak areas',
        'Continue applications consistently'
      ]
    },
    checkpoint: 'Publish a portfolio, prepare project walkthroughs, complete mock interviews and maintain a consistent application process.'
  }
];

export const projects =
[
  {
    name: 'Developer Portfolio',
    level: 'FOUNDATION',
    desc: 'A polished personal website that demonstrates frontend fundamentals and presents your work professionally.',
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'TypeScript',
      'Tailwind'
    ],
    features: [
      'Responsive design',
      'About and experience',
      'Projects showcase',
      'Contact form',
      'SEO and accessibility',
      'GitHub integration',
      'Vercel deployment'
    ]
  },
  {
    name: 'Slice of Life',
    level: 'FULL-STACK',
    desc: 'Your personal productivity application for daily goals, habits, learning, fitness and journaling.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL'
    ],
    features: [
      'User authentication',
      'Daily goal tracking',
      'Habit management',
      'Learning progress',
      'Fitness tracking',
      'Journaling',
      'Dashboard analytics',
      'AI-generated daily summaries'
    ]
  },
  {
    name: 'SaaS Platform',
    level: 'ADVANCED',
    desc: 'A multi-tenant project management platform that demonstrates production-oriented backend engineering.',
    stack: [
      'React / Next.js',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Docker'
    ],
    features: [
      'Organizations and teams',
      'Multi-tenancy',
      'Role-based access control',
      'Project and task management',
      'Real-time notifications',
      'File storage',
      'Background processing',
      'Payment integration',
      'Audit logging',
      'Testing and CI/CD'
    ]
  },
  {
    name: 'AI Knowledge Platform',
    level: 'SPECIALIZATION',
    desc: 'An AI-powered knowledge base with document ingestion, semantic retrieval and grounded answers.',
    stack: [
      'Node.js',
      'PostgreSQL',
      'pgvector',
      'LLM API',
      'RAG'
    ],
    features: [
      'Document uploads',
      'Text extraction',
      'Embeddings',
      'Vector search',
      'RAG pipeline',
      'AI assistant',
      'Source citations',
      'Background processing',
      'Evaluation and monitoring'
    ]
  }
];

export const stack: [string, string[]][] =
[
  [
    'Web fundamentals',
    [
      'HTML5',
      'CSS3',
      'JavaScript ES6+',
      'Browser APIs',
      'Responsive design'
    ]
  ],
  [
    'Frontend',
    [
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'TanStack Query',
      'Redux Toolkit',
      'React Router',
      'Zod'
    ]
  ],
  [
    'Backend',
    [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO',
      'NestJS (later / optional)'
    ]
  ],
  [
    'Databases',
    [
      'PostgreSQL',
      'SQL',
      'Prisma or Drizzle',
      'Redis',
      'pgvector',
      'MongoDB (optional)'
    ]
  ],
  [
    'Testing & quality',
    [
      'Vitest / Jest',
      'React Testing Library',
      'Supertest',
      'Playwright',
      'ESLint',
      'Prettier'
    ]
  ],
  [
    'DevOps & cloud',
    [
      'Git',
      'GitHub',
      'Linux',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'AWS'
    ]
  ],
  [
    'Advanced & AI',
    [
      'WebSockets',
      'RabbitMQ / Kafka',
      'OpenAI API',
      'Embeddings',
      'RAG',
      'LangChain / LangGraph'
    ]
  ]
];

// DSA stays a separate continuous track and uses Java.
export const dsa =
[
  'Arrays and strings',
  'Hash maps and sets',
  'Two pointers',
  'Sliding window',
  'Prefix sums',
  'Linked lists',
  'Stacks and queues',
  'Binary search',
  'Sorting',
  'Recursion and backtracking',
  'Trees and BST',
  'Heaps and priority queues',
  'Graphs: BFS and DFS',
  'Shortest paths and topological sort',
  'Greedy algorithms',
  'Dynamic programming'
];
