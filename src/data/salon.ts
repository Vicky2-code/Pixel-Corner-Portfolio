export type SalonService = {
  id: number
  name: string
  category: string
  price: string
  duration: string
  desc: string
}

export const SALON_SERVICES: SalonService[] = [
  {
    id: 1, name: 'Signature Hair Cut & Style', category: 'Hair', price: '₹800',
    duration: '60 min',
    desc: 'Consultation, wash, precision cut and a blow-dry finish.',
  },
  {
    id: 2, name: 'Keratin Smoothing', category: 'Hair', price: '₹4,500',
    duration: '150 min',
    desc: 'Frizz-free, glossy hair with up to 4 months of smoothness.',
  },
  {
    id: 3, name: 'Bridal Makeup', category: 'Bridal', price: '₹15,000',
    duration: '180 min',
    desc: 'HD makeup with premium products, lashes and touch-up kit.',
  },
  {
    id: 4, name: 'Reception / Engagement Look', category: 'Bridal', price: '₹8,000',
    duration: '120 min',
    desc: 'A radiant, photo-ready glam look for your big celebration.',
  },
  {
    id: 5, name: 'Bridal Mehendi (Full)', category: 'Bridal', price: '₹5,000',
    duration: '240 min',
    desc: 'Intricate full-hand & feet henna by our senior artists.',
  },
  {
    id: 6, name: 'Classic Facial', category: 'Skincare', price: '₹1,200',
    duration: '45 min',
    desc: 'Deep cleanse, exfoliation, massage and hydration mask.',
  },
  {
    id: 7, name: 'Diamond Glow Facial', category: 'Skincare', price: '₹2,200',
    duration: '60 min',
    desc: 'Radiance-boosting treatment for an instant glow.',
  },
  {
    id: 8, name: 'Groom Package', category: 'Bridal', price: '₹6,000',
    duration: '90 min',
    desc: 'Grooming, styling and skin prep for the groom.',
  },
]

export const BRIDAL_GALLERY = [
  'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1610173673420-3df7548d48e5?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=700&q=80&auto=format&fit=crop',
]

export const SALON_AMBIENCE = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=700&q=80&auto=format&fit=crop',
]
