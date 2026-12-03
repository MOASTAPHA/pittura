export interface PhotoCredit {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

/** Shown if a remote photo fails to load. */
export const PLACEHOLDER_IMAGE = '/images/placeholder.webp';

/**
 * Keyless Google Maps Street View embed for a point. Shows the nearest real
 * 360° panorama (Google or contributor photo spheres); must be used in an iframe.
 */
export const streetViewEmbed = (lat: number, lng: number, heading = 0) =>
  `https://www.google.com/maps/embed?origin=mfe&pb=!3m1!1sar!5m1!1sar!6m6!1m5!2m2!1d${lat}!2d${lng}!4f${heading}!5f1`;

const GOOGLE_SV = 'Google Street View';

export type LocationCategory = 'site' | 'museum';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface CuratedLocation {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  /** 360° tour URL (rendered in an iframe). Optional: tours are rolled out gradually; locations without one show a "coming soon" state. */
  skyboxUrl?: string;
  /** Where the 360° imagery comes from, shown in the tour viewer. */
  tourSource?: string;
  thumbnailUrl: string;
  /** Required attribution for openly licensed photos (e.g. Wikimedia Commons). */
  photoCredit?: PhotoCredit;
  region: LocalizedText;
  /** Primary grouping used by filters: heritage site vs. museum. */
  category: LocationCategory;
  type: 'historical' | 'natural' | 'modern' | 'cultural' | 'religious';
  coords: [number, number]; // [lat, lng]
  featured?: boolean;
  /** True while the thumbnail is a branded placeholder rather than a real photo. */
  placeholderImage?: boolean;
  established?: LocalizedText;
  visitInfo?: LocalizedText;
}

export const hasTour = (loc: CuratedLocation): loc is CuratedLocation & { skyboxUrl: string } =>
  Boolean(loc.skyboxUrl);

export const curatedLocations: CuratedLocation[] = [
  {
    id: 'elephant-rock',
    title: {
      en: 'Elephant Rock — AlUla',
      ar: 'صخرة الفيل — العلا',
    },
    description: {
      en: 'A stunning natural rock formation in AlUla that resembles an elephant reaching its trunk to the ground. This iconic geological wonder stands against the vast desert backdrop, showcasing millions of years of wind and sand erosion that sculpted this majestic natural monument.',
      ar: 'تكوين صخري طبيعي مذهل في العلا يشبه فيلاً يمد خرطومه نحو الأرض. تقف هذه الأعجوبة الجيولوجية الأيقونية أمام خلفية صحراوية شاسعة، تعرض ملايين السنين من تآكل الرياح والرمال التي نحتت هذا النصب الطبيعي المهيب.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Elephant_rock%2C_Al-%27Ula_%282024%29.jpg/960px-Elephant_rock%2C_Al-%27Ula_%282024%29.jpg',
    photoCredit: {
      author: 'Saudi Press Agency (SPA)',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Elephant_rock,_Al-%27Ula_(2024).jpg',
    },
    region: { en: 'AlUla', ar: 'العلا' },
    category: 'site',
    type: 'natural',
    coords: [26.81, 37.95],
    featured: true,
  },
  {
    id: 'masmak-fort',
    title: {
      en: 'Al Masmak Fort — Riyadh',
      ar: 'قصر المصمك — الرياض',
    },
    description: {
      en: 'A clay and mud-brick fortress in the heart of Riyadh, Al Masmak played a pivotal role in the recapture of Riyadh in 1902 by King Abdulaziz. Today it stands as a museum celebrating the unification of Saudi Arabia and its rich history.',
      ar: 'حصن من الطين والطوب اللبن في قلب الرياض، لعب المصمك دوراً محورياً في استعادة الرياض عام 1902 على يد الملك عبد العزيز. يقف اليوم كمتحف يحتفي بتوحيد المملكة العربية السعودية وتاريخها العريق.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Masmak_Fort_%28221650667%29.jpeg/1280px-Masmak_Fort_%28221650667%29.jpeg',
    photoCredit: {
      author: 'Francisco Anzola',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Masmak_Fort_(221650667).jpeg',
    },
    region: { en: 'Riyadh', ar: 'الرياض' },
    skyboxUrl: streetViewEmbed(24.6312, 46.7134),
    tourSource: GOOGLE_SV,
    category: 'museum',
    type: 'historical',
    coords: [24.6311, 46.7134],
    featured: true,
  },
  {
    id: 'heritage-museum',
    title: {
      en: 'Saudi Heritage Museum',
      ar: 'المتحف التراثي السعودي',
    },
    description: {
      en: 'An immersive museum experience showcasing Saudi Arabia\'s rich cultural heritage through curated exhibitions of traditional artifacts, historical documents, and interactive displays spanning centuries of Arabian history.',
      ar: 'تجربة متحفية غامرة تعرض التراث الثقافي الغني للمملكة العربية السعودية من خلال معارض منتقاة للقطع الأثرية التقليدية والوثائق التاريخية والعروض التفاعلية التي تمتد لقرون من التاريخ العربي.',
    },
    thumbnailUrl: '/images/heritage-museum.webp',
    region: { en: 'Riyadh', ar: 'الرياض' },
    category: 'museum',
    type: 'cultural',
    coords: [24.6486, 46.7105],
  },
  {
    id: 'diriyah',
    title: {
      en: 'Diriyah Heritage District',
      ar: 'حي الدرعية التاريخي',
    },
    description: {
      en: 'The birthplace of the first Saudi state, Diriyah\'s At-Turaif district is a UNESCO World Heritage site featuring stunning Najdi mud-brick architecture. This historic district tells the story of the founding of a nation and its enduring cultural legacy.',
      ar: 'مسقط رأس الدولة السعودية الأولى، حي الطريف في الدرعية موقع تراث عالمي لليونسكو يتميز بعمارة نجدية مذهلة من الطوب اللبن. يروي هذا الحي التاريخي قصة تأسيس أمة وإرثها الثقافي الخالد.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/At-Turaif_District_in_ad-Dir%27iyah_%2812%29.jpg/1280px-At-Turaif_District_in_ad-Dir%27iyah_%2812%29.jpg',
    photoCredit: {
      author: 'Radosław Botev',
      license: 'CC BY 3.0 PL',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/pl/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:At-Turaif_District_in_ad-Dir%27iyah_(12).jpg',
    },
    region: { en: 'Riyadh', ar: 'الرياض' },
    category: 'site',
    type: 'historical',
    coords: [24.7341, 46.5753],
    featured: true,
  },
  {
    id: 'alula-ruins',
    title: {
      en: 'AlUla Heritage Ruins',
      ar: 'آثار العلا التراثية',
    },
    description: {
      en: 'Explore the ancient heritage ruins of AlUla, where centuries of civilization have left their mark on the sandstone landscape. From Nabataean tombs to Lihyanite sanctuaries, these ruins represent one of the most significant archaeological sites in the Arabian Peninsula.',
      ar: 'استكشف الآثار التراثية القديمة في العلا، حيث تركت قرون من الحضارة بصماتها على المشهد الطبيعي من الحجر الرملي. من المقابر النبطية إلى المعابد اللحيانية، تمثل هذه الآثار أحد أهم المواقع الأثرية في شبه الجزيرة العربية.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/27%2C_Hegra_%28Mada%27in_Salih%29%2C_Saudi_Arabia.jpg/1280px-27%2C_Hegra_%28Mada%27in_Salih%29%2C_Saudi_Arabia.jpg',
    photoCredit: {
      author: 'Carole Raddato (Following Hadrian)',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:27,_Hegra_(Mada%27in_Salih),_Saudi_Arabia.jpg',
    },
    region: { en: 'AlUla', ar: 'العلا' },
    skyboxUrl: streetViewEmbed(26.77401, 37.9612),
    tourSource: GOOGLE_SV,
    category: 'site',
    type: 'historical',
    coords: [26.6204, 37.9208],
    featured: true,
  },
  {
    id: 'edge-of-world',
    title: {
      en: 'Edge of the World — Riyadh',
      ar: 'حافة العالم — الرياض',
    },
    description: {
      en: 'A dramatic natural escarpment northwest of Riyadh offering breathtaking panoramic views across an endless, uninterrupted expanse of ancient seabed. The sheer cliffs drop hundreds of meters, creating one of the most awe-inspiring natural viewpoints in Saudi Arabia.',
      ar: 'جرف طبيعي دراماتيكي شمال غرب الرياض يوفر مناظر بانورامية خلابة عبر امتداد لا نهائي من قاع البحر القديم. تنخفض المنحدرات الشاهقة مئات الأمتار، مما يخلق واحدة من أكثر نقاط المراقبة الطبيعية إثارة للإعجاب في المملكة العربية السعودية.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Edge_of_the_World.jpg/1280px-Edge_of_the_World.jpg',
    photoCredit: {
      author: 'S0lL0 TRAVELER',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Edge_of_the_World.jpg',
    },
    region: { en: 'Riyadh', ar: 'الرياض' },
    category: 'site',
    type: 'natural',
    coords: [24.8336, 46.2522],
    featured: true,
  },
  {
    id: 'quba-mosque',
    title: {
      en: 'Quba Mosque — Madinah',
      ar: 'مسجد قباء — المدينة المنورة',
    },
    description: {
      en: 'The first mosque built in Islam, Quba Mosque holds immense spiritual significance. Located in Madinah, this beautifully renovated mosque continues to be a place of worship and pilgrimage, its white marble architecture gleaming under the Arabian sun.',
      ar: 'أول مسجد بُني في الإسلام، يحمل مسجد قباء أهمية روحية هائلة. يقع في المدينة المنورة، ويستمر هذا المسجد المُجدد بشكل جميل كمكان للعبادة والحج، تتألق عمارته من الرخام الأبيض تحت شمس الجزيرة العربية.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Quba_Mosque_%282024%29.jpg/1280px-Quba_Mosque_%282024%29.jpg',
    photoCredit: {
      author: 'Kaliper1',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Quba_Mosque_(2024).jpg',
    },
    region: { en: 'Madinah', ar: 'المدينة المنورة' },
    skyboxUrl: streetViewEmbed(24.4393, 39.6172),
    tourSource: GOOGLE_SV,
    category: 'site',
    type: 'religious',
    coords: [24.4398, 39.6166],
  },
  {
    id: 'neom',
    title: {
      en: 'NEOM Future City',
      ar: 'مدينة نيوم المستقبلية',
    },
    description: {
      en: 'A vision of the future, NEOM represents Saudi Arabia\'s bold ambition to build a new model for sustainable living. This megaproject on the Red Sea coast aims to redefine how cities function, integrating cutting-edge technology with breathtaking natural landscapes.',
      ar: 'رؤية للمستقبل، تمثل نيوم طموح المملكة العربية السعودية الجريء لبناء نموذج جديد للعيش المستدام. يهدف هذا المشروع العملاق على ساحل البحر الأحمر إلى إعادة تعريف كيفية عمل المدن، بدمج التكنولوجيا المتطورة مع المناظر الطبيعية الخلابة.',
    },
    thumbnailUrl: '/images/neom.webp',
    region: { en: 'Tabuk', ar: 'تبوك' },
    category: 'site',
    type: 'modern',
    coords: [27.9506, 35.3025],
  },
  {
    id: 'wadi-lajab',
    title: {
      en: 'Wadi Lajab',
      ar: 'وادي لجب',
    },
    description: {
      en: 'A hidden natural wonder in the Jizan region, Wadi Lajab is a dramatic canyon with towering cliffs, flowing streams, and lush vegetation. This breathtaking gorge offers a stark contrast to the typical desert landscape, revealing Saudi Arabia\'s incredible geographic diversity.',
      ar: 'أعجوبة طبيعية مخفية في منطقة جازان، وادي لجب هو وادٍ دراماتيكي بمنحدرات شاهقة وجداول متدفقة ونباتات خضراء كثيفة. يقدم هذا الوادي الخلاب تناقضاً صارخاً مع المشهد الصحراوي النموذجي، كاشفاً عن التنوع الجغرافي المذهل للمملكة العربية السعودية.',
    },
    thumbnailUrl: '/images/wadi-lajab.webp',
    region: { en: 'Jizan', ar: 'جازان' },
    category: 'site',
    type: 'natural',
    coords: [17.3343, 43.0333],
  },
  {
    id: 'soudah-mountains',
    title: {
      en: 'Al Soudah Mountains — Abha',
      ar: 'جبال السودة — أبها',
    },
    description: {
      en: 'The highest point in Saudi Arabia, Al Soudah offers stunning mountain vistas, cool climate, and rich biodiversity. The terraced agriculture and traditional stone villages of the Asir region create a unique cultural landscape unlike anywhere else in the Kingdom.',
      ar: 'أعلى نقطة في المملكة العربية السعودية، توفر السودة مناظر جبلية مذهلة ومناخاً بارداً وتنوعاً بيولوجياً غنياً. تخلق الزراعة المدرجة والقرى الحجرية التقليدية في منطقة عسير مشهداً ثقافياً فريداً لا مثيل له في أي مكان آخر في المملكة.',
    },
    thumbnailUrl: '/images/al-soudah.webp',
    region: { en: 'Abha', ar: 'أبها' },
    skyboxUrl: streetViewEmbed(18.268, 42.37),
    tourSource: GOOGLE_SV,
    category: 'site',
    type: 'natural',
    coords: [18.2164, 42.3589],
  },
  {
    id: 'national-museum',
    title: {
      en: 'National Museum of Saudi Arabia — Riyadh',
      ar: 'المتحف الوطني السعودي — الرياض',
    },
    description: {
      en: 'Part of the King Abdulaziz Historical Center in Riyadh, the National Museum presents the story of the Arabian Peninsula across its galleries — from prehistory and ancient kingdoms to the Prophet\'s era and the unification of the Kingdom.',
      ar: 'جزء من مركز الملك عبدالعزيز التاريخي في الرياض، يروي المتحف الوطني قصة الجزيرة العربية عبر قاعاته؛ من عصور ما قبل التاريخ والممالك القديمة إلى عصر النبوة وتوحيد المملكة.',
    },
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/National_Museum_Riyadh_%286329577420%29.jpg/1280px-National_Museum_Riyadh_%286329577420%29.jpg',
    photoCredit: {
      author: 'Sammy Six',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:National_Museum_Riyadh_(6329577420).jpg',
    },
    region: { en: 'Riyadh', ar: 'الرياض' },
    skyboxUrl: streetViewEmbed(24.6476, 46.7105),
    tourSource: GOOGLE_SV,
    category: 'museum',
    type: 'cultural',
    coords: [24.6476, 46.7105],
    established: { en: '1999', ar: '1999م' },
  },
];
