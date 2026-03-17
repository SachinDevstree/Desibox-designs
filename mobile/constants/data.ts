export interface Store {
  id: string;
  name: string;
  type: 'restaurant' | 'grocery';
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  image: string;
  banner?: string;
  description?: string;
  address?: string;
  featured?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  calories?: number;
  description?: string;
  badge?: 'new' | 'popular' | 'festive' | 'featured';
  originalPrice?: number;
  discount?: number;
}

export interface ProductSection {
  id: string;
  title: string;
  icon: string;
  products: Product[];
}

export interface CartItem extends Product {
  quantity: number;
}

export const categories = [
  { name: 'Indian', icon: 'restaurant', slug: 'indian' },
  { name: 'Grocery', icon: 'cart', slug: 'grocery' },
  { name: 'Biryani', icon: 'fast-food', slug: 'biryani' },
  { name: 'Snacks', icon: 'cafe', slug: 'snacks' },
  { name: 'Sweets', icon: 'ice-cream', slug: 'sweets' },
  { name: 'Drinks', icon: 'wine', slug: 'drinks' },
  { name: 'Fresh', icon: 'leaf', slug: 'fresh' },
  { name: 'Spices', icon: 'flame', slug: 'spices' },
];

// Using placeholder images - in production, use actual CDN URLs
const images = {
  storeBanner: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
  groceryBanner: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
  butterChicken: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
  naan: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
  dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
  paneerTikka: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400',
  mangoLassi: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
  samosa: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
  gulabJamun: 'https://images.unsplash.com/photo-1666190094768-15f6aa0f3a30?w=400',
  spices: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400',
  rice: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
  ghee: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400',
  heroFood: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
};

export const stores: Store[] = [
  {
    id: 'punjabi-dhaba',
    name: 'Punjabi Dhaba',
    type: 'restaurant',
    cuisine: 'North Indian',
    rating: 4.8,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    image: images.storeBanner,
    banner: images.storeBanner,
    description: 'Authentic North Indian cuisine made with traditional recipes.',
    address: '245 Curry Lane, New York, NY 10001',
    featured: true,
  },
  {
    id: 'spice-bazaar',
    name: 'Spice Bazaar',
    type: 'grocery',
    cuisine: 'Indian Grocery',
    rating: 4.6,
    deliveryTime: '30-45 min',
    deliveryFee: 3.99,
    image: images.groceryBanner,
    banner: images.groceryBanner,
    description: 'Your one-stop shop for authentic Indian spices and ingredients.',
    address: '180 Spice Street, New York, NY 10002',
    featured: true,
  },
  {
    id: 'biryani-house',
    name: 'Biryani House',
    type: 'restaurant',
    cuisine: 'Hyderabadi',
    rating: 4.9,
    deliveryTime: '30-40 min',
    deliveryFee: 1.99,
    image: images.biryani,
    banner: images.biryani,
    description: 'Hyderabad\'s finest biryani, slow-cooked to perfection.',
    address: '92 Biryani Boulevard, New York, NY 10003',
    featured: true,
  },
  {
    id: 'fresh-farms',
    name: 'Fresh Farms Market',
    type: 'grocery',
    cuisine: 'Organic Grocery',
    rating: 4.5,
    deliveryTime: '35-50 min',
    deliveryFee: 4.99,
    image: images.groceryBanner,
    banner: images.groceryBanner,
    description: 'Organic and farm-fresh produce delivered to your door.',
    address: '310 Green Valley Road, New York, NY 10004',
  },
  {
    id: 'tandoori-nights',
    name: 'Tandoori Nights',
    type: 'restaurant',
    cuisine: 'Tandoori',
    rating: 4.7,
    deliveryTime: '20-30 min',
    deliveryFee: 2.49,
    image: images.paneerTikka,
    banner: images.storeBanner,
    description: 'Expert tandoori cooking with perfect char and smoky flavor.',
    address: '88 Flame Street, New York, NY 10005',
  },
  {
    id: 'desi-mart',
    name: 'Desi Mart',
    type: 'grocery',
    cuisine: 'South Asian Grocery',
    rating: 4.4,
    deliveryTime: '25-40 min',
    deliveryFee: 2.99,
    image: images.spices,
    banner: images.groceryBanner,
    description: 'Everything South Asian under one roof.',
    address: '155 Market Square, New York, NY 10006',
  },
];

export const storeProducts: Record<string, Product[]> = {
  'punjabi-dhaba': [
    { id: 'pd-1', name: 'Butter Chicken', price: 15.99, image: images.butterChicken, category: 'Main Course', calories: 490, description: 'Creamy tomato-based curry with tender chicken', badge: 'popular' },
    { id: 'pd-2', name: 'Garlic Naan', price: 3.49, image: images.naan, category: 'Breads', calories: 260, description: 'Freshly baked naan with garlic butter' },
    { id: 'pd-3', name: 'Dal Makhani', price: 12.99, image: images.dal, category: 'Main Course', calories: 380, description: 'Slow-cooked black lentils in creamy sauce', badge: 'featured' },
    { id: 'pd-4', name: 'Paneer Tikka', price: 13.99, image: images.paneerTikka, category: 'Starters', calories: 320, description: 'Grilled cottage cheese with spices', badge: 'popular' },
    { id: 'pd-5', name: 'Chicken Biryani', price: 16.99, image: images.biryani, category: 'Rice', calories: 550, description: 'Aromatic basmati rice with spiced chicken', badge: 'featured' },
    { id: 'pd-6', name: 'Mango Lassi', price: 4.99, image: images.mangoLassi, category: 'Drinks', calories: 180, description: 'Sweet yogurt drink with fresh mango' },
    { id: 'pd-7', name: 'Diwali Special Thali', price: 24.99, originalPrice: 29.99, discount: 17, image: images.heroFood, category: 'Festive', calories: 890, description: 'Complete festive meal with sweets', badge: 'festive' },
    { id: 'pd-8', name: 'Lamb Rogan Josh', price: 18.99, image: images.butterChicken, category: 'Main Course', calories: 520, description: 'Aromatic lamb curry from Kashmir', badge: 'new' },
    { id: 'pd-9', name: 'Tandoori Roti', price: 2.49, image: images.naan, category: 'Breads', calories: 120, description: 'Whole wheat clay oven bread' },
    { id: 'pd-10', name: 'Samosa (2 pcs)', price: 5.99, image: images.samosa, category: 'Starters', calories: 280, description: 'Crispy pastry with spiced potato filling', badge: 'popular' },
    { id: 'pd-11', name: 'Gulab Jamun', price: 5.99, image: images.gulabJamun, category: 'Desserts', calories: 280, description: 'Sweet milk dumplings in rose syrup', badge: 'festive' },
    { id: 'pd-12', name: 'Palak Paneer', price: 13.99, image: images.paneerTikka, category: 'Main Course', calories: 340, description: 'Cottage cheese in spinach gravy', badge: 'new' },
  ],
  'spice-bazaar': [
    { id: 'sb-1', name: 'Basmati Rice (5 lb)', price: 8.99, image: images.rice, category: 'Rice & Grains', description: 'Premium aged basmati rice', badge: 'popular' },
    { id: 'sb-2', name: 'Garam Masala', price: 5.49, image: images.spices, category: 'Spices', description: 'Blend of aromatic spices', badge: 'featured' },
    { id: 'sb-3', name: 'Turmeric Powder', price: 3.99, image: images.spices, category: 'Spices', description: 'Pure turmeric powder' },
    { id: 'sb-4', name: 'Chickpea Flour', price: 4.49, image: images.rice, category: 'Flour', description: 'Fine besan flour for cooking' },
    { id: 'sb-5', name: 'Ghee (32 oz)', price: 12.99, image: images.ghee, category: 'Dairy', description: 'Pure clarified butter', badge: 'popular' },
    { id: 'sb-6', name: 'Mango Pickle', price: 6.99, image: images.spices, category: 'Condiments', description: 'Traditional mango pickle' },
    { id: 'sb-7', name: 'Festive Gift Box', price: 34.99, originalPrice: 44.99, discount: 22, image: images.spices, category: 'Festive', description: 'Curated spice collection for gifting', badge: 'festive' },
    { id: 'sb-8', name: 'Organic Jaggery', price: 6.99, image: images.ghee, category: 'Sweeteners', description: 'Pure unrefined cane sugar', badge: 'new' },
  ],
  'biryani-house': [
    { id: 'bh-1', name: 'Hyderabadi Biryani', price: 17.99, image: images.biryani, category: 'Biryani', calories: 620, description: 'Authentic dum-style biryani', badge: 'popular' },
    { id: 'bh-2', name: 'Chicken 65', price: 11.99, image: images.butterChicken, category: 'Starters', calories: 340, description: 'Spicy deep-fried chicken', badge: 'featured' },
    { id: 'bh-3', name: 'Veg Biryani', price: 14.99, image: images.biryani, category: 'Biryani', calories: 440, description: 'Mixed vegetable biryani' },
    { id: 'bh-4', name: 'Raita', price: 3.99, image: images.mangoLassi, category: 'Sides', calories: 90, description: 'Cool yogurt with cucumber' },
    { id: 'bh-5', name: 'Haleem', price: 13.99, image: images.dal, category: 'Main Course', calories: 470, description: 'Slow-cooked meat and lentil stew', badge: 'festive' },
    { id: 'bh-6', name: 'Gulab Jamun', price: 5.99, image: images.gulabJamun, category: 'Desserts', calories: 280, description: 'Sweet milk dumplings in syrup' },
    { id: 'bh-7', name: 'Mutton Biryani', price: 19.99, image: images.biryani, category: 'Biryani', calories: 680, description: 'Slow-cooked lamb biryani', badge: 'popular' },
    { id: 'bh-8', name: 'Mirchi Ka Salan', price: 8.99, image: images.dal, category: 'Sides', calories: 180, description: 'Spicy peanut curry', badge: 'new' },
  ],
};

const defaultProducts: Product[] = [
  { id: 'def-1', name: 'Special Combo', price: 19.99, image: images.butterChicken, category: 'Combos', calories: 650, description: 'Chef\'s special combination plate' },
  { id: 'def-2', name: 'Samosa (2 pcs)', price: 4.99, image: images.samosa, category: 'Snacks', calories: 260, description: 'Crispy pastry with spiced filling' },
  { id: 'def-3', name: 'Chai Tea', price: 3.49, image: images.mangoLassi, category: 'Drinks', calories: 120, description: 'Traditional spiced tea with milk' },
];

export function getProductsForStore(storeId: string): Product[] {
  return storeProducts[storeId] || defaultProducts;
}

export function getProductSections(products: Product[]): ProductSection[] {
  const festive = products.filter(p => p.badge === 'festive');
  const featured = products.filter(p => p.badge === 'featured');
  const popular = products.filter(p => p.badge === 'popular');
  const newArrivals = products.filter(p => p.badge === 'new');
  
  const sections: ProductSection[] = [];
  
  if (festive.length > 0) {
    sections.push({ id: 'festive', title: 'Festive Specials', icon: 'sparkles', products: festive });
  }
  if (featured.length > 0) {
    sections.push({ id: 'featured', title: 'Featured', icon: 'star', products: featured });
  }
  if (popular.length > 0) {
    sections.push({ id: 'popular', title: 'Popular', icon: 'flame', products: popular });
  }
  if (newArrivals.length > 0) {
    sections.push({ id: 'new', title: 'New Arrivals', icon: 'flash', products: newArrivals });
  }
  
  return sections;
}

export function getCategoriesFromProducts(products: Product[]): string[] {
  return Array.from(new Set(products.map(p => p.category)));
}

export const cuisineTypes = [
  { id: 'indian', name: 'Indian', flag: '🇮🇳' },
  { id: 'italian', name: 'Italian', flag: '🇮🇹' },
  { id: 'french', name: 'French', flag: '🇫🇷' },
  { id: 'american', name: 'American', flag: '🇺🇸' },
  { id: 'mexican', name: 'Mexican', flag: '🇲🇽' },
  { id: 'chinese', name: 'Chinese', flag: '🇨🇳' },
  { id: 'japanese', name: 'Japanese', flag: '🇯🇵' },
  { id: 'thai', name: 'Thai', flag: '🇹🇭' },
];

export const mealTypes = [
  { id: 'vegetarian', name: 'Vegetarian', icon: 'leaf' },
  { id: 'vegan', name: 'Vegan', icon: 'nutrition' },
  { id: 'balanced', name: 'Balanced', icon: 'fitness' },
  { id: 'meat', name: 'Meat', icon: 'restaurant' },
];

export const meatOptions = [
  { id: 'chicken', name: 'Chicken' },
  { id: 'beef', name: 'Beef' },
  { id: 'mutton', name: 'Mutton' },
  { id: 'fish', name: 'Fish' },
  { id: 'pork', name: 'Pork' },
];
