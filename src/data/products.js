export const sizes = [36, 37, 38, 39, 40, 41, 42]

export const products = [
  {
    id: 'heel-strappy', name: 'Strappy Metallic Heel', category: 'heels', price: 22000, sizes,
    colours: [
      { name: 'Gold', hex: '#C9A227', image: '/images/heel-strappy-gold.jpg' },
      { name: 'Silver', hex: '#BFC3C7', image: '/images/heel-strappy-silver.jpg' },
      { name: 'Black', hex: '#202124', image: '/images/heel-strappy-black.jpg' },
      { name: 'Wine', hex: '#6D1F36', image: '/images/heel-strappy-wine.jpg' },
    ],
    image: '/images/heel-strappy-gold.jpg', featured: true,
  },
  {
    id: 'heel-beaded', name: 'Beaded Scallop Mule Heel', category: 'heels', price: 24000, sizes,
    colours: [
      { name: 'Black', hex: '#202124' }, { name: 'White', hex: '#F7F7F3' },
      { name: 'Tan', hex: '#B88967' }, { name: 'Wine', hex: '#6D1F36' },
    ],
    image: '/images/heel-beaded.jpg', featured: true,
  },
  {
    id: 'heel-bow', name: 'Bow Strap Mule Heel', category: 'heels', price: 22000, sizes,
    colours: [
      { name: 'White', hex: '#F7F7F3', image: '/images/heel-bow.jpg' },
      { name: 'Black', hex: '#202124', image: '/images/heel-bow.jpg' },
    ],
    image: '/images/heel-bow.jpg', featured: false,
  },
  {
    id: 'heel-zebra', name: 'Zebra Print Mule Heel', category: 'heels', price: 24000, sizes,
    colours: [{ name: 'Zebra', hex: '#D8D1C4', image: '/images/heel-zebra.jpg' }],
    image: '/images/heel-zebra.jpg', featured: false,
  },
  {
    id: 'heel-mesh', name: 'Mesh Crossover Heel', category: 'heels', price: 22000, sizes,
    colours: [
      { name: 'Black', hex: '#202124', image: '/images/heel-mesh-black.jpg' },
      { name: 'Gold', hex: '#C9A227', image: '/images/heel-mesh-gold.jpg' },
    ],
    image: '/images/heel-mesh-black.jpg', featured: false,
  },
  {
    id: 'slipper-butterfly', name: 'Crystal Butterfly Slipper', category: 'slippers', price: 15000, sizes,
    colours: [
      { name: 'Red', hex: '#B52A38' }, { name: 'White', hex: '#F7F7F3' },
      { name: 'Black', hex: '#202124' }, { name: 'Brown', hex: '#7A4D34' }, { name: 'Gold', hex: '#C9A227' },
    ],
    image: '/images/slipper-butterfly.jpg', featured: true,
  },
  {
    id: 'slide-toering', name: 'Gold Bar Toe-Ring Slide', category: 'slippers', price: 17500, sizes,
    colours: [
      { name: 'Black', hex: '#202124', image: '/images/slide-toering-black.jpg' },
      { name: 'Yellow', hex: '#E5C84A', image: '/images/slide-toering-yellow.jpg' },
      { name: 'Pink', hex: '#E9A1B5', image: '/images/slide-toering-pink.jpg' },
    ],
    image: '/images/slide-toering-black.jpg', featured: true,
  },
  {
    id: 'slide-cutout', name: 'Cut-Out Strap Slide', category: 'slippers', price: 18000, sizes,
    colours: [
      { name: 'Wine', hex: '#6D1F36', image: '/images/slide-cutout-wine.jpg' },
      { name: 'Pink', hex: '#E9A1B5', image: '/images/slide-cutout-pink.jpg' },
    ],
    image: '/images/slide-cutout-wine.jpg', featured: false,
  },
  {
    id: 'bag-basket', name: 'Woven Basket Bag', category: 'bags', price: 24000,
    colours: [
      { name: 'Black', hex: '#202124', image: '/images/bag-basket-black.jpg' },
      { name: 'Brown', hex: '#7A4D34', image: '/images/bag-basket-brown.jpg' },
      { name: 'Tan', hex: '#B88967', image: '/images/bag-basket-tan.jpg' },
      { name: 'Wine', hex: '#6D1F36', image: '/images/bag-basket-wine.jpg' },
    ],
    image: '/images/bag-basket-black.jpg', featured: true, note: 'Size 29 × 6 × 24 cm',
  },
  {
    id: 'bag-tophandle', name: 'Structured Top-Handle Bag', category: 'bags', price: 24000,
    colours: [
      { name: 'Brown', hex: '#7A4D34' }, { name: 'Wine', hex: '#6D1F36' }, { name: 'White', hex: '#F7F7F3' },
      { name: 'Black', hex: '#202124' }, { name: 'Navy', hex: '#24324A' }, { name: 'Grey', hex: '#8D9297' },
      { name: 'Green', hex: '#4C7355' }, { name: 'Tan', hex: '#B88967' },
    ],
    image: '/images/bag-tophandle.jpg', featured: false,
  },
  {
    id: 'bag-cherry', name: 'Cherry Charm Mini Bag', category: 'bags', price: 18000,
    colours: [
      { name: 'Mustard', hex: '#C89A36' }, { name: 'Pink', hex: '#E9A1B5' }, { name: 'Black', hex: '#202124' },
      { name: 'Green', hex: '#4C7355' }, { name: 'Wine', hex: '#6D1F36' }, { name: 'White', hex: '#F7F7F3' },
      { name: 'Tan', hex: '#B88967' },
    ],
    image: '/images/bag-cherry.jpg', featured: true,
  },
  {
    id: 'perfume-habik-women', name: 'Habik for Women (Lattafa), 100ml', category: 'perfumes', price: 39000,
    image: '/images/perfume-habik-women.jpg', featured: true,
  },
  {
    id: 'perfume-habik-men', name: 'Habik for Men (Lattafa), 100ml', category: 'perfumes', price: 33000,
    image: '/images/perfume-habik-men.jpg', featured: false,
  },
  {
    id: 'perfume-hawas', name: 'Hawas Reina (Rasasi), 100ml', category: 'perfumes', price: 53000,
    image: '/images/perfume-hawas-reina.jpg', featured: false,
  },
  {
    id: 'perfume-avenrox', name: 'Avenrox Whisper of Luxury, 60ml', category: 'perfumes', price: 10000,
    image: '/images/perfume-avenrox.jpg', featured: true,
    options: { label: 'Scent', hint: 'Need another scent? Add this item again with a different choice.', values: [
      { name: 'Eclipse' }, { name: 'Titan Rush' }, { name: 'Ocean Breeze' }, { name: 'Nature Depth' },
    ] },
  },
  {
    id: 'mist-lattafa', name: 'Lattafa Body Mist', category: 'perfumes', price: 9500,
    unit: 'each', image: '/images/mist-pink.jpg', featured: false,
    options: { label: 'Choose your mist', hint: 'Need another mist? Add this item again with a different choice.', values: [
      { name: 'Pink', image: '/images/mist-pink.jpg' },
      { name: 'White', image: '/images/mist-white.jpg' },
      { name: 'Yellow', image: '/images/mist-yellow.jpg' },
    ] },
  },
  {
    id: 'spray-prestige', name: 'Prestige Body Spray, 200ml', category: 'perfumes', price: 3500,
    unit: 'each', image: '/images/spray-heaven-scent.jpg', featured: false,
    options: { label: 'Scent', hint: 'Need another scent? Add this item again with a different choice.', values: [
      { name: 'Heaven Scent', image: '/images/spray-heaven-scent.jpg' },
      { name: 'Imagination', image: '/images/spray-imagination.jpg' },
    ] },
  },
]
