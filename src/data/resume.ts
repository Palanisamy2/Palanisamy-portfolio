export const RESUME_DATA = {
  name: "PALANISAMY M",
  role: "Full Stack Developer & Engineering Team Lead",
  company: "Nutz Technovation Private Limited",
  period: "Feb 2025 – Present",
  location: "Bangalore / Erode, Tamil Nadu, India",
  phone: "+91 6382726436",
  email: "palanisamy20044@gmail.com",
  linkedin: "https://linkedin.com/in/palanisamy-m",
  github: "https://github.com/palanisamy-m",
  summary:
    "Full Stack Developer with production experience building and maintaining enterprise web platforms using React.js, Next.js, Node.js, and Express.js across PostgreSQL and MySQL. Leading a full-stack engineering pod while handling Linux VPS administration, Redis caching, database optimization, and Docker CI/CD pipelines.",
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
