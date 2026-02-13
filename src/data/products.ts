import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Oversized Street Hoodie',
    slug: 'oversized-street-hoodie',
    price: 6499,
    originalPrice: 7999,
    description: 'Premium heavyweight cotton hoodie with dropped shoulders and an oversized fit. Features embroidered logo and kangaroo pocket. The ultimate streetwear essential.',
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#F5F5DC' },
      { name: 'Forest', hex: '#228B22' },
    ],
    stock: { 'S-Black': 10, 'M-Black': 15, 'L-Black': 8, 'XL-Black': 5, 'XXL-Black': 3 },
    rating: 4.8,
    reviewCount: 234,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Urban Cargo Pants',
    slug: 'urban-cargo-pants',
    price: 5499,
    description: 'Relaxed fit cargo pants with multiple utility pockets.',
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Black', hex: '#000000' },
      { name: 'Olive', hex: '#808000' },
    ],
    stock: { '28-Khaki': 8, '30-Khaki': 12 },
    rating: 4.6,
    reviewCount: 156,
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Retro Runner Sneakers',
    slug: 'retro-runner-sneakers',
    price: 9999,
    originalPrice: 11999,
    description: 'Vintage-inspired running shoes with modern comfort technology.',
    category: 'sneakers',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'White/Grey', hex: '#FFFFFF' },
      { name: 'Black/White', hex: '#000000' },
    ],
    stock: { '7-White/Grey': 6 },
    rating: 4.9,
    reviewCount: 312,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Cropped Bomber Jacket',
    slug: 'cropped-bomber-jacket',
    price: 8499,
    description: 'Modern take on the classic bomber.',
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Sage', hex: '#9DC183' },
    ],
    stock: { 'XS-Black': 5 },
    rating: 4.7,
    reviewCount: 89,
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Essential Logo Tee',
    slug: 'essential-logo-tee',
    price: 1999,
    description: 'Heavyweight cotton t-shirt with signature logo print.',
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
    ],
    stock: { 'S-White': 20 },
    rating: 4.5,
    reviewCount: 445,
  },
  {
    id: '6',
    name: 'Chunky Platform Sneakers',
    slug: 'chunky-platform-sneakers',
    price: 8999,
    description: 'Bold platform sneakers with exaggerated sole.',
    category: 'sneakers',
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
    ],
    sizes: ['5', '6', '7', '8', '9', '10'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
    ],
    stock: { '5-White': 8 },
    rating: 4.6,
    reviewCount: 178,
    isNew: true,
  },
  {
    id: '7',
    name: 'Utility Crossbody Bag',
    slug: 'utility-crossbody-bag',
    price: 2999,
    description: 'Compact crossbody bag with multiple compartments.',
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Tan', hex: '#D2B48C' },
    ],
    stock: { 'One Size-Black': 25 },
    rating: 4.4,
    reviewCount: 92,
  },
  {
    id: '8',
    name: 'Wide Leg Trousers',
    slug: 'wide-leg-trousers',
    price: 4999,
    description: 'High-waisted wide leg trousers.',
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Navy', hex: '#000080' },
    ],
    stock: { 'XS-Black': 10 },
    rating: 4.7,
    reviewCount: 134,
  },
  {
    id: '9',
    name: 'Beanie Hat',
    slug: 'beanie-hat',
    price: 999,
    description: 'Soft knit beanie with embroidered logo.',
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80',
      'https://images.unsplash.com/photo-1510598969022-c4c6c5d05769?w=800&q=80',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Navy', hex: '#000080' },
    ],
    stock: { 'One Size-Black': 50 },
    rating: 4.3,
    reviewCount: 67,
  },
  {
    id: '10',
    name: 'Mesh Basketball Jersey',
    slug: 'mesh-basketball-jersey',
    price: 3499,
    description: 'Breathable mesh jersey with athletic fit.',
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1515186813673-94f4e3e6f0d0?w=800&q=80',
      'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Red', hex: '#FF0000' },
    ],
    stock: { 'S-White': 15 },
    rating: 4.5,
    reviewCount: 98,
    isNew: true,
  },
  {
    id: '11',
    name: 'Cropped Tank Top',
    slug: 'cropped-tank-top',
    price: 1499,
    description: 'Ribbed cotton tank with cropped length.',
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
      'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=800&q=80',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Taupe', hex: '#483C32' },
    ],
    stock: { 'XS-White': 20 },
    rating: 4.6,
    reviewCount: 156,
  },
  {
    id: '12',
    name: 'Leather Belt',
    slug: 'leather-belt',
    price: 2499,
    description: 'Full grain leather belt.',
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#8B4513' },
    ],
    stock: { 'S-Black': 15 },
    rating: 4.8,
    reviewCount: 45,
  },
];
export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isFeatured);
};

export const getNewProducts = (): Product[] => {
  return products.filter(p => p.isNew);
};
