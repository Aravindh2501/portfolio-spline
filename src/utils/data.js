export const PORTFOLIO_DATA = {
  name: 'Muthu Aravindh',
  title: 'Senior Frontend Developer',
  subtitle: 'React.js & React Native Specialist',
  email: 'Muthuaravindh2512001@gmail.com',
  phone: '+91 6369754272',
  location: 'Chennai, India',
  portfolio: 'muthu-aravindh-portfolio.netlify.app',
  github: 'https://github.com/Aravindh',
  linkedin: 'https://linkedin.com/in/Aravindh',

  summary: `Senior Frontend Developer with 3+ years of experience delivering enterprise-scale React.js applications across CRM, HRMS, ERP, file management, and fintech domains. Specialist in high-performance UI architecture — virtual scrolling on 10,000+ row datasets, drag-and-drop file systems, and scalable component design.`,

  stats: [
    { value: '3+', label: 'Years Exp' },
    { value: '60%+', label: 'Render Optimisation' },
    { value: '35%', label: 'Bundle Reduction' },
    { value: '50%', label: 'Faster APIs' },
  ],

  skills: [
    {
      category: 'Core Frontend',
      color: '#00d4ff',
      items: [
        { name: 'React.js', level: 95 },
        { name: 'TypeScript', level: 85 },
        { name: 'Next.js', level: 80 },
        { name: 'JavaScript ES6+', level: 95 },
        { name: 'HTML5 / CSS3', level: 90 },
      ],
    },
    {
      category: 'State & Data',
      color: '#7c3aed',
      items: [
        { name: 'Zustand', level: 90 },
        { name: 'Redux Toolkit', level: 85 },
        { name: 'TanStack Query', level: 88 },
        { name: 'TanStack Table', level: 85 },
        { name: 'React Context', level: 90 },
      ],
    },
    {
      category: 'UI Libraries',
      color: '#10b981',
      items: [
        { name: 'Material UI', level: 92 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'PrimeReact', level: 80 },
        { name: 'Framer Motion', level: 78 },
        { name: 'Bootstrap 5', level: 85 },
      ],
    },
    {
      category: '3D & Creative',
      color: '#f59e0b',
      items: [
        { name: 'Three.js', level: 72 },
        { name: 'WebGL / GLSL', level: 60 },
        { name: 'React Three Fiber', level: 70 },
        { name: 'GSAP', level: 75 },
        { name: 'CSS Animations', level: 88 },
      ],
    },
    {
      category: 'Backend & Tools',
      color: '#ec4899',
      items: [
        { name: 'Node.js / Express', level: 75 },
        { name: 'MongoDB', level: 70 },
        { name: 'RESTful APIs', level: 90 },
        { name: 'Git / GitHub', level: 92 },
        { name: 'Webpack / Vite', level: 85 },
      ],
    },
    {
      category: 'Mobile & Learning',
      color: '#06b6d4',
      items: [
        { name: 'React Native', level: 65 },
        { name: 'Expo', level: 60 },
        { name: '.NET / C#', level: 35 },
        { name: 'PostgreSQL', level: 40 },
        { name: 'Figma', level: 80 },
      ],
    },
  ],

  experience: [
    {
      role: 'Senior Frontend Developer',
      company: 'Digital Easy',
      location: 'Chennai, India',
      period: 'Sep 2024 – Present',
      color: '#00d4ff',
      highlights: [
        'Led architecture of a Google Drive–style File Management System — nested folders, drag-and-drop, bulk operations via Zustand.',
        'Solved large-scale data loading for lakhs of files with TanStack Query infinite scrolling and stale-while-revalidate caching.',
        'Applied react-window windowed rendering — consistent 60fps regardless of dataset size.',
        'Delivered full CRM platform (Zoho Bigin–inspired) covering Leads, Contacts, Companies, Products & Activities.',
        'Engineered CRM data grid with TanStack Table — sub-10ms render on 10,000+ row datasets.',
        'Built Excel preview engine; users scroll 100,000+ cell spreadsheets at 60fps without freezing.',
        'Cut re-renders by 60%+ with React.memo, useMemo, useCallback; reduced JS bundle by 35%.',
      ],
    },
    {
      role: 'React Developer & UI Designer',
      company: 'Kodukku Classifieds',
      location: 'Chennai, India',
      period: 'Dec 2023 – Jul 2024',
      color: '#7c3aed',
      highlights: [
        'Delivered end-to-end HRMS using React.js and PrimeReact — lifted employee productivity by 90%.',
        'Developed classified marketplace with dynamic listing, search, and buying/selling flows.',
        'Migrated state from Redux to Zustand mid-project — reduced boilerplate, drove 80% uplift in user engagement.',
        'Shipped ERP system from scratch with Material UI, Webpack optimisations cut server response times by 50%.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Enrich Money',
      location: 'Chennai, India',
      period: 'Dec 2022 – Aug 2023',
      color: '#10b981',
      highlights: [
        'Built complete responsive UI for real-time stock trading platform using Angular and Tailwind CSS.',
        'Implemented candlestick/line trading charts, live data feeds, and payment screens.',
        'Established design system with reusable components for high-frequency data rendering.',
        'Resolved 50+ UI/UX defects, raising satisfaction scores by 30%.',
      ],
    },
  ],

  projects: [
    {
      title: 'File Management System',
      description: 'Google Drive–style enterprise file manager with nested folders, real-time drag-and-drop, multi-select bulk operations, and virtual rendering for lakhs of files.',
      tech: ['React.js', 'Zustand', 'TanStack Query', 'react-window', 'MUI'],
      color: '#00d4ff',
      category: 'Enterprise',
      metric: '60fps on 100k+ files',
    },
    {
      title: 'CRM Platform',
      description: 'Zoho Bigin–inspired full CRM covering Leads → Deals pipeline, quotation generation, sales reporting with 10,000+ row virtual data grid.',
      tech: ['React.js', 'TanStack Table', 'Zustand', 'Node.js', 'MongoDB'],
      color: '#7c3aed',
      category: 'Enterprise',
      metric: 'Sub-10ms render',
    },
    {
      title: 'HRMS Platform',
      description: 'End-to-end Human Resource Management System with role-based access, task workflows, and reusable atomic component architecture.',
      tech: ['React.js', 'PrimeReact', 'Redux', 'Node.js'],
      color: '#10b981',
      category: 'Enterprise',
      metric: '90% productivity lift',
    },
    {
      title: 'Stock Trading Platform',
      description: 'Real-time stock trading platform with candlestick charts, live data feeds, payment flows, and high-frequency data rendering optimized for speed.',
      tech: ['Angular', 'Tailwind CSS', 'TypeScript', 'WebSocket'],
      color: '#f59e0b',
      category: 'Fintech',
      metric: '30% satisfaction uplift',
    },
    {
      title: '3D Web Experiences',
      description: 'Interactive 3D scenes using Three.js with custom GLSL shaders, animation loops, and WebGL-powered visuals integrated into React.js pages.',
      tech: ['Three.js', 'WebGL', 'GLSL', 'React.js', 'R3F'],
      color: '#ec4899',
      category: 'Creative',
      metric: 'Immersive 60fps',
      github: 'https://github.com/Aravindh',
    },
    {
      title: 'React Native App',
      description: 'Cross-platform iOS/Android app applying React.js patterns to native mobile — screen navigation, native UI components, device API integration.',
      tech: ['React Native', 'Expo', 'Zustand', 'React Navigation'],
      color: '#06b6d4',
      category: 'Mobile',
      metric: 'Cross-platform',
    },
  ],

  education: {
    degree: 'B.E. – Mechanical Engineering',
    institution: 'Kalaignar Karunanidhi Institute of Technology, Coimbatore',
    year: 'May 2022',
  },

  learning: [
    'React Native (Expo + React Navigation)',
    '.NET / ASP.NET Core',
    'PostgreSQL & Relational DB Design',
    'Full-Stack Architecture',
  ],
}
