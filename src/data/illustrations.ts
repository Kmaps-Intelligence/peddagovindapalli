import type { ImageMetadata } from 'astro';
import landscape from '../assets/countryside-illustration.webp';
import villageLane from '../assets/village-lane-illustration.webp';
import heritage from '../assets/heritage-illustration.webp';
import culture from '../assets/culture-illustration.webp';
import people from '../assets/people-illustration.webp';
import leadership from '../assets/leadership-illustration.webp';
import type { Localized, Page } from './site';

export const illustrations = {
  landscape: {
    image: landscape,
    title: { en: 'Across the fields', te: 'పొలాల మీదుగా' },
    alt: { en: 'Painted fields and tiled houses beside a village path', te: 'గ్రామ దారి పక్కన పొలాలు, పెంకుటిళ్ల చిత్రణ' }
  },
  villageLane: {
    image: villageLane,
    title: { en: 'Along the village lane', te: 'గ్రామ దారి వెంట' },
    alt: { en: 'Painted countryside path beside tiled homes and fields', te: 'పెంకుటిళ్లు, పొలాల పక్కన గ్రామీణ దారి చిత్రణ' }
  },
  heritage: {
    image: heritage,
    title: { en: 'In the shaded courtyard', te: 'నీడలోని ప్రాంగణం' },
    alt: { en: 'Painted stone pillars and terracotta steps beside a courtyard', te: 'ప్రాంగణం పక్కన రాతి స్తంభాలు, మట్టి రంగు మెట్ల చిత్రణ' }
  },
  culture: {
    image: culture,
    title: { en: 'A welcome at the doorway', te: 'గుమ్మం దగ్గర స్వాగతం' },
    alt: { en: 'Painted courtyard with a rangoli, earthen lamps and flowers', te: 'ముగ్గు, మట్టి దీపాలు, పూలతో అలంకరించిన ప్రాంగణ చిత్రణ' }
  },
  people: {
    image: people,
    title: { en: 'Stories under the tree', te: 'చెట్టు నీడలో కథలు' },
    alt: { en: 'Illustration of three people talking in the shade beside a village lane', te: 'గ్రామ దారి పక్కన చెట్టు నీడలో మాట్లాడుతున్న ముగ్గురి చిత్రణ' }
  },
  leadership: {
    image: leadership,
    title: { en: 'The village notebook', te: 'గ్రామ రికార్డుల పుస్తకం' },
    alt: { en: 'Painted open notebook on a verandah overlooking trees', te: 'చెట్లు కనిపించే వరండాలో తెరిచి ఉన్న నోట్‌బుక్ చిత్రణ' }
  }
} satisfies Record<string, { image: ImageMetadata; title: Localized; alt: Localized }>;

export const sectionIllustrations: Partial<Record<Page, keyof typeof illustrations>> = {
  about: 'villageLane',
  places: 'heritage',
  culture: 'culture',
  people: 'people',
  leadership: 'leadership',
  gallery: 'landscape'
};
