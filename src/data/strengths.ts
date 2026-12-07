export type Strength = {
  id: string;
  title: string;
  roles: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Set true for fields you still need to rewrite. */
  isPlaceholder?: boolean;
};

/**
 * Team capabilities — adapted from studio site structure.
 * Mark unfinished copy with isPlaceholder: true.
 */
export const strengths: Strength[] = [
  {
    id: 'engineering',
    title: 'Engineering',
    roles: 'Game Developer',
    description:
      'Specializes in building and optimizing the underlying systems that drive game functionality, ensuring smooth and efficient performance. Creates games that run seamlessly across various platforms, ensuring a consistent experience for all players.',
    image: '/images/teams/engineering.jpg',
    imageAlt: 'Two developers reviewing a 3D game scene on a monitor',
  },
  {
    id: 'product-design',
    title: 'Product & Design',
    roles: 'Game Designer, Game Artist, Quality Assurance, Customer Support',
    description:
      'Oversees the development and lifecycle of a game, blending market strategy with creative design. Manages project goals, coordinates between teams, and designs engaging gameplay mechanics, narratives, and systems to ensure a cohesive and enjoyable player experience.',
    image: '/images/teams/product.jpg',
    imageAlt: 'A designer drawing on a tablet in a studio',
  },
  {
    id: 'marketing',
    title: 'Marketing',
    roles: 'Marketing Artist, User Acquisition',
    description:
      'Develops and executes strategic marketing campaigns to promote games, creating compelling brand messages, engaging with the gaming community, and utilizing data-driven insights to optimize reach and impact across various channels.',
    image: '/images/teams/marketing.jpg',
    imageAlt: 'A marketer reviewing charts across a laptop and desktop monitors',
  },
  {
    id: 'monetization',
    title: 'Monetization',
    roles: 'Ad Monetization',
    description:
      'Develops and implements strategies to maximize ad revenue in games by optimizing ad placements, analyzing performance data, and managing ad partnerships to balance revenue generation with a positive player experience.',
    image: '/images/teams/monetization.jpg',
    imageAlt: 'A person reviewing sales and analysis charts on a desktop monitor',
  },
];
