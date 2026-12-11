export type MenuCategory =
  | 'All'
  | 'Hot Coffee'
  | 'Cold Coffee'
  | 'Tea'
  | 'Beverages'
  | 'Snacks'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  priceLabel: string;
  tag: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  isSample: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  captionTitle: string;
  captionSubtitle: string;
  objectPosition?: string;
}

export interface FikaMood {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  sip: string;
  pairing: string;
  corner: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'fika-coffee-table',
    image: '/images/fika/fika-coffee-table.jpg',
    alt: 'Hot coffee mugs, bun maska, and The Fika Spot menu on the terrace table',
    captionTitle: 'Made for your everyday.',
    captionSubtitle: 'Good coffee. Good company. No rush.',
    objectPosition: 'center 62%',
  },
  {
    id: 'fika-evening',
    image: '/images/fika/fika-evening.jpg',
    alt: 'Two-level outdoor courtyard and rooftop seating at The Fika Spot Cafe under warm string lights',
    captionTitle: 'Evenings under warm lights.',
    captionSubtitle: 'Open-air courtyard & rooftop seating in Jagatpura.',
    objectPosition: 'center 52%',
  },
  {
    id: 'fika-rooftop',
    image: '/images/fika/fika-rooftop.jpg',
    alt: 'Breezy rooftop terrace seating with white chairs, green cushions, and pendant lamps',
    captionTitle: 'Breezy rooftop corners.',
    captionSubtitle: 'Calm open-air tables with warm pendant lighting.',
    objectPosition: 'center 55%',
  },
  {
    id: 'fika-lounge',
    image: '/images/fika/fika-lounge.jpg',
    alt: 'Cozy indoor lounge seating with woven chairs, indoor plants, and projector screen',
    captionTitle: 'Cozy indoor lounge.',
    captionSubtitle: 'Settle in with friends, family, or a quiet book.',
    objectPosition: 'center 55%',
  },
  {
    id: 'fika-courtyard',
    image: '/images/fika/fika-courtyard.jpg',
    alt: 'Twilight view of The Fika Spot Cafe courtyard with warm tea and glowing terrace',
    captionTitle: 'Your neighbourhood pause.',
    captionSubtitle: 'Near Akshay Patra Temple, Jagatpura.',
    objectPosition: 'center 58%',
  },
  {
    id: 'fika-actual-1',
    image:
      'https://lh3.googleusercontent.com/B44pEgYT2x-trbo47l960sXQki1smzdRaYu1ST5hoiAC9GN94DAQODjRSGjYYJpb_CaMe8suVWF8jRsIYG4qaJ5aZ2B8okFeeds3h2ZilQ=w1200',
    alt: 'Inside The Fika Spot Cafe in Jagatpura, Jaipur — warm seating and cozy ambience',
    captionTitle: 'Always a seat for you.',
    captionSubtitle: 'Open daily, 11:00 AM – 11:00 PM.',
    objectPosition: 'center center',
  },
];

export const FIKA_MOODS: FikaMood[] = [
  {
    id: 'slow-morning',
    label: 'Slow Morning',
    eyebrow: '11:00 AM – 1:30 PM',
    headline: 'Ease into the day with something warm.',
    description:
      'For quiet reading, journaling, or easing into your morning at your own pace.',
    sip: 'Classic Café Latte',
    pairing: 'Flaky Butter Croissant',
    corner: 'Quiet sunlit table for one or two',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    alt: 'Warm cappuccino and morning pastry on a wooden café table',
  },
  {
    id: 'catch-up',
    label: 'Catch-Up',
    eyebrow: 'AFTERNOON CONVERSATIONS',
    headline: 'Unhurried hours with familiar faces.',
    description:
      'Built for long talks, shared plates, and catching up without checking the clock.',
    sip: 'Signature Cold Coffee',
    pairing: 'Cafe Club & Crispy Bites',
    corner: 'Comfortable booth seating for friends & family',
    image:
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80',
    alt: 'Friends enjoying coffee and conversation at a cozy café table',
  },
  {
    id: 'sweet-pause',
    label: 'Sweet Pause',
    eyebrow: '4:00 PM TREAT',
    headline: 'A little reward for making it through the day.',
    description:
      'When only something rich, warm, and chocolatey beside your cup will do.',
    sip: 'Artisanal Masala Chai',
    pairing: 'Warm Chocolate Torte',
    corner: 'Cozy corner near the dessert counter',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    alt: 'Rich dark chocolate torte slice served on ceramic plate',
  },
  {
    id: 'evening-unwind',
    label: 'Evening Unwind',
    eyebrow: '7:00 PM – 11:00 PM',
    headline: 'Wind down under warm café lights.',
    description:
      'Golden evening glow, chilled coolers or hot brews, and calm Jagatpura evenings.',
    sip: 'Mint & Citrus Cooler',
    pairing: 'Toasted Café Sandwich',
    corner: 'Warmly lit evening lounge table',
    image:
      'https://lh3.googleusercontent.com/B44pEgYT2x-trbo47l960sXQki1smzdRaYu1ST5hoiAC9GN94DAQODjRSGjYYJpb_CaMe8suVWF8jRsIYG4qaJ5aZ2B8okFeeds3h2ZilQ=w1000',
    alt: 'Warmly lit evening atmosphere inside The Fika Spot Cafe',
  },
];

export const CAFE_INFO = {
  name: 'The Fika Spot Cafe',
  shortName: 'The Fika Spot',
  subtitle: 'CAFE',
  neighborhood: 'Jagatpura, Jaipur',
  addressLine1: 'A-27, R Tech Capital Highstreet Mall',
  addressLine2: 'Near Akshay Patra Temple, Mahal Yojana',
  addressLine3: 'Jagatpura, Jaipur, Rajasthan 302017',
  fullAddress:
    'A-27, R Tech Capital Highstreet Mall, near Akshay Patra Temple, Mahal Yojana, Jagatpura, Jaipur, Rajasthan 302017',
  phoneDisplay: '+91 95120 40990',
  phoneHref: 'tel:+919512040990',
  whatsappHref:
    'https://wa.me/919512040990?text=Hello%20The%20Fika%20Spot%20Cafe%2C%20I%20would%20like%20to%20enquire%20about%20a%20table.',
  hours: '11:00 AM – 11:00 PM',
  hoursFull: 'Open Daily, 11:00 AM – 11:00 PM',
  averageCost: 'Approx. ₹800 for two',
  ratingSummary: '4.5★+ rated on local Jaipur listings',
  instagramHandle: '@thefikaspotcafe',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=The+Fika+Spot+Cafe+Jagatpura+Jaipur+302017&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Fika+Spot+Cafe+A-27+R+Tech+Capital+Highstreet+Mall+Jagatpura+Jaipur+302017',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Hot Coffee',
  'Cold Coffee',
  'Tea',
  'Beverages',
  'Snacks',
  'Desserts',
];

/**
 * NOTE: Individual item prices at The Fika Spot Cafe vary seasonally and are not
 * published as a fixed official list online. Sample placeholder entries below
 * reflect the café's verified categories (coffee, beverages, quick bites,
 * continental snacks, and desserts) and are clearly structured for easy editing.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'honey-oat-latte',
    name: 'Classic Café Latte',
    category: 'Hot Coffee',
    description:
      'Velvety steamed milk poured over a balanced double espresso shot.',
    priceLabel: 'Menu Price',
    tag: 'Freshly Brewed',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=80',
    alt: 'Freshly poured latte art in a ceramic coffee cup',
  },
  {
    id: 'iced-brown-cold-brew',
    name: 'Signature Cold Coffee',
    category: 'Cold Coffee',
    description:
      'Slow-steeped chilled espresso blended smooth with milk and ice.',
    priceLabel: 'Menu Price',
    tag: 'House Favourite',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80',
    alt: 'Chilled iced coffee in a clear glass with creamy swirl',
  },
  {
    id: 'spiced-chai-latte',
    name: 'Artisanal Masala Chai',
    category: 'Tea',
    description:
      'Slow-simmered black tea infused with cardamom, ginger, and warm spices.',
    priceLabel: 'Menu Price',
    tag: 'Vegetarian',
    image:
      'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80',
    alt: 'Warm spiced tea served in a minimalist dark cup',
  },
  {
    id: 'fresh-citrus-cooler',
    name: 'Mint & Citrus Cooler',
    category: 'Beverages',
    description:
      'Refreshing house cooler muddled with garden mint and bright citrus.',
    priceLabel: 'Menu Price',
    tag: 'Refreshing',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
    alt: 'Chilled citrus and mint café cooler over ice',
  },
  {
    id: 'herb-grilled-panini',
    name: 'Cafe Club & Croissant',
    category: 'Snacks',
    description:
      'Flaky golden bakes and toasted café sandwiches made fresh to order.',
    priceLabel: 'Menu Price',
    tag: 'Vegetarian',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden flaky butter croissant on a light ceramic plate',
  },
  {
    id: 'dark-chocolate-torte',
    name: 'Warm Chocolate Torte',
    category: 'Desserts',
    description:
      'Rich dark chocolate slice with a soft center, ideal beside espresso.',
    priceLabel: 'Menu Price',
    tag: 'Vegetarian',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80',
    alt: 'Slice of rich dark chocolate cake on a ceramic plate',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-interior',
    title: 'Warm Café Interior',
    caption: 'Calm corners & warm lighting',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    alt: 'Warmly lit neighbourhood café interior with wooden tables and seating',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gallery-pour',
    title: 'Crafted by Hand',
    caption: 'Slow pours & latte art',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    alt: 'Barista pouring steamed milk into a ceramic mug of espresso',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gallery-company',
    title: 'Unrushed Conversations',
    caption: 'A table for friends & family',
    image:
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
    alt: 'Guests enjoying coffee and conversation at a cozy wooden café table',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gallery-dessert',
    title: 'Something Sweet',
    caption: 'Bakes & desserts made daily',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    alt: 'Freshly brewed cappuccino paired with café pastry',
    aspectClass: 'aspect-[4/5]',
  },
];

/**
 * Editable sample testimonial cards. Marked clearly as sample layout content
 * until replaced with verified individual guest quotes.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'Sample guest note: “A calm, welcoming spot in Jagatpura for unhurried coffee and warm conversations with friends.”',
    author: 'Sample Review Placeholder',
    role: 'Edit with verified guest quote',
    isSample: true,
  },
  {
    id: 'sample-2',
    quote:
      'Sample guest note: “Cozy interiors, comfortable seating, and a great neighbourhood atmosphere for families and casual meetups.”',
    author: 'Sample Review Placeholder',
    role: 'Edit with verified guest quote',
    isSample: true,
  },
  {
    id: 'sample-3',
    quote:
      'Sample guest note: “Thoughtfully prepared coffee and quick bites — an easy favourite near Akshay Patra Temple.”',
    author: 'Sample Review Placeholder',
    role: 'Edit with verified guest quote',
    isSample: true,
  },
];
