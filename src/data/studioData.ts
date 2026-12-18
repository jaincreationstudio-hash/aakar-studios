export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface PortfolioWork {
  id: number;
  category:
    | 'Web Page'
    | 'Graphic Design'
    | 'Creative Art Work'
    | '3D Interior'
    | 'Fashion Magazine'
    | 'Creative Photoshoot'
    | 'Poster'
    | 'UX'
    | 'Graphics'
    | 'Branding Package'
    | 'Online Shopping UI'
    | 'Poster on Wall'
    | 'Website Design';
  disciplineGroup: 'Design & Branding' | '3D, Art & Print' | 'Digital & UI/UX';
  image: string;
  width: number;
  height: number;
  spanClass: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const STUDIO_LOCATION = {
  // Update placeId or mapsUrl anytime with your verified Google Maps Place ID
  placeId: 'ChIJ_AAKAR_STUDIOS_BENGALURU_MICO_LAYOUT',
  addressLine1: '#636/C, 2nd Floor, 12th Cross, 7th Main Road',
  landmark: 'Opposite to Indira Canteen, Mico Layout, Stage 2',
  cityState: 'Bengaluru, Karnataka, India',
  fullAddress:
    '#636/C, 2nd Floor, 12th Cross, 7th Main Road, Opposite to Indira Canteen, Mico Layout, Stage 2, Bengaluru, Karnataka.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=636%2FC%2C+12th+Cross%2C+7th+Main+Road%2C+Opposite+to+Indira+Canteen%2C+Mico+Layout%2C+Stage+2%2C+Bengaluru%2C+Karnataka',
  embedUrl:
    'https://maps.google.com/maps?q=12th%20Cross%207th%20Main%20Road%20Mico%20Layout%20Stage%202%20Bengaluru%20Karnataka&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

declare global {
  interface Window {
    __AAKAR_ASSET_BASE__?: string;
  }
}

export const assetUrl = (relativePath: string): string => {
  const clean = relativePath.replace(/^\/+/, '');
  const base =
    typeof window !== 'undefined' && window.__AAKAR_ASSET_BASE__
      ? window.__AAKAR_ASSET_BASE__.replace(/\/+$/, '')
      : './aakar-assets';
  return `${base}/${clean}`;
};

export const STUDIO_INFO = {
  name: 'Aakar Studios',
  logo: assetUrl('aakar-logo.png'),
  heroVisualPrimary: assetUrl('aakar.jpg'),
  heroVisualSecondary: assetUrl('basketball-court.jpg'),
  heroHeadline: 'We Turn Ideas Into Extraordinary Visual Experiences.',
  heroSubheadline:
    'From imagination to execution. We create visual stories, digital experiences and creative solutions that make brands stand out.',
  heroDisciplines:
    '2D & 3D Animation · Graphic Design · Architectural Visualization · VFX & Media Production · UI/UX & Web Development',
  aboutHeadline: 'Creativity Shaped by Imagination. Built With Technology.',
  aboutLead:
    'Aakar Studios is a design-driven creative company backed by strong technical expertise, global experience, and creative talent that understands corporate craft.',
  aboutBody:
    'Blending artistic direction with modern production pipelines, we specialize in animated videos, graphic design, architectural walkthroughs and stills, commercial advertisements, web and application design, visual effects, and compositing—translating complex ideas into clear, memorable visual communication.',
  contactHeadline: "Have an Idea? Let's Create Something Extraordinary.",
  contactSubheadline:
    "Every great project begins with a conversation. Tell us what you're imagining, and let's bring it to life.",
  address: STUDIO_LOCATION.fullAddress,
  mapsUrl: STUDIO_LOCATION.mapsUrl,
  email: 'namaste@aakarstudioz.in',
  phoneDisplay: '+91 9986541341',
  phoneHref: 'tel:+919986541341',
  copyright: '© 2021–2025 Aakar Studios. All Rights Reserved.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    index: '01.',
    title: 'Graphic Design',
    shortTitle: 'Graphic Design',
    summary:
      'Creative visual communication for brands across digital and traditional media. From corporate brochures and industrial communication to posters, promotional designs, and campaign creatives, we craft work that connects clearly with audiences.',
    highlights: [
      'Cross-Platform Brand Communication',
      'Corporate, Industrial & Hospitality Brochures',
      'Film, Theatre & Campaign Posters and Flex Design',
      'Editorial Layouts & Identity Packages',
    ],
    image: assetUrl('gd.jpg'),
    imageAlt: 'Aakar Studios graphic design concept illustration',
  },
  {
    id: 'animation',
    index: '02.',
    title: '2D & 3D Animation',
    shortTitle: '2D & 3D Animation',
    summary:
      'Creative animation solutions supported by a comprehensive studio library of storyboarding, animatics, 3D models, props, textures, characters, and lighting—built to deliver high-craft motion within focused timelines.',
    highlights: [
      'Storyboarding, Animatics & Character Design',
      '3D Modeling, Texturing & Studio Lighting',
      'Advertising, Film, Training & E-Learning Modules',
      'Web Banners, 2D Flash & Logo Animations',
    ],
    image: assetUrl('2d.jpg'),
    imageAlt: 'Digital pen display illustrating 2D character animation linework and color',
  },
  {
    id: 'media-vfx',
    index: '03.',
    title: 'Media Production & VFX',
    shortTitle: 'Media & VFX',
    summary:
      'End-to-end media production covering pre-production, production, and post-production for film, broadcast, and digital channels—elevated by dedicated visual effects, compositing, and SFX artists.',
    highlights: [
      'Pre-Production, Production & Post-Production',
      'Visual Effects & Multi-Layer Compositing',
      'Sound Effects (SFX) & Post Finishing',
      'Film, Broadcast, Streaming & Commercial Media',
    ],
    image: assetUrl('ms.jpg'),
    imageAlt: 'Broadcast and live visual production stage environment',
  },
  {
    id: 'ui-ux-dev',
    index: '04.',
    title: 'UI/UX, App & Web Development',
    shortTitle: 'UI/UX & Web Dev',
    summary:
      'Creative digital experiences combining user-focused interface architecture with modern web and application development—turning brand storytelling into responsive, intuitive digital products.',
    highlights: [
      'User Experience Architecture & Wireframing',
      'Responsive Web & E-Commerce Interfaces',
      'Mobile & Cross-Platform App Development',
      'Interactive Product Showcases & Digital Systems',
    ],
    image: assetUrl('ui.jpg'),
    imageAlt: 'Responsive mobile and web interface wireframes on laptop and phone',
  },
];

export const ADDITIONAL_CAPABILITIES = [
  {
    title: 'Architectural Walkthroughs & Stills',
    detail:
      'Photorealistic 3D interior and exterior visualizations, spatial renders, and cinematic walkthrough films for real estate and architecture.',
  },
  {
    title: 'Commercial Advertisements',
    detail:
      'Concept-to-screen commercial spots blending live production, motion design, and post-production finishing for television and digital.',
  },
  {
    title: 'E-Learning, AR & VR Solutions',
    detail:
      'Interactive training media, augmented reality, and virtual reality experiences engineered for clarity, retention, and engagement.',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 1,
    category: 'Web Page',
    disciplineGroup: 'Digital & UI/UX',
    image: assetUrl('gallery/1.jpg'),
    width: 243,
    height: 162,
    spanClass: 'md:col-span-4',
  },
  {
    id: 2,
    category: 'Graphic Design',
    disciplineGroup: 'Design & Branding',
    image: assetUrl('gallery/2.jpg'),
    width: 227,
    height: 162,
    spanClass: 'md:col-span-4',
  },
  {
    id: 3,
    category: 'Creative Art Work',
    disciplineGroup: '3D, Art & Print',
    image: assetUrl('gallery/3.jpg'),
    width: 379,
    height: 214,
    spanClass: 'md:col-span-4',
  },
  {
    id: 4,
    category: '3D Interior',
    disciplineGroup: '3D, Art & Print',
    image: assetUrl('gallery/4.jpg'),
    width: 468,
    height: 264,
    spanClass: 'md:col-span-6',
  },
  {
    id: 5,
    category: 'Fashion Magazine',
    disciplineGroup: 'Design & Branding',
    image: assetUrl('gallery/5.jpg'),
    width: 475,
    height: 336,
    spanClass: 'md:col-span-6',
  },
  {
    id: 6,
    category: 'Creative Photoshoot',
    disciplineGroup: '3D, Art & Print',
    image: assetUrl('gallery/6.jpg'),
    width: 379,
    height: 284,
    spanClass: 'md:col-span-4',
  },
  {
    id: 7,
    category: 'Poster',
    disciplineGroup: '3D, Art & Print',
    image: assetUrl('gallery/7.jpg'),
    width: 468,
    height: 234,
    spanClass: 'md:col-span-4',
  },
  {
    id: 8,
    category: 'UX',
    disciplineGroup: 'Digital & UI/UX',
    image: assetUrl('gallery/8.jpg'),
    width: 439,
    height: 267,
    spanClass: 'md:col-span-4',
  },
  {
    id: 9,
    category: 'Graphics',
    disciplineGroup: 'Design & Branding',
    image: assetUrl('gallery/9.jpg'),
    width: 401,
    height: 267,
    spanClass: 'md:col-span-5',
  },
  {
    id: 10,
    category: 'Branding Package',
    disciplineGroup: 'Design & Branding',
    image: assetUrl('gallery/10.png'),
    width: 187,
    height: 281,
    spanClass: 'md:col-span-3',
  },
  {
    id: 11,
    category: 'Online Shopping UI',
    disciplineGroup: 'Digital & UI/UX',
    image: assetUrl('gallery/11.jpg'),
    width: 428,
    height: 281,
    spanClass: 'md:col-span-4',
  },
  {
    id: 12,
    category: 'Poster on Wall',
    disciplineGroup: '3D, Art & Print',
    image: assetUrl('gallery/12.jpg'),
    width: 845,
    height: 363,
    spanClass: 'md:col-span-7',
  },
  {
    id: 13,
    category: 'Website Design',
    disciplineGroup: 'Digital & UI/UX',
    image: assetUrl('gallery/13.jpg'),
    width: 620,
    height: 349,
    spanClass: 'md:col-span-5',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  ...PORTFOLIO_WORKS.map((work) => work.category),
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'kalyan-biradar',
    name: 'Kalyan Biradar',
    role: 'Lead Graphic Designer',
    bio: '6+ years of experience in graphic designing.',
    image: assetUrl('team/1.jpg'),
  },
  {
    id: 'dinesh-kumar',
    name: 'Dinesh Kumar',
    role: 'Technical Head',
    bio: '12 years of experience in 3D, augmented reality and virtual reality entertainment.',
    image: assetUrl('team/2.jpeg'),
  },
  {
    id: 'manjunath-k',
    name: 'Manjunath K',
    role: 'Technical Manager',
    bio: '15+ years of experience in web and application development.',
    image: assetUrl('team/3.jpeg'),
  },
  {
    id: 'ravikiran-pn',
    name: 'Ravikiran P N',
    role: 'Founder / CEO',
    bio: '13+ years of experience in designing and animation, with a focus on insights and ideas that drive conversion.',
    image: assetUrl('team/4.jpg'),
  },
];

export const PROJECT_TYPES = [
  'Graphic Design & Branding',
  '2D & 3D Animation',
  'Architectural Walkthrough & Stills',
  'Media Production, VFX & SFX',
  'UI/UX, App & Web Development',
  'Commercial Advertisement / E-Learning',
] as const;
