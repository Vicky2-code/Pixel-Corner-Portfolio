export type Product = {
  id: number
  name: string
  category: string
  price: number
  oldPrice?: number
  image: string
  description: string
  sizes: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Essential Cotton Tee',
    category: 'Men',
    price: 799,
    oldPrice: 999,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop',
    description:
      'Classic crew-neck tee in premium combed cotton. Breathable, durable, and built for daily wear.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 2,
    name: 'Urban Runner Sneakers',
    category: 'Footwear',
    price: 2499,
    oldPrice: 2999,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop',
    description:
      'Lightweight sneakers with cushioned soles and breathable mesh. Made for streets and weekends.',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 3,
    name: 'Vintage Denim Jacket',
    category: 'Men',
    price: 1899,
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80&auto=format&fit=crop',
    description:
      'Timeless denim jacket with a washed finish. A wardrobe staple that never goes out of style.',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 4,
    name: 'Linen Summer Dress',
    category: 'Women',
    price: 1499,
    oldPrice: 1899,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80&auto=format&fit=crop',
    description:
      'Effortless linen dress with a relaxed fit. Cool, breathable, and perfect for warm days.',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 5,
    name: 'Canvas Backpack',
    category: 'Accessories',
    price: 1099,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop',
    description:
      'Durable canvas backpack with a laptop sleeve and leather trim. Minimal design, maximum carry.',
    sizes: ['One Size'],
  },
  {
    id: 6,
    name: 'Minimal Chronograph Watch',
    category: 'Accessories',
    price: 3299,
    oldPrice: 3999,
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80&auto=format&fit=crop',
    description:
      'Stainless steel chronograph with a clean dial. A sharp finishing touch for any outfit.',
    sizes: ['One Size'],
  },
]

export const CATEGORIES = ['All', 'Men', 'Women', 'Footwear', 'Accessories']

export function formatINR(n: number) {
  return '₹' + n.toLocaleString('en-IN')
}
