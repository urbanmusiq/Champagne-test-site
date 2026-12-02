export type CuveeCategory =
  | 'All Cuvées'
  | 'Prestige Brut'
  | 'Blanc de Blancs'
  | 'Tête de Cuvée';

export interface ChampagneFormat {
  label: string;
  volume: string;
  priceEur: number;
  bottlesRemaining: number;
}

export interface ChampagneProduct {
  id: string;
  house: string;
  name: string;
  vintage: string;
  category: Exclude<CuveeCategory, 'All Cuvées'>;
  appellation: string;
  dosage: string;
  blend: string;
  drinkingWindow: string;
  packaging: string;
  priceEur: number;
  availabilityNote: string;
  primaryImage: string;
  secondaryImage?: string;
  imageCropStyle: 'studio-contain' | 'crop-left-edge' | 'crop-bottom-caption' | 'editorial-cover' | 'hero-pour';
  shortSummary: string;
  tastingNotes: {
    nose: string;
    palate: string;
    finish: string;
  };
  formats: ChampagneFormat[];
}

export const champagneAsset = (path: string): string =>
  import.meta.env.BASE_URL + path.replace(/^\\/+/, '');

export const CHAMPAGNE_CATALOG: ChampagneProduct[] = [
  {
    id: 'cristal-2009',
    house: 'Louis Roederer',
    name: 'Cristal Brut Millésime',
    vintage: '2009',
    category: 'Prestige Brut',
    appellation: 'Montagne de Reims & Côte des Blancs',
    dosage: '8 g/L',
    blend: '60% Pinot Noir, 40% Chardonnay',
    drinkingWindow: '2024 – 2042',
    packaging: 'UV-Shielded Gold Coffret',
    priceEur: 395,
    availabilityNote: 'Cellar Allocation',
    primaryImage: champagneAsset('/assets/aistudio/01-gold-cristal-bottle-and-box_ab2255d2.png'),
    secondaryImage: champagneAsset('/assets/aistudio/04-gold-bottle-detail_eeef0f21.png'),
    imageCropStyle: 'studio-contain',
    shortSummary:
      'Sun-drenched 2009 vintage framed in Roederer’s signature clear crystal bottle and protective gold presentation box.',
    tastingNotes: {
      nose: 'Candied citrus peel, white peach, toasted hazelnut, and warm brioche.',
      palate: 'Silky, concentrated chalk minerality layered with apricot tart and honeyed orchard fruit.',
      finish: 'Long, saline tension with crisp citrus zest and lingering toasted almond.',
    },
    formats: [
      { label: '750ml Standard', volume: '750ml', priceEur: 395, bottlesRemaining: 14 },
      { label: '150cl Magnum', volume: '1500ml', priceEur: 860, bottlesRemaining: 4 },
    ],
  },
  {
    id: 'clos-saint-hilaire-2002',
    house: 'Billecart-Salmon',
    name: 'Le Clos Saint-Hilaire Brut',
    vintage: '2002',
    category: 'Prestige Brut',
    appellation: 'Mareuil-sur-Aÿ · Single-Parcel 1 ha',
    dosage: '1.5 g/L Extra Brut',
    blend: '100% Pinot Noir (Single Walled Vineyard)',
    drinkingWindow: '2024 – 2045',
    packaging: 'Numbered Solid Walnut Case',
    priceEur: 740,
    availabilityNote: '3,750 Bottles Produced',
    primaryImage: champagneAsset('/assets/aistudio/02-dark-champagne-walnut-box_ca4ff4b0.png'),
    imageCropStyle: 'crop-left-edge',
    shortSummary:
      'From a single enclosed one-hectare parcel in Mareuil-sur-Aÿ, vinified in oak and presented in a hand-rubbed walnut box.',
    tastingNotes: {
      nose: 'Morello cherry, roasted coffee bean, blood orange, and warm autumn spice.',
      palate: 'Vinous depth and regal structure anchored by fine chalk tannins and baked quince.',
      finish: 'Persistent, resonant warmth with crushed oyster shell and subtle cedar.',
    },
    formats: [
      { label: '750ml Walnut Coffret', volume: '750ml', priceEur: 740, bottlesRemaining: 5 },
    ],
  },
  {
    id: 'louis-salmon-2008',
    house: 'Billecart-Salmon',
    name: 'Cuvée Louis Salmon Blanc de Blancs',
    vintage: '2008',
    category: 'Blanc de Blancs',
    appellation: 'Côte des Blancs · Grand Cru',
    dosage: '4 g/L',
    blend: '100% Chardonnay (Mesnil, Cramant, Chouilly, Oger)',
    drinkingWindow: '2025 – 2048',
    packaging: 'Ivory Parchment Gift Box',
    priceEur: 265,
    availabilityNote: 'Grand Cru Library',
    primaryImage: champagneAsset('/assets/aistudio/03-white-label-champagne-bottle_b87cfd93.png'),
    imageCropStyle: 'studio-contain',
    shortSummary:
      'Composed exclusively from Côte des Blancs Grand Cru Chardonnay in the electric, crystalline 2008 harvest.',
    tastingNotes: {
      nose: 'White blossom, Meyer lemon pith, crushed chalk, and delicate pastry cream.',
      palate: 'Laser-focused acidity balanced by creamy mousse, green pear, and wet limestone.',
      finish: 'Pure, soaring salinity with lingering verbena and almond skin.',
    },
    formats: [
      { label: '750ml Standard', volume: '750ml', priceEur: 265, bottlesRemaining: 18 },
      { label: '150cl Magnum', volume: '1500ml', priceEur: 580, bottlesRemaining: 6 },
    ],
  },
  {
    id: 'heloise-lloris-gold',
    house: 'Héloïse Lloris',
    name: 'Tête de Cuvée Premier Cru Vintage',
    vintage: '1999',
    category: 'Tête de Cuvée',
    appellation: 'Premier Cru · Champagne',
    dosage: '6 g/L',
    blend: '55% Chardonnay, 45% Pinot Noir',
    drinkingWindow: '2024 – 2036',
    packaging: 'Hand-Hammered Gold Bottle & Suede Coffret',
    priceEur: 520,
    availabilityNote: 'Gold Edition',
    primaryImage: champagneAsset('/assets/aistudio/08-gold-bottle-and-presentation-box_6bf91eb1.png'),
    secondaryImage: champagneAsset('/assets/aistudio/06-gold-textured-bottle-and-glasses_5d629a2a.png'),
    imageCropStyle: 'studio-contain',
    shortSummary:
      'Encased in sculpted gold metalwork to eliminate light strike entirely while aging undisturbed in deep chalk cellars.',
    tastingNotes: {
      nose: 'Saffron, dried fig, acacia honey, and toasted brioche crust.',
      palate: 'Velvety, gilded texture with caramelized orchard pear and roasted hazelnut.',
      finish: 'Opulent and poised with lingering spice and warm mineral lift.',
    },
    formats: [
      { label: '750ml Gold Edition', volume: '750ml', priceEur: 520, bottlesRemaining: 9 },
    ],
  },
  {
    id: 'heloise-lloris-silver-magnum',
    house: 'Héloïse Lloris',
    name: 'Blanc de Blancs Tête de Cuvée 150cl',
    vintage: '2012',
    category: 'Blanc de Blancs',
    appellation: 'Premier Cru · Côte des Blancs',
    dosage: '5 g/L',
    blend: '100% Chardonnay',
    drinkingWindow: '2024 – 2040',
    packaging: 'Hammered Silver Magnum & Camel Coffret',
    priceEur: 690,
    availabilityNote: '150cl Magnum',
    primaryImage: champagneAsset('/assets/aistudio/07-silver-bottle-and-presentation-box_58697ee7.png'),
    imageCropStyle: 'crop-bottom-caption',
    shortSummary:
      'Large-format magnum clad in hammered silver armor, preserving pristine Chardonnay vibrancy for celebratory service.',
    tastingNotes: {
      nose: 'White nectarine, yuzu zest, chamomile, and brioche.',
      palate: 'Vibrant, linear effervescence with poached pear and chalky precision.',
      finish: 'Crisp, shimmering finish that lingers effortlessly on the palate.',
    },
    formats: [
      { label: '150cl Magnum Coffret', volume: '1500ml', priceEur: 690, bottlesRemaining: 7 },
    ],
  },
  {
    id: 'grand-siecle-25',
    house: 'Laurent-Perrier',
    name: 'Grand Siècle Itération N°25',
    vintage: 'NV (2008·2007·2006)',
    category: 'Tête de Cuvée',
    appellation: '11 Grand Cru Villages',
    dosage: '7 g/L',
    blend: '60% Chardonnay, 40% Pinot Noir',
    drinkingWindow: '2024 – 2044',
    packaging: 'Charcoal Lacquer Presentation Box',
    priceEur: 310,
    availabilityNote: 'Itération N°25',
    primaryImage: champagneAsset('/assets/aistudio/05-champagne-pouring-hero_7d5fac3c.png'),
    imageCropStyle: 'hero-pour',
    shortSummary:
      'A master assemblage of three complementary declared vintages—2008, 2007, and 2006—rested twelve years on lees.',
    tastingNotes: {
      nose: 'Citrus blossom, candied lemon, fresh almond, and warm honeyed pastry.',
      palate: 'Seamless harmony of crystalline freshness and velvety, mature complexity.',
      finish: 'Extraordinary persistence with fine chalk minerality and citrus oil.',
    },
    formats: [
      { label: '750ml Standard', volume: '750ml', priceEur: 310, bottlesRemaining: 16 },
      { label: '150cl Magnum', volume: '1500ml', priceEur: 685, bottlesRemaining: 3 },
    ],
  },
];

export const HERITAGE_PILLARS = [
  {
    id: 'gold',
    tabLabel: 'Preservation & Gold',
    heading: 'To preserve the finest champagne we only use gold.',
    body: 'Light strike—known in Reims as goût de lumière—is the silent adversary of delicate Blanc de Blancs and clear-glass prestige cuvées. Every bottle in our vaulted allocation is shielded by UV-impervious gold foil, hammered metallic armor, or fitted walnut and suede coffrets until the evening it is uncorked.',
    detailPoints: [
      'Zero UV penetration across cellar transit and display',
      '18-micron gold-plated capsules & hammered metallic shielding',
      'Hand-numbered provenance seals logged at disgorgement',
    ],
  },
  {
    id: 'walnut',
    tabLabel: 'Walnut Coffrets',
    heading: 'Hand-finished French walnut for single-vineyard rarities.',
    body: 'For single-parcel expressions like Le Clos Saint-Hilaire, presentation is an extension of cellar discipline. Dense French walnut insulates against rapid thermal shifts while cradling the heavy dark-glass bottle in custom milled timber.',
    detailPoints: [
      'Kiln-seasoned walnut cases with recessed brass clasps',
      'Insulated thermal buffer during private courier transit',
      'Includes cellar sommelier disgorgement & dosage dossier',
    ],
  },
  {
    id: 'service',
    tabLabel: 'Serving Ritual',
    heading: 'Precision temperature and stemware for every vintage.',
    body: 'Rare vintages reveal their deepest complexity slightly warmer than non-vintage bruts. We recommend resting bottles upright for 24 hours before decanting gently or pouring into tulip-shaped white wine crystal at 10°C–12°C.',
    detailPoints: [
      'Ideal cellar storage at 11°C and 75% relative humidity',
      'Serve prestige vintages between 10°C and 12°C',
      'Tulip crystal stemware preserves fine perlage and brioche aromatics',
    ],
  },
];
