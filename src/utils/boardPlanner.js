const PROFILE_PRESETS = {
  'UI Inspiration': {
    palettes: [
      [
        { hex: '#0F172A', name: 'Ink Slate', role: 'Primary Text' },
        { hex: '#F8FAFC', name: 'Paper Mist', role: 'Canvas Base' },
        { hex: '#E60023', name: 'Signal Crimson', role: 'Primary Accent' },
        { hex: '#3B82F6', name: 'Cobalt Focus', role: 'Interactive State' },
      ],
      [
        { hex: '#18181B', name: 'Carbon Mono', role: 'Surface Anchor' },
        { hex: '#F4F4F5', name: 'Soft Zinc', role: 'Card Layer' },
        { hex: '#6366F1', name: 'Indigo Grid', role: 'Brand Accent' },
        { hex: '#14B8A6', name: 'Mint Signal', role: 'Success Token' },
      ],
    ],
    tone: 'precision-driven digital craft balancing Swiss typographic clarity with tactile component hierarchy',
    checklistTemplates: (topTags, sampleTitles) => [
      {
        title: 'Audit layout grid & spacing scale',
        detail: `Establish an 8px baseline rhythm and generous card padding inspired by "${sampleTitles[0] || 'your top UI pin'}".`,
      },
      {
        title: 'Define type & surface tokens',
        detail: `Lock 2 font weights and 3 surface elevation steps covering ${topTags.slice(0, 2).join(' and ') || 'core UI patterns'}.`,
      },
      {
        title: 'Build reusable component states',
        detail: 'Design default, hover, focus-visible, and empty states before assembling full screens.',
      },
      {
        title: 'Assemble interactive key flow',
        detail: `Prototype the primary screen composition referencing "${sampleTitles[1] || sampleTitles[0] || 'selected references'}".`,
      },
      {
        title: 'Run contrast & responsiveness QA',
        detail: 'Verify WCAG AA contrast across all hex tokens and test multi-column reflow from 375px to 1440px.',
      },
    ],
  },
  Architecture: {
    palettes: [
      [
        { hex: '#292524', name: 'Basalt Stone', role: 'Structural Mass' },
        { hex: '#D6D3D1', name: 'Cast Concrete', role: 'Primary Plane' },
        { hex: '#A16207', name: 'Warm Cedar', role: 'Timber Accent' },
        { hex: '#FAF8F5', name: 'Plaster Chalk', role: 'Daylight Bounce' },
      ],
      [
        { hex: '#1E293B', name: 'Anodized Steel', role: 'Framing Trim' },
        { hex: '#E7E5E4', name: 'Travertine', role: 'Flooring Base' },
        { hex: '#92400E', name: 'Terracotta Clay', role: 'Tactile Warmth' },
        { hex: '#F5F5F4', name: 'Gallery White', role: 'Atrium Wall' },
      ],
    ],
    tone: 'sculptural spatial restraint pairing raw mineral textures with intentional daylight geometry',
    checklistTemplates: (topTags, sampleTitles) => [
      {
        title: 'Map natural light & shadow axes',
        detail: `Analyze morning-to-golden-hour sun paths informed by "${sampleTitles[0] || 'your architectural references'}".`,
      },
      {
        title: 'Curate 3-material physical sample board',
        detail: `Pair matte mineral surfaces with warm organic wood and brushed metal (${topTags.slice(0, 2).join(', ') || 'materiality'}).`,
      },
      {
        title: 'Sketch circulation & focal sightlines',
        detail: 'Establish clear entry thresholds and uncluttered visual corridors between zones.',
      },
      {
        title: 'Specify architectural lighting layers',
        detail: 'Combine concealed cove washes with warm 2700K directional task accents.',
      },
      {
        title: 'Validate scale & furniture proportions',
        detail: `Check clearances and sculptural balance against "${sampleTitles[1] || sampleTitles[0] || 'key study pins'}".`,
      },
    ],
  },
  'Minimal Setup': {
    palettes: [
      [
        { hex: '#1F2937', name: 'Matte Graphite', role: 'Hardware Body' },
        { hex: '#F3F4F6', name: 'Studio Alabaster', role: 'Wall Backdrop' },
        { hex: '#B45309', name: 'Oiled Walnut', role: 'Desk Surface' },
        { hex: '#6B7280', name: 'Brushed Alloy', role: 'Neutral Trim' },
      ],
      [
        { hex: '#171717', name: 'Obsidian Key', role: 'Peripheral Anchor' },
        { hex: '#E5E5E5', name: 'Linen Gray', role: 'Acoustic Felt' },
        { hex: '#0F766E', name: 'Botanical Sage', role: 'Living Accent' },
        { hex: '#FAFAF9', name: 'Warm Ivory', role: 'Ambient Glow' },
      ],
    ],
    tone: 'clutter-free ergonomic calm uniting warm natural wood, matte hardware, and focused ambient lighting',
    checklistTemplates: (topTags, sampleTitles) => [
      {
        title: 'Clear & anchor the primary desk plane',
        detail: `Keep only daily essentials visible, following the clean composition of "${sampleTitles[0] || 'your setup pins'}".`,
      },
      {
        title: 'Route power & display cables unseen',
        detail: 'Mount an under-desk cable tray and consolidate peripherals onto a single dock.',
      },
      {
        title: 'Calibrate monitor height & ergonomics',
        detail: 'Position the display top bezel at eye level on a floating arm to reclaim surface depth.',
      },
      {
        title: 'Layer warm task & bias lighting',
        detail: `Pair indirect screen bias glow with a focused desk lamp for ${topTags[0] || 'evening'} sessions.`,
      },
      {
        title: 'Add one tactile natural element',
        detail: 'Introduce ceramic drinkware, linen stationery, or a compact desk plant to soften tech surfaces.',
      },
    ],
  },
  Fashion: {
    palettes: [
      [
        { hex: '#1C1917', name: 'Espresso Wool', role: 'Tailored Base' },
        { hex: '#E7DEC8', name: 'Oatmeal Linen', role: 'Layering Tone' },
        { hex: '#9A3412', name: 'Camel Cognac', role: 'Statement Leather' },
        { hex: '#F9F6F0', name: 'Chalk Silk', role: 'Crisp Highlight' },
      ],
      [
        { hex: '#18181B', name: 'Editorial Noir', role: 'Silhouette Anchor' },
        { hex: '#D4D4D8', name: 'Silver Herringbone', role: 'Mid-Tone' },
        { hex: '#9F1239', name: 'Oxblood Velvet', role: 'Accent Piece' },
        { hex: '#FAFAFA', name: 'Poplin White', role: 'Shirting Base' },
      ],
    ],
    tone: 'effortless capsule tailoring anchored by neutral tonal layering, structured outerwear, and tactile fabrics',
    checklistTemplates: (topTags, sampleTitles) => [
      {
        title: 'Select 3 anchor outerwear & trouser silhouettes',
        detail: `Start with structured proportions drawn from "${sampleTitles[0] || 'your lookbook pins'}".`,
      },
      {
        title: 'Build a tonal base-layer rotation',
        detail: `Combine breathable natural fibers (${topTags.slice(0, 2).join(', ') || 'wool, linen, denim'}) across 3 neutral shades.`,
      },
      {
        title: 'Pair contrasting fabric textures',
        detail: 'Balance crisp poplin or smooth leather against relaxed knitwear or raw denim.',
      },
      {
        title: 'Curate 2 signature footwear & bag accents',
        detail: 'Match hardware metals and leather tones so accessories interchange across every look.',
      },
      {
        title: 'Photograph 5 repeatable capsule outfits',
        detail: `Test proportions and movement in natural light inspired by "${sampleTitles[1] || sampleTitles[0] || 'your saved looks'}".`,
      },
    ],
  },
  Travel: {
    palettes: [
      [
        { hex: '#0C4A6E', name: 'Aegean Deep', role: 'Horizon Blue' },
        { hex: '#FEF3C7', name: 'Sunlit Limestone', role: 'Warm Stone' },
        { hex: '#C2410C', name: 'Terracotta Roof', role: 'Cultural Accent' },
        { hex: '#065F46', name: 'Alpine Pine', role: 'Landscape Depth' },
      ],
      [
        { hex: '#1E293B', name: 'Twilight Slate', role: 'Evening Mood' },
        { hex: '#FDE68A', name: 'Lantern Amber', role: 'Warm Glow' },
        { hex: '#0284C7', name: 'Coastal Azure', role: 'Water Tone' },
        { hex: '#F5F5F4', name: 'Cloud Mist', role: 'Open Sky' },
      ],
    ],
    tone: 'atmospheric destination storytelling blending golden-hour landscapes, local architectural texture, and unhurried pacing',
    checklistTemplates: (topTags, sampleTitles) => [
      {
        title: 'Pin 3 geographic anchor zones',
        detail: `Group sights by walkable neighborhoods around "${sampleTitles[0] || 'your top destination pin'}".`,
      },
      {
        title: 'Schedule golden-hour & blue-hour windows',
        detail: `Reserve sunrise and dusk slots for iconic viewpoints (${topTags.slice(0, 2).join(', ') || 'landscapes & streets'}).`,
      },
      {
        title: 'Book character-rich stays early',
        detail: 'Prioritize accommodations with natural light, local craftsmanship, and transit proximity.',
      },
      {
        title: 'Assemble a weather-ready capsule bag',
        detail: 'Pack versatile layers, comfortable walking shoes, and compact camera/charging gear.',
      },
      {
        title: 'Leave 30% itinerary buffer for discovery',
        detail: `Keep unscheduled afternoons open to explore cafes, markets, and alleys like "${sampleTitles[1] || sampleTitles[0] || 'your saved spots'}".`,
      },
    ],
  },
};

const KEYWORD_PALETTES = [
  {
    match: ['dark', 'fintech', 'noir', 'monochrome', 'night', 'brutalism', 'concrete'],
    palette: [
      { hex: '#111827', name: 'Deep Obsidian', role: 'Primary Ground' },
      { hex: '#374151', name: 'Graphite Slate', role: 'Secondary Surface' },
      { hex: '#E60023', name: 'Crimson Pulse', role: 'Focal Highlight' },
      { hex: '#F3F4F6', name: 'Silver Chalk', role: 'Contrast Text' },
    ],
  },
  {
    match: ['ocean', 'coast', 'mediterranean', 'azure', 'sky', 'alpine', 'mountains'],
    palette: [
      { hex: '#0369A1', name: 'Coastal Cobalt', role: 'Primary Horizon' },
      { hex: '#0D9488', name: 'Seafoam Teal', role: 'Mid-Tone Accent' },
      { hex: '#F59E0B', name: 'Sunbeam Ochre', role: 'Warm Highlight' },
      { hex: '#F8FAFC', name: 'Salt Spray', role: 'Clean Canvas' },
    ],
  },
  {
    match: ['terracotta', 'morocco', 'camel', 'oak', 'timber', 'linen', 'autumn'],
    palette: [
      { hex: '#78350F', name: 'Roasted Cedar', role: 'Warm Anchor' },
      { hex: '#C2410C', name: 'Sunbaked Clay', role: 'Earth Accent' },
      { hex: '#E7DEC8', name: 'Raw Linen', role: 'Soft Neutral' },
      { hex: '#292524', name: 'Charred Umber', role: 'Deep Contrast' },
    ],
  },
];

function extractSignals(pins) {
  const tagCounts = new Map();
  const boardCounts = new Map();
  const keywords = [];

  for (const pin of pins) {
    if (pin.board) {
      boardCounts.set(pin.board, (boardCounts.get(pin.board) || 0) + 1);
    }
    for (const tag of pin.tags || []) {
      const normalized = tag.trim().toLowerCase();
      if (normalized) {
        tagCounts.set(normalized, (tagCounts.get(normalized) || 0) + 1);
        keywords.push(normalized);
      }
    }
    const words = `${pin.title || ''} ${pin.description || ''}`
      .toLowerCase()
      .split(/[^a-z0-9-]+/)
      .filter((w) => w.length > 3);
    keywords.push(...words);
  }

  const topTags = [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag);

  const dominantBoard =
    [...boardCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  const sampleTitles = pins.slice(0, 3).map((p) => p.title).filter(Boolean);

  return { topTags, dominantBoard, boardCounts, keywords, sampleTitles };
}

function buildHeuristicPlan(boardLabel, pins, variant = 0) {
  const { topTags, dominantBoard, boardCounts, keywords, sampleTitles } =
    extractSignals(pins);

  const presetKey =
    PROFILE_PRESETS[boardLabel]
      ? boardLabel
      : dominantBoard && PROFILE_PRESETS[dominantBoard]
        ? dominantBoard
        : null;

  let palette;
  if (presetKey) {
    const options = PROFILE_PRESETS[presetKey].palettes;
    palette = options[variant % options.length];
  } else {
    const keywordMatch = KEYWORD_PALETTES.find((kp) =>
      kp.match.some((m) => keywords.includes(m))
    );
    palette = keywordMatch
      ? keywordMatch.palette
      : PROFILE_PRESETS['UI Inspiration'].palettes[variant % 2];
  }

  // If mixed boards exist (e.g. "All" or "Saved"), slightly shift accent swatch on regenerate
  if (boardCounts.size > 1 && variant % 2 === 1) {
    palette = [...palette.slice(1), palette[0]];
  }

  const aestheticTags = (
    topTags.length >= 4
      ? topTags.slice(0, 6)
      : [
          ...topTags,
          'curated',
          'cohesive',
          'editorial',
          'tactile',
          'balanced',
        ].slice(0, 5)
  ).filter((t, i, arr) => arr.indexOf(t) === i);

  const tonePhrase = presetKey
    ? PROFILE_PRESETS[presetKey].tone
    : 'harmonious cross-disciplinary curation balancing clean composition, tactile contrast, and deliberate focal points';

  const boardNamesList = [...boardCounts.keys()].slice(0, 3).join(', ');
  const focusTagsText = aestheticTags.slice(0, 3).map((t) => `#${t}`).join(', ');
  const anchorTitle = sampleTitles[0] || boardLabel;

  const sentence1 =
    variant % 2 === 0
      ? `Your "${boardLabel}" collection (${pins.length} ${pins.length === 1 ? 'pin' : 'pins'}) expresses ${tonePhrase}.`
      : `Across ${pins.length} curated ${pins.length === 1 ? 'reference' : 'references'}, "${boardLabel}" centers on ${tonePhrase}.`;

  const sentence2 =
    boardCounts.size > 1
      ? `Recurring motifs such as ${focusTagsText} connect highlights across ${boardNamesList}, led by "${anchorTitle}".`
      : `Visual cues around ${focusTagsText} create a consistent rhythm anchored by pieces like "${anchorTitle}".`;

  const sentence3 =
    `Use the 4-swatch palette above as your visual guardrails—keeping surfaces calm so the ${palette[2].name.toLowerCase()} accent commands attention.`;

  const summary = `${sentence1} ${sentence2} ${sentence3}`;

  const checklistSource = presetKey
    ? PROFILE_PRESETS[presetKey].checklistTemplates(aestheticTags, sampleTitles)
    : [
        {
          title: `Define the core theme for "${boardLabel}"`,
          detail: `Anchor your direction around "${anchorTitle}" and your top tags (${aestheticTags.slice(0, 3).join(', ')}).`,
        },
        {
          title: 'Lock the 4-color ratio (60 / 30 / 10)',
          detail: `Use ${palette[1].name} (${palette[1].hex}) for backgrounds, ${palette[0].name} for structure, and ${palette[2].name} sparingly for focal emphasis.`,
        },
        {
          title: 'Trim off-theme outlier references',
          detail: 'Review saved pins and keep only visuals that share lighting, proportion, or typographic harmony.',
        },
        {
          title: 'Build a tactile mood & material pair',
          detail: `Translate ${aestheticTags.slice(0, 2).join(' and ')} cues into concrete textures, fonts, or physical samples.`,
        },
        {
          title: 'Execute a focused first milestone',
          detail: `Ship one complete prototype, room corner, outfit, or itinerary leg and compare it directly against this board.`,
        },
      ];

  const checklist = checklistSource.map((step, idx) => ({
    id: `${boardLabel}-step-${idx + 1}`,
    title: step.title,
    detail: step.detail,
  }));

  return {
    source: 'heuristic',
    boardLabel,
    pinCount: pins.length,
    palette,
    summary,
    aestheticTags,
    checklist,
    generatedAt: new Date().toISOString(),
  };
}

async function generateWithGemini(apiKey, boardLabel, pins) {
  const pinDigest = pins.slice(0, 15).map((p) => ({
    title: p.title,
    board: p.board,
    tags: p.tags,
    description: p.description?.slice(0, 140),
  }));

  const prompt = [
    `Analyze this visual inspiration board named "${boardLabel}" containing ${pins.length} pins.`,
    `Pins: ${JSON.stringify(pinDigest)}`,
    `Return strict JSON matching this schema:`,
    `{`,
    `  "palette": [ { "hex": "#RRGGBB", "name": "Short Color Name", "role": "Role" } ] (exactly 4 cohesive colors),`,
    `  "summary": "Exactly 3 concise sentences describing the cohesive style and how to apply it.",`,
    `  "aestheticTags": ["tag1", "tag2", "tag3", "tag4", "tag5"] (4 to 6 lowercase tags without #),`,
    `  "checklist": [ { "title": "Short step title", "detail": "One actionable sentence" } ] (exactly 5 steps)`,
    `}`,
  ].join('\n');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini request failed (${response.status})`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Empty Gemini response');
  }

  const parsed = JSON.parse(rawText);
  if (
    !Array.isArray(parsed.palette) ||
    parsed.palette.length !== 4 ||
    typeof parsed.summary !== 'string' ||
    !Array.isArray(parsed.aestheticTags) ||
    !Array.isArray(parsed.checklist) ||
    parsed.checklist.length !== 5
  ) {
    throw new Error('Invalid Gemini response structure');
  }

  return {
    source: 'gemini',
    boardLabel,
    pinCount: pins.length,
    palette: parsed.palette.map((c) => ({
      hex: /^#[0-9A-Fa-f]{6}$/.test(c.hex) ? c.hex.toUpperCase() : '#111827',
      name: String(c.name || 'Swatch'),
      role: String(c.role || 'Accent'),
    })),
    summary: parsed.summary.trim(),
    aestheticTags: parsed.aestheticTags
      .slice(0, 6)
      .map((t) => String(t).toLowerCase().replace(/^#/, '').trim())
      .filter(Boolean),
    checklist: parsed.checklist.map((step, idx) => ({
      id: `${boardLabel}-gemini-step-${idx + 1}`,
      title: String(step.title || `Step ${idx + 1}`),
      detail: String(step.detail || ''),
    })),
    generatedAt: new Date().toISOString(),
  };
}

export async function generateBoardPlan(boardLabel, pins, { variant = 0 } = {}) {
  const apiKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (apiKey && typeof apiKey === 'string' && apiKey.trim().length > 0) {
    try {
      return await generateWithGemini(apiKey.trim(), boardLabel, pins);
    } catch {
      // Fall back seamlessly to local heuristic planner if API call fails or is offline.
    }
  }

  // Brief intentional loading beat so the skeleton animation communicates analysis.
  await new Promise((resolve) => setTimeout(resolve, 480));
  return buildHeuristicPlan(boardLabel, pins, variant);
}
