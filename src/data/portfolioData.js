export const personalInfo = {
  name: "Tejura Rahul",
  shortName: "TR",
  role: "React & Mobile App Developer",
  tagline:
    "Building production-ready Flutter mobile apps published on Google Play Store and fast, modern React web applications.",
  location: "Rajkot, Gujarat, India",
  education: "B.Tech in Computer Science • Darshan University",
  email: "rahultejura2026@gmail.com",
  phone: "+91 94260 68560",
  phoneHref: "tel:+919426068560",
  github: "https://github.com/Rahul202408",
  linkedin: "https://www.linkedin.com/in/tejura-rahul-2025rajkot/",
  resumeHtml: "/resume.html",
  resumePdf: "/resume.pdf",
  availability: "Open to Full-Time Roles & Freelance",
};

export const experiences = [
  {
    id: "applified-intern",
    role: "React.js Developer Intern",
    company: "Applified (Simplified Web & Mobile Apps)",
    period: "Apr 2026 – Oct 2026 (6 Months)",
    location: "Rajkot, Gujarat",
    type: "Internship",
    mentor: "Kedar Dave (Founder)",
    enrollment: "22010101496",
    certificateLink:
      "https://drive.google.com/file/d/1YR7pWXZHSmZRf5RcdJf_lhSffKGvmAlM/view?usp=sharing",
    summary:
      "Completed a 6-month hands-on React.js internship focused on building responsive web interfaces, reusable component architectures, and performance-optimized production code.",
    highlights: [
      "Developed modular, responsive UI components using React.js and modern CSS.",
      "Improved frontend rendering performance and code maintainability across web projects.",
      "Collaborated on production workflows, code reviews, and UI/UX refinements.",
    ],
    tech: ["React.js", "JavaScript (ES6+)", "Responsive UI", "Performance Optimization"],
  },
];

export const skillCategories = [
  {
    name: "Mobile",
    items: [
      {
        name: "Flutter & Dart",
        badge: "Play Store Published",
        desc: "Cross-platform Android & iOS apps, Provider/Riverpod state management, local storage, and Play Store deployment.",
      },
      {
        name: "React Native",
        badge: "Cross-Platform",
        desc: "Mobile UI development with Expo, component-driven screens, and native device integrations.",
      },
    ],
  },
  {
    name: "Frontend",
    items: [
      {
        name: "React.js",
        badge: "6-Mo Internship",
        desc: "Hooks, Context API, component architecture, client-side routing, and performance tuning.",
      },
      {
        name: "JavaScript (ES6+)",
        badge: "Core Language",
        desc: "Async/await, REST API integration, state handling, and modern modular JavaScript.",
      },
      {
        name: "Tailwind CSS & Modern UI",
        badge: "Responsive Design",
        desc: "Accessible, mobile-first layouts, clean design systems, and smooth micro-interactions.",
      },
    ],
  },
  {
    name: "Backend & Data",
    items: [
      {
        name: "Firebase",
        badge: "Cloud & Auth",
        desc: "Authentication, Firestore, Realtime Database, and cloud-backed mobile/web apps.",
      },
      {
        name: "MongoDB & SQLite",
        badge: "Databases",
        desc: "NoSQL schemas with Mongoose and offline-first local SQLite persistence for Flutter apps.",
      },
    ],
  },
  {
    name: "Tools & Workflow",
    items: [
      {
        name: "Git & GitHub",
        badge: "Version Control",
        desc: "Branching workflows, pull requests, and collaborative codebase management.",
      },
      {
        name: "Figma & UI/UX",
        badge: "Design",
        desc: "Wireframing, prototyping, and translating visual concepts into production code.",
      },
    ],
  },
];

/**
 * To add a new project later, simply add a new object to this array.
 * Optional `image` field: add "/projects/my-screenshot.png" in `public/projects/` to show a real screenshot.
 */
export const projects = [
  {
    id: 12,
    title: "ClipCraft AI",
    category: "React",
    status: "Live AI SaaS",
    featured: true,
    image: "",
    link: "https://clipcraftai.tech/",
    github: "",
    description:
      "An AI-powered creator productivity SaaS that converts long-form horizontal videos into vertical 30–60s Shorts and Reels with FFmpeg processing, auto-captions, and AI Reel Studio.",
    tags: ["React.js", "AI SaaS", "FFmpeg", "Razorpay", "Web App"],
    features: [
      "Converts horizontal videos into 9:16 Blurred Fit or Center Crop Reels",
      "Real FFmpeg video processing with auto-captions and AI Reel Studio",
      "Subscription tiers with Razorpay billing and privacy-first auto-purge",
    ],
  },
  {
    id: 1,
    title: "Anusthan Jaap Application",
    category: "Flutter",
    status: "Live on Play Store",
    featured: true,
    image: "",
    link: "https://play.google.com/store/apps/details?id=com.trtech.anusthanjaap",
    github: "",
    description:
      "A published Google Play Store Flutter application designed for spiritual jaap tracking, counter analytics, and personalized daily goal management.",
    tags: ["Flutter", "Dart", "Play Store", "Offline-First", "Android"],
    features: [
      "Published on Google Play Store with active users",
      "Custom jaap counter with interactive haptic feedback",
      "Offline-first architecture with persistent progress statistics",
    ],
  },
  {
    id: 2,
    title: "Daily Expense Tracker App",
    category: "Flutter",
    status: "Live on Play Store",
    featured: true,
    image: "",
    link: "https://play.google.com/store/apps/details?id=com.trtech.expense_tracker",
    github: "",
    description:
      "A published Google Play Store personal finance and budget manager app to track daily expenses, income streams, categories, and monthly spending insights.",
    tags: ["Flutter", "Dart", "SQLite", "Play Store", "Android"],
    features: [
      "Published on Google Play Store with real-time expense tracking",
      "Category-wise spending breakdown and monthly budget insights",
      "Fast offline-first local database architecture",
    ],
  },
  {
    id: 3,
    title: "English Spelling Quiz App",
    category: "Flutter",
    status: "Live on Play Store",
    featured: false,
    image: "",
    link: "https://play.google.com/store/apps/details?id=com.trtech.spelling_quiz",
    github: "",
    description:
      "A published Google Play Store educational word puzzle game designed to improve English spelling, vocabulary skills, and speed across interactive levels.",
    tags: ["Flutter", "Dart", "Education", "Play Store", "Android"],
    features: [
      "Published on Google Play Store with interactive quiz gameplay",
      "Multiple challenging levels with audio feedback and score evaluation",
      "Smooth offline-first mobile experience",
    ],
  },
  {
    id: 4,
    title: "Comfy React E-Commerce",
    category: "React",
    status: "Live Web App",
    featured: true,
    image: "",
    link: "https://comfyprojects.netlify.app/",
    github: "https://github.com/Rahul202408",
    description:
      "A feature-rich React e-commerce web platform showcasing furniture collections with dynamic filtering, product details, and persistent cart management.",
    tags: ["React.js", "JavaScript", "Context API", "Modern CSS", "Netlify"],
    features: [
      "Interactive product catalog with multi-criteria filtering",
      "Dynamic cart state management and responsive layout",
      "Fast client-side rendering deployed on Netlify",
    ],
  },
  {
    id: 5,
    title: "Backroads Tour & Travel App",
    category: "React",
    status: "Live Web App",
    featured: false,
    image: "",
    link: "https://backbroad-app-tr.netlify.app/",
    github: "https://github.com/Rahul202408",
    description:
      "A responsive travel & tour showcase web application highlighting featured destinations, tour packages, and smooth section navigation.",
    tags: ["React.js", "JavaScript", "Responsive UI", "Netlify"],
    features: [
      "Curated tour package catalog with destination highlights",
      "Smooth scroll navigation across desktop and mobile viewports",
      "Clean, modular React component structure",
    ],
  },
  {
    id: 6,
    title: "Unsplash Image Search App",
    category: "React",
    status: "Live Web App",
    featured: false,
    image: "",
    link: "https://tempviterahul26.netlify.app/",
    github: "https://github.com/Rahul202408",
    description:
      "A fast Vite + React application integrating the Unsplash API for searching high-resolution photos with an interactive dark/light theme toggle.",
    tags: ["React.js", "Unsplash API", "Vite", "Dark Mode", "Netlify"],
    features: [
      "Real-time Unsplash photo search with keyword filtering",
      "Dark / light theme toggle with smooth state persistence",
      "Fast Vite build and responsive grid gallery",
    ],
  },
  {
    id: 7,
    title: "Bubblix Blast",
    category: "Flutter",
    status: "Live on Play Store",
    featured: true,
    image: "/projects/bubblix-blast.webp",
    link: "https://play.google.com/store/apps/details?id=com.tr.tech.solutions.bubblix_blast&pcampaignid=web_share",
    github: "",
    description:
      "An addictive Match-3 bubble shooter puzzle adventure published on Google Play Store featuring 100+ puzzle stages, power boosters, and daily rewards.",
    tags: ["Flutter", "Game Dev", "Play Store", "100+ Levels", "Android"],
    features: [
      "Published on Google Play Store under TR Tech Solutions",
      "100+ challenging puzzle stages across themed worlds",
      "Power boosters, combos, and daily reward progression",
    ],
  },
  {
    id: 8,
    title: "QuickQR: QR Scanner & Maker",
    category: "Flutter",
    status: "Live on Play Store",
    featured: true,
    image: "/projects/quickqr.webp",
    link: "https://play.google.com/store/apps/details?id=com.trtech.quickqr.app&pcampaignid=web_share",
    github: "",
    description:
      "An ultra-fast QR code scanner and custom QR generator for websites, Wi-Fi, text, cards, and URLs with built-in scan history.",
    tags: ["Flutter", "QR Scanner", "Play Store", "Utility", "Android"],
    features: [
      "Instant camera QR scanning and custom QR generation",
      "Supports Website, Wi-Fi, Text, Card, and URL formats",
      "Clean dark UI with persistent scan & creation history",
    ],
  },
  {
    id: 9,
    title: "Remindly: Reminder & Notes",
    category: "Flutter",
    status: "Live on Play Store",
    featured: true,
    image: "/projects/remindly.webp",
    link: "https://play.google.com/store/apps/details?id=com.trtech.remindly&pcampaignid=web_share",
    github: "",
    description:
      "An all-in-one daily productivity companion for smart reminders, alarms, quick notes, and to-do lists designed to keep users organized.",
    tags: ["Flutter", "Productivity", "Local Notifications", "Play Store", "Android"],
    features: [
      "Smart scheduled reminders, alarms, and daily habit tracking",
      "Integrated quick notes and to-do task management",
      "Customizable themes and offline-first local storage",
    ],
  },
  {
    id: 10,
    title: "Life Calculator",
    category: "Flutter",
    status: "Live on Play Store",
    featured: false,
    image: "/projects/life-calculator.webp",
    link: "https://play.google.com/store/apps/details?id=com.lifecalc.app.life_calculator&pcampaignid=web_share",
    github: "",
    description:
      "An all-in-one real-life calculator covering Money, Shopping, Travel, Home, Business, and Study calculations in a single fast mobile app.",
    tags: ["Flutter", "Dart", "Finance & Utility", "Play Store", "Android"],
    features: [
      "Multi-domain calculators for Money, Shopping, Travel & Business",
      "Clean, responsive mobile interface for quick daily calculations",
      "Published live on Google Play Store",
    ],
  },
  {
    id: 11,
    title: "Krishna Ghee",
    category: "Flutter",
    status: "Live on Play Store",
    featured: false,
    image: "/projects/krishna-ghee.webp",
    link: "https://play.google.com/store/apps/details?id=com.tr.tech.krishnaghee&pcampaignid=web_share",
    github: "",
    description:
      "A traditional dairy & ghee product showcase and ordering app featuring product catalogs, favorites, multi-language support, and store info.",
    tags: ["Flutter", "E-Commerce", "Multi-Language", "Play Store", "Android"],
    features: [
      "Product catalog for pure Cow & Buffalo Ghee varieties",
      "Save favorites, multi-language support, and direct ordering",
      "Published live on Google Play Store",
    ],
  },
];

export const certificates = [
  {
    id: 1,
    title: "Web Development Hackathon",
    issuer: "Darshan University, Rajkot",
    date: "Dec 2023",
    certId: "DUH23165",
    badge: "Hackathon",
    link: "https://drive.google.com/file/d/1rjrYRG2hYaj4XeEzF64UkQYPcL3rN8ZP/view?usp=sharing",
    description:
      "One-day Web Development Hackathon organized by the Department of Computer Science & Engineering, Darshan University.",
  },
  {
    id: 2,
    title: "Copilot Foundations",
    issuer: "Microsoft & Simplilearn SkillUp",
    date: "June 2025",
    certId: "8429685",
    badge: "AI & Productivity",
    link: "https://drive.google.com/file/d/1zaelp0xYp9MJr3cjygJrEvA9vlcNUBz8/view?usp=sharing",
    description:
      "Completed Microsoft Copilot Foundations certification covering AI-assisted workflows and productivity.",
  },
  {
    id: 3,
    title: "Gemini for Google Workspace",
    issuer: "Google Cloud & Simplilearn SkillUp",
    date: "April 2025",
    certId: "8133060",
    badge: "Google Cloud AI",
    link: "https://drive.google.com/file/d/1BUbzZ3o6KPMH7Vd9bNJDyDIFs4CMu2Iv/view?usp=sharing",
    description:
      "Completed Google Cloud training on applying Gemini AI across Google Workspace tools.",
  },
  {
    id: 4,
    title: "NPTEL Cloud Computing",
    issuer: "NPTEL • IIT Kharagpur",
    date: "Jan – Apr 2025",
    certId: "",
    badge: "Cloud Computing",
    link: "https://drive.google.com/file/d/14mIJ4sxHvZMHjjTbMJgftnSvCq6qzb1t/view?usp=sharing",
    description:
      "12-week NPTEL Online Certification in Cloud Computing from IIT Kharagpur covering cloud architecture, virtualization, and distributed systems.",
  },
  {
    id: 5,
    title: "Machine Learning Specialization",
    issuer: "Simplilearn SkillUp",
    date: "April 2025",
    certId: "8139427",
    badge: "Machine Learning",
    link: "https://drive.google.com/file/d/1w0Z_P0pOystsQnRr3gpOJhKY5PnaPV1_/view?usp=sharing",
    description:
      "Completed Machine Learning fundamentals covering supervised and unsupervised learning concepts.",
  },
];
