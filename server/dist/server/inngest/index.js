import { Inngest } from "inngest";
import { prisma } from "../config/prisma.js";
import sendMail from "../config/nodemailer.js";
const LOW_STOCK_THRESHOLD = 10;
// Create a client to send and receive events
export const inngest = new Inngest({ id: "gro-delivery" });
// 1. Low stock alert to Admin Email
const checkLowStock = inngest.createFunction({
    id: "check-low-stock",
    name: "Low Stock Alert",
    triggers: [{ event: "inventory/stock.updated" }],
}, async ({ event, step }) => {
    const { productId } = event.data;
    const product = await step.run("fetch-product", async () => {
        return await prisma.product.findUnique({ where: { id: productId } });
    });
    if (!product || product.stock === null || product.stock >= LOW_STOCK_THRESHOLD) {
        return { skipped: true, stock: product?.stock };
    }
    await step.run("send-low-stock-email", async () => {
        const adminEmails = process.env.ADMIN_EMAILS
            ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim())
            : [];
        if (adminEmails.length === 0) {
            return { skipped: true, reason: "No admin emails configured" };
        }
        await sendMail({
            to: adminEmails.join(","),
            subject: `Low Stock Alert: ${product.name}`,
            body: `
          <div style="font-family: sans-serif; padding: 20px; line-height: 1.5;">
            <h2>⚠️ Low Stock Alert</h2>
            <p>The inventory level for <strong>${product.name}</strong> has dropped below the threshold.</p>
            <ul>
              <li><strong>Product ID:</strong> ${product.id}</li>
              <li><strong>Current Stock:</strong> ${product.stock}</li>
              <li><strong>Threshold:</strong> ${LOW_STOCK_THRESHOLD}</li>
            </ul>
            <p>Please restock this item soon.</p>
          </div>
        `,
        });
        return { alerted: true, product: product.name, stock: product.stock };
    });
});
// 2. Monthly offers Email at every 1st of the month at 9:00 AM
const sendMonthlyOffers = inngest.createFunction({
    id: "send-monthly-offers",
    name: "Send Monthly Offers Email",
    triggers: [{ cron: "0 9 1 * *" }], // Schedule: 9:00 AM on the 1st day of every month
}, async ({ step }) => {
    // Step 1: Fetch top deals/products with available stock
    const products = await step.run("fetch-deals", async () => {
        return await prisma.product.findMany({
            where: { stock: { gt: 0 } },
            orderBy: { originalPrice: "desc" },
            take: 6,
        });
    });
    // Step 2: Fetch all users inside step.run
    const users = await step.run("fetch-users", async () => {
        return await prisma.user.findMany({
            select: { id: true, email: true, name: true },
        });
    });
    if (!users || users.length === 0) {
        return { status: "skipped", reason: "No users found" };
    }
    // Step 3: Fetch active monthly offers
    const offers = await step.run("fetch-active-offers", async () => {
        return await prisma.offer.findMany({
            where: { isActive: true },
            take: 3,
        });
    });
    // Step 4: Send emails to subscribers
    const emailResults = await step.run("send-offer-emails", async () => {
        const results = [];
        const offerListHtml = offers.length > 0
            ? offers
                .map((o) => `<li><strong>${o.title || o.name}</strong> - ${o.description || ""}</li>`)
                .join("")
            : "<li>Check out our store for exclusive discounts!</li>";
        const productListHtml = products.length > 0
            ? products
                .map((p) => `<li><strong>${p.name}</strong> - $${p.price || p.originalPrice}</li>`)
                .join("")
            : "";
        for (const user of users) {
            if (!user.email)
                continue;
            await sendMail({
                to: user.email,
                subject: "🎉 Your Exclusive Monthly Offers & Top Deals Are Here!",
                body: `
            <div style="font-family: sans-serif; padding: 20px; line-height: 1.5;">
              <h2>Hello ${user.name || "Customer"},</h2>
              <p>Check out our special offers for this month:</p>
              <ul>${offerListHtml}</ul>
              ${productListHtml
                    ? `<h3>🔥 Top Featured Deals:</h3><ul>${productListHtml}</ul>`
                    : ""}
            </div>
          `,
            });
            results.push({ userId: user.id, status: "sent" });
        }
        return {
            totalSent: results.length,
            sentAt: new Date().toISOString(),
        };
    });
    return {
        status: "completed",
        offersCount: offers.length,
        productsCount: products.length,
        ...emailResults,
    };
});
// 3. Auto-assign available rider to a newly placed order
const autoAssignRider = inngest.createFunction({
    id: "auto-assign-rider",
    name: "Auto Assign Rider to Order",
    triggers: [{ event: "order/placed" }],
}, async ({ event, step }) => {
    const { orderId } = event.data;
    // Wait 5 minutes before attempting assignment
    await step.sleep("wait-5-min", "5m");
    // Find and assign an available rider
    const result = await step.run("assign-rider", async () => {
        const order = await prisma.order.findUnique({
            where: { id: orderId },
        });
        // Skip if order doesn't exist, already assigned, or cancelled/delivered
        if (!order)
            return { skipped: true, reason: "Order not found" };
        if (order.deliveryPartnerId)
            return { skipped: true, reason: "Already assigned" };
        if (["cancelled", "Delivered", "cancelled"].includes(order.status))
            return { skipped: true, reason: `Order is ${order.status}` };
        // Find active riders currently on active deliveries
        const busyOrders = await prisma.order.findMany({
            where: {
                status: { in: ["Assigned", "packed", "Out for Delivery"] },
                deliveryPartnerId: { not: null },
            },
            select: { deliveryPartnerId: true },
        });
        const busyRiderIds = busyOrders
            .map((o) => o.deliveryPartnerId)
            .filter(Boolean);
        // Find an active rider not in the busy list
        const availableRider = await prisma.deliveryPartner.findFirst({
            where: {
                isActive: true,
                id: { notIn: busyRiderIds },
            },
        });
        if (!availableRider)
            return { skipped: true, reason: "No riders available" };
        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const history = (Array.isArray(order.statusHistory) ? order.statusHistory : []);
        history.push({
            status: "Assigned",
            note: `Auto-assigned to ${availableRider.name}`,
            timestamp: new Date(),
        });
        // Update order status and assign rider
        await prisma.order.update({
            where: { id: orderId },
            data: {
                deliveryPartnerId: availableRider.id,
                deliveryOtp: otp,
                status: "Assigned",
                statusHistory: history,
            },
        });
        return {
            assigned: true,
            orderId,
            riderId: availableRider.id,
            riderName: availableRider.name,
            assignedAt: new Date().toISOString(),
        };
    });
    return result;
});
// Export all Inngest functions
export const functions = [checkLowStock, sendMonthlyOffers, autoAssignRider];
