import { prisma } from '../config/prisma.js';
import { inngest } from '../inngest/index.js';
// ----------------------------------------------------------------------
// Create order
// POST /api/orders
// ----------------------------------------------------------------------
export const createOrder = async (req, res, next) => {
    try {
        const userId = Number(req.user?.id || req.body.userId);
        const { items, shippingAddress, paymentMethod = 'card', deliveryFee = 0, tax = 0, } = req.body;
        // 1. Basic validation
        if (!userId || isNaN(userId) || !items || !Array.isArray(items) || items.length === 0 || !shippingAddress) {
            res.status(400).json({
                success: false,
                message: 'Missing required fields: userId, items array, and shippingAddress are mandatory.',
            });
            return;
        }
        // 2. Verify user exists
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            res.status(404).json({
                success: false,
                message: `User with ID ${userId} not found.`,
            });
            return;
        }
        // 3. Verify stock, decrement atomically, and create order inside transaction
        const newOrder = await prisma.$transaction(async (tx) => {
            let subtotal = 0;
            const verifiedItems = [];
            for (const item of items) {
                // Atomic stock decrement with gte constraint prevents race conditions
                const product = await tx.product.update({
                    where: {
                        id: item.productId,
                        stock: { gte: item.quantity },
                    },
                    data: {
                        stock: {
                            decrement: item.quantity,
                        },
                    },
                }).catch(() => null);
                if (!product) {
                    throw new Error(`Insufficient stock or invalid product ID: ${item.productId}`);
                }
                const itemSubtotal = product.price * item.quantity;
                subtotal += itemSubtotal;
                verifiedItems.push({
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: item.quantity,
                    image: product.image ?? null,
                });
            }
            const total = subtotal + deliveryFee + tax;
            const statusHistory = [
                {
                    status: 'Placed',
                    timestamp: new Date().toISOString(),
                    message: 'Order has been placed successfully.',
                },
            ];
            const deliveryOtp = Math.floor(1000 + Math.random() * 9000).toString();
            return await tx.order.create({
                data: {
                    userId,
                    items: verifiedItems,
                    shippingaddress: shippingAddress,
                    paymentMethod,
                    subtotal,
                    deliveryFee,
                    tax,
                    total,
                    status: 'Placed',
                    statusHistory: statusHistory,
                    deliveryOtp,
                    isPaid: paymentMethod === 'card',
                },
            });
        });
        // 4. Batch Inngest event dispatching
        const events = [
            ...items.map((item) => ({
                name: 'inventory/stock.updated',
                data: {
                    productId: item.productId,
                    quantityDecremented: item.quantity,
                },
            })),
            {
                name: 'order/placed',
                data: {
                    orderId: newOrder.id,
                    userId: newOrder.userId,
                },
            },
        ];
        await inngest.send(events);
        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: newOrder,
        });
    }
    catch (error) {
        console.error('Error creating order:', error);
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create order',
        });
    }
};
// ----------------------------------------------------------------------
// Get orders for user
// GET /api/orders
// ----------------------------------------------------------------------
export const getUserOrders = async (req, res, next) => {
    try {
        const { status } = req.query;
        const userId = Number(req.user?.id || req.params.userId);
        if (!userId || isNaN(userId)) {
            res.status(400).json({
                success: false,
                message: 'Invalid or missing user ID',
            });
            return;
        }
        const statusFilter = status ? { status: String(status) } : {};
        const orders = await prisma.order.findMany({
            where: {
                userId,
                ...statusFilter,
            },
            orderBy: {
                createdAt: 'desc',
            },
            include: {
                deliverypartner: {
                    select: { name: true, phone: true },
                },
            },
        });
        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders,
        });
    }
    catch (error) {
        next(error);
    }
};
// ----------------------------------------------------------------------
// Get single order
// GET /api/orders/:id
// ----------------------------------------------------------------------
export const getOrders = async (req, res, next) => {
    try {
        const rawUserId = req.user?.id;
        const userId = rawUserId ? Number(rawUserId) : undefined;
        const order = await prisma.order.findFirst({
            where: {
                id: req.params.id,
                ...(userId ? { userId } : {}),
            },
            include: {
                deliverypartner: {
                    select: { name: true, phone: true, avatar: true, vehicleType: true },
                },
            },
        });
        if (!order) {
            res.status(404).json({
                success: false,
                message: 'Order not found',
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: order,
        });
    }
    catch (error) {
        next(error);
    }
};
// ----------------------------------------------------------------------
// Update order status
// PATCH or PUT /api/orders/:id/status
// ----------------------------------------------------------------------
export const updateOrderStatus = async (req, res, next) => {
    try {
        const { status, note } = req.body;
        const { id } = req.params;
        if (!status) {
            res.status(400).json({
                success: false,
                message: 'Order status is required',
            });
            return;
        }
        const order = await prisma.order.findUnique({
            where: { id },
        });
        if (!order) {
            res.status(404).json({
                success: false,
                message: 'Order not found',
            });
            return;
        }
        const history = (Array.isArray(order.statusHistory) ? order.statusHistory : []);
        history.push({
            status,
            timestamp: new Date().toISOString(),
            message: note || `Order ${status.toLowerCase()}`,
        });
        const updatedOrder = await prisma.order.update({
            where: { id },
            data: {
                status,
                statusHistory: history,
            },
        });
        res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            order: updatedOrder,
        });
    }
    catch (error) {
        next(error);
    }
};
// ----------------------------------------------------------------------
// Get all orders (admin)
// GET /api/orders/all
// ----------------------------------------------------------------------
export const getAllOrders = async (_req, res, next) => {
    try {
        const orders = await prisma.order.findMany({
            where: {
                NOT: [{ paymentMethod: 'card', isPaid: false }],
            },
            include: {
                user: { select: { name: true, email: true } },
                deliverypartner: { select: { name: true, phone: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    }
    catch (error) {
        next(error);
    }
};
// ----------------------------------------------------------------------
// Get order location
// GET /api/orders/:id/location
// ----------------------------------------------------------------------
export const getAllOrderLocation = async (req, res, next) => {
    try {
        const rawUserId = req.user?.id;
        const userId = rawUserId ? Number(rawUserId) : undefined;
        const order = await prisma.order.findFirst({
            where: {
                id: req.params.id,
                ...(userId ? { userId } : {}),
            },
            select: {
                liveLocation: true,
                status: true,
            },
        });
        if (!order) {
            res.status(404).json({
                success: false,
                message: 'Order not found',
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: order,
        });
    }
    catch (error) {
        next(error);
    }
};
