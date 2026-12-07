import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Safe database seeding script for NexaStore.
//
// Default (non-destructive, idempotent):
//   node seeders/seed.js
//   - Inserts sample products that do not already exist (matched by name).
//   - Does NOT delete existing users, products, carts, or orders.
//
// Optional flags:
//   --with-users        Also create default demo users if their emails do not exist.
//   --reset --confirm   Destructive reset: deletes all collections and re-seeds from scratch.

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    category: 'Electronics',
    price: 79.99,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Smart Watch Series 5',
    description: 'Advanced smartwatch with fitness tracking',
    category: 'Electronics',
    price: 299.99,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Laptop Backpack',
    description: 'Durable laptop backpack with multiple compartments',
    category: 'Other',
    price: 49.99,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    rating: 4.3,
  },

  {
    name: 'Fitness Tracker Band',
    description: 'Track your daily activity and health metrics',
    category: 'Sports',
    price: 39.99,
    stock: 75,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    rating: 4.0,
  },
  {
    name: 'Portable Power Bank',
    description: '20000mAh portable charger for all devices',
    category: 'Electronics',
    price: 29.99,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    category: 'Electronics',
    price: 24.99,
    stock: 150,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    rating: 4.1,
  },
  {
    name: 'LED Desk Lamp',
    description: 'Adjustable LED desk lamp with touch control',
    category: 'Home & Kitchen',
    price: 34.99,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with cushioned sole',
    category: 'Sports',
    price: 89.99,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Comfortable 100% cotton t-shirt',
    category: 'Clothing',
    price: 19.99,
    stock: 200,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    rating: 4.3,
  },
  {
    name: 'Denim Jeans',
    description: 'Classic fit denim jeans',
    category: 'Clothing',
    price: 59.99,
    stock: 80,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Cooking Book Collection',
    description: 'Set of 3 best-selling cooking books',
    category: 'Books',
    price: 44.99,
    stock: 35,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Coffee Maker',
    description: 'Automatic coffee maker with timer',
    category: 'Home & Kitchen',
    price: 79.99,
    stock: 40,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap',
    category: 'Sports',
    price: 29.99,
    stock: 90,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Wireless Earbuds',
    description: 'True wireless earbuds with charging case',
    category: 'Electronics',
    price: 129.99,
    stock: 65,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Blender',
    description: 'High-speed blender for smoothies and shakes',
    category: 'Home & Kitchen',
    price: 69.99,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Sunglasses',
    description: 'UV protection polarized sunglasses',
    category: 'Beauty',
    price: 39.99,
    stock: 110,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop',
    rating: 4.3,
  },
  {
    name: 'Notebook Set',
    description: 'Set of 5 ruled notebooks',
    category: 'Other',
    price: 15.99,
    stock: 150,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop',
    rating: 4.2,
  },
  {
    name: 'Water Bottle',
    description: 'Insulated stainless steel water bottle - 32oz',
    category: 'Sports',
    price: 24.99,
    stock: 130,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Hoodie Sweatshirt',
    description: 'Comfortable fleece hoodie',
    category: 'Clothing',
    price: 44.99,
    stock: 70,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Gaming Mouse',
    description: 'RGB gaming mouse with programmable buttons',
    category: 'Electronics',
    price: 49.99,
    stock: 85,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Face Cream',
    description: 'Moisturizing face cream with SPF',
    category: 'Beauty',
    price: 34.99,
    stock: 95,
    image: 'https://plus.unsplash.com/premium_photo-1679046948896-5f9aa56900e9?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Dumbbells Set',
    description: 'Adjustable dumbbells set - 5-25 lbs',
    category: 'Sports',
    price: 119.99,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Phone Stand',
    description: 'Adjustable phone stand for desk',
    category: 'Electronics',
    price: 12.99,
    stock: 180,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
    rating: 4.3,
  },
  {
    name: 'Travel Pillow',
    description: 'Memory foam travel neck pillow',
    category: 'Other',
    price: 22.99,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1613618902610-95d88084ee11?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical gaming keyboard',
    category: 'Electronics',
    price: 89.99,
    stock: 55,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=400&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Sneakers',
    description: 'Casual sneakers for everyday wear',
    category: 'Clothing',
    price: 69.99,
    stock: 75,
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Science Fiction Novel',
    description: 'Bestselling sci-fi adventure novel',
    category: 'Books',
    price: 14.99,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  // Health Products
  {
    name: 'Protein Powder',
    description: 'Whey protein powder for muscle building - 2lb',
    category: 'Health',
    price: 34.99,
    stock: 80,
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Multivitamin Supplements',
    description: 'Daily multivitamin for complete health - 60 capsules',
    category: 'Health',
    price: 24.99,
    stock: 150,
    image: 'https://images.unsplash.com/photo-1662673143520-721ed4fbe965?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Omega-3 Fish Oil',
    description: 'Premium omega-3 fish oil supplements - 90 softgels',
    category: 'Health',
    price: 29.99,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Digital Thermometer',
    description: 'Fast and accurate digital thermometer',
    category: 'Health',
    price: 12.99,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Blood Pressure Monitor',
    description: 'Automatic digital blood pressure monitor',
    category: 'Health',
    price: 49.99,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'First Aid Kit',
    description: 'Complete first aid kit for home and travel',
    category: 'Health',
    price: 39.99,
    stock: 75,
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Hand Sanitizer Pack',
    description: 'Antibacterial hand sanitizer - Pack of 6',
    category: 'Health',
    price: 18.99,
    stock: 200,
    image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=400&h=400&fit=crop',
    rating: 4.3,
  },
  {
    name: 'Resistance Bands Set',
    description: 'Exercise resistance bands with different strengths',
    category: 'Health',
    price: 22.99,
    stock: 90,
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  // Automotive Products
  {
    name: 'Car Phone Mount',
    description: 'Universal smartphone car mount holder',
    category: 'Automotive',
    price: 19.99,
    stock: 110,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Car Vacuum Cleaner',
    description: 'Portable handheld car vacuum cleaner',
    category: 'Automotive',
    price: 39.99,
    stock: 70,
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Dash Cam',
    description: 'HD dash camera with night vision',
    category: 'Automotive',
    price: 89.99,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1611651338412-8403fa6e3599?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Car Air Freshener Set',
    description: 'Premium car air freshener - Pack of 10',
    category: 'Automotive',
    price: 14.99,
    stock: 150,
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop',
    rating: 4.2,
  },
  {
    name: 'Tire Pressure Gauge',
    description: 'Digital tire pressure gauge with LED display',
    category: 'Automotive',
    price: 16.99,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Car Seat Organizer',
    description: 'Multi-pocket car seat back organizer',
    category: 'Automotive',
    price: 24.99,
    stock: 85,
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=400&fit=crop',
    rating: 4.3,
  },
  {
    name: 'Jump Starter Kit',
    description: 'Portable car battery jump starter',
    category: 'Automotive',
    price: 79.99,
    stock: 40,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=400&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Car Cover',
    description: 'Waterproof all-weather car cover',
    category: 'Automotive',
    price: 59.99,
    stock: 55,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'LED Headlight Bulbs',
    description: 'Super bright LED headlight bulbs - Pair',
    category: 'Automotive',
    price: 44.99,
    stock: 65,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  // Toys Products
  {
    name: 'LEGO Building Set',
    description: 'Creative building blocks set - 500 pieces',
    category: 'Toys',
    price: 49.99,
    stock: 80,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
    rating: 4.9,
  },
  {
    name: 'Remote Control Car',
    description: 'High-speed RC racing car',
    category: 'Toys',
    price: 69.99,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Puzzle Set',
    description: '1000-piece jigsaw puzzle',
    category: 'Toys',
    price: 24.99,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=400&h=400&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Action Figure Collection',
    description: 'Superhero action figures - Set of 5',
    category: 'Toys',
    price: 39.99,
    stock: 75,
    image: 'https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Board Game',
    description: 'Family strategy board game for ages 8+',
    category: 'Toys',
    price: 34.99,
    stock: 90,
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=400&h=400&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Stuffed Animal Bear',
    description: 'Soft and cuddly teddy bear - 18 inches',
    category: 'Toys',
    price: 29.99,
    stock: 110,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=400&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Toy Kitchen Set',
    description: 'Pretend play kitchen set with accessories',
    category: 'Toys',
    price: 89.99,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=400&h=400&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Drawing Tablet',
    description: 'LCD writing and drawing tablet for kids',
    category: 'Toys',
    price: 19.99,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=400&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Educational Science Kit',
    description: 'STEM learning kit with experiments',
    category: 'Toys',
    price: 44.99,
    stock: 70,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Drone for Kids',
    description: 'Easy-to-fly mini drone with camera',
    category: 'Toys',
    price: 79.99,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop',
    rating: 4.5,
  },
];

const seedDatabase = async () => {
  const args = process.argv.slice(2);
  const isResetRequested = args.includes('--reset');
  const isConfirmed = args.includes('--confirm');
  const shouldSeedUsers = args.includes('--with-users');

  try {
    if (isResetRequested && !isConfirmed) {
      console.log('\nDestructive reset requires explicit confirmation.');
      console.log('Run: node seeders/seed.js --reset --confirm\n');
      process.exit(0);
    }

    await connectDB();

    if (isResetRequested && isConfirmed) {
      // Clear existing data only when explicitly requested with --reset --confirm
      await User.deleteMany();
      await Product.deleteMany();
      await Order.deleteMany();
      await Cart.deleteMany();
      console.log('Existing collections cleared.');
    }

    // Safely insert sample products without creating duplicates
    const existingProducts = await Product.find({}, 'name').lean();
    const existingNames = new Set(existingProducts.map((p) => p.name));
    const productsToInsert = sampleProducts.filter(
      (product) => !existingNames.has(product.name)
    );

    if (productsToInsert.length > 0) {
      await Product.insertMany(productsToInsert);
      console.log(`Inserted ${productsToInsert.length} new sample product(s).`);
    } else {
      console.log('All sample products already exist. No duplicates inserted.');
    }

    const skippedCount = sampleProducts.length - productsToInsert.length;
    if (skippedCount > 0 && productsToInsert.length > 0) {
      console.log(`Skipped ${skippedCount} existing product(s).`);
    }

    if (shouldSeedUsers || (isResetRequested && isConfirmed)) {
      const defaultUsers = [
        {
          name: 'Admin User',
          email: 'admin@nexastore.com',
          password: 'admin123',
          role: 'admin',
        },
        {
          name: 'John Doe',
          email: 'user@nexastore.com',
          password: 'user123',
          role: 'user',
        },
      ];

      for (const userData of defaultUsers) {
        const exists = await User.findOne({ email: userData.email });
        if (!exists) {
          await User.create(userData);
          console.log(`Created user: ${userData.email}`);
        } else {
          console.log(`User already exists, skipped: ${userData.email}`);
        }
      }
    }

    console.log('Database seeding completed safely.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
};

seedDatabase();
