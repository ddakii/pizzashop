export const restaurant = {
  name: 'FORNO',
  tagline: 'Authentic Wood Fired Pizza',
  phone: '(555) 482-0192',
  email: 'hello@fornopizza.com',
  address: '1847 Ember Street, Brooklyn, NY 11215',
  hours: [
    { days: 'Mon – Thu', time: '11:00 AM – 10:00 PM' },
    { days: 'Fri – Sat', time: '11:00 AM – 12:00 AM' },
    { days: 'Sunday', time: '12:00 PM – 9:00 PM' },
  ],
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
  },
  rating: 4.9,
  reviewCount: 1284,
}

export const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Pizzas', href: '#featured' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Order', href: '#order' },
]

export const platforms = [
  {
    id: 'uber-eats',
    name: 'Uber Eats',
    url: 'https://www.ubereats.com',
    color: '#06C167',
    description: 'Fast delivery to your door',
  },
  {
    id: 'doordash',
    name: 'DoorDash',
    url: 'https://www.doordash.com',
    color: '#FF3008',
    description: 'DashPass exclusive deals',
  },
  {
    id: 'toasttab',
    name: 'ToastTab',
    url: 'https://www.toasttab.com',
    color: '#FF6B35',
    description: 'Order direct from us',
  },
  {
    id: 'grubhub',
    name: 'Grubhub',
    url: 'https://www.grubhub.com',
    color: '#FF8000',
    description: 'Trusted local delivery',
  },
  {
    id: 'slice',
    name: 'Slice',
    url: 'https://slicelife.com',
    color: '#E63946',
    description: 'Support independent pizza',
  },
] as const

export const featuredPizzas = [
  {
    id: 'margherita',
    name: 'Margherita',
    description: 'San Marzano tomato, fior di latte, fresh basil, extra virgin olive oil',
    price: 16,
    image: '/images/pizza-margherita.webp',
    popular: true,
    accent: '#e63946',
  },
  {
    id: 'pepperoni',
    name: 'Pepperoni',
    description: 'Cupped pepperoni, mozzarella, oregano, chili honey drizzle',
    price: 18,
    image: '/images/pizza-pepperoni.webp',
    popular: true,
    accent: '#ff8c42',
  },
  {
    id: 'bbq-chicken',
    name: 'BBQ Chicken',
    description: 'Smoked chicken, caramelized onion, mozzarella, house BBQ',
    price: 20,
    image: '/images/pizza-bbq.webp',
    popular: false,
    accent: '#c4a574',
  },
  {
    id: 'truffle',
    name: 'Truffle Mushroom',
    description: 'Wild mushrooms, truffle oil, fontina, thyme, black pepper',
    price: 24,
    image: '/images/pizza-truffle.webp',
    popular: true,
    accent: '#f8f3e7',
  },
  {
    id: 'veggie',
    name: 'Veggie Supreme',
    description: 'Roasted peppers, zucchini, olives, artichoke, pesto drizzle',
    price: 19,
    image: '/images/pizza-veggie.webp',
    popular: false,
    accent: '#2d6a4f',
  },
]

export const timeline = [
  { title: 'Family Recipe', year: '1978', detail: 'Passed down through three generations' },
  { title: 'Fresh Ingredients', year: 'Daily', detail: 'Sourced from local farms each morning' },
  { title: 'Wood Fired Oven', year: '900°F', detail: '90-second blistered perfection' },
  { title: 'Made Fresh Daily', year: 'Always', detail: 'Dough fermented 48 hours' },
]

export const whyUs = [
  {
    id: 'wood',
    title: 'Wood Fired',
    description: 'Our oak-burning oven hits 900°F for that signature blistered crust.',
    icon: 'flame',
  },
  {
    id: 'fresh',
    title: 'Fresh Ingredients',
    description: 'Morning market produce and imported Italian staples, never frozen.',
    icon: 'leaf',
  },
  {
    id: 'delivery',
    title: 'Fast Delivery',
    description: 'Hot from oven to door through every major delivery platform.',
    icon: 'bike',
  },
  {
    id: 'authentic',
    title: 'Authentic Recipe',
    description: 'Naples-inspired technique refined for the modern American palate.',
    icon: 'chef',
  },
  {
    id: 'loved',
    title: 'Locally Loved',
    description: '4.9 stars across 1,200+ reviews from neighbors who keep coming back.',
    icon: 'heart',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Maya Chen',
    avatar: '/images/avatar-1.webp',
    rating: 5,
    text: 'The crust alone is worth the trip. Charred just right, chewy inside — absolute perfection.',
    source: 'Google',
  },
  {
    id: 2,
    name: 'James Ortega',
    avatar: '/images/avatar-2.webp',
    rating: 5,
    text: 'Truffle mushroom pizza changed my life. Ordering FORNO has become a weekly ritual.',
    source: 'Yelp',
  },
  {
    id: 3,
    name: 'Sofia Ricci',
    avatar: '/images/avatar-3.webp',
    rating: 5,
    text: 'Finally, pizza that tastes like home in Naples. The wood fire makes all the difference.',
    source: 'Google',
  },
  {
    id: 4,
    name: 'Derek Walsh',
    avatar: '/images/avatar-4.webp',
    rating: 5,
    text: 'Uber Eats delivery arrived blistering hot. Pepperoni cups were still bubbling. Unreal.',
    source: 'Uber Eats',
  },
  {
    id: 5,
    name: 'Aisha Rahman',
    avatar: '/images/avatar-5.webp',
    rating: 5,
    text: 'Gorgeous space, even better pizza. The Margherita is simple and stunning.',
    source: 'Google',
  },
  {
    id: 6,
    name: 'Leo Park',
    avatar: '/images/avatar-6.webp',
    rating: 5,
    text: 'Veggie Supreme is packed with flavor. Never thought I’d prefer it over pepperoni.',
    source: 'DoorDash',
  },
]

export type MenuCategory = 'pizza' | 'pasta' | 'salads' | 'desserts' | 'drinks'

export const menuItems: Record<
  MenuCategory,
  { name: string; description: string; price: number; image: string; tag?: string }[]
> = {
  pizza: [
    {
      name: 'Margherita',
      description: 'Tomato, fior di latte, basil',
      price: 16,
      image: '/images/pizza-margherita.webp',
      tag: 'Classic',
    },
    {
      name: 'Pepperoni',
      description: 'Cupped pepperoni, chili honey',
      price: 18,
      image: '/images/pizza-pepperoni.webp',
      tag: 'Bestseller',
    },
    {
      name: 'Diavola',
      description: 'Spicy salami, Calabrian chili',
      price: 19,
      image: '/images/pizza-diavola.webp',
    },
    {
      name: 'Quattro Formaggi',
      description: 'Mozzarella, gorgonzola, fontina, parmesan',
      price: 21,
      image: '/images/pizza-formaggi.webp',
    },
    {
      name: 'Truffle Mushroom',
      description: 'Wild mushrooms, truffle oil',
      price: 24,
      image: '/images/pizza-truffle.webp',
      tag: 'Signature',
    },
    {
      name: 'Veggie Supreme',
      description: 'Seasonal roasted vegetables',
      price: 19,
      image: '/images/pizza-veggie.webp',
    },
  ],
  pasta: [
    {
      name: 'Cacio e Pepe',
      description: 'Pecorino, black pepper, butter',
      price: 18,
      image: '/images/pasta-cacio.webp',
    },
    {
      name: 'Bolognese',
      description: 'Slow-braised beef ragu, tagliatelle',
      price: 22,
      image: '/images/pasta-bolognese.webp',
      tag: 'Hearty',
    },
    {
      name: 'Pesto Genovese',
      description: 'Basil pesto, pine nuts, trofie',
      price: 19,
      image: '/images/pasta-pesto.webp',
    },
    {
      name: 'Arrabbiata',
      description: 'Spicy tomato, garlic, parsley',
      price: 17,
      image: '/images/pasta-arrabbiata.webp',
    },
  ],
  salads: [
    {
      name: 'Caesar',
      description: 'Romaine, anchovy dressing, sourdough croutons',
      price: 14,
      image: '/images/salad-caesar.webp',
    },
    {
      name: 'Burrata Caprese',
      description: 'Heirloom tomato, burrata, basil oil',
      price: 16,
      image: '/images/salad-caprese.webp',
      tag: 'Fresh',
    },
    {
      name: 'Arugula Pear',
      description: 'Pear, gorgonzola, walnuts, honey',
      price: 15,
      image: '/images/salad-arugula.webp',
    },
  ],
  desserts: [
    {
      name: 'Tiramisu',
      description: 'Espresso-soaked ladyfingers, mascarpone',
      price: 12,
      image: '/images/dessert-tiramisu.webp',
      tag: 'House',
    },
    {
      name: 'Affogato',
      description: 'Vanilla gelato drowned in espresso',
      price: 9,
      image: '/images/dessert-affogato.webp',
    },
    {
      name: 'Chocolate Budino',
      description: 'Dark chocolate, sea salt, olive oil',
      price: 11,
      image: '/images/dessert-budino.webp',
    },
  ],
  drinks: [
    {
      name: 'Italian Soda',
      description: 'Blood orange or lemon',
      price: 5,
      image: '/images/drink-soda.webp',
    },
    {
      name: 'House Red',
      description: 'Chianti Classico, glass',
      price: 12,
      image: '/images/drink-wine.webp',
    },
    {
      name: 'Espresso',
      description: 'Double shot, locally roasted',
      price: 4,
      image: '/images/drink-espresso.webp',
    },
    {
      name: 'Limoncello Spritz',
      description: 'Limoncello, prosecco, soda',
      price: 13,
      image: '/images/drink-spritz.webp',
      tag: 'Signature',
    },
  ],
}

export const galleryImages = [
  { src: '/images/gallery-1.webp', alt: 'Deep dish cheese pull', span: 'tall' },
  { src: '/images/gallery-3.webp', alt: 'Pepperoni pizza overhead', span: 'wide' },
  { src: '/images/gallery-4.webp', alt: 'Veggie pizza on red tiles', span: 'normal' },
  { src: '/images/gallery-8.webp', alt: 'Restaurant interior', span: 'normal' },
  { src: '/images/gallery-5.webp', alt: 'Margherita on the peel', span: 'tall' },
  { src: '/images/gallery-6.webp', alt: 'Chicken pizza cheese pull', span: 'wide' },
  { src: '/images/hero-pizza.webp', alt: 'Tomato basil Neapolitan', span: 'normal' },
  { src: '/images/gallery-7.webp', alt: 'Inside the wood oven', span: 'normal' },
]
