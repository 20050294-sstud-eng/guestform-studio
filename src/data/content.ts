import heroDining from '../assets/hero-dining.jpg';
import heroPour from '../assets/hero-pour.jpg';
import povAtmosphere from '../assets/pov-atmosphere.jpg';
import lensFood from '../assets/lens-food.jpg';
import lensPeople from '../assets/lens-people.jpg';
import lensMoments from '../assets/lens-moments.jpg';

export const BRAND = {
  name: 'GUESTFORM STUDIO',
  shortName: 'GUESTFORM',
  tagline: 'Beyond Service. Into Experience.',
  pillarsLine: 'FOOD. CONTENT. CREATIVE.',
  heroStatement: 'We shape how people see, feel and choose your place.',
  descriptor: 'A CREATIVE PARTNER FOR CAFÉS & RESTAURANTS',
  phoneDisplay: '+91 816 926 4293',
  phoneHref: 'tel:+918169264293',
  email: 'harshagone54@gmail.com',
  emailHref: 'mailto:harshagone54@gmail.com',
  whatsappHref:
    'https://wa.me/918169264293?text=Hello%20GUESTFORM%20STUDIO%2C%20I%27d%20love%20to%20discuss%20creative%20content%20for%20my%20caf%C3%A9%20%2F%20restaurant.',
};

export const IMAGES = {
  heroDining,
  heroPour,
  povAtmosphere,
  lensFood,
  lensPeople,
  lensMoments,
};

export const HERO_REEL = [
  {
    src: heroDining,
    alt: 'Candlelit fine dining table with seared signature dish on handmade stoneware and chilled wine',
    caption: 'Frame 01 — Evening Service & Plating',
  },
  {
    src: heroPour,
    alt: 'Warm amber pour from a brushed brass vessel into crystal glassware on dark honed marble',
    caption: 'Frame 02 — Motion, Light & Atmosphere',
  },
  {
    src: lensMoments,
    alt: 'Guests sharing a candlelit toast with crystal coupe glasses over artisan plates',
    caption: 'Frame 03 — Guest Experience & Occasion',
  },
];

export const NAV_ITEMS = [
  { id: 'point-of-view', label: 'Point of View', index: '01' },
  { id: 'who-we-are', label: 'About', index: '02' },
  { id: 'what-we-do', label: 'Services', index: '03' },
  { id: 'how-we-work', label: 'Process', index: '04' },
  { id: 'the-value', label: 'Value', index: '05' },
  { id: 'creative-lens', label: 'Lens', index: '06' },
  { id: 'partner-with-us', label: 'Partners', index: '07' },
] as const;

export const APPROACH_STEPS = [
  'Understand the place.',
  'Find the story.',
  'Create the feeling.',
  'Invite the visit.',
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focusLabel: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Food photography',
    description: 'Signature dishes, textures and details.',
    focusLabel: 'Still Imagery & Art Direction',
    details: ['Menu & hero dish lighting', 'Ingredient & texture studies', 'Tableware & styling direction'],
    image: lensFood,
    imageAlt: 'Seared scallop and charred heirloom carrots plated on matte speckled stoneware',
  },
  {
    number: '02',
    title: 'Cinematic videography',
    description: 'Atmosphere-led films and short-form video.',
    focusLabel: 'Moving Image & Mood Films',
    details: ['Ambience & dining room films', 'Kitchen craft & slow pours', 'Short-form brand vignettes'],
    image: heroDining,
    imageAlt: 'Candlelit dining room atmosphere captured for cinematic restaurant storytelling',
  },
  {
    number: '03',
    title: 'Instagram Reels',
    description: 'Platform-native ideas built to hold attention.',
    focusLabel: 'Vertical Storytelling',
    details: ['Concept & pacing direction', 'Trend-aware hospitality formats', 'Consistent visual rhythm'],
    image: heroPour,
    imageAlt: 'Artisan amber pour framed for vertical short-form hospitality Reels',
  },
  {
    number: '04',
    title: 'Social media management',
    description: 'Consistent planning, publishing and presence.',
    focusLabel: 'Digital Presence',
    details: ['Monthly editorial calendars', 'Caption voice & publishing', 'Cohesive grid curation'],
    image: povAtmosphere,
    imageAlt: 'Sunlit travertine café table with croissant and flat white coffee',
  },
  {
    number: '05',
    title: 'Promotions & campaigns',
    description: 'Seasonal offers, launches and brand moments.',
    focusLabel: 'Campaign Direction',
    details: ['New menu & venue launches', 'Seasonal hospitality stories', 'Event & occasion rollouts'],
    image: lensMoments,
    imageAlt: 'Guests toasting over candlelit artisan plates during a seasonal evening launch',
  },
  {
    number: '06',
    title: 'Creative design',
    description: 'Menus, promotional artwork and digital assets.',
    focusLabel: 'Editorial Design Systems',
    details: ['Print & digital menu layouts', 'Campaign & offer artwork', 'Cohesive visual templates'],
    image: lensPeople,
    imageAlt: 'Specialty coffee barista pouring latte art on warm walnut espresso counter',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'We learn your concept, audience and goals.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We identify signature stories and creative direction.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'We shoot, design and produce the content.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'We edit and organise assets for your platforms.',
  },
  {
    number: '05',
    title: 'Grow',
    description: 'We help you build a consistent digital presence.',
  },
];

export const VALUE_PILLARS = [
  {
    label: 'BE SEEN',
    description: 'Present your food and space with clarity.',
  },
  {
    label: 'BE RECOGNISED',
    description: 'Build a consistent, memorable identity.',
  },
  {
    label: 'BE CHOSEN',
    description: 'Give potential guests a reason to visit.',
  },
  {
    label: 'STAY CONNECTED',
    description: 'Keep your audience engaged between visits.',
  },
];

export type LensCategory = 'ALL' | 'THE FOOD' | 'THE SPACE' | 'THE PEOPLE' | 'THE MOMENTS';

export interface LensPillar {
  category: Exclude<LensCategory, 'ALL'>;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const LENS_PILLARS: LensPillar[] = [
  {
    category: 'THE FOOD',
    title: 'THE FOOD',
    description: 'Hero dishes, ingredients, preparation and plating.',
    image: lensFood,
    imageAlt: 'Signature seared scallop dish with charred carrots and herb oil on speckled stoneware',
  },
  {
    category: 'THE SPACE',
    title: 'THE SPACE',
    description: 'Interiors, ambience, design and atmosphere.',
    image: povAtmosphere,
    imageAlt: 'Sunlit minimalist café table beside warm limewash plaster wall and window shadows',
  },
  {
    category: 'THE PEOPLE',
    title: 'THE PEOPLE',
    description: 'Chefs, teams, craft and stories behind the menu.',
    image: lensPeople,
    imageAlt: 'Barista in raw linen apron pouring latte art into handmade ceramic cup',
  },
  {
    category: 'THE MOMENTS',
    title: 'THE MOMENTS',
    description: 'Guest experience, occasions and reasons to return.',
    image: lensMoments,
    imageAlt: 'Evening toast with crystal coupe glasses over shared sourdough and taper candles',
  },
];

export interface GalleryStudyItem {
  id: string;
  category: Exclude<LensCategory, 'ALL'>;
  title: string;
  note: string;
  aspect: 'portrait' | 'landscape';
  src: string;
  alt: string;
}

export const GALLERY_STUDIES: GalleryStudyItem[] = [
  {
    id: 'study-food-01',
    category: 'THE FOOD',
    title: 'Plating & Texture',
    note: 'Hero dishes, ingredients, preparation and plating.',
    aspect: 'portrait',
    src: lensFood,
    alt: 'Seared scallop and charred heirloom carrots on matte speckled stoneware',
  },
  {
    id: 'study-space-01',
    category: 'THE SPACE',
    title: 'Morning Light & Travertine',
    note: 'Interiors, ambience, design and atmosphere.',
    aspect: 'portrait',
    src: povAtmosphere,
    alt: 'Round travertine café table with croissant, ceramic cup and sunlit plaster wall',
  },
  {
    id: 'study-moments-01',
    category: 'THE MOMENTS',
    title: 'Evening Table & Toast',
    note: 'Guest experience, occasions and reasons to return.',
    aspect: 'portrait',
    src: lensMoments,
    alt: 'Candlelit evening toast over artisan small plates and sourdough bread',
  },
  {
    id: 'study-food-02',
    category: 'THE FOOD',
    title: 'Candlelit Signature Course',
    note: 'Warm directional light emphasising dish finish and table setting.',
    aspect: 'landscape',
    src: heroDining,
    alt: 'Seared fine-dining dish with white wine glass and warm candle on walnut table',
  },
  {
    id: 'study-people-01',
    category: 'THE PEOPLE',
    title: 'Craft at the Espresso Bar',
    note: 'Chefs, teams, craft and stories behind the menu.',
    aspect: 'portrait',
    src: lensPeople,
    alt: 'Artisan barista pouring silky latte art from a brushed brass pitcher',
  },
  {
    id: 'study-space-02',
    category: 'THE SPACE',
    title: 'Pour & Counter Atmosphere',
    note: 'Material honesty — brushed brass, dark honed stone and soft shadow.',
    aspect: 'landscape',
    src: heroPour,
    alt: 'Slow amber pour into crystal rocks glass on dark marble counter',
  },
];

export const PARTNER_TYPES = [
  'Independent cafés',
  'Restaurants & bistros',
  'New openings & launches',
  'Established hospitality brands',
];

export const PARTNER_OUTCOMES = [
  'A stronger presence.',
  'A clearer story.',
  'A fuller table.',
];
