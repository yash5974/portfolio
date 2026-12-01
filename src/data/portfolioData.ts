import type {
  ExperienceItem,
  NavItem,
  PersonalInfo,
  PortfolioProject,
  SkillGroup,
} from "../types/portfolio.types";

/** Add your actual contact details and profile URLs here. Leave unknown values undefined. */
export const personalInfo: PersonalInfo = {
  fullName: "Yash Patel", // Replace with your full name.
  title: "MERN Stack Developer",
  summary:
    "I build reliable full-stack web applications with thoughtful user experiences, maintainable APIs, and practical integrations.",
  email: "yashup5974@gmail.com", // Example: 'you@example.com'
  phone: "+91 73597 56156", // Example: '+91 ...'
  socials: {
    github: "https://github.com/yash5974", // Add your GitHub profile URL.
    linkedin: "https://www.linkedin.com/in/yash-patel-6b6539284/", // Add your LinkedIn profile URL.
  },
};

export const navigation: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    skills: ["JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Frontend Development",
    skills: [
      "React.js",
      "React Hooks",
      "React Router",
      "Redux",
      "Redux Thunk",
      "Axios",
    ],
  },
  {
    title: "UI & Styling",
    skills: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI (MUI)",
      "Ant Design",
    ],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  { title: "Database", skills: ["MongoDB", "MySQL (Basic)"] },
  {
    title: "Data Analysis & Visualization",
    skills: ["NumPy", "Pandas", "Matplotlib"],
  },
  { title: "Development Tools", skills: ["Git", "GitHub", "Postman"] },
];

export const experience: ExperienceItem[] = [
  {
    company: "PepperPBX",
    role: "MERN Stack Developer",
    period: "Currently",
    current: true,
    bullets: [
      "Developed a PBX administration platform for managing extensions, SIP configurations, IVR workflows, call routing, users, and system settings through centralized interfaces.",
      "Built REST APIs and dynamic dashboards for call records, recordings, agent activities, and telephony statistics, enabling efficient data retrieval and system monitoring.",
      "Implemented administrative modules and reporting workflows to simplify PBX configuration and operational management.",
    ],
  },
  {
    company: "PayCall",
    role: "Full Stack Developer",
    period: "Jan 2025 – Mar 2026",
    bullets: [
      "Developed a full-stack meeting scheduling platform supporting Admin, Customer, User, and End User workflows, with dynamic UI rendering based on permissions.",
      "Designed and implemented REST APIs for meeting lifecycle management, scheduling, availability, cancellation, and updates, with authorization enforced across frontend and backend.",
      "Integrated Google Calendar, Zoom, and Microsoft Teams APIs to automate meeting creation and synchronization across three third-party platforms.",
      "Implemented scheduling logic for availability management, time-based coordination, and conflict resolution, while supporting English and Hebrew through internationalization (i18n).",
    ],
  },
];

export const projects: PortfolioProject[] = [
  {
    id: "file-uploader",
    name: "File Uploader",
    period: "Mar 2026 – Jun 2026",
    visual: "files",
    description:
      "A MERN-based file transfer platform with multiple storage providers, quota controls, streaming transfers, and background processing.",
    bullets: [
      "Integrated FTP/SFTP, Dropbox, and Google Drive, with configurable per-user storage and time-based quotas maintained in canonical bytes and seconds.",
      "Implemented quota enforcement using atomic reservation, commit, and rollback mechanisms to maintain resource consistency during concurrent uploads and failures.",
      "Built streaming-based file transfers and background job processing, including FFmpeg-based audio-duration detection to calculate time-based usage and handle long-running operations reliably.",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "FTP/SFTP",
      "Dropbox API",
      "Google Drive API",
      "BullMQ",
      "FFmpeg",
    ],
    liveDemoUrl: "https://fylix.onrender.com", // Add deployed URL when available.
    githubUrl: "https://github.com/yash5974/file_manager-client.git", // Add repository URL when available.
  },
  {
    id: "e-commerce",
    name: "E-Commerce",
    period: "Jul 2026 – Nov 2026",
    visual: "commerce",
    description:
      "A full-stack commerce application covering product discovery, customer checkout, order management, payments, and admin analytics.",
    bullets: [
      "Developed product discovery, search, filtering, sorting, cart management, checkout, order tracking, and profile functionality.",
      "Implemented REST API integration, authentication, and role-specific customer/admin workflows, with protected operations for product, order, and inventory management.",
      "Integrated Stripe and Razorpay payment gateways, supporting payment initiation, retry, status tracking, refunds, and signature-verified webhooks for payment event handling.",
      "Built an admin analytics dashboard for sales, revenue, and top-selling products, using interactive charts and data tables for business insights.",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux Toolkit",
      "Stripe",
      "Razorpay",
      "Tailwind CSS",
    ],
    liveDemoUrl: "https://e-commerce-frontend-eqd1.onrender.com/", // Add deployed URL when available.
    githubUrl: "https://github.com/yash5974/e-commerce_frontend.git", // Add repository URL when available.
  },
];
