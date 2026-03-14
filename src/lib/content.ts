/**
 * Portfolio content — edit this file to update copy, links, and resume path.
 */

// Replace with your actual URLs and paths
export const LINKS = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  email: "mailto:your.email@uw.edu",
  // Path to your resume PDF in /public — e.g. place resume.pdf in public/ and set:
  resume: "/resume.pdf",
} as const;

export const PROJECTS = [
  {
    id: "petactvision",
    title: "PetActVision",
    subtitle: "AI-Powered Pet Activity Recognition from Video",
    category: "AI/ML" as const,
    summary:
      "End-to-end video classification pipeline for pet behavior recognition with ~91% accuracy, FastAPI inference, and Next.js frontend.",
    tech: ["Python", "PyTorch", "OpenCV", "FastAPI", "Next.js"],
    bullets: [
      "Built OpenCV preprocessing + ResNet + LSTM pipeline achieving ~91% classification accuracy across multiple activity classes.",
      "Developed FastAPI inference service and Next.js frontend for video uploads and real-time predictions with probability scores (~1s per request).",
      "Improved model F1 from 0.78 to 0.89 via hyperparameter tuning and data augmentation; containerized with Docker for reproducible deployment.",
    ],
    metrics: "~91% accuracy · F1 0.89 · ~1s inference",
    github: "https://github.com/yourusername/petactvision",
    demo: "", // Add live demo URL if available, or leave empty
  },
  {
    id: "ucan",
    title: "UCAN Web Application",
    subtitle: "Full-Stack Platform for UW Computing Community",
    category: "Full-Stack" as const,
    summary:
      "Full-stack platform for UW computing students and alumni with verified profiles, forums, and badge systems; deployed on AWS with CI/CD.",
    tech: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "AWS"],
    bullets: [
      "Designed and built authentication, profile editing, forum posts/comments, notifications, and email-based badge verification; onboarded ~30 beta users.",
      "Deployed to AWS using RDS, S3, and CDK; implemented CI/CD with GitHub Actions.",
      "Achieved 80%+ backend test coverage with JUnit, Mockito, and Testcontainers.",
    ],
    metrics: "~30 beta users · 80%+ test coverage",
    github: "https://github.com/yourusername/ucan",
    demo: "",
  },
  {
    id: "news-credibility",
    title: "Real-Time News Credibility Scoring System",
    subtitle: "NLP-Powered Credibility Assessment",
    category: "AI/ML" as const,
    summary:
      "End-to-end NLP system for news credibility using TF-IDF and linear classifiers; FastAPI service with real-time and batch predictions.",
    tech: ["Python", "NLP", "FastAPI", "scikit-learn"],
    bullets: [
      "Built TF-IDF feature pipeline and compared Logistic Regression, Linear SVM, and Passive-Aggressive models; achieved ~93% accuracy with precision/recall analysis.",
      "Deployed FastAPI inference service with real-time predictions, confidence scores, and batch support.",
    ],
    metrics: "~93% accuracy",
    github: "https://github.com/yourusername/news-credibility",
    demo: "",
  },
  {
    id: "fireball-engine",
    title: "Fireball Engine",
    subtitle: "2D Game Engine for Student Developers",
    category: "Systems" as const,
    summary:
      "Java-based 2D game engine used by hundreds of student developers; core architecture, plugin system, and accessibility tooling.",
    tech: ["Java"],
    bullets: [
      "Led development of core engine architecture, plugin system, and UI framework; enabled reuse across multiple student-built titles.",
      "Mentored 6-person engineering team through sprint planning, code reviews, and release cycles.",
    ],
    metrics: "Hundreds of student developers",
    github: "https://github.com/yourusername/fireball-engine",
    demo: "",
  },
  {
    id: "vector-db-research",
    title: "Research — Vector Databases for LLMs",
    subtitle: "ANN & HNSW Optimizations for Retrieval",
    category: "AI/ML" as const,
    summary:
      "Approximate nearest neighbor search optimizations using HNSW for LLM embedding workloads; improved scalability and query accuracy.",
    tech: ["ANN", "HNSW", "Python", "Retrieval Systems"],
    bullets: [
      "Developed HNSW graph optimizations for high-dimensional retrieval in LLM embedding workloads.",
      "Refined incremental k-NN query strategies for scalability and accuracy on large-scale vector datasets.",
    ],
    metrics: "",
    github: "",
    demo: "",
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Software Development Intern",
    company: "Amazon",
    period: "2025",
    bullets: [
      "Optimized integration tests in EvidenceGathererLambda, reducing execution time from 40 minutes to 20 minutes.",
      "Automated resource creation using scripts, CloudFormation templates, and Generative AI.",
      "Improved CI pipeline stability by grouping resources by dependency graph and adding retry logic.",
    ],
  },
  {
    role: "Teaching Assistant",
    company: "University of Washington Allen School",
    period: "2024 – 2025",
    bullets: [
      "Led quiz sections and office hours for CSE 344 (Data Management).",
      "Taught SQL, database design, and query optimization.",
      "Supported debugging and grading for assignments.",
    ],
  },
  {
    role: "Developer Lead",
    company: "Husky Coding Project",
    period: "2024 – 2025",
    bullets: [
      "Led development of Fireball Engine.",
      "Mentored a 6-person engineering team.",
      "Established workflows, sprint planning, and release cycles.",
    ],
  },
] as const;

export const SKILLS = {
  "Languages": ["Java", "Python", "JavaScript/TypeScript", "C/C++", "SQL", "HTML/CSS"],
  "Frameworks & Tools": ["Spring Boot", "React", "FastAPI", "Node.js", "PyTorch", "Docker", "Git", "JUnit"],
  "Cloud & Platforms": ["AWS", "Azure", "GCP", "Linux", "ROS2"],
  "Concepts": ["Distributed Systems", "Machine Learning", "NLP", "Full-Stack Development", "CI/CD", "Software Testing"],
} as const;

export const EDUCATION = {
  school: "University of Washington",
  location: "Seattle, WA",
  degree: "Bachelor of Science in Computer Science",
  graduation: "June 2026",
  coursework: [
    "Systems Programming",
    "Data Management",
    "Software Design & Implementation",
    "Data Structures & Parallelism",
    "Algorithms",
    "Machine Learning",
    "Natural Language Processing",
    "Deep Learning",
    "Distributed Systems",
    "Operating Systems",
    "Software Engineering",
    "Security",
    "Robotics",
  ],
  award: "Pedrizetti Family Endowed Scholarship in Computer Science & Engineering",
} as const;

export type ProjectCategory = (typeof PROJECTS)[number]["category"];
