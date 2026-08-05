import { Router } from 'express';
import { readDB, writeDB } from '../db.js';

const router = Router();

// Get all products (with optional filtering/sorting)
router.get('/', async (req, res) => {
  try {
    const db = await readDB();
    let products = [...db.products];

    // Simple filters
    if (req.query.category) {
      products = products.filter(p => p.category === req.query.category);
    }
    if (req.query.brand) {
      products = products.filter(p => p.brand === req.query.brand);
    }
    if (req.query.featured === 'true') {
      products = products.filter(p => p.featured);
    }
    if (req.query.trending === 'true') {
      products = products.filter(p => p.trending);
    }
    if (req.query.search) {
      const search = (req.query.search as string).toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(search));
    }

    // Default sort: newest first
    products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const db = await readDB();
    const product = db.products.find(p => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Track click on affiliate link
router.post('/:id/click', async (req, res) => {
  try {
    const db = await readDB();
    const productIndex = db.products.findIndex(p => p.id === req.params.id);
    
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    db.products[productIndex].clicks = (db.products[productIndex].clicks || 0) + 1;
    await writeDB(db);
    
    res.json({ success: true, clicks: db.products[productIndex].clicks });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
