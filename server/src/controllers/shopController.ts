import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/authMiddleware';

// Products
export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id } });
    if (product) res.json(product);
    else res.status(404).json({ error: 'Product not found' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

// Cart
export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: req.user?.id },
      include: { product: true }
    });
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get cart' });
  }
};

export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity } = req.body;
    
    const existing = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId: req.user?.id as string, productId } }
    });

    if (existing) {
      const updated = await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + (quantity || 1) },
      });
      res.json(updated);
    } else {
      const newItem = await prisma.cartItem.create({
        data: { userId: req.user?.id as string, productId, quantity: quantity || 1 },
      });
      res.json(newItem);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
};

// Orders
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, total, address, payment } = req.body;
    const order = await prisma.order.create({
      data: {
        userId: req.user?.id as string,
        items,
        total,
        address,
        payment,
        status: 'confirmed'
      }
    });
    
    // Clear cart upon ordering
    await prisma.cartItem.deleteMany({ where: { userId: req.user?.id } });
    
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user?.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};
