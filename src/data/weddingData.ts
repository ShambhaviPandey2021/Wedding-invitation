export const ART = {
  ganesh: '/src/assets/images/ganesh_blessing_1798314732762.jpg',
  hero: '/src/assets/images/hero_couple_portrait_1798314733940.jpg',
  tilak: '/src/assets/images/event_tilak_1798314734649.jpg',
  sangeet: '/src/assets/images/sangeet_hd_1798315928979.jpg',
  haldi: '/src/assets/images/haldi_hd_1798315929148.jpg',
  wedding: '/src/assets/images/wedding_phera_1798315374828.jpg',
  vidai: '/src/assets/images/vidai_bride_doli_1798315375315.jpg',
} as const;

export interface WeddingEvent {
  id: string;
  date: string;
  monthYear: string;
  type: string;
  title: string;
  description: string;
  time: string;
  place: string;
  attire: string;
  image: string;
  imageClassName?: string;
}

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'tilak',
    date: '27',
    monthYear: 'JAN 2027',
    type: 'Tilak',
    title: "Mayank's Tilak Ceremony",
    description:
      'A sacred morning of blessings, kumkum, and warm family welcomes as the wedding celebrations formally begin.',
    time: '7:00 AM IST',
    place: 'Pushpavatika Banquet Hall, Jail Bypass Road, Gorakhpur',
    attire: 'Traditional Ethnic · Ivory & Gold',
    image: ART.tilak,
    imageClassName: 'w-full h-full object-cover object-center',
  },
  {
    id: 'sangeet',
    date: '28',
    monthYear: 'JAN 2027',
    type: 'Sangeet',
    title: 'Punjabi Night',
    description:
      'Dhol beats, joyful dances, music under warm brass lanterns, and an evening filled with laughter and balle balle.',
    time: '6:00 PM – 10:00 PM IST',
    place: 'Home, Gorakhpur',
    attire: 'Festive Evening · Jewel & Rose Tones',
    image: ART.sangeet,
    imageClassName: 'w-full h-full object-cover object-top',
  },
  {
    id: 'haldi',
    date: '29',
    monthYear: 'JAN 2027',
    type: 'Haldi',
    title: 'The Yellow Affair',
    description:
      'A little haldi, a little morning sunshine, marigold showers, and a whole lot of joyful blessings.',
    time: '11:00 AM – 1:00 PM IST',
    place: 'Green Lawn, Sports College, Gorakhpur',
    attire: 'Sunlit Yellow · Marigold & Ivory',
    image: ART.haldi,
    imageClassName: 'w-full h-full object-cover object-top',
  },
  {
    id: 'wedding',
    date: '29',
    monthYear: 'JAN 2027',
    type: 'Wedding',
    title: 'A Forever Beginning',
    description:
      'Two hearts, two families, sacred pheras around the havan fire, and the luminous beginning of our forever.',
    time: '8:00 PM IST',
    place: 'Green Lawn, Sports College, Gorakhpur',
    attire: 'Ceremonial Grand · Maroon, Gold & Silk',
    image: ART.wedding,
    imageClassName: 'w-full h-full object-cover scale-[1.22] object-center',
  },
  {
    id: 'vidai',
    date: '30',
    monthYear: 'JAN 2027',
    type: 'Vidai',
    title: 'A Bittersweet Goodbye',
    description:
      'Happy tears, warm embraces, whispered prayers, and stepping gently into a beautiful new chapter together.',
    time: '7:00 AM IST',
    place: 'Green Lawn, Sports College, Gorakhpur',
    attire: 'Graceful Morning Pastel',
    image: ART.vidai,
    imageClassName: 'w-full h-full object-cover object-center',
  },
];

export interface StoryChapter {
  index: string;
  month: string;
  title: string;
  caption: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    month: 'June 2026',
    title: 'A Warm Hello',
    caption: 'Our families introduced two strangers who hoped to simply talk.',
  },
  {
    index: '02',
    month: 'August 2026',
    title: 'Endless Calls',
    caption: 'Ten-minute greetings quietly turned into midnight conversations.',
  },
  {
    index: '03',
    month: 'October 2026',
    title: 'The Quiet Yes',
    caption: 'Somewhere between shared laughter and coffee, “maybe” became “us.”',
  },
  {
    index: '04',
    month: 'January 2027',
    title: 'Our Forever',
    caption: 'Surrounded by love and blessings, we begin our life as one.',
  },
];

export const BRIDE_FAMILY = {
  label: "THE BRIDE'S FAMILY",
  heading: 'The Pandey Family',
  members: [
    'ShreePrakash Pandey',
    'Sadhna Pandey',
    'Nilanjala Pandey',
    'Priyanshu Pandey',
  ],
};

export const GROOM_FAMILY = {
  label: "THE GROOM'S FAMILY",
  heading: 'The Tripathi Family',
  members: [
    'Ramprakash Mani Tripathi',
    'Umang Mani Tripathi',
    'Sangita Tripathi',
  ],
};

export const GALLERY_MOMENTS = [
  {
    id: 'moment-hero',
    title: 'Together, always',
    subtitle: 'Shambhavi & Mayank',
    image: ART.hero,
    zoomed: false,
    objectPos: 'object-center',
  },
  {
    id: 'moment-tilak',
    title: "Mayank's Tilak Ceremony",
    subtitle: '27 January 2027',
    image: ART.tilak,
    zoomed: false,
    objectPos: 'object-center',
  },
  {
    id: 'moment-sangeet',
    title: 'Punjabi Night',
    subtitle: '28 January 2027',
    image: ART.sangeet,
    zoomed: false,
    objectPos: 'object-top',
  },
  {
    id: 'moment-haldi',
    title: 'The Yellow Affair',
    subtitle: '29 January 2027',
    image: ART.haldi,
    zoomed: false,
    objectPos: 'object-top',
  },
  {
    id: 'moment-wedding',
    title: 'A Forever Beginning',
    subtitle: '29 January 2027',
    image: ART.wedding,
    zoomed: true,
    objectPos: 'object-center',
  },
  {
    id: 'moment-vidai',
    title: 'A Bittersweet Goodbye',
    subtitle: '30 January 2027',
    image: ART.vidai,
    zoomed: false,
    objectPos: 'object-center',
  },
];

export const VENUE_DETAILS = {
  name: 'Green Lawn',
  addressLine1: 'Sports College, Gorakhpur',
  addressLine2: 'Uttar Pradesh, India',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Green+Lawn%2C+Sports+College%2C+Gorakhpur',
};
