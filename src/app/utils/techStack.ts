import { TechItem } from './projectData';

// coloured-icons ships no light-on-dark artwork for these, so they get inverted (hue preserved) in dark mode
const darkOnlyIcons = ['expressjs', 'mysql'];
export const iconContrastClass = (name: string) =>
  darkOnlyIcons.includes(name) ? 'dark:invert dark:hue-rotate-180' : '';

export type TechGroup = {
  title: string;
  blurb: string;
  items: TechItem[];
  span?: string;
}

export const techGroups: TechGroup[] = [
  {
    title: 'Frontend',
    blurb: 'Type-safe, animated, responsive interfaces.',
    span: 'md:col-span-2',
    items: [
      { name: 'react', title: 'React' },
      { name: 'nextjs', title: 'Next.js' },
      { name: 'typescript', title: 'TypeScript' },
      { name: 'vitejs', title: 'Vite' },
      { name: 'tailwindcss', title: 'Tailwind CSS' },
      { name: 'framermotion', title: 'Motion' },
      { name: 'shadcn', title: 'shadcn/ui' },
      { title: 'TanStack Router / Start' },
    ],
  },
  {
    title: 'AI & Machine Learning',
    blurb: 'From notebooks to deployed prediction APIs.',
    items: [
      { name: 'tensorflow', title: 'TensorFlow' },
      { name: 'keras', title: 'Keras' },
      { name: 'scikitlearn', title: 'Scikit-Learn' },
      { name: 'pandas', title: 'Pandas' },
      { name: 'numpy', title: 'NumPy' },
      { name: 'opencv', title: 'OpenCV' },
      { name: 'jupyter', title: 'Jupyter' },
      { title: 'Gemini & OpenRouter APIs' },
    ],
  },
  {
    title: 'Backend & Data',
    blurb: 'APIs, auth, and databases that scale with the app.',
    items: [
      { name: 'nodejs', title: 'Node.js' },
      { name: 'expressjs', title: 'Express' },
      { name: 'golang', title: 'Go' },
      { name: 'flask', title: 'Flask' },
      { name: 'postgresql', title: 'PostgreSQL' },
      { name: 'supabase', title: 'Supabase' },
      { name: 'firebase', title: 'Firebase' },
      { name: 'mongodb', title: 'MongoDB' },
      { name: 'mysql', title: 'MySQL' },
      { name: 'redis', title: 'Redis' },
      { name: 'neo4j', title: 'Neo4j' },
    ],
  },
  {
    title: 'Languages',
    blurb: 'Comfortable across the stack.',
    items: [
      { name: 'typescript', title: 'TypeScript' },
      { name: 'javascript', title: 'JavaScript' },
      { name: 'python', title: 'Python' },
      { name: 'golang', title: 'Go' },
      { name: 'java', title: 'Java' },
      { name: 'php', title: 'PHP' },
      { name: 'html', title: 'HTML' },
      { name: 'css', title: 'CSS' },
      { name: 'bash', title: 'Bash' },
    ],
  },
  {
    title: 'Tooling & Deployment',
    blurb: 'Shipping, testing, and collaborating.',
    items: [
      { name: 'git', title: 'Git' },
      { name: 'github', title: 'GitHub' },
      { name: 'docker', title: 'Docker' },
      { name: 'vercel', title: 'Vercel' },
      { name: 'vitest', title: 'Vitest' },
      { name: 'postman', title: 'Postman' },
      { name: 'figma', title: 'Figma' },
      { title: 'Hostinger' },
      { title: 'Hugging Face Spaces' },
    ],
  },
];

// Icon-only rows for the marquee band
export const marqueeRow1 = [
  'react', 'nextjs', 'typescript', 'tailwindcss', 'vitejs', 'framermotion', 'nodejs', 'expressjs', 'golang', 'supabase', 'firebase',
  'postgresql', 'mongodb', 'mysql', 'redis', 'neo4j', 'python', 'flask', 'java', 'php', 'html', 'css', 'javascript',
];

export const marqueeRow2 = [
  'tensorflow', 'keras', 'scikitlearn', 'pandas', 'numpy', 'opencv', 'matplotlib', 'jupyter', 'streamlit', 'kaggle',
  'docker', 'git', 'github', 'gitlab', 'vercel', 'cloudflare', 'cloudinary', 'postman', 'vitest', 'figma',
  'vscode', 'linux', 'ubuntu', 'notion', 'claude', 'chatgpt',
];
