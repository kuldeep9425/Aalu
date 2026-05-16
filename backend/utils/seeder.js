import Product from '../models/Product.js';

const products = [
  {
    name: 'Premium Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
    description: 'Experience pure sound with these noise-canceling over-ear headphones.',
    brand: 'Aalu Audio',
    category: 'Electronics',
    price: 299.99,
    countInStock: 10,
    rating: 4.5,
    numReviews: 12,
  },
  {
    name: 'Smart Watch Series X',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    description: 'Track your health, receive notifications, and look stylish with this premium smartwatch.',
    brand: 'Aalu Tech',
    category: 'Electronics',
    price: 199.99,
    countInStock: 7,
    rating: 4.8,
    numReviews: 8,
  },
  {
    name: 'Ultra HD 4K Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop',
    description: 'Capture life\'s moments in stunning 4K detail with this professional-grade camera.',
    brand: 'Aalu Vision',
    category: 'Photography',
    price: 899.99,
    countInStock: 5,
    rating: 4.9,
    numReviews: 4,
  },
  {
    name: 'Ergonomic Office Chair',
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=1000&auto=format&fit=crop',
    description: 'Work in ultimate comfort with this fully adjustable ergonomic chair.',
    brand: 'Aalu Home',
    category: 'Furniture',
    price: 249.99,
    countInStock: 15,
    rating: 4.2,
    numReviews: 23,
  },
  {
    name: 'Mechanical Gaming Keyboard',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1000&auto=format&fit=crop',
    description: 'Dominate your games with tactile switches and customizable RGB lighting.',
    brand: 'Aalu Gaming',
    category: 'Electronics',
    price: 129.99,
    countInStock: 20,
    rating: 4.7,
    numReviews: 45,
  },
  {
    name: 'Professional Podcast Microphone',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1000&auto=format&fit=crop',
    description: 'Capture studio-quality audio for your podcasts, streams, and voiceovers.',
    brand: 'Aalu Audio',
    category: 'Electronics',
    price: 149.99,
    countInStock: 12,
    rating: 4.9,
    numReviews: 30,
  },
  {
    name: 'Minimalist Desk Lamp',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1000&auto=format&fit=crop',
    description: 'Sleek design with adjustable color temperature and brightness settings.',
    brand: 'Aalu Home',
    category: 'Furniture',
    price: 49.99,
    countInStock: 25,
    rating: 4.6,
    numReviews: 18,
  },
  {
    name: 'Fitness Tracking Band',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?q=80&w=1000&auto=format&fit=crop',
    description: 'Lightweight band to monitor your daily activity, sleep, and heart rate.',
    brand: 'Aalu Tech',
    category: 'Fitness',
    price: 79.99,
    countInStock: 30,
    rating: 4.4,
    numReviews: 55,
  }
];

export const seedDatabase = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(products);
      console.log('Database seeded with initial products.');
    }
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
  }
};
