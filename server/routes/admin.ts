import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { readDB, writeDB, Product } from '../db.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'mobil-zone-super-secret-key-123';

// Middleware to protect routes
const requireAdmin = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string, role: string };
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

router.use(requireAdmin);

// Dashboard stats
router.get('/stats', async (req, res) => {
  const db = await readDB();
  const totalProducts = db.products.length;
  const totalClicks = db.products.reduce((sum, p) => sum + (p.clicks || 0), 0);
  
  res.json({
    totalProducts,
    totalClicks,
    totalCategories: db.categories.length,
    totalBrands: db.brands.length,
  });
});

// Create product
router.post('/products', async (req, res) => {
  try {
    const db = await readDB();
    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      ...req.body,
      clicks: 0,
      createdAt: new Date().toISOString()
    };
    db.products.push(newProduct);
    await writeDB(db);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update product
router.put('/products/:id', async (req, res) => {
  try {
    const db = await readDB();
    const index = db.products.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Not found' });
    
    db.products[index] = { ...db.products[index], ...req.body };
    await writeDB(db);
    res.json(db.products[index]);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete product
router.delete('/products/:id', async (req, res) => {
  try {
    const db = await readDB();
    db.products = db.products.filter(p => p.id !== req.params.id);
    await writeDB(db);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
