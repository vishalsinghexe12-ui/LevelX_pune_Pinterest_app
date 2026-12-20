export const DEFAULT_BOARDS = [
  'UI Inspiration',
  'Architecture',
  'Minimal Setup',
  'Fashion',
  'Travel',
];

export const SEED_PINS = [
  // UI Inspiration (4)
  {
    id: 'pin-ui-1',
    title: 'Editorial Design System & Grid Hierarchy',
    description:
      'High-contrast Swiss typographic grid paired with generous whitespace, tactile card elevation, and subtle micro-interactions for modern web dashboards.',
    imageUrl:
      'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&h=1120&q=80',
    aspectRatio: '5/7',
    board: 'UI Inspiration',
    tags: ['ui', 'typography', 'design-system', 'editorial'],
    author: {
      name: 'Elena Rostova',
      handle: '@elena_ui',
      avatarColor: '#E60023',
    },
    createdAt: '2026-12-10T09:15:00.000Z',
  },
  {
    id: 'pin-ui-2',
    title: 'Mobile FinTech Dark Interface Study',
    description:
      'Clean card layering and crisp metric hierarchy designed for mobile banking and quick portfolio glances without visual clutter.',
    imageUrl:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&h=960&q=80',
    aspectRatio: '5/6',
    board: 'UI Inspiration',
    tags: ['mobile', 'interface', 'fintech', 'ux'],
    author: {
      name: 'Marcus Vance',
      handle: '@mvance_ux',
      avatarColor: '#111827',
    },
    createdAt: '2026-12-11T14:20:00.000Z',
  },
  {
    id: 'pin-ui-3',
    title: 'Modular Component Library Tokens',
    description:
      'Color scales, spacing rhythm, and accessible button states organized for rapid cross-platform product prototyping.',
    imageUrl:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&h=640&q=80',
    aspectRatio: '5/4',
    board: 'UI Inspiration',
    tags: ['tokens', 'components', 'figma', 'product'],
    author: {
      name: 'Sora Takahashi',
      handle: '@sora_craft',
      avatarColor: '#0F766E',
    },
    createdAt: '2026-12-12T11:05:00.000Z',
  },
  {
    id: 'pin-ui-4',
    title: 'Spatial Analytics Dashboard Layout',
    description:
      'Data visualization cards with soft borders, readable axis labels, and responsive multi-column reflow.',
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=1040&q=80',
    aspectRatio: '10/13',
    board: 'UI Inspiration',
    tags: ['dashboard', 'analytics', 'web-design', 'cards'],
    author: {
      name: 'Devon Brooks',
      handle: '@devon_pixels',
      avatarColor: '#1D4ED8',
    },
    createdAt: '2026-12-13T16:40:00.000Z',
  },

  // Architecture (4)
  {
    id: 'pin-arch-1',
    title: 'Brutalist Concrete Courtyard Light Study',
    description:
      'Sharp geometric shadows cast across poured architectural concrete during late afternoon golden hour.',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&h=1180&q=80',
    aspectRatio: '2/3',
    board: 'Architecture',
    tags: ['brutalism', 'concrete', 'light', 'interior'],
    author: {
      name: 'Klara Lindqvist',
      handle: '@klara_arch',
      avatarColor: '#374151',
    },
    createdAt: '2026-12-09T08:30:00.000Z',
  },
  {
    id: 'pin-arch-2',
    title: 'Nordic Timber & Glass Pavilion',
    description:
      'Floor-to-ceiling glazing framed by warm cedar beams overlooking a quiet pine forest.',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&h=600&q=80',
    aspectRatio: '4/3',
    board: 'Architecture',
    tags: ['nordic', 'timber', 'pavilion', 'modernism'],
    author: {
      name: 'Henrik Solberg',
      handle: '@solberg_studio',
      avatarColor: '#78350F',
    },
    createdAt: '2026-12-10T17:10:00.000Z',
  },
  {
    id: 'pin-arch-3',
    title: 'Spiral Staircase Sculptural Geometry',
    description:
      'Continuous plaster curves rising through a sunlit atrium, photographed from the ground floor axis.',
    imageUrl:
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&h=1120&q=80',
    aspectRatio: '5/7',
    board: 'Architecture',
    tags: ['staircase', 'geometry', 'minimal', 'curves'],
    author: {
      name: 'Mateo Alvarez',
      handle: '@mateo_forms',
      avatarColor: '#991B1B',
    },
    createdAt: '2026-12-14T10:00:00.000Z',
  },
  {
    id: 'pin-arch-4',
    title: 'Monolithic Museum Facade & Reflection',
    description:
      'Perforated anodized aluminum panels creating a rhythmic shadow pattern over still water.',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&h=960&q=80',
    aspectRatio: '5/6',
    board: 'Architecture',
    tags: ['facade', 'skyscraper', 'glass', 'urban'],
    author: {
      name: 'Nadia Chen',
      handle: '@nadiachen_arch',
      avatarColor: '#0369A1',
    },
    createdAt: '2026-12-15T12:25:00.000Z',
  },

  // Minimal Setup (4)
  {
    id: 'pin-setup-1',
    title: 'Warm Oak Desk & Ultrawide Studio',
    description:
      'Clean cable-free workspace featuring a solid walnut desk mat, mechanical 65% keyboard, and diffused warm task lighting.',
    imageUrl:
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&h=640&q=80',
    aspectRatio: '5/4',
    board: 'Minimal Setup',
    tags: ['desk', 'workspace', 'minimal', 'keyboard'],
    author: {
      name: 'Liam O’Connor',
      handle: '@liam_desk',
      avatarColor: '#92400E',
    },
    createdAt: '2026-12-08T19:00:00.000Z',
  },
  {
    id: 'pin-setup-2',
    title: 'Monochrome Laptop & Ceramic Coffee Ritual',
    description:
      'Morning focus corner with matte aluminum hardware, linen notebook, and stoneware pour-over mug.',
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&h=1000&q=80',
    aspectRatio: '4/5',
    board: 'Minimal Setup',
    tags: ['laptop', 'coffee', 'monochrome', 'productivity'],
    author: {
      name: 'Aiko Watanabe',
      handle: '@aiko_studio',
      avatarColor: '#1F2937',
    },
    createdAt: '2026-12-11T07:45:00.000Z',
  },
  {
    id: 'pin-setup-3',
    title: 'Sunlit Architect Desk & Display Arm',
    description:
      'Floating monitor arm, matte black desk lamp, and curated stationery tray beside natural window light.',
    imageUrl:
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&h=1120&q=80',
    aspectRatio: '5/7',
    board: 'Minimal Setup',
    tags: ['monitor', 'home-office', 'lighting', 'clean'],
    author: {
      name: 'Jonas Weber',
      handle: '@jonas_setup',
      avatarColor: '#4338CA',
    },
    createdAt: '2026-12-13T09:10:00.000Z',
  },
  {
    id: 'pin-setup-4',
    title: 'Tactile Analog & Digital Creator Corner',
    description:
      'Studio monitors, compact audio interface, and botanical accent framing a distraction-free editing station.',
    imageUrl:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&h=800&q=80',
    aspectRatio: '1/1',
    board: 'Minimal Setup',
    tags: ['creator', 'studio', 'display', 'audio'],
    author: {
      name: 'Tariq Mansoor',
      handle: '@tariq_builds',
      avatarColor: '#065F46',
    },
    createdAt: '2026-12-16T15:50:00.000Z',
  },

  // Fashion (4)
  {
    id: 'pin-fashion-1',
    title: 'Tailored Wool Trench & Neutral Layers',
    description:
      'Structured camel overcoat layered over crisp ivory knitwear for timeless autumn street tailoring.',
    imageUrl:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&h=1200&q=80',
    aspectRatio: '2/3',
    board: 'Fashion',
    tags: ['streetstyle', 'trench', 'minimal-fashion', 'autumn'],
    author: {
      name: 'Camille Laurent',
      handle: '@camille_atelier',
      avatarColor: '#B45309',
    },
    createdAt: '2026-12-07T13:15:00.000Z',
  },
  {
    id: 'pin-fashion-2',
    title: 'Sculptural Monochrome Editorial Silhouette',
    description:
      'Relaxed pleated trousers paired with sharp architectural blazer shoulders in soft studio daylight.',
    imageUrl:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&h=1080&q=80',
    aspectRatio: '20/27',
    board: 'Fashion',
    tags: ['editorial', 'monochrome', 'tailoring', 'lookbook'],
    author: {
      name: 'Zoe Mercer',
      handle: '@zoemercer',
      avatarColor: '#18181B',
    },
    createdAt: '2026-12-12T18:30:00.000Z',
  },
  {
    id: 'pin-fashion-3',
    title: 'Summer Linen Capsule Palette',
    description:
      'Breathable raw linen textures in sand, chalk, and espresso tones curated for effortless warm-weather travel.',
    imageUrl:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&h=640&q=80',
    aspectRatio: '5/4',
    board: 'Fashion',
    tags: ['capsule', 'linen', 'neutrals', 'wardrobe'],
    author: {
      name: 'Maya Kapoor',
      handle: '@maya_edit',
      avatarColor: '#BE123C',
    },
    createdAt: '2026-12-14T16:20:00.000Z',
  },
  {
    id: 'pin-fashion-4',
    title: 'Vintage Denim & Leather Essentials',
    description:
      'Classic raw selvedge denim balanced with minimalist leather accessories and clean sneaker silhouettes.',
    imageUrl:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&h=1120&q=80',
    aspectRatio: '5/7',
    board: 'Fashion',
    tags: ['denim', 'essentials', 'accessories', 'classic'],
    author: {
      name: 'Lucas Moreau',
      handle: '@lucas_archive',
      avatarColor: '#1E3A8A',
    },
    createdAt: '2026-12-17T11:40:00.000Z',
  },

  // Travel (4)
  {
    id: 'pin-travel-1',
    title: 'Misty Alpine Ridge at First Light',
    description:
      'High-altitude mountain trail winding above low morning clouds in the Italian Dolomites.',
    imageUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&h=600&q=80',
    aspectRatio: '4/3',
    board: 'Travel',
    tags: ['mountains', 'dolomites', 'sunrise', 'landscape'],
    author: {
      name: 'Noah Lindholm',
      handle: '@noah_roams',
      avatarColor: '#047857',
    },
    createdAt: '2026-12-06T06:20:00.000Z',
  },
  {
    id: 'pin-travel-2',
    title: 'Kyoto Lantern Alley After Rain',
    description:
      'Warm paper lanterns reflecting off wet stone cobbles along a quiet historic wooden street in Gion.',
    imageUrl:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&h=1180&q=80',
    aspectRatio: '2/3',
    board: 'Travel',
    tags: ['kyoto', 'japan', 'night', 'lanterns'],
    author: {
      name: 'Kenji Sato',
      handle: '@kenji_frames',
      avatarColor: '#B91C1C',
    },
    createdAt: '2026-12-10T21:05:00.000Z',
  },
  {
    id: 'pin-travel-3',
    title: 'Mediterranean Cliffside Terraces',
    description:
      'Sun-bleached stone steps overlooking deep azure coves along the Amalfi coastline.',
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&h=1000&q=80',
    aspectRatio: '4/5',
    board: 'Travel',
    tags: ['coast', 'ocean', 'summer', 'mediterranean'],
    author: {
      name: 'Sofia Conti',
      handle: '@sofia_coast',
      avatarColor: '#0284C7',
    },
    createdAt: '2026-12-15T14:55:00.000Z',
  },
  {
    id: 'pin-travel-4',
    title: 'Marrakech Courtyard & Terracotta Arches',
    description:
      'Hand-glazed zellige tilework framing tranquil palm shadows inside a traditional riad.',
    imageUrl:
      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&h=1120&q=80',
    aspectRatio: '5/7',
    board: 'Travel',
    tags: ['morocco', 'riad', 'terracotta', 'courtyard'],
    author: {
      name: 'Amira Benali',
      handle: '@amira_journeys',
      avatarColor: '#C2410C',
    },
    createdAt: '2026-12-18T09:30:00.000Z',
  },
];
