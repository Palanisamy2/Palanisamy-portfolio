export const RESUME_DATA = {
  name: "PALANISAMY M",
  role: "Full Stack Developer & Engineering Team Lead",
  company: "Nutz Technovation Private Limited",
  period: "Feb 2025 – Present",
  location: "Bangalore / Erode, Tamil Nadu, India",
  phone: "+91 6382726436",
  email: "palanisamy20044@gmail.com",
  linkedin: "https://www.linkedin.com/in/palanisamy-m-23a5a72b7/",
  github: "https://github.com/Palanisamy2",
  summary:
    "Full Stack Developer with experience building and maintaining web applications and enterprise platforms using React.js, Next.js, Node.js, and Express.js, with production experience across PostgreSQL and MySQL. Currently leading a small engineering pod, coordinating sprint planning and code reviews while handling Linux server administration, database optimization, and legacy data migrations using Docker.",
  experience: {
    heading: "PROFESSIONAL EXPERIENCE",
    role: "Full Stack Developer & Engineering Team Lead",
    period: "Feb 2025 – Present",
    company: "Nutz Technovation Private Limited",
    location: "Erode, India",
    portrait: "/images/palanisamy-portrait.jpg",
    bullets: [
      "Lead a small full-stack engineering pod, coordinating sprint planning and task prioritization by actively collaborating with stakeholders to understand requirements and translate business needs into technical tasks.",
      "Architect and develop scalable backend services using Node.js and Express.js, implementing robust middleware, request validation, and centralized error handling to power high-traffic MERN stack applications.",
      "Administer Linux production servers (Contabo VPS) hosting multiple multi-tenant services; configured Nginx reverse proxies with SSL termination and PM2 process clustering, supporting 99.9% application uptime.",
      "Implemented Redis caching strategies and optimized database indices (B-tree / GIN) across PostgreSQL and MySQL, reducing repetitive DB calls by 40% and cutting average API response latency under 60ms.",
      "Debug production issues, including database deadlocks and server memory spikes, through log analysis and server resource monitoring.",
      "Leverage AI-assisted coding tools and spec-based programming to accelerate the development of robust RESTful APIs and frontend components within a MERN stack environment.",
      "Engineered highly available RESTful APIs using Express.js and Node.js, leveraging asynchronous processing and custom middleware to ensure secure, performant, and maintainable data exchange across enterprise modules.",
      "Analyze production feedback, bug reports, and user requirements to refine feature enhancements, ensuring delivered functionality aligns with business goals and user expectations.",
      "Leverage Node.js event-driven architecture to build high-concurrency backend services that integrate seamlessly with frontend React.js components, ensuring optimal performance for transaction-heavy enterprise platforms.",
    ],
  },
  skills: [
    {
      category: "Frontend & Web",
      items: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive UI", "Core Web Vitals"],
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Express.js", "Java", "RESTful APIs", "JWT Auth", "RBAC", "Microservices Patterns"],
    },
    {
      category: "Databases & Cache",
      items: ["PostgreSQL", "MySQL", "Redis Caching", "B-Tree / GIN Indexing", "ACID Transactions", "Schema Design"],
    },
    {
      category: "DevOps & Infra",
      items: ["Linux (Contabo VPS)", "Nginx Reverse Proxy", "Docker", "PM2 Cluster", "GitHub Actions", "SSL/TLS"],
    },
  ],
  education: [
    {
      degree: "B.Tech in Information Technology",
      institution: "RP Sarathy Institute of Technology, Salem",
      period: "2021 – 2025",
      score: "CGPA: 8.3",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "SRV Matriculation Higher Secondary School, Salem",
      period: "2020 – 2021",
      score: "Percentage: 87.6%",
    },
  ],
  projects: [
    {
      title: "AB Mobiles ERP Multi-Module Platform",
      tag: "Enterprise Production System",
      stack: ["Next.js", "React.js", "Node.js", "Express.js", "MySQL", "Docker", "Nginx", "Linux"],
      highlights: [
        "Consolidated 4 business verticals (Wholesale, Retail, Service, Accessories) with strict Role-Based Access Control (RBAC).",
        "Built a Docker-based migration pipeline moving legacy MS SQL Server data into MySQL while preserving relational integrity.",
        "Configured Nginx reverse proxy, PM2 clustering, and GitHub Actions CI/CD for automated zero-downtime deployments.",
      ],
    },
    {
      title: "Comez E-Commerce Web Platform",
      tag: "Live Production",
      stack: ["Next.js (SSR)", "React.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "Nginx"],
      highlights: [
        "Engineered Server-Side Rendering (SSR) via Next.js, improving First Contentful Paint (FCP) by 35%.",
        "Integrated Redis caching for catalog search and sessions, reducing DB read load for 200+ daily transactions under 60ms latency.",
        "Built idempotent payment and checkout APIs with Nginx rate limiting, Gzip, and HTTP/2.",
      ],
    },
    {
      title: "SportsWander Turf & Event Booking",
      tag: "Live Production",
      stack: ["Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL", "Linux", "Nginx"],
      highlights: [
        "Eliminated double-booking conflicts on high-demand turf slots using PostgreSQL row-level locking.",
        "Built organizer workflows for venue onboarding, automated fixture generation, and real-time attendee tracking.",
        "Tuned PostgreSQL connection pooling on Linux VPS to handle weekend traffic spikes seamlessly.",
      ],
    },
  ],
};
