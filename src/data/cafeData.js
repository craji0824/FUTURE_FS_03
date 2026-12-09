import heroCoffeeImg from '../assets/images/hero_coffee.jpg';
import aboutInteriorImg from '../assets/images/about_interior.jpg';
import cappuccinoImg from '../assets/images/menu_cappuccino.jpg';
import spanishLatteImg from '../assets/images/menu_spanish_latte.jpg';
import caramelMacchiatoImg from '../assets/images/menu_caramel_macchiato.jpg';
import coldBrewImg from '../assets/images/menu_cold_brew.jpg';
import mochaFrappeImg from '../assets/images/menu_mocha_frappe.jpg';
import croissantImg from '../assets/images/menu_croissant.jpg';
import cheesecakeImg from '../assets/images/menu_cheesecake.jpg';
import brownieImg from '../assets/images/menu_brownie.jpg';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'offers', label: 'Special Offers' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export const heroData = {
  eyebrow: 'Specialty Coffee & Artisanal Patisserie',
  title: 'A Little Moment of Coffee, A Lot of Happiness.',
  subtitle:
    'Small-batch single-origin roasts, unhurried pour-overs, and warm flaky pastries crafted daily in a space designed for quiet conversation.',
  image: heroCoffeeImg,
  imageAlt:
    'Freshly brewed espresso with golden crema on a dark walnut table at Brew & Bloom',
};

export const aboutData = {
  eyebrow: 'Our Philosophy',
  title: 'More Than Coffee. It’s an Experience.',
  paragraphs: [
    'Born from a love for slow mornings and honest ingredients, Brew & Bloom brings together high-altitude Indian estate beans and classic European baking. Every cup is dialed in by hand, paired with butter-laminated croissants and rich single-origin chocolate desserts baked fresh each dawn.',
    'Whether you settle into a sunlit corner with a book or meet friends over velvet lattes, our dining room is built to feel like your favorite unhurried ritual.',
  ],
  image: aboutInteriorImg,
  imageAlt: 'Warm espresso wood interior and coffee bar at Brew & Bloom',
};

export const menuTabs = [
  { id: 'all', label: 'All Categories', shortLabel: 'All' },
  { id: 'signature', label: 'Signature Coffee', shortLabel: 'Signature' },
  { id: 'hot', label: 'Hot Beverages', shortLabel: 'Hot' },
  { id: 'cold', label: 'Cold Beverages', shortLabel: 'Cold' },
  { id: 'desserts', label: 'Desserts & Pastries', shortLabel: 'Desserts' },
];

export const menuCategories = [
  {
    id: 'signature',
    title: 'Signature Coffee',
    tag: 'House Espresso Bar',
    columns: 3,
    items: [
      {
        id: 'sig-cappuccino',
        name: 'Classic Cappuccino',
        price: '₹240',
        description:
          'Double-shot house espresso folded into velvety steamed microfoam with a dusting of dark cocoa.',
        image: cappuccinoImg,
        alt: 'Classic Cappuccino with rosetta latte art',
      },
      {
        id: 'sig-spanish-latte',
        name: 'Spanish Latte',
        price: '₹280',
        description:
          'Rich roasted espresso balanced with silky condensed milk and textured dairy for a lingering caramel finish.',
        image: spanishLatteImg,
        alt: 'Spanish Latte with layered condensed milk and espresso',
      },
      {
        id: 'sig-caramel-macchiato',
        name: 'Caramel Macchiato',
        price: '₹290',
        description:
          'Steamed milk infused with Madagascar vanilla, marked with bold espresso and house-burnt salted caramel.',
        image: caramelMacchiatoImg,
        alt: 'Caramel Macchiato with golden caramel drizzle',
      },
    ],
  },
  {
    id: 'hot',
    title: 'Hot Beverages',
    tag: 'Served Warm',
    columns: 3,
    items: [
      {
        id: 'hot-cappuccino',
        name: 'Classic Cappuccino',
        price: '₹240',
        description:
          'Double-shot espresso folded into velvety steamed microfoam with dark cocoa dusting.',
        image: cappuccinoImg,
        alt: 'Classic Cappuccino served warm',
      },
      {
        id: 'hot-spanish-latte',
        name: 'Spanish Latte',
        price: '₹280',
        description:
          'Served warm with caramelized condensed milk and a double ristretto pull for creamy depth.',
        image: spanishLatteImg,
        alt: 'Warm Spanish Latte',
      },
      {
        id: 'hot-caramel-macchiato',
        name: 'Caramel Macchiato',
        price: '₹290',
        description:
          'Madagascar vanilla steamed milk marked with bold espresso and house salted caramel.',
        image: caramelMacchiatoImg,
        alt: 'Hot Caramel Macchiato',
      },
    ],
  },
  {
    id: 'cold',
    title: 'Cold Beverages',
    tag: 'Over Ice',
    columns: 2,
    items: [
      {
        id: 'cold-vanilla-brew',
        name: 'Vanilla Cold Brew',
        price: '₹260',
        description:
          '18-hour slow-steeped Chikmagalur cold brew poured over crystal ice and finished with house vanilla sweet cream.',
        image: coldBrewImg,
        alt: 'Vanilla Cold Brew over crystal ice',
      },
      {
        id: 'cold-mocha-frappe',
        name: 'Mocha Frappe',
        price: '₹310',
        description:
          'Chilled double espresso blended with 70% dark Belgian chocolate, topped with lightly whipped cream and cacao nibs.',
        image: mochaFrappeImg,
        alt: 'Mocha Frappe with dark chocolate shavings',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts & Pastries',
    tag: 'Freshly Baked Daily',
    columns: 3,
    items: [
      {
        id: 'des-croissant',
        name: 'Chocolate Croissant',
        price: '₹210',
        description:
          '27-layer cultured butter pastry laminated around twin batons of dark couverture chocolate, baked crisp each morning.',
        image: croissantImg,
        alt: 'Flaky Chocolate Croissant',
      },
      {
        id: 'des-cheesecake',
        name: 'Blueberry Cheesecake',
        price: '₹340',
        description:
          'Velvety baked cream cheese over a spiced graham crust, finished with a glossy wild blueberry compote.',
        image: cheesecakeImg,
        alt: 'Blueberry Cheesecake slice',
      },
      {
        id: 'des-brownie',
        name: 'Chocolate Brownie',
        price: '₹220',
        description:
          'Dense, fudgy dark chocolate brownie with a crackly top and a pinch of flaky sea salt.',
        image: brownieImg,
        alt: 'Sea-salt Dark Chocolate Brownie',
      },
    ],
  },
];

export const galleryItems = [
  {
    id: 'gal-espresso',
    title: 'Morning Espresso Crema',
    category: 'Roastery Bar',
    caption: 'Single-origin double pull poured onto warm walnut at dawn.',
    image: heroCoffeeImg,
    alt: 'Freshly pulled espresso with golden crema on dark walnut',
    layout: 'wide',
  },
  {
    id: 'gal-interior',
    title: 'The Candlelit Dining Room',
    category: 'Atmosphere',
    caption: 'Dark mocha timber, quiet seating, and unhurried morning light.',
    image: aboutInteriorImg,
    alt: 'Brew & Bloom specialty café interior and espresso bar',
    layout: 'wide',
  },
  {
    id: 'gal-cappuccino',
    title: 'Signature Rosetta Microfoam',
    category: 'Espresso Craft',
    caption: 'Hand-textured milk poured at 62°C over house espresso.',
    image: cappuccinoImg,
    alt: 'Classic Cappuccino with rosetta latte art',
    layout: 'standard',
  },
  {
    id: 'gal-cold-brew',
    title: '18-Hour Chikmagalur Steep',
    category: 'Cold Bar',
    caption: 'Small-batch cold brew layered with Madagascar vanilla cream.',
    image: coldBrewImg,
    alt: 'Vanilla Cold Brew poured over crystal ice',
    layout: 'standard',
  },
  {
    id: 'gal-croissant',
    title: '27-Layer Pain au Chocolat',
    category: 'Patisserie',
    caption: 'Cultured butter lamination baked crisp every morning.',
    image: croissantImg,
    alt: 'Flaky chocolate croissant fresh from the oven',
    layout: 'standard',
  },
  {
    id: 'gal-cheesecake',
    title: 'Wild Blueberry Cheesecake',
    category: 'Desserts',
    caption: 'Baked cream cheese over spiced graham with house berry compote.',
    image: cheesecakeImg,
    alt: 'Slice of velvety blueberry cheesecake',
    layout: 'third',
  },
  {
    id: 'gal-brownie',
    title: 'Sea-Salt Cacao Brownie',
    category: 'Patisserie',
    caption: 'Fudgy 70% dark chocolate finished with flaky sea salt.',
    image: brownieImg,
    alt: 'Dark chocolate brownie topped with sea salt',
    layout: 'third',
  },
];

export const specialOffers = [
  {
    id: 'offer-morning',
    schedule: 'Weekdays · 8 AM – 11 AM',
    title: 'Morning Coffee Combo',
    description:
      'Start the day with any Classic Cappuccino or Spanish Latte paired with a warm artisanal butter toast or cookie.',
    price: '₹340',
    ctaLabel: 'Reserve',
  },
  {
    id: 'offer-croissant',
    schedule: 'Daily · Until 2 PM',
    title: 'Coffee & Croissant Special',
    description:
      'Enjoy our flaky dark Chocolate Croissant fresh from the oven alongside a Vanilla Cold Brew or Caramel Macchiato.',
    price: '₹420',
    ctaLabel: 'Claim Offer',
  },
  {
    id: 'offer-weekend',
    schedule: 'Sat & Sun · 4 PM – 8 PM',
    title: 'Weekend Dessert Treat',
    description:
      'Share a slice of Blueberry Cheesecake and a warm Chocolate Brownie with two handcrafted espresso beverages.',
    price: '₹890',
    ctaLabel: 'Book Table',
  },
];

export const guestReviews = [
  {
    id: 'review-1',
    quote:
      '“The Spanish Latte and warm chocolate croissant have become my Sunday morning ritual. Quiet lighting, attentive baristas, and zero rush.”',
    author: 'Aarav Mehta',
    rating: 5,
  },
  {
    id: 'review-2',
    quote:
      '“Their Vanilla Cold Brew is remarkably smooth, and the Blueberry Cheesecake tastes like it came straight from a boutique patisserie.”',
    author: 'Diya Nair',
    rating: 5,
  },
  {
    id: 'review-3',
    quote:
      '“A rare café where the espresso craft matches the interior design. Warm, intimate, and consistently memorable.”',
    author: 'Kabir Sharma',
    rating: 5,
  },
];
