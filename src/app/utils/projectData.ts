// `name` is a coloured-icons class suffix; entries without one render as text chips
export type TechItem = { name?: string; title: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  year: number;
  role: string;
  featured?: boolean;
  techStack: TechItem[];
  githubLink?: string;
  extraLinks?: { label: string; href: string }[];
  hostedLink?: string;
  images: { src: string; alt: string }[];
}

export const projectData: Project[] = [
  {
    slug: "opfbex",
    name: "OPFBEX 2026",
    tagline: "Landing page, registration, and ticketing for Central Luzon's premier culinary expo.",
    description: "The official platform for the One Pampanga Food and Beverage Expo 2026, built through a partnership between Dara Consulting Inc. and Project01, the expo's organizer. It served as both the event's public landing page and its registration and ticketing system for a five-day expo spanning 10+ venues across Angeles and Clark.",
    highlights: [
      "Handled around 2,000 recorded registrants across the event",
      "Registration and ticketing for three pass types: visitor, exhibitor, and sponsor",
      "Attendee accounts for viewing, printing, and managing claimed event passes",
      "Exhibitor registration with an enforced deadline cutoff ahead of booth preparations",
      "Event landing page covering the program, schedule, exhibitors, and venues, plus a post-event feedback form",
      "Sole developer, building from a coworker's design, and the on-site developer maintaining the platform during the event",
    ],
    year: 2026,
    role: "Sole Developer, Dara Consulting",
    featured: true,
    techStack: [
      { name: "nextjs", title: "Next.js" },
      { name: "react", title: "React" },
      { name: "tailwindcss", title: "Tailwind CSS" },
    ],
    hostedLink: "https://opfbex.project01.ph",
    images: [
      { src: "/projects/opfbex-hero.png", alt: "OPFBEX 2026 landing page" },
      { src: "/projects/opfbex-2.png", alt: "OPFBEX 2026 pass holder sign-in" },
    ]
  },
  {
    slug: "switch-ecomobility",
    name: "Switch EcoMobility",
    tagline: "Electric fleets for Philippine roads.",
    description: "The company website for Switch Eco Mobility Inc., a Dara360 company and Pampanga-based provider of electric PUVs, logistics vans, and corporate fleet EVs. It walks transport cooperatives and fleet operators through one end-to-end program: vehicles, charging, compliance, and financing.",
    highlights: [
      "Fleet explorer for the Modern PUV, logistics, and corporate segments",
      "Savings calculator that shows operators what their fleet keeps by switching to electric",
      "Compliance guidance for the EVIDA Law and DOTr Omnibus Franchising Guidelines",
      "Fleet-quote lead capture and Switch Hub location details",
    ],
    year: 2026,
    role: "Developer, Dara Consulting",
    featured: true,
    techStack: [
      { name: "nextjs", title: "Next.js" },
      { name: "react", title: "React" },
      { name: "tailwindcss", title: "Tailwind CSS" },
    ],
    hostedLink: "https://switchecomobility.com",
    images: [
      { src: "/projects/switch-1.png", alt: "Switch EcoMobility homepage" },
    ]
  },
  {
    slug: "evolution-storybook",
    name: "Evolution: The Storybook",
    tagline: "An interactive journey through Earth's evolutionary history.",
    description: "An educational web storybook built for a College of Education thesis at MSU-IIT. Learners follow Diego, a curious time traveler, through 10 animated scenes, from early Earth's volcanic landscapes to the rise of modern humans.",
    highlights: [
      "10 interactive, animated scenes powered by Framer Motion",
      "Asset preloading for seamless scene transitions",
      "Audio integration for immersive encounters",
      "Responsive across mobile, tablet, desktop, and TV displays",
      "Sole developer, working alongside three thesis researchers and a graphic artist",
    ],
    year: 2026,
    role: "Sole Developer",
    techStack: [
      { name: "react", title: "React 19" },
      { name: "typescript", title: "TypeScript" },
      { name: "vitejs", title: "Vite" },
      { name: "tailwindcss", title: "Tailwind CSS" },
      { name: "framermotion", title: "Framer Motion" },
    ],
    githubLink: "https://github.com/Rikuron/CED_Storybook",
    hostedLink: "https://ced-storybook.vercel.app",
    images: [
      { src: "/projects/storybook-1.png", alt: "Evolution Storybook title scene" },
    ]
  },
  {
    slug: "flash-flood-portal",
    name: "Flash Flood Risk Portal",
    tagline: "Instant disaster risk scoring for faster evacuations.",
    description: "Built for a Grade 10 research study at Iligan City East National High School. It implements the Disaster Risk Formula, (H × V × E) / C, to instantly classify flash flood risk so responders can prioritize evacuations.",
    highlights: [
      "Validated risk calculator with a five-tier risk classification",
      "Educational scoring criteria for hazard, vulnerability, exposure, and capacity",
      "Sole website developer for the student research team",
    ],
    year: 2025,
    role: "Website Developer",
    techStack: [
      { name: "nextjs", title: "Next.js" },
      { name: "react", title: "React 19" },
      { name: "typescript", title: "TypeScript" },
      { name: "tailwindcss", title: "Tailwind CSS" },
    ],
    githubLink: "https://github.com/Rikuron/Grade_10_Flash_Flood_Risk_Portal",
    hostedLink: "https://flash-flood-risk-portal.vercel.app",
    images: [
      { src: "/projects/flood-1.png", alt: "Flash Flood Risk Portal homepage" },
    ]
  },
  {
    slug: "yamz",
    name: "Yamz Computer Solutions",
    tagline: "Official company landing page, built during my internship.",
    description: "A modern, responsive landing page for the company I interned at, featuring a full-screen video hero, interactive service carousels, and a scroll-aware header that tracks the active section.",
    highlights: [
      "Full-screen video hero with floating animations",
      "SwiperJS-powered About and Services sliders, rendered from data files",
      "Sticky header with active-section highlighting and a go-to-top button",
    ],
    year: 2025,
    role: "Intern Developer",
    techStack: [
      { name: "tailwindcss", title: "Tailwind CSS" },
      { name: "typescript", title: "TypeScript" },
      { name: "react", title: "React" },
      { name: "nextjs", title: "NextJS" },
      { name: "cloudinary", title: "Cloudinary" },
      { title: "SwiperJS" },
    ],
    githubLink: "https://github.com/Rikuron/Yamz_Landing_Page",
    hostedLink: "https://yamz-computer-solutions.vercel.app",
    images: [
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752405802/yamz_1_vddnun.png", alt: "Yamz Computer Solutions Landing Page Image 1" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406012/yamz_2_wng7gc.png", alt: "Yamz Computer Solutions Landing Page Image 2" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406003/yamz_3_gwrboa.png", alt: "Yamz Computer Solutions Landing Page Image 3" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406006/yamz_4_k1c2v3.png", alt: "Yamz Computer Solutions Landing Page Image 4" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406005/yamz_5_sd2f0c.png", alt: "Yamz Computer Solutions Landing Page Image 5" }
    ]
  },
  {
    slug: "ict-month-2025",
    name: "Iligan ICT Month 2025",
    tagline: "Event microsite for the City Government of Iligan.",
    description: "A microsite that my co-developers from DEVCON Iligan and I built for LGU Iligan's 2025 ICT Month, with information about the celebration and the events happening throughout it. The event has wrapped and the site is no longer hosted, but the source is public.",
    highlights: [
      "Built collaboratively with DEVCON Iligan volunteers",
      "Event schedule and information pages for the public",
    ],
    year: 2025,
    role: "Co-Developer, DEVCON Iligan",
    techStack: [
      { name: "tailwindcss", title: "Tailwind CSS" },
      { name: "typescript", title: "TypeScript" },
      { name: "react", title: "React" },
      { name: "vitejs", title: "Vite" },
      { name: "cloudinary", title: "Cloudinary" },
    ],
    githubLink: "https://github.com/DEVCON-Iligan/iligan-ictmonth2025",
    images: [
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406205/microsite_1_gbxsks.png", alt: "Iligan ICT Month 2025 Microsite Image 1" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406205/microsite_2_e6jq1h.png", alt: "Iligan ICT Month 2025 Microsite Image 2" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406204/microsite_3_mbehdt.png", alt: "Iligan ICT Month 2025 Microsite Image 3" },
      { src: "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752406205/microsite_4_t0n0mi.png", alt: "Iligan ICT Month 2025 Microsite Image 4" }
    ]
  }
]
