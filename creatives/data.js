// ================================================================
// data.js: ALL the content of the directory lives here.
//
// To add a creative, copy one { ... } block below, change the
// details, and save. No other file needs to change.
//
// These are SAMPLE profiles. Replace them with real creatives
// once they have agreed to be listed.
// ================================================================

// Site settings
const SITE = {
  name: 'Accra Creatives',
  // Your own WhatsApp number, in international format with no + or spaces.
  // The "List your work" form sends new sign-ups here.
  // 233 is Ghana's country code, so 024 123 4567 becomes 233241234567.
  adminWhatsApp: '233000000000', // sample number: change before launch
};

// The kinds of creative the site covers. Add more later, e.g. 'Illustration'.
const FIELDS = ['Photography', 'Videography', 'Graphic design'];

// Neighbourhoods people can filter by.
const AREAS = [
  'Achimota', 'Adabraka', 'Cantonments', 'Dansoman', 'East Legon',
  'Labone', 'Madina', 'Osu', 'Spintex', 'Tema',
];

// The creatives themselves.
//  id        short unique name, used in profile links (#p-ama-owusu)
//  from      starting price in cedis (a number, no commas)
//  unit      what the starting price covers
//  available true if they can take work this week
//  verified  true once you've called them and checked their work
//  whatsapp  international format, no + or spaces
//  services  list of [service name, price in cedis]
const CREATIVES = [
  {
    id: 'ama-owusu', name: 'Ama Owusu', field: 'Photography', area: 'East Legon',
    specialties: ['Weddings', 'Portraits'], from: 1500, unit: 'per event', years: 7,
    available: true, verified: true,
    whatsapp: '233000000101', instagram: 'ama.shoots', tiktok: '',
    bio: 'Wedding and portrait photographer. I like natural light, real smiles and family moments that people forget to plan for.',
    services: [['Portrait session (1 hour)', 800], ['Engagement shoot', 1500], ['Wedding coverage, full day', 4500]],
  },
  {
    id: 'kwame-asante', name: 'Kwame Asante', field: 'Videography', area: 'Osu',
    specialties: ['Music videos', 'Events'], from: 3000, unit: 'per project', years: 9,
    available: false, verified: true,
    whatsapp: '233000000102', instagram: 'kwamefilms', tiktok: 'kwamefilms',
    bio: 'Director and editor for music videos and live events. Own drone, gimbal and lighting kit.',
    services: [['Event highlight film', 3000], ['Music video, one location', 6000], ['Drone footage add-on', 900]],
  },
  {
    id: 'efua-mensah', name: 'Efua Mensah', field: 'Graphic design', area: 'Labone',
    specialties: ['Logos', 'Brand identity'], from: 600, unit: 'per logo', years: 5,
    available: true, verified: true,
    whatsapp: '233000000103', instagram: 'efua.designs', tiktok: '',
    bio: 'I help small businesses look as good as their products: logos, colours, menus and signage.',
    services: [['Logo design', 600], ['Full brand kit', 2500], ['Menu or price list', 400]],
  },
  {
    id: 'kofi-boateng', name: 'Kofi Boateng', field: 'Photography', area: 'Spintex',
    specialties: ['Product', 'Food'], from: 700, unit: 'per 10 photos', years: 3,
    available: true, verified: false,
    whatsapp: '233000000104', instagram: 'kofi.frames', tiktok: 'kofiframes',
    bio: 'Product and food photography for online shops, restaurants and Instagram pages. Studio in Spintex.',
    services: [['10 product photos, white background', 700], ['Restaurant menu shoot', 1800]],
  },
  {
    id: 'abena-darko', name: 'Abena Darko', field: 'Videography', area: 'Cantonments',
    specialties: ['Weddings', 'Documentary'], from: 4500, unit: 'per wedding', years: 8,
    available: true, verified: true,
    whatsapp: '233000000105', instagram: 'abenadarko.films', tiktok: '',
    bio: 'Wedding films that feel like documentaries. Engagements, traditional marriages and white weddings.',
    services: [['Traditional marriage film', 4500], ['Wedding film, full day', 7500], ['Same-day highlight edit', 1500]],
  },
  {
    id: 'yaw-ofori', name: 'Yaw Ofori', field: 'Graphic design', area: 'Adabraka',
    specialties: ['Flyers', 'Social media'], from: 250, unit: 'per design', years: 2,
    available: true, verified: false,
    whatsapp: '233000000106', instagram: 'yaw.creates', tiktok: 'yawcreates',
    bio: 'Fast, bold flyers and social media posts for events, churches and small shops. Delivery in 24 hours.',
    services: [['Event flyer', 250], ['10 social media posts', 1200], ['Funeral programme', 600]],
  },
  {
    id: 'akosua-agyeman', name: 'Akosua Agyeman', field: 'Photography', area: 'Labone',
    specialties: ['Fashion', 'Editorial'], from: 1200, unit: 'per shoot', years: 6,
    available: false, verified: true,
    whatsapp: '233000000107', instagram: 'akosua.lens', tiktok: '',
    bio: 'Fashion and editorial photographer working with designers, models and magazines.',
    services: [['Lookbook shoot', 2500], ['Model portfolio', 1200]],
  },
  {
    id: 'nii-quaye', name: 'Nii Armah Quaye', field: 'Videography', area: 'Dansoman',
    specialties: ['Reels', 'Adverts'], from: 1200, unit: 'per 3 reels', years: 4,
    available: true, verified: false,
    whatsapp: '233000000108', instagram: 'nii.motion', tiktok: 'niimotion',
    bio: 'Short videos that sell: TikTok and Instagram reels, product adverts and behind-the-scenes clips.',
    services: [['3 reels, shot and edited', 1200], ['30-second advert', 2800]],
  },
  {
    id: 'adwoa-frimpong', name: 'Adwoa Frimpong', field: 'Graphic design', area: 'Madina',
    specialties: ['Book covers', 'Illustration'], from: 900, unit: 'per cover', years: 6,
    available: true, verified: true,
    whatsapp: '233000000109', instagram: 'adwoa.draws', tiktok: '',
    bio: 'Illustrator and designer for book covers, children\'s books and posters.',
    services: [['Book cover, front only', 900], ['Full wraparound cover', 1600], ['Illustration, per page', 450]],
  },
  {
    id: 'kojo-amoah', name: 'Kojo Amoah', field: 'Photography', area: 'Tema',
    specialties: ['Events', 'Corporate'], from: 1000, unit: 'per half day', years: 10,
    available: true, verified: true,
    whatsapp: '233000000110', instagram: 'kojo.amoah.photo', tiktok: '',
    bio: 'Conferences, launches and staff headshots. Photos delivered the next morning.',
    services: [['Event, half day', 1000], ['Event, full day', 1800], ['Staff headshots, per person', 150]],
  },
  {
    id: 'esi-badu', name: 'Esi Badu', field: 'Videography', area: 'Achimota',
    specialties: ['Church events', 'Livestreams'], from: 1800, unit: 'per event', years: 5,
    available: false, verified: false,
    whatsapp: '233000000111', instagram: 'esibadu.media', tiktok: '',
    bio: 'Multi-camera livestreams and recordings for churches, funerals and conferences.',
    services: [['Two-camera livestream', 1800], ['Event recording and edit', 2200]],
  },
  {
    id: 'selorm-agbeko', name: 'Selorm Agbeko', field: 'Graphic design', area: 'Osu',
    specialties: ['Packaging', 'Brand identity'], from: 2000, unit: 'per project', years: 7,
    available: true, verified: true,
    whatsapp: '233000000112', instagram: 'selorm.studio', tiktok: '',
    bio: 'Packaging and labels for food, drinks and beauty brands, ready for the printer.',
    services: [['Product label', 2000], ['Packaging range, 3 products', 5000]],
  },
];
