import { Request, Response } from 'express';
import { PrismaClient } from '../generated/prisma';
import { inngest } from '../shared/inngest';
const prisma = new PrismaClient();

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
  };
}

/**
 * @desc    Create a new order
 * @route   POST /api/orders
 * @access  Private
 */
export const createOrder = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { items, shippingaddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items provided' });
    }

    if (!shippingaddress) {
      return res.status(400).json({ message: 'Shipping address is required' });
    }

    const productIds = items.map((i: any) => i.product);
    
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } }
    });

    const productMap: Record<string, typeof products[0]> = {};
    products.forEach((p) => {
      productMap[p.id] = p;
    });

    const orderItems = [];
    let calculatedSubtotal = 0;

    for (const item of items) {
      const dbProduct = productMap[item.product];

      if (!dbProduct) {
        return res.status(404).json({ message: `Product ${item.product} not found` });
      }

      const requestedQty = item.quantity || item.qty || 1;
      const currentStock = dbProduct.stock ?? 0;

      if (currentStock < requestedQty) {
        return res.status(400).json({ message: `Product "${dbProduct.name}" is out of stock.` });
      }

      calculatedSubtotal += dbProduct.price * requestedQty;

      orderItems.push({
        productId: dbProduct.id,
        name: dbProduct.name,
        image: dbProduct.image,
        price: dbProduct.price,
        qty: requestedQty,
        unit: dbProduct.unit,
      });
    }

    const deliveryFee = calculatedSubtotal > 20 ? 0 : 1.99;
    const tax = Math.round(calculatedSubtotal * 0.08 * 100) / 100;
    const total = Math.round((calculatedSubtotal + deliveryFee + tax) * 100) / 100;

    // 2. Wrap atomic operations in a transaction
    const transactionResult = await prisma.$transaction(async (tx) => {
      const updatedProductsSummary = [];

      for (const item of orderItems) {
        const updatedProduct = await tx.product.update({
          where: { id: item.productId }, 
          data: { stock: { decrement: item.qty } }
        });

        if ((updatedProduct.stock ?? 0) < 0) {
          throw new Error(`Concurrency limit exceeded: ${item.name} went out of stock.`);
        }

        updatedProductsSummary.push({
          productId: updatedProduct.id,
          name: updatedProduct.name,
          newStock: updatedProduct.stock ?? 0,
        });
      }

      const newOrder = await tx.order.create({
        data: {
          userId: req.user!.id,
          items: orderItems,
          shippingaddress: shippingaddress,
          paymentMethod: paymentMethod || 'card',
          subtotal: calculatedSubtotal,
          deliveryFee,
          tax,
          total,
          status: 'Placed',
          statusHistory: [
            { 
              status: 'Placed', 
              note: 'Order Placed Successfully', 
              timestamp: new Date().toISOString() 
            }
          ] as any // Safely cast if using Prisma's Json type field
        }
      });

      return { newOrder, updatedProductsSummary };
    });

    // FIXED: Destructured matching the returned key "newOrder"
    const { newOrder, updatedProductsSummary } = transactionResult;

    // 3. Cleanly batch-send actual processed stock update events to Inngest
    const inngestEvents = updatedProductsSummary.map((product) => ({
      name: "inventory/stock.updated",
      data: {
        productId: product.productId,
        productName: product.name,
        currentStock: product.newStock,
        updatedAt: new Date().toISOString(),
      },
      user: {
        external_id: String(req.user!.id),
      }
    }));

    // Send everything to Inngest cleanly
    if (inngestEvents.length > 0) {
      await inngest.send(inngestEvents);
    }
    
    await inngest.send({
      name: 'order/placed',
      data: { orderId: newOrder.id },
      user: { external_id: String(req.user!.id) }
    });

    if (paymentMethod === 'card') {
      // Your Stripe integration link logic would go here
    }

    return res.status(201).json({ order: newOrder });

  } catch (error: any) {
    console.error('Order creation handler crashed:', error);
    return res.status(500).json({ message: 'An error occurred during order generation', error: error.message });
  }
};

/**
 * @desc    Get user's orders
 * @route   GET /api/orders
 * @access  Private
 */
export const getUserOrders = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status } = req.query;

    const where: any = {
      userId: req.user!.id,
      NOT: {
        paymentMethod: 'card',
        isPaid: false
      }
    };

    if (status && status !== 'all') {
      where.status = status;
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        deliveryPartner: {
          select: { name: true, phone: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ orders });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error retrieving user orders', error: error.message });
  }
};

/**
 * @desc    Get single order
 * @route   GET /api/orders/:id
 * @access  Private
 */
export const getOrder = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const order = await prisma.order.findFirst({
      where: { 
        id: req.params.id as string, 
        userId: req.user!.id 
      },
      include: {
        deliveryPartner: {
          select: { name: true, phone: true, avatar: true, vehicleType: true }
        }
      }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    return res.json({ order });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error retrieving order details', error: error.message });
  }
};

/**
 * @desc    Update order status (Admin/System)
 * @route   PUT /api/orders/:id/status
 * @access  Private (Admin Only)
 */
export const updateOrderStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status, note } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status property is required' });
    }

    const order = await prisma.order.findUnique({
      where: { id: req.params.id as string },
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const currentHistory = Array.isArray(order.statusHistory) 
      ? (order.statusHistory as any[]) 
      : [];

    const updatedHistory = [
      ...currentHistory,
      {
        status,
        note: note || `Order status updated to ${status}`,
        timestamp: new Date().toISOString()
      }
    ];

    const updatedOrder = await prisma.order.update({
      where: { id: order.id },
      data: {
        status,
        statusHistory: updatedHistory as any
      }
    });

    return res.json({ order: updatedOrder });

  } catch (error: any) {
    console.error('Failed to patch order status:', error);
    return res.status(500).json({ message: 'Error updating order status timeline', error: error.message });
  }
};

/**
 * @desc    Get all orders (Admin)
 * @route   GET /api/orders/all
 * @access  Private (Admin Only)
 */
export const getAllOrders = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      where: { NOT: [{ paymentMethod: 'card', isPaid: false }] },
      include: {
        user: { select: { name: true, email: true } },
        deliveryPartner: {
          select: { name: true, phone: true }
        },
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ orders });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error fetching all orders', error: error.message });
  }
};

/**
 * @desc    Get Order Location
 * @route   GET /api/orders/:id/location
 * @access  Private
 */
export const getOrderLocation = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const order = await prisma.order.findFirst({
      where: { id: req.params.id as string, userId: req.user!.id },
      select: { liveLocation: true, status: true }
    });
    
    if (!order) return res.status(404).json({ message: 'Order not found' });
    return res.json({ liveLocation: order.liveLocation, status: order.status });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error getting order location', error: error.message });
  }
};