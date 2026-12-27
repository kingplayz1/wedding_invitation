import {
  BackgroundPatternId,
  ColorSchemeId,
  FontPresetId,
  LanguageCode,
} from '../firebase';

export interface WeddingEvent {
  id: string;
  dateLabel: Record<LanguageCode, string>;
  timeLabel: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
  venueName: string;
  venueAddress: string;
  mapsQuery: string;
  mapsLink: string;
  dressCode: Record<LanguageCode, string>;
}

export const GENERATED_ASSETS = {
  heroPalace: '/src/assets/images/royal_palace_hero_1798371721216.jpg',
  mandapGallery: '/src/assets/images/floral_mandap_gallery_1798371719550.jpg',
  baraatGallery: '/src/assets/images/baraat_celebration_gallery_1798371722199.jpg',
  mehendiHaldiGallery:
    '/src/assets/images/mehendi_haldi_gallery_1798371721779.jpg',
  sangeetDinnerGallery:
    '/src/assets/images/sangeet_dinner_gallery_1798371721066.jpg',
  royalCrest: '/src/assets/images/royal_motif_crest_1798371722561.jpg',
};

export const PRIMARY_VENUE = {
  name: 'RP Garden',
  address:
    'Deepak Vihar Extn., Near Raghuvir Singh School, 40 feet Road, Mohan Garden, Uttam Nagar, New Delhi 110059',
  mapsUrl: 'https://maps.app.goo.gl/RxTzBThPLbJd4xWM7',
  searchQuery: 'RP Garden Mohan Garden Uttam Nagar New Delhi 110059',
  conciergePhone: '+91 98110 42731',
  hospitalityDesk: '+91 98110 89412',
};

export const YOUTUBE_MUSIC_LINK =
  'https://www.youtube.com/watch?v=cQxeYih6a4U&list=RDcQxeYih6a4U&start_radio=1';

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'mayan-poojan',
    dateLabel: {
      en: 'Saturday, 30 January 2027',
      hi: 'शनिवार, 30 जनवरी 2027',
      gu: 'શનિવાર, 30 જાન્યુઆરી 2027',
    },
    timeLabel: {
      en: '11:00 AM',
      hi: 'प्रातः 11:00 बजे',
      gu: 'સવારે 11:00 કલાકે',
    },
    title: {
      en: 'Mayan Poojan',
      hi: 'मायन पूजन',
      gu: 'માયણ પૂજન',
    },
    subtitle: {
      en: 'Sacred ancestral blessings & Ganesh Sthapana at our home',
      hi: 'निवास स्थान पर शुभ गणेश स्थापना एवं मातृका पूजन',
      gu: 'અમારા નિવાસસ્થાને શુભ ગણેશ સ્થાપના અને વડીલોના આશીર્વાદ',
    },
    venueName: 'Gupta Residence (Home)',
    venueAddress: 'Mohan Garden, Uttam Nagar, New Delhi 110059',
    mapsQuery: 'Mohan Garden Uttam Nagar New Delhi 110059',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Mohan+Garden+Uttam+Nagar+New+Delhi+110059',
    dressCode: {
      en: 'Ivory & Saffron Traditional',
      hi: 'आइवरी एवं केसरिया पारंपरिक परिधान',
      gu: 'આઇવરી અને કેસરી પરંપરાગત વસ્ત્રો',
    },
  },
  {
    id: 'haldi',
    dateLabel: {
      en: 'Saturday, 30 January 2027',
      hi: 'शनिवार, 30 जनवरी 2027',
      gu: 'શનિવાર, 30 જાન્યુઆરી 2027',
    },
    timeLabel: {
      en: '1:30 PM',
      hi: 'दोपहर 1:30 बजे',
      gu: 'બપોરે 1:30 કલાકે',
    },
    title: {
      en: 'Haldi Ceremony',
      hi: 'हल्दी रस्म',
      gu: 'હળદર સમારોહ',
    },
    subtitle: {
      en: 'Turmeric, marigold petals, and afternoon folk songs',
      hi: 'फूलों की होली, हल्दी और मंगल गीत',
      gu: 'ગલગોટાના ફૂલો અને મંગળ ગીતો સાથે હળદર રસમ',
    },
    venueName: 'Sunlit Courtyard Lawn',
    venueAddress: 'Block C Courtyard, Mohan Garden, New Delhi 110059',
    mapsQuery: 'Mohan Garden Block C Uttam Nagar New Delhi 110059',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Mohan+Garden+Uttam+Nagar+New+Delhi+110059',
    dressCode: {
      en: 'Marigold Yellow & Ivory',
      hi: 'पीला और आइवरी एथनिक',
      gu: 'પીળો અને આઇવરી એથનિક',
    },
  },
  {
    id: 'mehendi',
    dateLabel: {
      en: 'Saturday, 30 January 2027',
      hi: 'शनिवार, 30 जनवरी 2027',
      gu: 'શનિવાર, 30 જાન્યુઆરી 2027',
    },
    timeLabel: {
      en: '4:30 PM',
      hi: 'सायं 4:30 बजे',
      gu: 'સાંજે 4:30 કલાકે',
    },
    title: {
      en: 'Mehendi Courtyard',
      hi: 'मेहंदी उत्सव',
      gu: 'મહેંદી ઉત્સવ',
    },
    subtitle: {
      en: 'Rajasthani henna artisans, lac bangles, and high tea',
      hi: 'राजस्थानी मेहंदी, लोक संगीत और हाई-टी',
      gu: 'રાજસ્થાની મહેંદી, ચૂડીઓ અને હાઇ-ટી',
    },
    venueName: 'Emerald Verandah',
    venueAddress: 'Uttam Nagar East Courtyard, New Delhi 110059',
    mapsQuery: 'Uttam Nagar East New Delhi 110059',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Uttam+Nagar+East+New+Delhi+110059',
    dressCode: {
      en: 'Sage, Emerald & Floral Silk',
      hi: 'हरा एवं फ्लोरल सिल्क',
      gu: 'લીલો અને ફ્લોરલ સિલ્ક',
    },
  },
  {
    id: 'sangeet',
    dateLabel: {
      en: 'Saturday, 30 January 2027',
      hi: 'शनिवार, 30 जनवरी 2027',
      gu: 'શનિવાર, 30 જાન્યુઆરી 2027',
    },
    timeLabel: {
      en: '7:30 PM',
      hi: 'रात्रि 7:30 बजे',
      gu: 'રાત્રે 7:30 કલાકે',
    },
    title: {
      en: 'Sangeet Evening',
      hi: 'संगीत संध्या',
      gu: 'સંગીત સંધ્યા',
    },
    subtitle: {
      en: 'Choreographed family performances and candlelit dinner',
      hi: 'परिवार के नृत्य-संगीत एवं रात्रि भोज',
      gu: 'પરિવારના નૃત્ય-સંગીત અને રાત્રિ ભોજન',
    },
    venueName: 'Dwarka Heritage Ballroom',
    venueAddress: 'Sector 3, Dwarka Mor, New Delhi 110078',
    mapsQuery: 'Dwarka Mor New Delhi 110078',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Dwarka+Mor+New+Delhi+110078',
    dressCode: {
      en: 'Royal Velvet & Gold Accent',
      hi: 'रॉयल इंडो-वेस्टर्न एवं गोल्ड',
      gu: 'રોયલ ઇન્ડો-વેસ્ટર્ન અને ગોલ્ડ',
    },
  },
  {
    id: 'baraat-wedding',
    dateLabel: {
      en: 'Sunday, 31 January 2027',
      hi: 'रविवार, 31 जनवरी 2027',
      gu: 'રવિવાર, 31 જાન્યુઆરી 2027',
    },
    timeLabel: {
      en: '7:30 PM',
      hi: 'सायं 7:30 बजे',
      gu: 'સાંજે 7:30 કલાકે',
    },
    title: {
      en: 'Welcome of Baraat & Wedding Ceremony',
      hi: 'बारात स्वागत एवं शुभ विवाह',
      gu: 'જાન સ્વાગત અને શુભ લગ્ન વિધિ',
    },
    subtitle: {
      en: 'Royal welcome of Baraat, Jaimala, and sacred Varmala & Pheras',
      hi: 'बारात स्वागत, जयमाला एवं पाणिग्रहण संस्कार',
      gu: 'જાનનું ભવ્ય સ્વાગત, જયમાળા અને સપ્તપદી ફેરા',
    },
    venueName: 'RP Garden (Main Palace Lawn)',
    venueAddress:
      'Deepak Vihar Extn., Near Raghuvir Singh School, 40 feet Road, Mohan Garden, Uttam Nagar, New Delhi 110059',
    mapsQuery: 'RP Garden Mohan Garden Uttam Nagar New Delhi 110059',
    mapsLink: 'https://maps.app.goo.gl/RxTzBThPLbJd4xWM7',
    dressCode: {
      en: 'Regal Indian Heritage Attire',
      hi: 'शाही पारंपरिक परिधान',
      gu: 'શાહી પરંપરાગત ભારતીય વસ્ત્રો',
    },
  },
  {
    id: 'reception-dinner',
    dateLabel: {
      en: 'Sunday, 31 January 2027',
      hi: 'रविवार, 31 जनवरी 2027',
      gu: 'રવિવાર, 31 જાન્યુઆરી 2027',
    },
    timeLabel: {
      en: '8:00 PM onwards',
      hi: 'रात्रि 8:00 बजे से',
      gu: 'રાત્રે 8:00 કલાકથી',
    },
    title: {
      en: 'Wedding Dinner & Reception',
      hi: 'प्रीतिभोज एवं रिसेप्शन',
      gu: 'શુભ વિવાહ ભોજન અને રિસેપ્શન',
    },
    subtitle: {
      en: 'Grand celebratory feast and blessings with both families',
      hi: 'शाही प्रीतिभोज एवं आशीर्वाद समारोह',
      gu: 'ભવ્ય શુભ ભોજન સમારોહ અને આશીર્વાદ',
    },
    venueName: 'RP Garden (Grand Banquet)',
    venueAddress:
      'Deepak Vihar Extn., Near Raghuvir Singh School, 40 feet Road, Mohan Garden, Uttam Nagar, New Delhi 110059',
    mapsQuery: 'RP Garden Mohan Garden Uttam Nagar New Delhi 110059',
    mapsLink: 'https://maps.app.goo.gl/RxTzBThPLbJd4xWM7',
    dressCode: {
      en: 'Gold, Ivory & Classic Silks',
      hi: 'गोल्ड, आइवरी एवं सिल्क',
      gu: 'ગોલ્ડ, આઇવરી અને સિલ્ક',
    },
  },
  {
    id: 'vidai',
    dateLabel: {
      en: 'Monday, 1 February 2027',
      hi: 'सोमवार, 1 फरवरी 2027',
      gu: 'સોમવાર, 1 ફેબ્રુઆરી 2027',
    },
    timeLabel: {
      en: '7:00 AM',
      hi: 'प्रातः 7:00 बजे',
      gu: 'સવારે 7:00 કલાકે',
    },
    title: {
      en: 'Vidai',
      hi: 'विदाई',
      gu: 'વિદાય સમારોહ',
    },
    subtitle: {
      en: 'Heartfelt farewell & morning blessings as Anita begins her new journey',
      hi: 'भावपूर्ण विदाई एवं मंगल आशीर्वाद',
      gu: 'ભાવભીની વિદાય અને નવા જીવનના મંગળ આશીર્વાદ',
    },
    venueName: 'RP Garden Courtyard',
    venueAddress:
      'Deepak Vihar Extn., Mohan Garden, Uttam Nagar, New Delhi 110059',
    mapsQuery: 'RP Garden Mohan Garden Uttam Nagar New Delhi 110059',
    mapsLink: 'https://maps.app.goo.gl/RxTzBThPLbJd4xWM7',
    dressCode: {
      en: 'Subtle Morning Silk',
      hi: 'सौम्य प्रातःकालीन परिधान',
      gu: 'સૌમ્ય પ્રાતઃકાલીન વસ્ત્રો',
    },
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'palace',
    src: GENERATED_ASSETS.heroPalace,
    title: 'The Royal Courtyard',
    caption: 'Sandstone jharokhas and brass diyas welcoming the auspicious evening',
  },
  {
    id: 'haldi-mehendi',
    src: GENERATED_ASSETS.mehendiHaldiGallery,
    title: 'Mayan, Haldi & Mehendi',
    caption: 'Sunlit marigolds, rose-petal urlis, and ancestral blessings',
  },
  {
    id: 'baraat',
    src: GENERATED_ASSETS.baraatGallery,
    title: 'Welcome of Baraat',
    caption: 'Lantern-lit arches at 7:30 PM on Sunday, 31 January 2027',
  },
  {
    id: 'mandap',
    src: GENERATED_ASSETS.mandapGallery,
    title: 'Sacred Mandap',
    caption: 'Ivory jasmine drapes and warm chandeliers for the Pheras',
  },
  {
    id: 'dinner',
    src: GENERATED_ASSETS.sangeetDinnerGallery,
    title: 'Wedding Dinner at RP Garden',
    caption: '8:00 PM onwards under starry canopies and warm candlelight',
  },
];

export const ACCOMMODATION_LIST = [
  {
    name: 'Radisson Blu Hotel, Dwarka',
    distance: '18 mins from RP Garden',
    area: 'Plot 4, Sector 13, Dwarka, New Delhi 110075',
    note: 'Preferred family stay block · Wedding shuttle departs 6:45 PM on 31 Jan',
  },
  {
    name: 'Vivanta New Delhi, Dwarka',
    distance: '22 mins from RP Garden',
    area: 'Sector 21, Dwarka (Near Metro & Airport Express)',
    note: 'Ideal for outstation guests arriving via IGI Airport Terminal 3',
  },
  {
    name: 'Hyatt Centric Janakpuri',
    distance: '15 mins from RP Garden',
    area: 'District Centre, Janakpuri, New Delhi 110058',
    note: 'Close to Mohan Garden & Uttam Nagar East Metro Corridor',
  },
];

export const GIFT_REGISTRY_OPTIONS = [
  {
    id: 'blessings',
    title: {
      en: 'Your Presence & Blessings',
      hi: 'आपकी उपस्थिति एवं आशीर्वाद',
      gu: 'તમારી ઉપસ્થિતિ અને આશીર્વાદ',
    },
    description: {
      en: 'Your warmth, prayers, and presence at RP Garden are the most cherished gift of all.',
      hi: 'विवाह समारोह में आपकी स्नेहमयी उपस्थिति ही हमारे लिए सबसे अमूल्य उपहार है।',
      gu: 'લગ્ન પ્રસંગે તમારી સ્નેહભરી ઉપસ્થિતિ જ અમારા માટે શ્રેષ્ઠ ભેટ છે.',
    },
    tag: 'Most Cherished',
  },
  {
    id: 'home-sanctuary',
    title: {
      en: 'Home & Brassware Trousseau',
      hi: 'गृह-सज्जा एवं कांस्य उपहार',
      gu: 'ગૃહ સજાવટ અને કાંસ્ય ભેટ',
    },
    description: {
      en: 'Handcrafted silver pooja thalis, heirloom brass lamps, and fine linen for our new home.',
      hi: 'नव-गृह प्रवेश हेतु हस्तनिर्मित पूजा थाली, पीतल के दीप एवं पारंपरिक वस्त्र।',
      gu: 'નવા ઘર માટે હસ્તનિર્મિત પૂજા થાળી, પિત્તળના દીવા અને પરંપરાગત વસ્ત્રો.',
    },
    tag: 'Home Sanctuary',
  },
  {
    id: 'shagun-tribute',
    title: {
      en: 'Royal Heritage Honeymoon & Shagun',
      hi: 'हनीमून एवं मंगल शगुन',
      gu: 'મધુરજની અને મંગળ શગુન',
    },
    description: {
      en: 'Contribute towards Anita & Atul’s Udaipur heritage retreat or a community anna-daan pledge.',
      hi: 'अनीता और अतुल की उदयपुर यात्रा या शुभ अन्न-दान संकल्प में सहयोग करें।',
      gu: 'અનિતા અને અતુલની ઉદયપુર યાત્રા અથવા શુભ અન્ન-દાનમાં સહયોગ આપો.',
    },
    tag: 'Blessing Pledge',
  },
];

export const COLOR_SCHEMES: Record<
  ColorSchemeId,
  {
    label: string;
    hexBg: string;
    pageBg: string;
    surfaceBg: string;
    altSurfaceBg: string;
    heroFadeToBg: string;
    textPrimary: string;
    textMuted: string;
    accentBg: string;
    accentText: string;
    accentBorder: string;
    hairline: string;
    swatch: string;
  }
> = {
  'ivory-gold': {
    label: 'Blush Lavender Silk & Gold',
    hexBg: '#F9EEF2',
    pageBg: 'bg-[#F9EEF2]',
    surfaceBg: 'bg-[#F9EEF2]/88',
    altSurfaceBg: 'bg-[#F2E2EA]/80',
    heroFadeToBg: 'from-[#F4E3ED]/15 via-[#F9EEF2]/55 to-transparent',
    textPrimary: 'text-[#1E1016]',
    textMuted: 'text-[#442E37]',
    accentBg: 'bg-[#8B2448]',
    accentText: 'text-[#7A2040]',
    accentBorder: 'border-[#B88C54]/55',
    hairline: 'border-[#D7B7C4]',
    swatch: '#8B2448',
  },
  'royal-maroon': {
    label: 'Pastel Rose & Royal Sindoor',
    hexBg: '#FAF0EF',
    pageBg: 'bg-[#FAF0EF]',
    surfaceBg: 'bg-[#FAF0EF]/88',
    altSurfaceBg: 'bg-[#F3E2E0]/80',
    heroFadeToBg: 'from-[#FAF0EF]/15 via-[#FAF0EF]/55 to-transparent',
    textPrimary: 'text-[#210F13]',
    textMuted: 'text-[#4D3036]',
    accentBg: 'bg-[#7A1F2B]',
    accentText: 'text-[#7A1F2B]',
    accentBorder: 'border-[#B88850]/55',
    hairline: 'border-[#DBC0BA]',
    swatch: '#7A1F2B',
  },
  'emerald-sand': {
    label: 'Blossom Mist & Emerald',
    hexBg: '#F5F7F4',
    pageBg: 'bg-[#F5F7F4]',
    surfaceBg: 'bg-[#F5F7F4]/88',
    altSurfaceBg: 'bg-[#E9EFE7]/80',
    heroFadeToBg: 'from-[#F5F7F4]/15 via-[#F5F7F4]/55 to-transparent',
    textPrimary: 'text-[#142018]',
    textMuted: 'text-[#36493D]',
    accentBg: 'bg-[#1A4D38]',
    accentText: 'text-[#1A4D38]',
    accentBorder: 'border-[#A68946]/55',
    hairline: 'border-[#C5D4C4]',
    swatch: '#1A4D38',
  },
  'midnight-gold': {
    label: 'Royal Midnight & Gold',
    hexBg: '#16141A',
    pageBg: 'bg-[#16141A]',
    surfaceBg: 'bg-[#16141A]/88',
    altSurfaceBg: 'bg-[#221F2A]/80',
    heroFadeToBg: 'from-[#16141A]/30 via-[#16141A]/65 to-transparent',
    textPrimary: 'text-[#FAF3E6]',
    textMuted: 'text-[#E3D8C5]',
    accentBg: 'bg-[#C59B42]',
    accentText: 'text-[#F5D27B]',
    accentBorder: 'border-[#9C7B34]/55',
    hairline: 'border-[#3A3446]',
    swatch: '#1F1C25',
  },
};

export interface CopyBundle {
  navSchedule: string;
  navGallery: string;
  navTravel: string;
  navRsvp: string;
  navAdmin: string;
  invitationLead: string;
  requestPleasure: string;
  brideLine: string;
  groomLine: string;
  weddingDateLine: string;
  dinnerLine: string;
  countdownTitle: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  scheduleTitle: string;
  scheduleSub: string;
  dressCodeLabel: string;
  getDirections: string;
  galleryTitle: string;
  gallerySub: string;
  registryTitle: string;
  registrySub: string;
  stayTitle: string;
  staySub: string;
  venueTitle: string;
  venueSub: string;
  rsvpTitle: string;
  rsvpSub: string;
  closingLine: string;
}

export const TRANSLATIONS: Record<LanguageCode, CopyBundle> = {
  en: {
    navSchedule: 'Schedule',
    navGallery: 'Gallery',
    navTravel: 'Venue',
    navRsvp: 'RSVP',
    navAdmin: 'Host Console',
    invitationLead: 'Shubh Vivah · Wedding Invitation',
    requestPleasure:
      'Together with their families, request the honour of your gracious presence at the celebration of their wedding',
    brideLine: 'Daughter of Sh. Chhote Lal Gupta & Smt. Lilawati Gupta',
    groomLine: 'Son of Late Sh. Barsati Lal Gupta & Smt. Raj Kumari',
    weddingDateLine: 'Sunday, 31 January 2027 · RP Garden, New Delhi',
    dinnerLine: 'Wedding Dinner · Sunday, 31 January 2027 · 8:00 PM onwards',
    countdownTitle: 'Counting the Moments Until the Auspicious Evening',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    scheduleTitle: 'Wedding Ceremonies & Venues',
    scheduleSub:
      'Each ceremony has its own dedicated venue, timing, and festive attire guide.',
    dressCodeLabel: 'Attire',
    getDirections: 'Get Directions',
    galleryTitle: 'Celebration Glimpses',
    gallerySub:
      'Royal courtyard traditions, marigold mornings, and candlelit evenings at RP Garden.',
    registryTitle: 'Blessings & Gift Registry',
    registrySub:
      'Your presence is our true treasure; for those inquiring, here are thoughtful ways to share your blessings.',
    stayTitle: 'Guest Accommodation & Hospitality',
    staySub:
      'Curated hotels near Mohan Garden and Dwarka for comfortable outstation arrivals.',
    venueTitle: 'Venue & Google Maps Directions',
    venueSub:
      'RP Garden, Deepak Vihar Extn., Near Raghuvir Singh School, 40 feet Road, Mohan Garden, Uttam Nagar, New Delhi 110059.',
    rsvpTitle: 'RSVP & Royal QR Check-In Pass',
    rsvpSub:
      'Confirm the ceremonies you will grace and receive your personalized QR entry pass.',
    closingLine: 'With love, All Relatives & friends',
  },
  hi: {
    navSchedule: 'कार्यक्रम',
    navGallery: 'दीर्घा',
    navTravel: 'विवाह स्थल',
    navRsvp: 'सहमति',
    navAdmin: 'प्रबंधक',
    invitationLead: 'शुभ विवाह · स्नेह निमंत्रण',
    requestPleasure:
      'दोनों परिवारों की ओर से आपको इस पावन विवाह उत्सव में सपरिवार पधारने का स्नेहभरा निमंत्रण है',
    brideLine: 'सुपुत्री श्री छोटे लाल गुप्ता एवं श्रीमती लीलावती गुप्ता',
    groomLine: 'सुपुत्र स्व. श्री बरसाती लाल गुप्ता एवं श्रीमती राज कुमारी',
    weddingDateLine: 'रविवार, 31 जनवरी 2027 · आर.पी. गार्डन, नई दिल्ली',
    dinnerLine: 'प्रीतिभोज · रविवार, 31 जनवरी 2027 · रात्रि 8:00 बजे से',
    countdownTitle: 'शुभ विवाह की मंगल घड़ी की प्रतीक्षा',
    days: 'दिन',
    hours: 'घंटे',
    minutes: 'मिनट',
    seconds: 'सेकंड',
    scheduleTitle: 'विवाह कार्यक्रम एवं आयोजन स्थल',
    scheduleSub:
      'प्रत्येक मांगलिक रस्म का समय, अलग आयोजन स्थल एवं परिधान विवरण नीचे दिया गया है।',
    dressCodeLabel: 'परिधान',
    getDirections: 'दिशा-निर्देश देखें',
    galleryTitle: 'उत्सव की झलकियाँ',
    gallerySub:
      'मायन, हल्दी, बारात स्वागत एवं शाही प्रीतिभोज की मनोरम झलकियाँ।',
    registryTitle: 'स्नेह भेंट एवं आशीर्वाद',
    registrySub:
      'आपकी पावन उपस्थिति ही हमारे लिए सबसे बड़ा उपहार है।',
    stayTitle: 'अतिथि आवास एवं आतिथ्य',
    staySub:
      'बाहर से पधारने वाले अतिथियों के लिए द्वारका और जनकपुरी के समीप आरामदायक होटल।',
    venueTitle: 'विवाह स्थल एवं गूगल मैप्स',
    venueSub:
      'आर.पी. गार्डन, दीपक विहार एक्सटेंशन, रघुवीर सिंह स्कूल के पास, 40 फीट रोड, मोहन गार्डन, उत्तम नगर, नई दिल्ली 110059।',
    rsvpTitle: 'उपस्थिति पुष्टि एवं क्यूआर प्रवेश पास',
    rsvpSub:
      'अपनी उपस्थिति दर्ज करें और विवाह प्रवेश के लिए व्यक्तिगत क्यूआर पास प्राप्त करें।',
    closingLine: 'स्नेहाकांक्षी, समस्त परिवार एवं मित्रगण',
  },
  gu: {
    navSchedule: 'કાર્યક્રમ',
    navGallery: 'ઝલક',
    navTravel: 'લગ્ન સ્થળ',
    navRsvp: 'પ્રતિભાવ',
    navAdmin: 'એડમિન',
    invitationLead: 'શુભ વિવાહ · સ્નેહ આમંત્રણ',
    requestPleasure:
      'પરિવારના સ્નેહ અને આશીર્વાદ સાથે આ શુભ લગ્ન પ્રસંગે આપની ગૌરવમય ઉપસ્થિતિ માટે હાર્દિક આમંત્રણ',
    brideLine: 'સૌ. અનિતા (શ્રી છોટે લાલ ગુપ્તા તથા શ્રીમતી લીલાવતી ગુપ્તાની સુપુત્રી)',
    groomLine: 'ચિ. અતુલ (સ્વ. શ્રી બરસાતી લાલ ગુપ્તા તથા શ્રીમતી રાજ કુમારીના સુપુત્ર)',
    weddingDateLine: 'રવિવાર, 31 જાન્યુઆરી 2027 · આર.પી. ગાર્ડન, નવી દિલ્હી',
    dinnerLine: 'શુભ વિવાહ ભોજન · રવિવાર, 31 જાન્યુઆરી 2027 · રાત્રે 8:00 કલાકથી',
    countdownTitle: 'મંગળ લગ્ન સંધ્યાની શુભ ઘડી',
    days: 'દિવસ',
    hours: 'કલાક',
    minutes: 'મિનિટ',
    seconds: 'સેકન્ડ',
    scheduleTitle: 'લગ્ન પ્રસંગો અને સ્થળ વિગત',
    scheduleSub:
      'દરેક શુભ પ્રસંગનું અલગ સ્થળ, સમય અને પોશાકની વિગતો નીચે મુજબ છે.',
    dressCodeLabel: 'પોશાક',
    getDirections: 'દિશા-નિર્દેશ મેળવો',
    galleryTitle: 'ઉત્સવની ઝલક',
    gallerySub:
      'માયણ, હળદર, જાન સ્વાગત અને શાહી ભોજનની મનોહર ઝલક.',
    registryTitle: 'આશીર્વાદ અને ભેટ નોંધ',
    registrySub:
      'આપની સ્નેહભરી ઉપસ્થિતિ જ અમારા માટે અમૂલ્ય ભેટ છે.',
    stayTitle: 'મહેમાન નિવાસ અને સુવિધા',
    staySub:
      'બહારગામથી આવતા મહેમાનો માટે દ્વારકા અને જનકપુરી નજીક આરામદાયક હોટેલ વ્યવસ્થા.',
    venueTitle: 'લગ્ન સ્થળ અને ગૂગલ મેપ્સ',
    venueSub:
      'આર.પી. ગાર્ડન, દીપક વિહાર એક્સટેન્શન, રઘુવીર સિંહ સ્કૂલ પાસે, 40 ફીટ રોડ, મોહન ગાર્ડન, ઉત્તમ નગર, નવી દિલ્હી 110059.',
    rsvpTitle: 'હાજરી નોંધણી અને QR પાસ',
    rsvpSub:
      'આપ જે પ્રસંગોમાં પધારવાના છો તેની પુષ્ટિ કરો અને આપનો QR પ્રવેશ પાસ મેળવો.',
    closingLine: 'સ્નેહ સહ, સમસ્ત સગાં-સંબંધીઓ અને મિત્રો',
  },
};

export interface DemoInviteSeed {
  inviteId: string;
  familyName: string;
  guestNames: string;
  side: 'bride' | 'groom' | 'both';
  welcomeMessage: string;
  familyMessage: string;
  language: LanguageCode;
  colorScheme: ColorSchemeId;
  fontPreset: FontPresetId;
  backgroundPattern: BackgroundPatternId;
  weddingHashtag: string;
  invitedEvents: string[];
  maxGuests: number;
  rsvpStatus: 'pending' | 'confirmed' | 'declined';
  attendingCount: number;
  attendingEvents: string[];
  dietaryNotes: string;
  guestMessage: string;
  checkedIn: boolean;
  checkedInCount: number;
  isSelfRsvp: boolean;
}

export const SAMPLE_FAMILY_INVITES: DemoInviteSeed[] = [
  {
    inviteId: 'sharma-parivar',
    familyName: 'Sharma Parivar',
    guestNames: 'Shri Rajesh Sharma, Smt. Meera Sharma & Family',
    side: 'bride',
    welcomeMessage: 'Warmest Welcome to the Sharma Parivar',
    familyMessage:
      'Your elder blessings have guided Anita since childhood. Please join us from Mayan Poojan through the Grand Wedding Dinner at RP Garden.',
    language: 'en',
    colorScheme: 'ivory-gold',
    fontPreset: 'royal-serif',
    backgroundPattern: 'palace-arch',
    weddingHashtag: '#AnitaWedsAtul',
    invitedEvents: [
      'mayan-poojan',
      'haldi',
      'mehendi',
      'sangeet',
      'baraat-wedding',
      'reception-dinner',
      'vidai',
    ],
    maxGuests: 5,
    rsvpStatus: 'confirmed',
    attendingCount: 4,
    attendingEvents: ['haldi', 'sangeet', 'baraat-wedding', 'reception-dinner'],
    dietaryNotes: 'Pure Vegetarian (No onion/garlic for elders)',
    guestMessage: 'Heartiest congratulations to both Gupta families! Counting the days.',
    checkedIn: false,
    checkedInCount: 0,
    isSelfRsvp: false,
  },
  {
    inviteId: 'agarwal-kutumb',
    familyName: 'Agarwal Kutumb',
    guestNames: 'Shri Vinod Agarwal, Smt. Kavita Agarwal & Family',
    side: 'groom',
    welcomeMessage: 'अग्रवाल परिवार का सादर स्वागत है',
    familyMessage:
      'बारात स्वागत एवं शुभ विवाह समारोह में आपकी स्नेहमयी उपस्थिति की सादर प्रतीक्षा है।',
    language: 'hi',
    colorScheme: 'royal-maroon',
    fontPreset: 'classic-heritage',
    backgroundPattern: 'lotus-mandala',
    weddingHashtag: '#AtulKiAnita',
    invitedEvents: ['sangeet', 'baraat-wedding', 'reception-dinner', 'vidai'],
    maxGuests: 4,
    rsvpStatus: 'pending',
    attendingCount: 0,
    attendingEvents: [],
    dietaryNotes: '',
    guestMessage: '',
    checkedIn: false,
    checkedInCount: 0,
    isSelfRsvp: false,
  },
  {
    inviteId: 'patel-parivar',
    familyName: 'Patel Parivar',
    guestNames: 'ShriHarish Patel, Smt. Nita Patel & Family',
    side: 'both',
    welcomeMessage: 'પટેલ પરિવારનું હાર્દિક સ્વાગત છે',
    familyMessage:
      'અમદાવાદથી આપની શુભ પધરામણી અમારા ઉત્સવની શોભા વધારશે. દ્વારકા હોટેલમાં આપના ઉતારાની વ્યવસ્થા કરેલ છે.',
    language: 'gu',
    colorScheme: 'emerald-sand',
    fontPreset: 'modern-editorial',
    backgroundPattern: 'silk-linen',
    weddingHashtag: '#AnitaAndAtul2027',
    invitedEvents: [
      'mehendi',
      'sangeet',
      'baraat-wedding',
      'reception-dinner',
    ],
    maxGuests: 3,
    rsvpStatus: 'confirmed',
    attendingCount: 3,
    attendingEvents: ['mehendi', 'sangeet', 'baraat-wedding', 'reception-dinner'],
    dietaryNotes: 'Jain Vegetarian preferred',
    guestMessage: 'જય શ્રી કૃષ્ણ! અનિતા અને અતુલને ખૂબ ખૂબ શુભેચ્છાઓ.',
    checkedIn: true,
    checkedInCount: 3,
    isSelfRsvp: false,
  },
];
