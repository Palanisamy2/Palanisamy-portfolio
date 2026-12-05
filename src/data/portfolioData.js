export const PROFILE = {
  name: 'Palanisamy',
  fullName: 'Palanisamy M',
  badge: 'Full Stack Developer & Team Lead',
  greeting: "Hi, I'm Palanisamy.",
  subGreeting: 'I am a',
  roles: [
    'Full Stack Developer',
    'Engineering Team Lead',
    'System Architect',
    'DevOps Engineer',
  ],
  location: 'SALEM, TAMIL NADU • IN',
  availability: 'AVAILABLE FOR WORK',
  email: 'palanisamy20044@gmail.com',
  phone: '+91 6382726436',
  linkedin: 'https://linkedin.com/in/palanisamy-m',
  github: 'https://github.com/palanisamy-m',
  resumeUrl: '/Palanisamy_M_FullStack_Lead_Resume.pdf',
  portraitUrl: '/palanisamy-professional.png',
  portraitCaption: 'Fig. 01',
};

export const DOORS = [
  {
    id: 'full-stack',
    navLabel: 'Full-Stack',
    plateTitle: 'Full-Stack Systems',
    title: 'Full-Stack Systems',
    tagline: 'End-to-end web platforms built with Next.js, React, Node.js, and Express — from SSR storefronts to multi-vertical ERPs.',
    doorColor: '#2563eb',
    doorFrameColor: '#1e3a8a',
    doorHighlight: '#3b82f6',
    capabilities: [
      'Next.js SSR / SSG & App Router',
      'React.js & Modular UI Systems',
      'Node.js & Express RESTful APIs',
      'JWT Auth & Fine-Grained RBAC',
      'Idempotent Checkout & Billing',
    ],
    projects: [
      {
        id: 'ab-mobiles-erp',
        badge: 'ENTERPRISE ERP • NEXT.JS + MYSQL',
        title: 'AB Mobiles ERP',
        subtitle: 'Multi-Module Enterprise Platform',
        description:
          'Architected an enterprise multi-module ERP consolidating 4 distinct business verticals (Wholesale, Retail, Service, Accessories) under centralized data management with fine-grained RBAC and zero cross-department data leakage.',
        tags: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'Docker'],
        metrics: ['4 Business Verticals', 'Zero Data Discrepancies', 'RBAC Isolated'],
        mockupType: 'erp',
        mockupData: {
          header: 'AB Mobiles ERP — Control Plane',
          stats: [
            { label: 'Wholesale', value: '99.9%', sub: 'Sync' },
            { label: 'Retail POS', value: '42', sub: 'Counters' },
            { label: 'Service', value: '0', sub: 'Backlog' },
          ],
          rows: [
            { name: 'Wholesale Inventory', status: 'Synced', badge: 'RBAC' },
            { name: 'Retail Billing Engine', status: 'Active', badge: 'ACID' },
            { name: 'Repair & Warranty', status: 'Live', badge: 'SLA' },
          ],
        },
      },
      {
        id: 'comez',
        badge: 'LIVE PRODUCTION • SSR + REDIS',
        title: 'Comez',
        subtitle: 'Scalable E-Commerce Web Platform',
        description:
          'Engineered an end-to-end e-commerce platform with Server-Side Rendering (SSR) via Next.js, improving First Contentful Paint (FCP) by 35% and supporting 200+ daily active customer transactions with Redis-backed catalog caching.',
        tags: ['Next.js SSR', 'PostgreSQL', 'Redis', 'Node.js', 'Nginx'],
        metrics: ['+35% Faster FCP', '200+ Daily Orders', 'Idempotent Payments'],
        mockupType: 'mobile',
        mockupData: {
          appName: 'Comez Store',
          balanceLabel: 'Daily Active Transactions',
          balanceValue: '200+ / day',
          items: [
            { title: 'Catalog SSR Cache', meta: 'Redis Hit • 12ms', amount: '99.4%' },
            { title: 'Checkout Pipeline', meta: 'Idempotent API', amount: 'ACID' },
            { title: 'HTTP/2 + Gzip', meta: 'Nginx Edge', amount: '+35% FCP' },
          ],
        },
      },
      {
        id: 'sportswander',
        badge: 'LIVE PRODUCTION • BOOKING ENGINE',
        title: 'SportsWander',
        subtitle: 'Turf Venue & Sports Event Booking Platform',
        description:
          'Engineered a concurrent venue scheduling and turf reservation platform using PostgreSQL row-level locking to eliminate double-booking race conditions, paired with JWT role verification for venue owners, event managers, and athletes.',
        tags: ['Next.js', 'PostgreSQL', 'Row-Level Lock', 'JWT', 'Linux VPS'],
        metrics: ['Zero Double-Bookings', 'Weekend Peak Ready', '3 User Roles'],
        mockupType: 'mobile',
        mockupData: {
          appName: 'SportsWander',
          balanceLabel: 'Concurrent Slot Lock',
          balanceValue: '0 Conflicts',
          items: [
            { title: 'Turf Arena #04', meta: '18:00 - 19:00 IST', amount: 'Locked' },
            { title: 'Tournament Fixtures', meta: 'Live Bracket Sync', amount: 'Active' },
            { title: 'PgBouncer Pool', meta: 'Weekend Peak', amount: '<45ms' },
          ],
        },
      },
    ],
  },
  {
    id: 'architecture',
    navLabel: 'System Architecture',
    plateTitle: 'System Architecture',
    title: 'System Architecture',
    tagline: 'Clean modular monoliths, legacy database migrations, and concurrency-safe backend systems built for scale.',
    doorColor: '#27272a',
    doorFrameColor: '#18181b',
    doorHighlight: '#52525b',
    capabilities: [
      'Modular Monolith & Microservice Patterns',
      'Docker Legacy DB Migration Pipelines',
      'Row-Level Concurrency & ACID Safety',
      'Engineering Pod Leadership & PR Reviews',
      '25% Faster Deployment Velocity',
    ],
    projects: [
      {
        id: 'mssql-mysql-migration',
        badge: 'MIGRATION PIPELINE • DOCKER',
        title: 'MSSQL → MySQL Migration',
        subtitle: 'Docker-Orchestrated Legacy Database Pipeline',
        description:
          'Engineered a containerized migration pipeline from Microsoft SQL Server to MySQL for high-volume enterprise inventory and transaction records, preserving complete relational integrity and zero downtime cutover.',
        tags: ['Docker', 'MSSQL', 'MySQL', 'SQL', 'Data Integrity'],
        metrics: ['100% Integrity', 'Zero Data Loss', 'Automated Validation'],
        mockupType: 'erp',
        mockupData: {
          header: 'Docker Migration Pipeline',
          stats: [
            { label: 'Source', value: 'MSSQL', sub: 'Legacy' },
            { label: 'Target', value: 'MySQL', sub: 'Normalized' },
            { label: 'Parity', value: '100%', sub: 'Verified' },
          ],
          rows: [
            { name: 'Inventory Ledger', status: 'Migrated', badge: 'FK OK' },
            { name: 'Sales Transactions', status: 'Verified', badge: 'CHECKSUM' },
            { name: 'Warranty Records', status: 'Cutover', badge: 'ZERO LOSS' },
          ],
        },
      },
      {
        id: 'pod-leadership',
        badge: 'LEADERSHIP • NUTZ TECHNOVATION',
        title: 'Engineering Pod Lead',
        subtitle: 'Sprint Architecture, Code Reviews & Velocity',
        description:
          'Lead a full-stack engineering pod at Nutz Technovation Private Limited, spearheading sprint planning, architectural decisions, automated error handling, and PR reviews—resulting in a 25% improvement in deployment velocity.',
        tags: ['Team Lead', 'Agile Sprints', 'Code Reviews', 'Clean Architecture'],
        metrics: ['+25% Velocity', '99.9% Uptime', '<60ms API Latency'],
        mockupType: 'erp',
        mockupData: {
          header: 'Engineering Delivery Telemetry',
          stats: [
            { label: 'Velocity', value: '+25%', sub: 'Sprint' },
            { label: 'Uptime', value: '99.9%', sub: 'Prod' },
            { label: 'API p95', value: '<60ms', sub: 'Latency' },
          ],
          rows: [
            { name: 'PR Review Standards', status: 'Enforced', badge: 'CI' },
            { name: 'Modular Type Safety', status: 'Active', badge: 'CORE' },
            { name: 'Incident Response', status: 'Automated', badge: 'RCA' },
          ],
        },
      },
    ],
  },
  {
    id: 'databases',
    navLabel: 'Database & Caching',
    plateTitle: 'Database & Caching',
    title: 'Database & Caching',
    tagline: 'Sub-50ms query performance across PostgreSQL, MySQL, ClickHouse OLAP, and Redis in-memory caching layers.',
    doorColor: '#5c8d5a',
    doorFrameColor: '#365314',
    doorHighlight: '#84cc16',
    capabilities: [
      'PostgreSQL & MySQL Schema Design',
      'B-tree & GIN Index Optimization',
      'Redis In-Memory Cache & Sessions',
      'ClickHouse OLAP Analytical Queries',
      '40% Reduction in Repetitive DB Calls',
    ],
    projects: [
      {
        id: 'redis-optimization',
        badge: 'PERFORMANCE • REDIS + POSTGRES',
        title: 'Sub-60ms Cache & Index Layer',
        subtitle: 'Redis Caching & B-tree / GIN Indexing',
        description:
          'Formulated Redis caching strategies and optimized B-tree and GIN database indices across PostgreSQL and MySQL production instances, cutting repetitive DB calls by 40% and bringing average API latency under 60ms.',
        tags: ['Redis', 'PostgreSQL', 'MySQL', 'B-tree / GIN', 'ClickHouse'],
        metrics: ['-40% DB Load', '<60ms Avg Latency', 'OLAP Ready'],
        mockupType: 'erp',
        mockupData: {
          header: 'Query & Cache Profiler',
          stats: [
            { label: 'DB Calls', value: '-40%', sub: 'Reduced' },
            { label: 'Latency', value: '<60ms', sub: 'Average' },
            { label: 'Cache Hit', value: '94.8%', sub: 'Redis' },
          ],
          rows: [
            { name: 'GIN Full-Text Index', status: '14ms', badge: 'PGSQL' },
            { name: 'Redis Session Store', status: '2ms', badge: 'MEMORY' },
            { name: 'ClickHouse Rollups', status: '38ms', badge: 'OLAP' },
          ],
        },
      },
    ],
  },
  {
    id: 'devops',
    navLabel: 'DevOps & Linux',
    plateTitle: 'DevOps & Linux',
    title: 'DevOps & Linux',
    tagline: 'Production Linux server administration, Nginx reverse proxies, PM2 clustering, Docker, and 99.9% uptime reliability.',
    doorColor: '#d97706',
    doorFrameColor: '#78350f',
    doorHighlight: '#f59e0b',
    capabilities: [
      'Ubuntu / Debian Contabo VPS Admin',
      'Nginx Reverse Proxy, SSL & Rate Limits',
      'PM2 Cluster Mode & Health Checks',
      'Docker Container Orchestration',
      'Root Cause & Deadlock Troubleshooting',
    ],
    projects: [
      {
        id: 'linux-nginx-infra',
        badge: 'INFRASTRUCTURE • LINUX + NGINX',
        title: 'Multi-Tenant VPS Infrastructure',
        subtitle: 'Contabo Linux, Nginx & PM2 Cluster Mode',
        description:
          'Administered and configured Linux production servers hosting multi-tenant services with Nginx reverse proxies, SSL/TLS termination, Gzip, HTTP/2, rate limiting, and PM2 cluster mode—achieving 99.9% application uptime.',
        tags: ['Linux', 'Nginx', 'PM2 Cluster', 'Docker', 'SSL/TLS'],
        metrics: ['99.9% Uptime', 'HTTP/2 + Gzip', 'Zero-Downtime Reload'],
        mockupType: 'erp',
        mockupData: {
          header: 'Production VPS Edge — Contabo',
          stats: [
            { label: 'Uptime', value: '99.9%', sub: 'SLA' },
            { label: 'Workers', value: 'PM2', sub: 'Cluster' },
            { label: 'TLS', value: '1.3', sub: 'Nginx' },
          ],
          rows: [
            { name: 'Nginx Reverse Proxy', status: 'Healthy', badge: 'HTTP/2' },
            { name: 'PM2 Process Cluster', status: '4/4 Up', badge: '0-DT' },
            { name: 'Rate Limiter & Logs', status: 'Active', badge: 'SHIELD' },
          ],
        },
      },
    ],
  },
];

export const TIMELINE = [
  {
    year: '2026',
    period: 'FEB 2025 – PRESENT',
    role: 'Full Stack Developer & Engineering Team Lead',
    company: 'Nutz Technovation Private Limited • Salem, India',
    highlights: [
      'Lead a full-stack engineering pod; spearhead sprint planning, architectural decisions, and code reviews (+25% deployment velocity).',
      'Administer Linux production servers (Contabo VPS) with Nginx reverse proxies, SSL termination, PM2 clustering, and 99.9% uptime.',
      'Formulate Redis caching & B-tree / GIN indexing strategies across PostgreSQL and MySQL, cutting DB calls by 40% and latency under 60ms.',
    ],
  },
  {
    year: '2025',
    period: '2024 – 2025',
    role: 'Enterprise Platform & Migration Architect',
    company: 'AB Mobiles ERP • Comez • SportsWander',
    highlights: [
      'Built AB Mobiles ERP unifying 4 business verticals with fine-grained RBAC and a Docker-orchestrated MSSQL → MySQL migration pipeline.',
      'Launched Comez SSR e-commerce platform (+35% FCP, 200+ daily orders) and SportsWander with PostgreSQL row-level locking.',
    ],
  },
  {
    year: '2024',
    period: 'CORE ENGINEERING',
    role: 'Distributed Data & DevOps Foundations',
    company: 'PostgreSQL • ClickHouse • Redis • Docker • Nginx',
    highlights: [
      'Specialized in ACID transactions, schema normalization, ClickHouse OLAP analytical queries, and high-concurrency connection pooling.',
      'Mastered production root cause analysis, deadlock resolution, and structured log monitoring on Ubuntu/Debian servers.',
    ],
  },
  {
    year: '2023',
    period: 'COMPLETED',
    role: 'Bachelor of Engineering / Technology',
    company: 'Tamil Nadu, India',
    highlights: [
      'Relevant Coursework: Data Structures & Algorithms, Object-Oriented Design, Database Systems, Computer Networks, Distributed Systems, Software Engineering.',
    ],
  },
];
