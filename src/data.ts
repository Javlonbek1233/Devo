import { Project, Skill, Service, Experience, Education, Testimonial, BlogPost } from './types';

export const PERSONAL_INFO = {
  name: 'Aria Vance',
  title: 'Lead Architect & Creative Technologist',
  subtitle: 'Building Quantum-Fast Web Systems and Beautiful Interactive AI Pipelines',
  email: 'aria.vance@tech.io',
  location: 'San Francisco, CA',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  bio: 'I am a Lead Architect and Creative Technologist specializing in building high-performance, immersive digital experiences. Merging deep AI logic with premium futuristic design, I craft systems that perform as good as they look.',
  longBio: 'With over 8 years of engineering leadership, I live at the intersection of deep multi-agent orchestration, ultra-scalable web platforms, and boundary-pushing client interfaces. I believe systems should be blazing-fast, architecturally sound, and packed with micro-interactive craftsmanship. When I am not designing React rendering strategies or configuring sub-10ms LLM routing algorithms, I research particle layouts, fluid canvases, and neon-electric shader styles.'
};

export const SKILLS_DATA: Skill[] = [
  // Frontend
  { name: 'React 19 / Next.js', level: 95, category: 'Frontend', icon: 'Code2' },
  { name: 'TypeScript', level: 98, category: 'Frontend', icon: 'UserCheck' },
  { name: 'Tailwind CSS v4', level: 92, category: 'Frontend', icon: 'Palette' },
  { name: 'Framer Motion', level: 88, category: 'Frontend', icon: 'Sparkles' },
  
  // Backend
  { name: 'Node.js & Express', level: 90, category: 'Backend', icon: 'Server' },
  { name: 'GraphQL & REST APIs', level: 92, category: 'Backend', icon: 'GitPullRequest' },
  { name: 'PostgreSQL & Redis', level: 85, category: 'Backend', icon: 'Database' },
  { name: 'WebSockets & gRPC', level: 80, category: 'Backend', icon: 'Radio' },

  // AI & Data
  { name: 'Gemini & OpenAI SDKs', level: 95, category: 'AI & Data', icon: 'Cpu' },
  { name: 'LangChain Orchestration', level: 88, category: 'AI & Data', icon: 'Network' },
  { name: 'Vector DBs (Pinecone/PGVector)', level: 85, category: 'AI & Data', icon: 'Layers' },
  { name: 'Python (FastAPI / PyTorch)', level: 75, category: 'AI & Data', icon: 'Binary' },

  // Tools & DevOps
  { name: 'Docker & Kubernetes', level: 82, category: 'Tools & DevOps', icon: 'Container' },
  { name: 'Vite & Webpack Builders', level: 90, category: 'Tools & DevOps', icon: 'Zap' },
  { name: 'CI/CD (GitHub Actions)', level: 88, category: 'Tools & DevOps', icon: 'Flame' },
  { name: 'Cloudflare Workers / Edge CSS', level: 85, category: 'Tools & DevOps', icon: 'Globe' }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'srv-1',
    title: 'Full-Stack Immersive Platforms',
    description: 'High-speed web platforms engineered with React and low-latency Node.js infrastructure. Optimized for responsiveness, beautiful transitions, and perfect dark-mode delivery.',
    iconName: 'Laptop',
    priceRange: '$5k - $15k',
    features: ['Next.js/Vite optimized structure', 'Tailwind custom theme variables', 'Secure backend proxy APIs', 'Real-time state synchronization']
  },
  {
    id: 'srv-2',
    title: 'AI Pipeline & Agent Integration',
    description: 'Bespoke LLM pipelines and automated multi-agent systems. Get fast chat workflows, function calling implementations, and dynamic prompt groundings integrated securely.',
    iconName: 'Cpu',
    priceRange: '$8k - $20k',
    features: ['Gemini/OpenAI SDK configurations', 'Semantic search & Vector integrations', 'Safe token-stream pipelines', 'Detailed trace logging structures']
  },
  {
    id: 'srv-3',
    title: 'Futuristic Client Interaction & Canvas Systems',
    description: 'For brands that want to stand out. Immersive custom graphics libraries, reactive HTML5 canvases, and smooth Framer Motion micro-animations designed to captivate visitors.',
    iconName: 'Palette',
    priceRange: '$4k - $10k',
    features: ['Interactive high-FPS physics particles', 'Cyberpunk neon theme systems', 'Optimized motion triggers', 'WebGL/Canvas responsive stages']
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'prj-1',
    title: 'Quantum-Flux Console',
    description: 'A futuristic monitoring interface designed for real-time visualization of simulated quantum computational arrays.',
    longDescription: 'This interface handles real-time streams of simulated qubit telemetry via high-throughput local contexts. Utilizing complex HTML Canvas graph rendering engines, it visualizes coherence rates, thermal indexes, and quantum algorithmic state projections in a stunning glassmorphic layout.',
    category: 'Immersive Interfaces',
    tags: ['React 19', 'TypeScript', 'HTML Canvas', 'Tailwind CSS v4', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    role: 'Lead Frontend Architect',
    client: 'Apex Quantum Lab',
    timeline: '6 Weeks (March - April 2026)',
    achievements: [
      'Engineered React state queues handling 1,500 data points per second with zero visual jank.',
      'Designed custom neon visual pipelines in HTML5 Canvas, boosting rendering performance by 140%.',
      'Implemented real-time layout animations using motion/react.'
    ]
  },
  {
    id: 'prj-2',
    title: 'Synapse-X AI Engine',
    description: 'An AI-powered document analysis and context-categorization gateway utilizing server-side Gemini pipelines.',
    longDescription: 'Synapse-X serves as a clean, responsive portal for secure semantic vector processing. Users upload large files and ask structural questions; an advanced server-side Gemini wrapper maps key semantic links, generating automated network clusters and insights summaries.',
    category: 'AI Architectures',
    tags: ['Next.js', 'Express', 'Gemini SDK', 'Tailwind', 'Vector Database'],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    role: 'Full-Stack Developer',
    client: 'Cognitive Synapse Inc.',
    timeline: '10 Weeks (Nov 2025 - Jan 2026)',
    achievements: [
      'Created server-side proxy routes hiding Gemini keys securely from client browsers.',
      'Reduced initial token-processing overhead by 40% with smart prompt pooling.',
      'Built interactive particle mesh visualizer tracking node links dynamically.'
    ]
  },
  {
    id: 'prj-3',
    title: 'Aetheric Decentralized Asset Portal',
    description: 'A gorgeous dark-mode dashboard for navigating complex Web3 asset indices with sub-second responsive indexing.',
    longDescription: 'Aetheric brings a stunning neo-brutalist tech feel to distributed asset tracking. Featuring custom dark layouts, responsive key-metric grids, and interactive search-and-compare components, users can monitor asset movements without visual distraction.',
    category: 'Web Platforms',
    tags: ['TypeScript', 'Recharts', 'lucide-react', 'Tailwind CSS v4'],
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    role: 'Lead UI/UX Engineer',
    client: 'Aetheric Custody Systems',
    timeline: '4 Weeks (Feb 2026)',
    achievements: [
      'Engineered clean responsive structures supporting infinite desktop bento-grid expansions.',
      'Designed responsive charts with customized neon glow drop-shadows.',
      'Set up full keyboard layout shortcuts for lightning-fast power navigation.'
    ]
  },
  {
    id: 'prj-4',
    title: 'Nebula Immersion Engine',
    description: 'A responsive canvas playground showcasing advanced interactive rendering layouts and gravity simulations.',
    longDescription: 'Nebula is an interactive physical sandbox built directly in the browser. Users create clusters of attractive neon particles with custom velocities, observing mathematical gravitational behaviors under configurable force environments. Fully optimized for high-refresh-rate screens.',
    category: 'Immersive Interfaces',
    tags: ['React', 'HTML Canvas', 'Math Engine', 'Bespoke Particles'],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    role: 'Creative Technologist',
    client: 'Interactive Sandbox Labs',
    timeline: '3 Weeks (May 2026)',
    achievements: [
      'Created responsive physics resolver supporting up to 5,000 active nodes.',
      'Designed visual control panel with precise micro-sliders for instant environment tweak.',
      'Polished audio synthesizers generating warm ambient loops on collision peaks.'
    ]
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'exp-1',
    role: 'Lead Architect & AI Systems Specialist',
    company: 'Hyperion Cognition',
    period: '2024 - Present',
    description: [
      'Lead architectural design of Next.js and Node.js full-stack pipelines handling 2 million weekly operations.',
      'Implement secure server-side Gemini API microservices with dynamic grounding and search capabilities.',
      'Champion user-centric interactive styles, building bespoke SVG graph modules and reactive dashboards.'
    ],
    tags: ['Next.js', 'Typescript', 'Gemini AI', 'Kubernetes'],
    current: true
  },
  {
    id: 'exp-2',
    role: 'Senior Full-Stack Developer',
    company: 'Cyberspace Interactive',
    period: '2021 - 2024',
    description: [
      'Developed pixel-perfect React dashboards for complex real-time telemetry pipelines.',
      'Reduced initial render cycles by 35% through modular routing and lazy-loading components.',
      'Created customized dark/light mode transition interfaces, utilizing clean CSS-theme custom attributes.'
    ],
    tags: ['React', 'Express', 'Tailwind', 'Redux Toolkit'],
    current: false
  },
  {
    id: 'exp-3',
    role: 'Creative Interface Designer',
    company: 'PixelForge Studios',
    period: '2018 - 2021',
    description: [
      'Architected highly interactive client experiences using Canvas, SVG, and custom CSS animations.',
      'Built a reusable UI library adopted by 3 separate engineering lines, accelerating deliveries by twofold.',
      'Integrated payment gateways and secure client OAuth pipelines for early-stage SaaS setups.'
    ],
    tags: ['HTML Canvas', 'JavaScript', 'CSS3', 'Web Design'],
    current: false
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    id: 'edu-1',
    degree: 'Master of Science in Computer Science & Interaction Science',
    institution: 'Stanford University',
    period: '2016 - 2018',
    description: 'Focused on human-computer interaction, advanced interface engineering, algorithms scaling, and artificial intelligence networks.',
    achievements: [
      'Published research paper on "Dynamic Physics Interfaces with High-Performance Canvas Rendering".',
      'Designed and facilitated UI workshops for undergraduate technical lines.'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'University of California, Berkeley',
    period: '2012 - 2016',
    description: 'Rigorous training in software development lifecycles, databases configurations, object-oriented concepts, and discrete mathematics.',
    achievements: [
      'Graduated with honors in technical subjects.',
      'Lead developer in the award-winning Berkeley Solar-Race Analytics software.'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'tst-1',
    name: 'Marcus Kael',
    role: 'VP of Product',
    company: 'Apex Quantum Lab',
    feedback: 'Aria stands as a complete force. Her talent to grasp nested logical concepts in quantum calculations and instantly represent them in beautiful, fully optimized visual dashboards saved us months of feedback cycles. A true creative technologist.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 'tst-2',
    name: 'Sienna Sterling',
    role: 'Senior Executive',
    company: 'Cognitive Synapse Inc.',
    feedback: 'Integrating Gemini AI API can be complex, but Aria set up secure server proxy routes and designed a beautiful, interactive mesh dashboard that our clients absolutely adore. Her design aesthetic is incredibly clean!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 'tst-3',
    name: 'Elena Rostova',
    role: 'Technical Director',
    company: 'Aetheric Custody Systems',
    feedback: 'Aria delivered our Web3 portfolio dashboards ahead of schedule, with marvelous animations and perfect responsive support. The dark theme is flawless, establishing an incredible cyberpunk aesthetic.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 5
  }
];

export const BLOGS_DATA: BlogPost[] = [
  {
    id: 'blg-1',
    title: 'Optimizing HTML Canvas Contexts in High-Performance React Apps',
    excerpt: 'Deep dive into avoiding canvas recalculations, standard requestAnimationFrame cycles, and responsive container resizing loops.',
    content: 'When designing interactive canvases, rendering hundreds of nodes in a loop quickly stresses the CPU. Learn to initialize offscreen buffers, cache glowing neon styles inside separate reference scopes, and hook into ResizeObservers cleanly to deliver 60fps physics animations in React.',
    category: 'Graphics',
    readTime: '6 Mins Read',
    date: 'May 14, 2026',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
    views: 1240
  },
  {
    id: 'blg-2',
    title: 'Securing API Keys Server-Side: Best Full-Stack Proxy Patterns',
    excerpt: 'Why browser-loaded APIs pose dangerous vectors and how simple Express routes keep your Gemini secrets invisible.',
    content: 'Exposing client keys is the fastest way to get your cloud budget depleted. We breakdown robust full-stack proxy routing, caching token strategies in memory layer pools, and serving authenticated JSON packets cleanly to React clients safely.',
    category: 'Security',
    readTime: '8 Mins Read',
    date: 'April 28, 2026',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600',
    views: 945
  },
  {
    id: 'blg-3',
    title: 'Designing Neo-Cyberpunk Style Guides with Tailwind CSS v4',
    excerpt: 'Master custom theme configurations, nested dark layers, glow utility borders, and interactive motion setups.',
    content: 'Futuristic designs thrive on crisp, distinct visual rhythm. We explore custom @theme font declarations, drop-shadow configurations using soft color transparencies, and smooth cubic-bezier transitions for dark-mode toggle states that feel premium.',
    category: 'Design Systems',
    readTime: '5 Mins Read',
    date: 'March 10, 2026',
    image: 'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&q=80&w=600',
    views: 1530
  }
];
