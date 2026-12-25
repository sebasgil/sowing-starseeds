export const SITE = {
  title: 'Sowing Starseeds',
  tagline: 'To travel on in old accustomed ways',
  author: 'Sebastián Gil Rodríguez',
  description: 'Personal site of Sebastián Gil Rodríguez: blog, music, literature, research.',
};

export const REPLY = {
  address: 'starseedtrooper@sowing-starseeds.space',
  // Test message confirmed on 2026-12-25. Set to false to hide the link.
  enabled: true,
};

export const NAV = [
  { href: '/', label: 'Blog' },
  { href: '/about-me/', label: 'About Me' },
  { href: '/music/', label: 'Music' },
  { href: '/literature/', label: 'Literature' },
  { href: '/research/', label: 'Research' },
];

// Key: the `category` value in a post's front matter. Path: as on the old WordPress site.
export const CATEGORIES = {
  updates: {
    name: 'Updates',
    path: 'english-posts/updates',
    lang: 'en',
    description: 'General announcements and life updates',
  },
  'prosas-poeticas': {
    name: 'Prosas poéticas',
    path: 'publicaciones-en-espanol/prosas-poeticas',
    lang: 'es',
    description: 'Aquellas joyitas que no calzan en ningún otro zapato',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as [CategoryKey, ...CategoryKey[]];
