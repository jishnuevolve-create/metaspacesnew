import type { ImageKey } from './images';

export type ProjectCategory = 'kitchen' | 'living' | 'bedroom' | 'dining' | 'full-home';

export const PROJECT_CATEGORIES: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'kitchen', label: 'Kitchens' },
  { id: 'living', label: 'Living rooms' },
  { id: 'bedroom', label: 'Bedrooms' },
  { id: 'dining', label: 'Dining & units' },
  { id: 'full-home', label: 'Full home' },
];

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** TODO(client): replace "Bangalore" with the real locality for each project. */
  location: string;
  /** Optional facts — only rendered when supplied. TODO(client): add BHK, area and year where known. */
  configuration?: string;
  year?: string;
  image: ImageKey;
  gallery: ImageKey[];
  /** What the photograph shows. Written from the image; replace with the project brief when available. */
  description: string;
  scope: string[];
}

/**
 * The nine portfolio photographs published on metaspaces.in/projects.html.
 * The old site gave no names or locations, so titles describe what each photo shows.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'sage-green-modular-kitchen',
    title: 'Sage green modular kitchen',
    category: 'kitchen',
    location: 'Bangalore',
    image: 'project-05',
    gallery: ['project-05', 'kitchen-sage-lshape'],
    description: 'A bright L-shaped modular kitchen pairing sage green base units with high-gloss white wall cabinets, a tall appliance stack and handle-less profiles.',
    scope: ['Modular kitchen', 'Wall & base units', 'Tall storage', 'Profile lighting'],
  },
  {
    slug: 'classic-panelled-living-room',
    title: 'Classic panelled living room',
    category: 'living',
    location: 'Bangalore',
    image: 'project-02',
    gallery: ['project-02', 'living-tv-wall'],
    description: 'A formal living room with moulded wall panelling, a statement marble-look feature panel, brass accents and warm wall lighting.',
    scope: ['Wall panelling', 'Feature wall', 'Lighting', 'Loose furniture styling'],
  },
  {
    slug: 'marble-and-gold-foyer',
    title: 'Marble & gold foyer unit',
    category: 'living',
    location: 'Bangalore',
    image: 'project-01',
    gallery: ['project-01'],
    description: 'An entrance composition with gold-veined marble-finish panelling, fluted side panels, a backlit arch mirror and a glossy console.',
    scope: ['Foyer unit', 'Wall panelling', 'Concealed lighting'],
  },
  {
    slug: 'olive-tv-wall-living-room',
    title: 'Olive TV wall & pooja nook',
    category: 'living',
    location: 'Bangalore',
    image: 'project-06',
    gallery: ['project-06', 'project-09'],
    description: 'A family living room organised around an olive slatted TV wall with floating shelves, a cove-lit false ceiling and a glass-fronted pooja unit.',
    scope: ['TV unit', 'False ceiling', 'Pooja unit', 'Cove lighting'],
  },
  {
    slug: 'open-living-and-dining',
    title: 'Open living & dining',
    category: 'full-home',
    location: 'Bangalore',
    image: 'project-04',
    gallery: ['project-04', 'home-living-dining'],
    description: 'A connected living and dining space defined by an open metal-and-wood partition shelf, layered ceiling lighting and a calm neutral palette.',
    scope: ['Partition unit', 'False ceiling', 'Lighting', 'Living & dining'],
  },
  {
    slug: 'teal-accent-bedroom-with-study',
    title: 'Teal accent bedroom with study',
    category: 'bedroom',
    location: 'Bangalore',
    image: 'project-03',
    gallery: ['project-03', 'bedroom-quilted'],
    description: 'A guest bedroom with a teal accent wall, wall-mounted study desk and floating shelf, finished with soft wall sconces.',
    scope: ['Study unit', 'Accent wall', 'Wall lighting'],
  },
  {
    slug: 'blush-bedroom-with-mural',
    title: 'Blush bedroom with mural wall',
    category: 'bedroom',
    location: 'Bangalore',
    image: 'project-08',
    gallery: ['project-08'],
    description: 'A soft blush bedroom with a botanical mural, upholstered bed panel, arched niche and cove lighting — a calm room that grows with its owner.',
    scope: ['Wardrobe', 'Bed back panel', 'Mural wallpaper', 'Cove lighting'],
  },
  {
    slug: 'crockery-unit-and-dining',
    title: 'Crockery unit & dining',
    category: 'dining',
    location: 'Bangalore',
    image: 'project-07',
    gallery: ['project-07'],
    description: 'A dining corner anchored by a two-tone crockery unit with a mirrored backsplash, stemware rack and under-shelf lighting.',
    scope: ['Crockery unit', 'Mirror backsplash', 'Display lighting'],
  },
  {
    slug: 'marble-tv-unit-and-kitchen',
    title: 'Marble TV unit & open kitchen',
    category: 'full-home',
    location: 'Bangalore',
    image: 'project-09',
    gallery: ['project-09'],
    description: 'A marble-finish TV wall framed by walnut slats and display niches, opening onto a teal modular kitchen beyond.',
    scope: ['TV unit', 'Display shelving', 'Modular kitchen', 'Lighting'],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectPath = (slug: string) => `/projects/${slug}.html`;

/** Before & after pairs from the old site (index + projects page). */
export const BEFORE_AFTER = [
  { id: 'study', label: 'Living space', before: 'before-room', after: 'after-room', alt: 'Bare apartment room before and the finished study wall after Metaspaces interior design' },
  { id: 'kitchen', label: 'Modular kitchen', before: 'ba-kitchen-before', after: 'ba-kitchen-after', alt: 'Modular kitchen before and after interior by Metaspaces' },
  { id: 'bedroom', label: 'Bedroom', before: 'ba-bedroom-before', after: 'ba-bedroom-after', alt: 'Bedroom before and after interior by Metaspaces' },
  { id: 'living', label: 'Living space', before: 'ba-living-before', after: 'ba-living-after', alt: 'Living space before and after interior by Metaspaces' },
] as const satisfies readonly { id: string; label: string; before: ImageKey; after: ImageKey; alt: string }[];
