/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import heroCeremonyImg from '../assets/images/hero_ethiopian_ceremony_1795870424406.jpg';
import tibsPlatterImg from '../assets/images/ethiopian_tibs_platter_1795870424758.jpg';
import doroFeastImg from '../assets/images/ethiopian_doro_feast_1795870425584.jpg';
import highlandLoungeImg from '../assets/images/raman_highland_lounge_1795870426386.jpg';
import founderPortraitImg from '../assets/images/artisan_ethiopian_founder_1795870428553.jpg';
import ceremonyHostPortraitImg from '../assets/images/artisan_ethiopian_host_1795870429222.jpg';

import kitfoImg from '../assets/images/ethiopian_kitfo_1783168864617.jpg';
import chechebsaImg from '../assets/images/chechebsa_honey_1783169202828.jpg';
import jebenaBunnaImg from '../assets/images/jebena_bunna_1783168899332.jpg';
import sigaFirfirImg from '../assets/images/siga_firfir_1783168876523.jpg';
import enkulalFirfirImg from '../assets/images/enkulal_firfir_1783168888738.jpg';

export interface RitualChapter {
  id: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  detail: string;
  image: string;
  imageCaption: string;
  originNote: string;
  iconKey: 'coffee' | 'flame' | 'utensils' | 'compass';
}

export interface TastingDish {
  id: string;
  name: string;
  category: 'Mains' | 'Morning & Bites' | 'Coffee & Sweets';
  priceEtb: number;
  prepMinutes: number;
  summary: string;
  story: string;
  ingredients: string[];
  allergens: string[];
  image: string;
  featured?: boolean;
  spanClass?: string;
}

export interface ArtisanProfile {
  id: string;
  name: string;
  role: string;
  tenure: string;
  craftFocus: string;
  bio: string;
  image: string;
  objectPosition?: string;
}

export interface GuestReflection {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
  dishOrdered: string;
}

export const HERO_MEDIA = {
  backdropImage: heroCeremonyImg,
  loungeFeatureImage: highlandLoungeImg,
};

export const HIGHLAND_FACTS = [
  { value: '2,840m', label: 'Debre Birhan elevation', iconKey: 'mountain' as const },
  { value: '100%', label: 'Single-origin Sidamo & Yirgacheffe', iconKey: 'coffee' as const },
  { value: '3 Rounds', label: 'Abol, Tona & Baraka coffee service', iconKey: 'flame' as const },
  { value: '07:00 – 22:00', label: 'Open daily for dining & ceremony', iconKey: 'clock' as const },
];

export const RITUAL_CHAPTERS: RitualChapter[] = [
  {
    id: 'roasting',
    index: '01',
    title: 'Live Clay-Pan Roasting',
    kicker: 'Single-Origin Highland Arabica',
    summary:
      'Green heirloom beans from smallholder farms in Sidamo and Yirgacheffe are washed by hand and roasted over glowing embers on seasoned clay pans.',
    detail:
      'Every ceremony moves through three traditional pours—Abol, Tona, and Baraka—accompanied by highland frankincense and warm roasted barley kolo.',
    image: ceremonyHostPortraitImg,
    imageCaption: 'Almaz pouring Abol from a seasoned black clay Jebena over glowing embers.',
    originNote: 'Sidamo & Yirgacheffe · Harvested at 2,100m+',
    iconKey: 'coffee',
  },
  {
    id: 'hearth',
    index: '02',
    title: 'Fire-Seared Highland Tibs',
    kicker: 'Cast-Iron Sizzle & Niter Kibe',
    summary:
      'Prime highland beef tenderloin seared at high flame with house-clarified spiced butter, crushed rosemary, red shallots, and green chili.',
    detail:
      'Served sizzling at the table beside rolled 72-hour fermented ivory teff injera sourced directly from North Shewa grain cooperatives.',
    image: tibsPlatterImg,
    imageCaption: 'Raman Signature Tibs finished with rosemary stems and clarified mountain butter.',
    originNote: 'North Shewa Pasture Beef · 72h Fermented Teff',
    iconKey: 'flame',
  },
  {
    id: 'simmer',
    index: '03',
    title: 'Slow-Simmered Heritage Stews',
    kicker: 'Six-Hour Berbere Alchemy',
    summary:
      'Our Royal Doro Wat begins at dawn, caramelizing hand-minced red onions before folding in sun-dried berbere, korarima cardamom, and sacred mountain herbs.',
    detail:
      'Plated gracefully over ivory sourdough teff injera alongside cool house ayib cheese and emerald sautéed gomen greens.',
    image: doroFeastImg,
    imageCaption: 'Royal Doro Wat accompanied by house ayib cottage cheese and sautéed highland gomen.',
    originNote: '14-Spice House Berbere · Slow Six-Hour Reduction',
    iconKey: 'utensils',
  },
  {
    id: 'sanctuary',
    index: '04',
    title: 'Sculpted Highland Sanctuary',
    kicker: 'Designed for Unhurried Gathering',
    summary:
      'Curved dark walnut timber arches, sculpted travertine coffee bars, and warm recessed amber light create an architectural haven from the Debre Birhan chill.',
    detail:
      'Whether sharing afternoon Bunna with friends or hosting a twelve-guest highland dinner, every table is paced for conversation.',
    image: highlandLoungeImg,
    imageCaption: 'Curved walnut architecture and communal Ethiopian dining tables inside Raman Cafe.',
    originNote: 'Atse Zerayacob Avenue · Private Alcoves Available',
    iconKey: 'compass',
  },
];

export const TASTING_MENU: TastingDish[] = [
  {
    id: 'signature-tibs',
    name: 'Raman Signature Tibs',
    category: 'Mains',
    priceEtb: 620,
    prepMinutes: 18,
    summary:
      'Pan-seared highland beef tenderloin glazed in aromatic Niter Kibe, fresh rosemary, shallots, and green chili with warm rolled teff injera.',
    story:
      'Our most requested evening plate. Cut to order and flashed over open flame in seasoned cast iron so the exterior caramelizes while the center stays tender.',
    ingredients: ['Highland Beef Tenderloin', 'Niter Kibe Butter', 'Fresh Rosemary', 'Red Shallots', 'Teff Injera'],
    allergens: ['Dairy'],
    image: tibsPlatterImg,
    featured: true,
    spanClass: 'md:col-span-7',
  },
  {
    id: 'jebena-ceremony',
    name: 'Jebena Bunna Ceremony',
    category: 'Coffee & Sweets',
    priceEtb: 150,
    prepMinutes: 12,
    summary:
      'Live-roasted Sidamo Arabica brewed in a traditional black clay Jebena, poured tableside into porcelain finjal cups with frankincense and kolo.',
    story:
      'Prepared by our ceremony masters in three distinct strength pours—Abol, Tona, and Baraka—honoring centuries of Ethiopian hospitality.',
    ingredients: ['Organic Sidamo Arabica', 'Green Cardamom', 'Roasted Barley Kolo', 'Boswellia Frankincense'],
    allergens: ['None'],
    image: jebenaBunnaImg,
    featured: true,
    spanClass: 'md:col-span-5',
  },
  {
    id: 'royal-doro-wat',
    name: 'Royal Doro Wat Feast',
    category: 'Mains',
    priceEtb: 850,
    prepMinutes: 25,
    summary:
      'Slow-braised highland chicken simmered in deep crimson berbere and red onion reduction with korarima cardamom, braised egg, ayib, and gomen.',
    story:
      'Simmered slowly for six hours until the spiced butter separates cleanly to the surface, delivering rich warmth against the crisp mountain air.',
    ingredients: ['Free-Range Chicken', 'House Berbere', 'Red Onion Purée', 'Korarima', 'Artisan Ayib', 'Teff Injera'],
    allergens: ['Dairy', 'Eggs'],
    image: doroFeastImg,
    spanClass: 'md:col-span-5',
  },
  {
    id: 'kitfo-special',
    name: 'Debre Birhan Kitfo Special',
    category: 'Mains',
    priceEtb: 720,
    prepMinutes: 15,
    summary:
      'Finely hand-minced lean highland beef warmed in rich Niter Kibe and aromatic mitmita, plated with herbed ayib cottage cheese and gomen.',
    story:
      'Served traditionally raw, lightly seared (leb-leb), or fully cooked to preference alongside fresh teff injera and warm kocho.',
    ingredients: ['Prime Lean Beef', 'Mitmita Chili Blend', 'Niter Kibe', 'Herbed Ayib Cheese', 'Sautéed Gomen'],
    allergens: ['Dairy'],
    image: kitfoImg,
    spanClass: 'md:col-span-7',
  },
  {
    id: 'chechebsa-duo',
    name: 'Habesha Chechebsa & Honey',
    category: 'Morning & Bites',
    priceEtb: 280,
    prepMinutes: 12,
    summary:
      'Warm hand-torn kitta flatbread folded in spiced highland butter and berbere, finished with raw golden forest honey.',
    story:
      'Debre Birhan’s quintessential morning ritual, crafted to pair naturally with our first morning Jebena pour.',
    ingredients: ['Griddled Kitta Flatbread', 'Niter Kibe', 'Berbere Spice', 'Wild Highland Honey'],
    allergens: ['Gluten', 'Dairy'],
    image: chechebsaImg,
    spanClass: 'md:col-span-4',
  },
  {
    id: 'siga-firfir',
    name: 'Highland Siga Firfir',
    category: 'Mains',
    priceEtb: 580,
    prepMinutes: 16,
    summary:
      'Shredded ivory teff injera folded through tender braised beef key wat stew, spiced clarified butter, garlic, and crisp green chili.',
    story:
      'A comforting North Shewa favorite where fermented teff absorbs every note of our house berbere and slow-simmered broth.',
    ingredients: ['Teff Injera', 'Braised Beef Sirloin', 'House Berbere', 'Niter Kibe', 'Green Chili'],
    allergens: ['Dairy'],
    image: sigaFirfirImg,
    spanClass: 'md:col-span-4',
  },
  {
    id: 'enkulal-firfir',
    name: 'Highland Enkulal Firfir',
    category: 'Morning & Bites',
    priceEtb: 240,
    prepMinutes: 10,
    summary:
      'Fluffy farm-fresh scrambled eggs sautéed with sweet red shallots, ripe highland tomatoes, green chilies, and clarified butter with warm bread.',
    story:
      'Light, aromatic, and bright—an everyday morning staple across Ethiopia elevated with mountain herbs and fresh oven-warm crust.',
    ingredients: ['Farm Eggs', 'Red Shallots', 'Vine Tomatoes', 'Green Chili', 'Niter Kibe', 'Warm Bread'],
    allergens: ['Eggs', 'Dairy', 'Gluten'],
    image: enkulalFirfirImg,
    spanClass: 'md:col-span-4',
  },
];

export const ARTISANS: ArtisanProfile[] = [
  {
    id: 'yared-raman',
    name: 'Yared Raman',
    role: 'Founder & Head Roaster',
    tenure: '14 years in highland coffee',
    craftFocus: 'Direct-trade Sidamo & Yirgacheffe roasting',
    bio: 'Partners directly with smallholder family growers across southern Ethiopia, profiling every small batch roasted in Debre Birhan for floral clarity and sweet cocoa finish.',
    image: founderPortraitImg,
    objectPosition: 'object-top',
  },
  {
    id: 'almaz-demeke',
    name: 'Almaz Demeke',
    role: 'Master of Coffee Ceremony',
    tenure: '11 years hosting rituals',
    craftFocus: 'Clay-pot brewing & frankincense pairing',
    bio: 'Leads our daily Jebena alcoves, judging roast readiness by crack and aroma so every table receives balanced warmth from Abol through Baraka.',
    image: ceremonyHostPortraitImg,
    objectPosition: 'object-top',
  },
  {
    id: 'tariku-collective',
    name: 'Chef Tariku Wolde & Team',
    role: 'Culinary Direction & Lounge',
    tenure: '18 years in Ethiopian kitchens',
    craftFocus: 'Spiced Niter Kibe vats & hearth-side hospitality',
    bio: 'Guides our kitchen and curved-walnut dining room, curating six-hour berbere reductions, sizzling cast-iron Tibs, and unhurried communal dining every evening.',
    image: highlandLoungeImg,
    objectPosition: 'object-center',
  },
];

export const GUEST_REFLECTIONS: GuestReflection[] = [
  {
    id: 'selamawit',
    quote:
      'We drove up from Addis Ababa for a weekend design retreat and returned to Raman Cafe three evenings in a row. The rosemary-seared Signature Tibs and warm ivory injera cut straight through the Debre Birhan chill.',
    author: 'Selamawit Kebede',
    role: 'Architect, Studio Addis',
    context: 'Evening dinner for four',
    dishOrdered: 'Raman Signature Tibs',
  },
  {
    id: 'yonas',
    quote:
      'Too many places rush the coffee ceremony. Here, Almaz honored every minute from washing the green beans to pouring Baraka in a space that feels genuinely world-class and unmistakably Ethiopian.',
    author: 'Yonas Dereje',
    role: 'Specialty Coffee Exporter',
    context: 'Afternoon private alcove',
    dishOrdered: 'Jebena Bunna Ceremony',
  },
];
