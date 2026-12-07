export type GameStatus = 'In development' | 'Soft launch' | 'Released';

export type GameLink = {
  label: string;
  href: string;
};

export type Game = {
  id: string;
  title: string;
  coverImage: string;
  coverAlt: string;
  genre: string;
  description: string;
  status: GameStatus;
  platforms: string[];
  /** PigFun role or prior team contribution */
  contribution: string;
  /**
   * pigfun = created / published by PigFun
   * team-experience = prior credits from team members (not necessarily PigFun)
   */
  attribution: 'pigfun' | 'team-experience';
  links?: GameLink[];
  /** Optional public results — leave empty or mark placeholder; never invent metrics. */
  results?: string;
  rating?: string;
  isPlaceholder?: boolean;
};

/**
 * Edit games here. Leave links/results empty when unknown.
 * Do not invent store URLs, metrics, awards, or partnerships.
 */
export const games: Game[] = [
  {
    id: 'mahjong-up',
    title: 'Mahjong Up!',
    coverImage: '/images/games/mahjong-up.jpg',
    coverAlt: 'Mahjong Up! logo',
    genre: 'Puzzle',
    description:
      'Mahjong Up! is a sort puzzle game paired with a fun mahjong tile board.',
    status: 'Released',
    platforms: ['Android'],
    contribution: 'Developed & published by PigFun, Voodoo',
    attribution: 'pigfun',
    rating: '★★★★★',
    links: [],
  },
  {
    id: 'voxel-ring-3d',
    title: 'Voxel Ring 3D',
    coverImage: '/images/games/voxel-ring-3d.png',
    coverAlt: 'Voxel Ring 3D logo',
    genre: 'Puzzle',
    description:
      'Voxel Ring 3D combines rotating rings with a playful voxel map.',
    status: 'Released',
    platforms: ['Android'],
    contribution: 'Developed by PigFun',
    attribution: 'pigfun',
    rating: '★★★★★',
    links: [],
  },
  {
    id: 'domino-blast',
    title: 'Domino Blast!',
    coverImage: '/images/games/domino-blast.jpg',
    coverAlt: 'Domino Blast! logo',
    genre: 'Puzzle',
    description:
      'Domino Blast! takes inspiration from Mahjong Blast and blends it with domino gameplay.',
    status: 'Released',
    platforms: ['Android'],
    contribution: 'Developed by PigFun',
    attribution: 'pigfun',
    rating: '★★★★★',
    links: [],
  },
];

export const pigfunGames = games.filter((g) => g.attribution === 'pigfun');
export const teamExperienceGames = games.filter((g) => g.attribution === 'team-experience');
