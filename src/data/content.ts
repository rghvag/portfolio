// Single source of truth for all portfolio content.
// Edit THIS file to update the site.

export interface Project {
  name: string;
  blurb: string;
  tags: string[];
  github: string;
  live?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export const profile = {
  name: "Raghav Aggarwal",
  // Punchy hero line.
  tagline:
    "I build event-driven backend systems that scale — and stay up when traffic doesn't.",
  // Short descriptor used next to location.
  role: "Backend Engineer · 2+ yrs",
  bio: "Backend developer with 2+ years building Node.js and TypeScript services, REST APIs, and event-driven systems. I work with Kafka, PostgreSQL, Redis, and AWS on authentication, production troubleshooting, and performance optimization — shipping reliable systems that scale across dozens of microservices.",
  location: "Gurugram, India",
  email: "raghava.2122@gmail.com",
  phone: "+91-9872230112",
  resumeUrl: "resume.pdf",
  links: {
    github: "https://github.com/rghvag",
    linkedin: "https://www.linkedin.com/in/raghav1aggarwal",
    leetcode: "https://leetcode.com/u/rghvag",
    twitter: "",
    website: "",
  },
};

// Floating tags revealed as you clear pipes — a progressive learning journey,
// basics first, advanced last. Score climbs = skills unlock in the order learned.
export const milestones: string[] = [
  // Foundations
  "C & C++ - Abdul Bari",
  "OOPs - Aman Dhattarwal",
  "Arrays - Abdul Bari",
  "Hashing - Abdul Bari",
  "String Manipulation",
  "Recursion - Striver",
  "Linked Lists - Love Babbar",
  "Sliding Window - Aditya Verma",
  "Binary Trees - Striver",
  "Heap - Aditya Verma",
  "DP - Striver",
  "Sorting Algorithms",
  "Graphs - Striver",
  "Tries - Striver",
  // Web basics
  "HTML & CSS",
  "JavaScript",
  "DOM Manipulation",
  "Async / Await",
  "Promises",
  // Tooling
  "Git & GitHub",
  "npm / pnpm",
  "Linux CLI",
  "VS Code",
  // Backend
  "Node.js",
  "Express.js",
  "Middleware",
  "REST APIs",
  "SQL",
  "Fastify",
  "TypeScript",
  "Deno",
  "Rate Limiting",
  "Idempotency",
  // Auth
  "Authentication (JWT)",
  "OAuth 2.0",
  "RBAC",
  "Session Management",
  // Databases
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "MySQL",
  "ClickHouse",
  "Elasticsearch",
  "Database Indexing",
  "Transactions & ACID",
  // Real-time
  "WebSockets",
  "Socket.io",
  "WebRTC",
  // Queues & Messaging
  "BullMQ",
  "Redis Pub/Sub",
  "Apache Kafka",
  "Dead Letter Queues",
  "Message Batching",
  // Architecture
  "Event-Driven Architecture",
  "Microservices",
  "Hexagonal Architecture",
  "Design Patterns",
  "System Design",
  "Distributed Systems",
  "CQRS",
  "Saga Pattern",
  // DevOps & Cloud
  "Docker",
  "Kubernetes",
  "CI/CD",
  "AWS (EC2, S3, RDS)",
  "pnpm Monorepos",
  // Observability
  "Grafana",
  "Kibana",
  "New Relic",
  "OpenTelemetry",
  "Structured Logging",
  // Mobile
  "Flutter",
  "Dart",
  // State machines
  "XState",
  "Finite State Machines",
];

export const projects: Project[] = [
  {
    name: "Chess — Multiplayer Backend",
    blurb:
      "Multiplayer chess backend with server-side move validation, concurrent state handling via Redis pub/sub, and match history in MongoDB for session recovery.",
    tags: ["TypeScript", "WebSockets", "Redis", "MongoDB"],
    github: "https://github.com/rghvag/chess-api",
  },
  {
    name: "Distributed Task Queue",
    blurb:
      "Redis-backed task queue built with Node.js and BullMQ — retries, delayed jobs, and priority scheduling for work that runs outside the HTTP request path.",
    tags: ["Node.js", "BullMQ", "Redis", "Queues"],
    github: "https://github.com/rghvag/node-distributed-task-queue",
  },
  {
    name: "WebRTC",
    blurb:
      "Peer-to-peer real-time communication — low-latency media and data channels established directly between clients.",
    tags: ["TypeScript", "WebRTC", "Real-time"],
    github: "https://github.com/rghvag/webrtc",
  },
  {
    name: "Finstop",
    blurb:
      "Financial literacy platform that adapts concepts to a user's current level of understanding.",
    tags: ["JavaScript", "Fintech", "Web"],
    github: "https://github.com/rghvag/Finstop",
  },
  {
    name: "PhotoGram",
    blurb:
      "Responsive social-media app built with Flutter — runs on Android and the web from a single codebase.",
    tags: ["Flutter", "Dart", "Cross-platform"],
    github: "https://github.com/rghvag/PhotoGram",
  },
  {
    name: "FindMyBus",
    blurb:
      "Makes bus travel easy — lists available buses with live location tracking.",
    tags: ["Flutter", "Dart", "Maps"],
    github: "https://github.com/rghvag/FindMyBus",
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "C/C++", "Dart"],
  },
  {
    label: "Backend, APIs & Security",
    items: [
      "Node.js",
      "Express.js",
      "Fastify",
      "REST / OpenAPI",
      "XState",
      "WebSockets / Socket.io",
      "BullMQ",
      "Deno",
      "OAuth / JWT / RBAC",
      "Rate Limiting",
      "Idempotency",
    ],
  },
  {
    label: "Messaging & Data",
    items: [
      "Apache Kafka",
      "Redis Pub/Sub",
      "PostgreSQL",
      "ClickHouse",
      "MongoDB",
      "MySQL",
      "Elasticsearch",
    ],
  },
  {
    label: "Cloud, DevOps & Observability",
    items: [
      "AWS (RDS, EC2, S3)",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "pnpm Monorepos",
      "Grafana",
      "Kibana",
      "New Relic",
      "OpenTelemetry",
    ],
  },
  {
    label: "Concepts",
    items: [
      "Distributed Systems",
      "System Design",
      "Microservices",
      "Event-Driven Architecture",
      "Hexagonal Architecture",
      "Design Patterns",
    ],
  },
];

export const experience: Experience[] = [
  {
    role: "SDE 1, Backend",
    company: "Snapmint",
    period: "Jun 2026 – Present · Gurugram",
    points: [
      "Built an analytics event pipeline across 10+ services — sanitized event schema, Kafka fan-out, and ClickHouse sinks capturing requests, responses, and errors.",
      "Replaced separate cashback listeners with a rule-based processor onboarding UPI, TPAP, and PAN-pull via config; added duplicate-credit protection, eligibility checks, and DLQ redrive — closing 8+ production bugs.",
      "Maintained shared Kafka, HTTP, logging, and data-access libraries used by 30+ microservices; shipped 25+ releases.",
      "Cut Kafka broker calls by 40% through message batching while preserving critical acks, backpressure, and redrive of vendor-refused events.",
    ],
  },
  {
    role: "Associate Software Engineer, Backend",
    company: "RoundGlass",
    period: "Aug 2024 – Jun 2026 · Mohali",
    points: [
      "Reduced average API latency by 20% via caching, exponential-backoff retries, transactional rollbacks, and structured logging.",
      "Created a metadata-driven backend (Node.js, Express, NocoDB, SQL) enabling zero-code onboarding for 10+ community programs.",
      "Implemented an XState workflow engine with deterministic transitions, approvals, and JWT-based RBAC across 30+ roles.",
      "Built & maintained 40+ REST APIs; optimized SQL schemas, added validation/idempotency/structured errors, and integrated AWS S3.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "Dr. B.R. Ambedkar NIT, Jalandhar",
    degree: "B.Tech, Electronics & Communication Engineering",
    period: "Dec 2020 – Jun 2024",
  },
];

export const achievements: string[] = [
  "Goldman Sachs Software Engineering Virtual Experience (2023)",
  "Amazon ML Summer School 2023 — supervised learning, deep neural networks, RL",
  "Solved 600+ DSA problems on LeetCode & GeeksforGeeks",
];
