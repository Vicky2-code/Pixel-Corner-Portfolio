export type MenuItem = {
  id: number
  name: string
  category: string
  price: number
  desc: string
  image?: string
  spicy?: boolean
  veg: boolean
}

export type MenuCategory = {
  id: string
  label: string
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'mains', label: 'Mains' },
  { id: 'biryani', label: 'Biryani & Rice' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
]

export const MENU: MenuItem[] = [
  {
    id: 1, name: 'Paneer Tikka', category: 'starters', price: 249,
    desc: 'Char-grilled cottage cheese with mint chutney.', spicy: true, veg: true,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 2, name: 'Crispy Corn', category: 'starters', price: 199,
    desc: 'Golden-fried corn tossed in pepper salt.', veg: true,
  },
  {
    id: 3, name: 'Chicken 65', category: 'starters', price: 289,
    desc: 'Fiery South Indian style fried chicken.', spicy: true, veg: false,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 4, name: 'Butter Chicken', category: 'mains', price: 329,
    desc: 'Creamy tomato gravy with tandoori chicken.', veg: false,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 5, name: 'Paneer Butter Masala', category: 'mains', price: 289,
    desc: 'Rich, velvety gravy with soft paneer cubes.', veg: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 6, name: 'Dal Makhani', category: 'mains', price: 229,
    desc: 'Slow-cooked black lentils with butter.', veg: true,
  },
  {
    id: 7, name: 'Hyderabadi Biryani', category: 'biryani', price: 349,
    desc: 'Fragrant basmati rice, saffron and tender meat.', spicy: true, veg: false,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 8, name: 'Veg Dum Biryani', category: 'biryani', price: 269,
    desc: 'Layered rice and garden vegetables, sealed and slow-cooked.', veg: true,
  },
  {
    id: 9, name: 'Gulab Jamun', category: 'desserts', price: 129,
    desc: 'Warm milk-solid dumplings in rose syrup.', veg: true,
    image: 'https://images.unsplash.com/photo-1589567134391-58c0d6f0483e?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 10, name: 'Gajar Ka Halwa', category: 'desserts', price: 149,
    desc: 'Slow-cooked carrot halwa with ghee and nuts.', veg: true,
  },
  {
    id: 11, name: 'Masala Chai', category: 'beverages', price: 59,
    desc: 'Spiced Indian tea brewed to order.', veg: true,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 12, name: 'Fresh Lime Soda', category: 'beverages', price: 89,
    desc: 'Sweet, salted, or classic — your call.', veg: true,
  },
]

export const GALLERY = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=700&q=80&auto=format&fit=crop',
]
