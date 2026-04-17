// prisma/seed.ts — Nested Categories Mock Data
import { prisma } from '../lib/prisma';

function randomBetween(min: number, max: number) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function platformPrices(basePrice: number) {
  return [
    { platform: 'Amazon', price: Math.round(basePrice * randomBetween(0.95, 1.10)), url: 'https://amazon.in' },
    { platform: 'Flipkart', price: Math.round(basePrice * randomBetween(0.85, 1.05)), url: 'https://flipkart.com' },
    { platform: 'Myntra', price: Math.round(basePrice * randomBetween(0.80, 1.0)), url: 'https://myntra.com' },
  ];
}

function mockReviews(count: number) {
  const names = ['Priya S.', 'Rahul M.', 'Ankit K.', 'Sneha R.', 'Vikram P.', 'Neha D.', 'Arjun T.', 'Kavita L.'];
  const comments = [
    'Amazing quality! Worth every rupee.',
    'Good product, delivered on time.',
    'Decent value for money. Could be better packaging.',
    'Exceeded my expectations. Highly recommend!',
    'Not bad, but I expected more for this price.',
    'Fantastic! Will buy again.',
    'Great build quality, very satisfied.',
    'Perfect for daily use. Really happy with purchase.',
  ];
  const reviews = [];
  for (let i = 0; i < count; i++) {
    reviews.push({
      name: names[i % names.length],
      rating: randomBetween(3.5, 5.0),
      comment: comments[i % comments.length],
      date: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
    });
  }
  return reviews;
}

const products = [
  // ──── CLOTHING / DRESSES ────
  // Women
  {
    name: 'Zara Floral Summer Skirt',
    description: 'Lightweight A-line summer skirt with vibrant floral prints. Perfect for casual outings and beach wear.',
    price: 1999,
    category: 'Clothing',
    brand: 'Zara',
    rating: 4.5,
    reviewCount: 342,
    images: ['https://loremflickr.com/600/600/skirt?lock=1', 'https://loremflickr.com/600/600/skirt?lock=2'],
    stock: 120,
    tags: ['Women', 'Dresses', 'Skirts', 'Summer', 'Floral'],
  },
  {
    name: 'H&M Pleated Midi Dress',
    description: 'Elegant midi dress with pleat detailing. Features a V-neckline and concealed back zipper.',
    price: 2499,
    category: 'Clothing',
    brand: 'H&M',
    rating: 4.7,
    reviewCount: 521,
    images: ['https://loremflickr.com/600/600/dress?lock=1', 'https://loremflickr.com/600/600/dress?lock=2'],
    stock: 85,
    tags: ['Women', 'Dresses', 'Midi', 'Elegant'],
  },
  {
    name: 'Levis High Rise Denim Pants',
    description: 'Classic high-rise skinny jeans. Stretchable denim for maximum comfort.',
    price: 3500,
    category: 'Clothing',
    brand: 'Levis',
    rating: 4.3,
    reviewCount: 1200,
    images: ['https://loremflickr.com/600/600/jeans?lock=1', 'https://loremflickr.com/600/600/pants?lock=1'],
    stock: 300,
    tags: ['Women', 'Dresses', 'Pants', 'Denim', 'Casual'],
  },
  {
    name: 'Vero Moda Chiffon Top',
    description: 'Breezy chiffon top with ruffled sleeves. Ideal for office wear and formal brunches.',
    price: 1499,
    category: 'Clothing',
    brand: 'Vero Moda',
    rating: 4.2,
    reviewCount: 231,
    images: ['https://loremflickr.com/600/600/blouse?lock=1', 'https://loremflickr.com/600/600/top?lock=1'],
    stock: 150,
    tags: ['Women', 'Dresses', 'Top', 'Formal', 'Office'],
  },
  // Men
  {
    name: 'U.S. Polo Assn. Checked Shirt',
    description: 'Pure cotton casual checked shirt with standard collar and regular fit.',
    price: 1899,
    category: 'Clothing',
    brand: 'U.S. Polo Assn.',
    rating: 4.4,
    reviewCount: 412,
    images: ['https://loremflickr.com/600/600/shirt?lock=1', 'https://loremflickr.com/600/600/shirt?lock=2'],
    stock: 200,
    tags: ['Men', 'Dresses', 'Top', 'Shirt', 'Casual'],
  },
  {
    name: 'Puma Men Running Pants',
    description: 'Track pants designed for extreme athletic performance and breathability.',
    price: 2200,
    category: 'Clothing',
    brand: 'Puma',
    rating: 4.6,
    reviewCount: 890,
    images: ['https://loremflickr.com/600/600/trackpants?lock=1', 'https://loremflickr.com/600/600/pants?lock=2'],
    stock: 250,
    tags: ['Men', 'Dresses', 'Pants', 'Sports', 'Athletic'],
  },
  // Kids
  {
    name: 'Mothercare Boys Graphic T-Shirt',
    description: '100% organic cotton t-shirt with active dinosaur graphic.',
    price: 799,
    category: 'Clothing',
    brand: 'Mothercare',
    rating: 4.8,
    reviewCount: 156,
    images: ['https://loremflickr.com/600/600/kids-shirt?lock=1'],
    stock: 400,
    tags: ['Kids', 'Boys', 'Dresses', 'Top', 'T-Shirt'],
  },
  {
    name: 'GAP Girls Tulle Skirt',
    description: 'Sparkly tulle tutu skirt for parties and dress-up fun.',
    price: 1299,
    category: 'Clothing',
    brand: 'GAP',
    rating: 4.9,
    reviewCount: 302,
    images: ['https://loremflickr.com/600/600/tutu?lock=1'],
    stock: 90,
    tags: ['Kids', 'Girls', 'Dresses', 'Skirts', 'Party'],
  },
  {
    name: 'Tommy Hilfiger Kids Denim Pants',
    description: 'Rugged dark blue denim pants suitable for active outdoor boys and girls.',
    price: 2499,
    category: 'Clothing',
    brand: 'Tommy Hilfiger',
    rating: 4.2,
    reviewCount: 110,
    images: ['https://loremflickr.com/600/600/kids-jeans?lock=1'],
    stock: 120,
    tags: ['Kids', 'Dresses', 'Pants', 'Denim'],
  },

  // ──── FURNITURE ────
  {
    name: 'IKEA EKTORP 3-Seat Sofa',
    description: 'Timeless design with wonderfully thick, comfy cushions. Covers are easy to change.',
    price: 26990,
    category: 'Furniture',
    brand: 'IKEA',
    rating: 4.6,
    reviewCount: 5312,
    images: ['https://loremflickr.com/600/600/sofa?lock=1', 'https://loremflickr.com/600/600/couch?lock=1'],
    stock: 25,
    tags: ['Living Room', 'Seating', 'Sofa', 'Home'],
  },
  {
    name: 'Urban Ladder Solid Wood Dining Table',
    description: '6-seater teak wood dining table with walnut finish.',
    price: 34999,
    category: 'Furniture',
    brand: 'Urban Ladder',
    rating: 4.5,
    reviewCount: 420,
    images: ['https://loremflickr.com/600/600/dining-table?lock=1'],
    stock: 12,
    tags: ['Dining Room', 'Table', 'Wood', 'Home'],
  },
  {
    name: 'Godrej Interio Ergonomic Office Chair',
    description: 'Adjustable lumbar support and 3D armrests. Perfect for long hours of WFH.',
    price: 12500,
    category: 'Furniture',
    brand: 'Godrej',
    rating: 4.7,
    reviewCount: 1823,
    images: ['https://loremflickr.com/600/600/chair?lock=1', 'https://loremflickr.com/600/600/office-chair?lock=1'],
    stock: 80,
    tags: ['Office', 'Chair', 'Ergonomic', 'Study'],
  },

  // ──── ACCESSORIES ────
  {
    name: 'Ray-Ban Classic Aviator Sunglasses',
    description: 'Gold metal frame with classic G-15 green lenses. 100% UV protection.',
    price: 8590,
    category: 'Accessories',
    brand: 'Ray-Ban',
    rating: 4.8,
    reviewCount: 9431,
    images: ['https://loremflickr.com/600/600/sunglasses?lock=1'],
    stock: 150,
    tags: ['Eyewear', 'Sunglasses', 'Men', 'Women', 'Fashion'],
  },
  {
    name: 'Fossil Leather Chronograph Watch',
    description: 'Brown leather strap with a navy blue dial. Water-resistant up to 50m.',
    price: 11995,
    category: 'Accessories',
    brand: 'Fossil',
    rating: 4.6,
    reviewCount: 2314,
    images: ['https://loremflickr.com/600/600/watch?lock=1', 'https://loremflickr.com/600/600/wrist-watch?lock=1'],
    stock: 60,
    tags: ['Watch', 'Men', 'Jewelry', 'Classic'],
  },
  {
    name: 'Caprese Women Satchel Handbag',
    description: 'Premium faux leather satchel with multiple compartments and adjustable sling strap.',
    price: 2499,
    category: 'Accessories',
    brand: 'Caprese',
    rating: 4.3,
    reviewCount: 1820,
    images: ['https://loremflickr.com/600/600/handbag?lock=1', 'https://loremflickr.com/600/600/purse?lock=1'],
    stock: 110,
    tags: ['Bag', 'Handbag', 'Women', 'Fashion'],
  },

  // ──── MAKEUP PRODUCTS ────
  {
    name: 'MAC Ruby Woo Retro Matte Lipstick',
    description: 'The iconic vivid blue-red lipstick that looks great on everyone. Long-wearing formula.',
    price: 1950,
    category: 'Makeup Products',
    brand: 'MAC',
    rating: 4.9,
    reviewCount: 15432,
    images: ['https://loremflickr.com/600/600/lipstick?lock=1'],
    stock: 400,
    tags: ['Lips', 'Lipstick', 'Red', 'Matte'],
  },
  {
    name: 'L\'Oréal Paris Voluminous Lash Paradise Mascara',
    description: 'Voluptuous volume and intense length without flaking or smudging.',
    price: 899,
    category: 'Makeup Products',
    brand: 'L\'Oreal',
    rating: 4.5,
    reviewCount: 8234,
    images: ['https://loremflickr.com/600/600/mascara?lock=1'],
    stock: 250,
    tags: ['Eyes', 'Mascara', 'Volume', 'Waterproof'],
  },
  {
    name: 'Huda Beauty Nude Obsessions Eyeshadow Palette',
    description: '9 highly pigmented shades in mattes and shimmers for everyday and glamorous looks.',
    price: 2650,
    category: 'Makeup Products',
    brand: 'Huda Beauty',
    rating: 4.7,
    reviewCount: 3120,
    images: ['https://loremflickr.com/600/600/eyeshadow?lock=1,makeup'],
    stock: 120,
    tags: ['Eyes', 'Palette', 'Eyeshadow', 'Premium'],
  },

  // ──── TOYS ────
  {
    name: 'LEGO Classic Large Creative Brick Box',
    description: '790 pieces of colorful LEGO bricks to inspire open-ended creative play.',
    price: 4999,
    category: 'Toys',
    brand: 'LEGO',
    rating: 4.9,
    reviewCount: 22104,
    images: ['https://loremflickr.com/600/600/lego?lock=1', 'https://loremflickr.com/600/600/blocks?lock=1'],
    stock: 85,
    tags: ['Building', 'Bricks', 'Kids', 'Creative'],
  },
  {
    name: 'Hot Wheels 50-Car Pack',
    description: 'Massive collection of 1:64 scale die-cast vehicles. Perfect for collectors and kids.',
    price: 6499,
    category: 'Toys',
    brand: 'Mattel',
    rating: 4.8,
    reviewCount: 8540,
    images: ['https://loremflickr.com/600/600/toy-car?lock=1'],
    stock: 45,
    tags: ['Cars', 'Vehicles', 'Die-Cast', 'Kids', 'Boys'],
  },
  {
    name: 'Barbie Dreamhouse Dollhouse',
    description: '3-story tall dollhouse with 8 rooms, working elevator, and pool with slide.',
    price: 18999,
    category: 'Toys',
    brand: 'Barbie',
    rating: 4.6,
    reviewCount: 5410,
    images: ['https://loremflickr.com/600/600/dollhouse?lock=1'],
    stock: 20,
    tags: ['Dolls', 'House', 'Kids', 'Girls', 'Pretend Play'],
  },
];

const badges = [
  {
    name: 'First Focus',
    description: 'Used Focus Mode for the first time',
    icon: '🎯',
    condition: 'Use Focus Mode at least once',
  },
  {
    name: 'Focus Shopper',
    description: 'Used Focus Mode 5 times — you\'re a mindful shopper!',
    icon: '🧘',
    condition: 'Use Focus Mode 5 times',
  },
  {
    name: 'Budget Hero',
    description: 'Stayed under budget 3 times running',
    icon: '🛡️',
    condition: 'Complete 3 orders under your set budget',
  },
  {
    name: 'Smart Saver',
    description: 'Saved over ₹500 by shopping smart',
    icon: '💰',
    condition: 'Accumulate ₹500+ in savings',
  },
  {
    name: '7-Day Streak',
    description: 'Shopped mindfully for 7 consecutive days',
    icon: '🔥',
    condition: 'Use Focus Mode every day for 7 days',
  },
];

async function main() {
  console.log('🌱 Seeding MindCart database...');

  // Clear existing data
  await prisma.userBadge.deleteMany();
  await prisma.userAnalytics.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.badge.deleteMany();

  // Seed badges
  for (const badge of badges) {
    await prisma.badge.create({ data: badge });
  }
  console.log(`✅ Seeded ${badges.length} badges`);

  // Seed products
  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        platformPrices: platformPrices(product.price),
        reviews: mockReviews(Math.floor(Math.random() * 3) + 3),
      },
    });
  }
  console.log(`✅ Seeded ${products.length} products`);

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
