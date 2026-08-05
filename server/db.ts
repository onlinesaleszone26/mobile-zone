import fs from 'fs/promises';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'database.json');

export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  brand: string;
  category: string;
  regularPrice: number;
  discountPrice: number;
  affiliateUrl: string;
  affiliateNetwork: string;
  affiliateStoreName: string;
  imageUrl: string;
  featured: boolean;
  trending: boolean;
  popular: boolean;
  clicks: number;
  createdAt: string;
}

export interface User {
  id: string;
  username: string;
  passwordHash: string; // bcrypt hash
  role: 'admin' | 'user';
}

export interface DatabaseSchema {
  products: Product[];
  users: User[];
  categories: string[];
  brands: string[];
  affiliateNetworks: string[];
}

const defaultData: DatabaseSchema = {
  products: [],
  users: [],
  categories: ['Electronics', 'Fashion', 'Home', 'Health', 'Sports'],
  brands: ['Apple', 'Samsung', 'Nike', 'Sony'],
  affiliateNetworks: ['Amazon Associates', 'Daraz Affiliate', 'AliExpress Affiliate'],
};

export async function readDB(): Promise<DatabaseSchema> {
  try {
    const data = await fs.readFile(DB_FILE, 'utf-8');
    return JSON.parse(data) as DatabaseSchema;
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      await writeDB(defaultData);
      return defaultData;
    }
    throw error;
  }
}

export async function writeDB(data: DatabaseSchema): Promise<void> {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export async function seedDatabase() {
  const db = await readDB();
  
  // Seed admin if not exists (MOMINULADMIN / 954846)
  import('bcryptjs').then(async (bcrypt) => {
    const adminExists = db.users.find(u => u.username === 'MOMINULADMIN');
    if (!adminExists) {
      const passwordHash = await bcrypt.default.hash('954846', 10);
      db.users.push({
        id: 'admin_1',
        username: 'MOMINULADMIN',
        passwordHash,
        role: 'admin'
      });
      await writeDB(db);
      console.log('Admin user seeded.');
    }
  });

  // Seed sample products if none
  if (db.products.length === 0) {
    db.products.push({
      id: 'prod_1',
      name: 'Sony WH-1000XM5 Wireless Headphones',
      shortDescription: 'Industry-leading noise canceling wireless headphones.',
      longDescription: 'The best headphones for noise cancellation and sound quality. Features auto NC optimizer, 30-hour battery life, and comfortable fit.',
      brand: 'Sony',
      category: 'Electronics',
      regularPrice: 399.99,
      discountPrice: 348.00,
      affiliateUrl: 'https://amazon.com',
      affiliateNetwork: 'Amazon Associates',
      affiliateStoreName: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600',
      featured: true,
      trending: true,
      popular: true,
      clicks: 120,
      createdAt: new Date().toISOString()
    });
    db.products.push({
      id: 'prod_2',
      name: 'Apple Watch Series 9',
      shortDescription: 'Smartwatch with a bright display and advanced health sensors.',
      longDescription: 'Smarter, brighter, and mightier. Apple Watch Series 9 helps you stay connected, active, healthy, and safe.',
      brand: 'Apple',
      category: 'Electronics',
      regularPrice: 399.00,
      discountPrice: 379.00,
      affiliateUrl: 'https://amazon.com',
      affiliateNetwork: 'Amazon Associates',
      affiliateStoreName: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=600',
      featured: true,
      trending: false,
      popular: true,
      clicks: 85,
      createdAt: new Date().toISOString()
    });
    await writeDB(db);
    console.log('Sample products seeded.');
  }
}
