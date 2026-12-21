import logoImg from '../assets/boutique/house-of-ramya-logo.png';
import charcoalScallopedImg from '../assets/boutique/charcoal-scalloped-maggam.jpg';
import peacockTealImg from '../assets/boutique/peacock-teal-maggam.jpg';
import mustardLotusImg from '../assets/boutique/mustard-lotus-embroidery.jpg';
import charcoalSilverLotusImg from '../assets/boutique/charcoal-silver-lotus.jpg';

export const BRAND = {
  name: 'House of Ramya',
  subtitle: 'Ramya Boutique',
  tagline: 'Stitching Dreams, Designing Elegance',
  taglineSub: 'Where style is tailored just for you',
  phoneDisplay: '+91 9391184646',
  phoneDigits: '919391184646',
  instagramHandle: '@houseoframya._',
  instagramUrl: 'https://www.instagram.com/houseoframya._/',
  addressShort: 'Vidya Nagar 1st Line, Guntur',
  addressFull: 'Vidya Nagar 1st Line (Near Lakshmi Ammavari Temple), Guntur, Andhra Pradesh',
  whatsappBase: 'https://wa.me/919391184646',
  logoUrl: logoImg,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export type DesignCategory =
  | 'All Designs'
  | 'Maggam & Handwork'
  | 'Computer Embroidery'
  | 'Silk Blouses';

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'All Designs',
  'Maggam & Handwork',
  'Computer Embroidery',
  'Silk Blouses',
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string;
  iconKey: 'scissors' | 'crown' | 'sparkles' | 'cpu';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-stitching',
    number: '01.',
    title: 'Custom Stitching',
    description:
      'Tailored bridal blouses, festive blouses, lehengas, and ethnic outfits cut precisely to your body measurements.',
    highlights: 'Exact fit · Trial checks · Neat finishing',
    iconKey: 'scissors',
  },
  {
    id: 'designer-outfits',
    number: '02.',
    title: 'Designer Outfits',
    description:
      'Bespoke saree-matched blouses and occasion wear designed around your silk drape, border colors, and personal style.',
    highlights: 'Saree matching · Custom necklines · Tassels',
    iconKey: 'crown',
  },
  {
    id: 'maggam-works',
    number: '03.',
    title: 'Maggam Works',
    description:
      'Handcrafted aari and maggam embroidery with delicate cutwork scallops, bead clusters, bird motifs, and stonework.',
    highlights: 'Hand beadwork · Scallop edges · Stonework',
    iconKey: 'sparkles',
  },
  {
    id: 'computer-embroidery',
    number: '04.',
    title: 'Computer Embroidery',
    description:
      'Multi-needle machine precision for clean symmetrical lotus borders, floral back necks, and minimalist velvet accents.',
    highlights: 'Crisp motifs · Fast turnaround · Zari threads',
    iconKey: 'cpu',
  },
];

export interface DesignItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<DesignCategory, 'All Designs'>;
  secondaryCategories?: Exclude<DesignCategory, 'All Designs'>[];
  technique: string;
  fabric: string;
  accentHex: string;
  description: string;
  details: string[];
  turnaround: string;
  image: string;
  alt: string;
  /** Optional crop styling so edge artifacts in studio snapshots stay hidden cleanly */
  imageClassName?: string;
  hoverScaleClassName?: string;
}

export const DESIGNS: DesignItem[] = [
  {
    id: 'charcoal-scallop-maggam',
    title: 'Charcoal Silk Scalloped Floral Maggam Blouse',
    shortTitle: 'Charcoal Scalloped Floral',
    category: 'Maggam & Handwork',
    secondaryCategories: ['Silk Blouses'],
    technique: 'Scallop Floral Maggam & Beadwork',
    fabric: 'Charcoal Silk · Sage Border',
    accentHex: '#4E5B56',
    description:
      'Deep charcoal silk framed with an intricate champagne-gold scalloped floral maggam neckline, scattered pearl buttas, delicate sage piping, and beaded edge tassels.',
    details: [
      'Hand-embroidered floral scallop neckline in muted antique gold',
      'Delicate scattered pearl & silver micro-buttas across the bodice',
      'Color-matched to pastel sage-silver sarees with hanging bead trim',
    ],
    turnaround: '7–12 days custom work',
    image: charcoalScallopedImg,
    alt: 'Charcoal grey silk blouse with champagne gold scalloped floral maggam work neckline and pastel sage beaded saree border',
    imageClassName: 'object-cover object-center',
    hoverScaleClassName: 'group-hover:scale-[1.04]',
  },
  {
    id: 'peacock-teal-bird-vine',
    title: 'Peacock Teal Bird & Floral Vine Maggam Blouse',
    shortTitle: 'Teal Bird & Floral Vine',
    category: 'Maggam & Handwork',
    secondaryCategories: ['Silk Blouses'],
    technique: 'Hand Bead Vine & Bird Motif',
    fabric: 'Peacock Teal Silk · Crimson Piping',
    accentHex: '#1D6B6D',
    description:
      'Vibrant peacock teal silk elbow-sleeve blouse hand-worked with delicate silver bead creepers, crimson floral accents, and a signature perched bird motif along the scalloped cuff.',
    details: [
      'Hand-stitched red and ivory bird motif on a scalloped sleeve edge',
      'Flowing silver bead & crimson French-knot floral creepers',
      'Styled to contrast rich red zari-checked traditional silk sarees',
    ],
    turnaround: '8–12 days custom work',
    image: peacockTealImg,
    alt: 'Peacock teal silk blouse with crimson and silver hand-embroidered bird and floral vine maggam work paired with red checked silk saree',
    imageClassName: 'object-cover object-center',
    hoverScaleClassName: 'group-hover:scale-[1.04]',
  },
  {
    id: 'mustard-lotus-back-neck',
    title: 'Mustard Gold Lotus Back-Neck Embroidery Blouse',
    shortTitle: 'Mustard Lotus Back-Neck',
    category: 'Computer Embroidery',
    secondaryCategories: ['Silk Blouses'],
    technique: 'Multi-Color Lotus Embroidery',
    fabric: 'Mustard Silk · Crimson Dori',
    accentHex: '#9E731D',
    description:
      'Festive mustard gold silk blouse highlighting a deep round back neckline bordered with crisp crimson and teal lotus embroidery, double red tie cords, and soft silk fabric tassels.',
    details: [
      'Precision multi-color lotus border following the curved back neckline',
      'Matching sleeve lotus scatter motifs and crisp red edge piping',
      'Custom braided crimson dori cords finished with mustard silk latkans',
    ],
    turnaround: '4–7 days custom work',
    image: mustardLotusImg,
    alt: 'Mustard yellow silk blouse with crimson and teal lotus computer embroidery around a deep round back neckline and red tie cords',
    imageClassName: 'object-cover object-bottom scale-[1.10] origin-bottom',
    hoverScaleClassName: 'group-hover:scale-[1.14]',
  },
  {
    id: 'charcoal-silver-lotus',
    title: 'Minimalist Silver Outlined Lotus Silk Blouse',
    shortTitle: 'Minimalist Silver Lotus',
    category: 'Computer Embroidery',
    secondaryCategories: ['Silk Blouses'],
    technique: 'Silver Zari Outline & Velvet Fill',
    fabric: 'Charcoal Black Silk',
    accentHex: '#3A3E42',
    description:
      'Modern understated charcoal silk designer blouse showcasing velvety black lotus petals outlined in shimmering silver thread, trailing gracefully across the back and elbow sleeves.',
    details: [
      'Clean velvet-filled lotus motifs edged in metallic silver embroidery',
      'Organic sweeping silver stems across back shoulder and sleeve cuffs',
      'Ideal modern pairing for tissue, organza, and black-border sarees',
    ],
    turnaround: '4–6 days custom work',
    image: charcoalSilverLotusImg,
    alt: 'Charcoal black silk designer blouse with minimalist silver outlined lotus embroidery trailing across the back and sleeves',
    imageClassName: 'object-cover object-left-bottom scale-[1.19] origin-bottom-left',
    hoverScaleClassName: 'group-hover:scale-[1.23]',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  note: string;
}

export const ORDER_STEPS: ProcessStep[] = [
  {
    step: 'Step 01',
    title: 'Share Your Saree & Idea',
    description:
      'Send photos of your saree, blouse fabric, or favorite design on WhatsApp—or drop in at our Vidya Nagar 1st Line studio in Guntur.',
    note: 'Color & border matching guidance included',
  },
  {
    step: 'Step 02',
    title: 'Measurements & Work Selection',
    description:
      'Confirm your custom fit measurements, sleeve style, neckline cut, and choice of hand maggam beadwork or computer embroidery motifs.',
    note: 'Thread colors & motif previews shared first',
  },
  {
    step: 'Step 03',
    title: 'Trial & Perfect Fit Delivery',
    description:
      'Every blouse is finished with neat lining, clean seams, and careful fit review so you feel effortless on your wedding or festive day.',
    note: 'Delivered on schedule for your celebration',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  'Custom Blouse Stitching',
  'Bridal / Festive Maggam Work',
  'Computer Embroidery Design',
  'Designer Ethnic Outfit / Lehenga',
  'Saree Color Matching & Tassels',
] as const;
