export interface Store {
  id: string
  name: string
  type: "restaurant" | "grocery"
  cuisine: string
  rating: number
  deliveryTime: string
  deliveryFee: number
  image: string
  banner?: string
  description?: string
  address?: string
  featured?: boolean
}

export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  calories?: number
  description?: string
  badge?: "new" | "popular" | "festive" | "featured"
  originalPrice?: number
  discount?: number
}

export interface ProductSection {
  id: string
  title: string
  icon: string
  products: Product[]
}

export const categories = [
  { name: "Indian", icon: "🍛", slug: "indian" },
  { name: "Grocery", icon: "🛒", slug: "grocery" },
  { name: "Biryani", icon: "🍚", slug: "biryani" },
  { name: "Snacks", icon: "🥟", slug: "snacks" },
  { name: "Sweets", icon: "🍮", slug: "sweets" },
  { name: "Drinks", icon: "🥤", slug: "drinks" },
  { name: "Fresh", icon: "🥬", slug: "fresh" },
  { name: "Spices", icon: "🌶️", slug: "spices" },
]

export const stores: Store[] = [
  {
    id: "punjabi-dhaba",
    name: "Punjabi Dhaba",
    type: "restaurant",
    cuisine: "North Indian",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    image: "/images/store-banner.jpg",
    banner: "/images/store-banner.jpg",
    description: "Authentic North Indian cuisine made with traditional recipes and the freshest ingredients. Known for our signature Butter Chicken and hand-made Naan.",
    address: "245 Curry Lane, New York, NY 10001",
    featured: true,
  },
  {
    id: "spice-bazaar",
    name: "Spice Bazaar",
    type: "grocery",
    cuisine: "Indian Grocery",
    rating: 4.6,
    deliveryTime: "30-45 min",
    deliveryFee: 3.99,
    image: "/images/grocery-banner.jpg",
    banner: "/images/grocery-banner.jpg",
    description: "Your one-stop shop for authentic Indian spices, lentils, rice, and specialty ingredients. Freshly sourced from trusted suppliers.",
    address: "180 Spice Street, New York, NY 10002",
    featured: true,
  },
  {
    id: "biryani-house",
    name: "Biryani House",
    type: "restaurant",
    cuisine: "Hyderabadi",
    rating: 4.9,
    deliveryTime: "30-40 min",
    deliveryFee: 1.99,
    image: "/images/biryani.jpg",
    banner: "/images/biryani.jpg",
    description: "Hyderabad's finest biryani, slow-cooked to perfection using century-old recipes. Every grain tells a story of tradition.",
    address: "92 Biryani Boulevard, New York, NY 10003",
    featured: true,
  },
  {
    id: "fresh-farms",
    name: "Fresh Farms Market",
    type: "grocery",
    cuisine: "Organic Grocery",
    rating: 4.5,
    deliveryTime: "35-50 min",
    deliveryFee: 4.99,
    image: "/images/grocery-banner.jpg",
    banner: "/images/grocery-banner.jpg",
    description: "Organic and farm-fresh produce, dairy, and pantry essentials delivered to your door.",
    address: "310 Green Valley Road, New York, NY 10004",
  },
  {
    id: "tandoori-nights",
    name: "Tandoori Nights",
    type: "restaurant",
    cuisine: "Tandoori",
    rating: 4.7,
    deliveryTime: "20-30 min",
    deliveryFee: 2.49,
    image: "/images/paneer-tikka.jpg",
    banner: "/images/store-banner.jpg",
    description: "Expert tandoori cooking with the perfect char and smoky flavor. From kebabs to naan, every dish is a masterpiece.",
    address: "88 Flame Street, New York, NY 10005",
  },
  {
    id: "desi-mart",
    name: "Desi Mart",
    type: "grocery",
    cuisine: "South Asian Grocery",
    rating: 4.4,
    deliveryTime: "25-40 min",
    deliveryFee: 2.99,
    image: "/images/spices.jpg",
    banner: "/images/grocery-banner.jpg",
    description: "Everything South Asian under one roof. Spices, snacks, frozen foods, and household essentials.",
    address: "155 Market Square, New York, NY 10006",
  },
]

export const storeProducts: Record<string, Product[]> = {
  "punjabi-dhaba": [
    { id: "pd-1", name: "Butter Chicken", price: 15.99, image: "/images/butter-chicken.jpg", category: "Main Course", calories: 490, description: "Creamy tomato-based curry with tender chicken", badge: "popular" },
    { id: "pd-2", name: "Garlic Naan", price: 3.49, image: "/images/naan.jpg", category: "Breads", calories: 260, description: "Freshly baked naan with garlic butter" },
    { id: "pd-3", name: "Dal Makhani", price: 12.99, image: "/images/dal.jpg", category: "Main Course", calories: 380, description: "Slow-cooked black lentils in creamy sauce", badge: "featured" },
    { id: "pd-4", name: "Paneer Tikka", price: 13.99, image: "/images/paneer-tikka.jpg", category: "Starters", calories: 320, description: "Grilled cottage cheese with spices", badge: "popular" },
    { id: "pd-5", name: "Chicken Biryani", price: 16.99, image: "/images/biryani.jpg", category: "Rice", calories: 550, description: "Aromatic basmati rice with spiced chicken", badge: "featured" },
    { id: "pd-6", name: "Mango Lassi", price: 4.99, image: "/images/mango-lassi.jpg", category: "Drinks", calories: 180, description: "Sweet yogurt drink with fresh mango" },
    { id: "pd-7", name: "Diwali Special Thali", price: 24.99, originalPrice: 29.99, discount: 17, image: "/images/hero-food.jpg", category: "Festive", calories: 890, description: "Complete festive meal with sweets", badge: "festive" },
    { id: "pd-8", name: "Lamb Rogan Josh", price: 18.99, image: "/images/butter-chicken.jpg", category: "Main Course", calories: 520, description: "Aromatic lamb curry from Kashmir", badge: "new" },
    { id: "pd-9", name: "Tandoori Roti", price: 2.49, image: "/images/naan.jpg", category: "Breads", calories: 120, description: "Whole wheat clay oven bread" },
    { id: "pd-10", name: "Samosa (2 pcs)", price: 5.99, image: "/images/samosa.jpg", category: "Starters", calories: 280, description: "Crispy pastry with spiced potato filling", badge: "popular" },
    { id: "pd-11", name: "Gulab Jamun", price: 5.99, image: "/images/gulab-jamun.jpg", category: "Desserts", calories: 280, description: "Sweet milk dumplings in rose syrup", badge: "festive" },
    { id: "pd-12", name: "Palak Paneer", price: 13.99, image: "/images/paneer-tikka.jpg", category: "Main Course", calories: 340, description: "Cottage cheese in spinach gravy", badge: "new" },
  ],
  "spice-bazaar": [
    { id: "sb-1", name: "Basmati Rice (5 lb)", price: 8.99, image: "/images/basmati-rice.jpg", category: "Rice & Grains", description: "Premium aged basmati rice", badge: "popular" },
    { id: "sb-2", name: "Garam Masala", price: 5.49, image: "/images/spices.jpg", category: "Spices", description: "Blend of aromatic spices", badge: "featured" },
    { id: "sb-3", name: "Turmeric Powder", price: 3.99, image: "/images/spices.jpg", category: "Spices", description: "Pure turmeric powder" },
    { id: "sb-4", name: "Chickpea Flour", price: 4.49, image: "/images/basmati-rice.jpg", category: "Flour", description: "Fine besan flour for cooking" },
    { id: "sb-5", name: "Ghee (32 oz)", price: 12.99, image: "/images/ghee.jpg", category: "Dairy", description: "Pure clarified butter", badge: "popular" },
    { id: "sb-6", name: "Mango Pickle", price: 6.99, image: "/images/spices.jpg", category: "Condiments", description: "Traditional mango pickle" },
    { id: "sb-7", name: "Festive Gift Box", price: 34.99, originalPrice: 44.99, discount: 22, image: "/images/spices.jpg", category: "Festive", description: "Curated spice collection for gifting", badge: "festive" },
    { id: "sb-8", name: "Organic Jaggery", price: 6.99, image: "/images/ghee.jpg", category: "Sweeteners", description: "Pure unrefined cane sugar", badge: "new" },
    { id: "sb-9", name: "Red Chili Powder", price: 4.99, image: "/images/spices.jpg", category: "Spices", description: "Extra hot Kashmiri chili" },
    { id: "sb-10", name: "Toor Dal (2 lb)", price: 5.99, image: "/images/dal.jpg", category: "Lentils", description: "Premium split pigeon peas", badge: "featured" },
  ],
  "biryani-house": [
    { id: "bh-1", name: "Hyderabadi Biryani", price: 17.99, image: "/images/biryani.jpg", category: "Biryani", calories: 620, description: "Authentic dum-style biryani", badge: "popular" },
    { id: "bh-2", name: "Chicken 65", price: 11.99, image: "/images/butter-chicken.jpg", category: "Starters", calories: 340, description: "Spicy deep-fried chicken", badge: "featured" },
    { id: "bh-3", name: "Veg Biryani", price: 14.99, image: "/images/biryani.jpg", category: "Biryani", calories: 440, description: "Mixed vegetable biryani" },
    { id: "bh-4", name: "Raita", price: 3.99, image: "/images/mango-lassi.jpg", category: "Sides", calories: 90, description: "Cool yogurt with cucumber" },
    { id: "bh-5", name: "Haleem", price: 13.99, image: "/images/dal.jpg", category: "Main Course", calories: 470, description: "Slow-cooked meat and lentil stew", badge: "festive" },
    { id: "bh-6", name: "Gulab Jamun", price: 5.99, image: "/images/gulab-jamun.jpg", category: "Desserts", calories: 280, description: "Sweet milk dumplings in syrup" },
    { id: "bh-7", name: "Mutton Biryani", price: 19.99, image: "/images/biryani.jpg", category: "Biryani", calories: 680, description: "Slow-cooked lamb biryani", badge: "popular" },
    { id: "bh-8", name: "Mirchi Ka Salan", price: 8.99, image: "/images/dal.jpg", category: "Sides", calories: 180, description: "Spicy peanut curry", badge: "new" },
  ],
}

// Default products for stores without specific data
const defaultProducts: Product[] = [
  { id: "def-1", name: "Special Combo", price: 19.99, image: "/images/butter-chicken.jpg", category: "Combos", calories: 650, description: "Chef's special combination plate" },
  { id: "def-2", name: "Samosa (2 pcs)", price: 4.99, image: "/images/samosa.jpg", category: "Snacks", calories: 260, description: "Crispy pastry with spiced filling" },
  { id: "def-3", name: "Chai Tea", price: 3.49, image: "/images/mango-lassi.jpg", category: "Drinks", calories: 120, description: "Traditional spiced tea with milk" },
]

export function getProductsForStore(storeId: string): Product[] {
  return storeProducts[storeId] || defaultProducts
}

export function getProductSections(products: Product[]): ProductSection[] {
  const festive = products.filter(p => p.badge === "festive")
  const featured = products.filter(p => p.badge === "featured")
  const popular = products.filter(p => p.badge === "popular")
  const newArrivals = products.filter(p => p.badge === "new")
  
  const sections: ProductSection[] = []
  
  if (festive.length > 0) {
    sections.push({ id: "festive", title: "Festive Specials", icon: "sparkles", products: festive })
  }
  if (featured.length > 0) {
    sections.push({ id: "featured", title: "Featured", icon: "star", products: featured })
  }
  if (popular.length > 0) {
    sections.push({ id: "popular", title: "Popular", icon: "flame", products: popular })
  }
  if (newArrivals.length > 0) {
    sections.push({ id: "new", title: "New Arrivals", icon: "zap", products: newArrivals })
  }
  
  return sections
}

export function getCategoriesFromProducts(products: Product[]): string[] {
  return Array.from(new Set(products.map(p => p.category)))
}

export const weeklyMealPlan = [
  {
    day: "Monday",
    meals: [
      { name: "Oatmeal with Fruits", calories: 320, type: "Breakfast" },
      { name: "Chicken Curry with Rice", calories: 550, type: "Lunch" },
      { name: "Grilled Paneer Wrap", calories: 420, type: "Dinner" },
    ],
  },
  {
    day: "Tuesday",
    meals: [
      { name: "Masala Dosa", calories: 380, type: "Breakfast" },
      { name: "Dal Tadka with Roti", calories: 480, type: "Lunch" },
      { name: "Vegetable Biryani", calories: 520, type: "Dinner" },
    ],
  },
  {
    day: "Wednesday",
    meals: [
      { name: "Poha with Peanuts", calories: 290, type: "Breakfast" },
      { name: "Butter Chicken with Naan", calories: 620, type: "Lunch" },
      { name: "Mixed Veg Soup & Salad", calories: 310, type: "Dinner" },
    ],
  },
  {
    day: "Thursday",
    meals: [
      { name: "Idli Sambar", calories: 340, type: "Breakfast" },
      { name: "Chole Bhature", calories: 580, type: "Lunch" },
      { name: "Grilled Fish with Veggies", calories: 390, type: "Dinner" },
    ],
  },
  {
    day: "Friday",
    meals: [
      { name: "Paratha with Yogurt", calories: 410, type: "Breakfast" },
      { name: "Hyderabadi Biryani", calories: 620, type: "Lunch" },
      { name: "Palak Paneer with Rice", calories: 480, type: "Dinner" },
    ],
  },
  {
    day: "Saturday",
    meals: [
      { name: "Upma with Chutney", calories: 300, type: "Breakfast" },
      { name: "Tandoori Chicken Plate", calories: 510, type: "Lunch" },
      { name: "Mushroom Curry & Roti", calories: 430, type: "Dinner" },
    ],
  },
  {
    day: "Sunday",
    meals: [
      { name: "Aloo Paratha Brunch", calories: 450, type: "Breakfast" },
      { name: "Lamb Rogan Josh", calories: 580, type: "Lunch" },
      { name: "Light Khichdi & Raita", calories: 350, type: "Dinner" },
    ],
  },
]
