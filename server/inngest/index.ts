import sendEmail from "config/nodemailer.js";
import { prisma } from "config/prisma.js";
import { Inngest } from "inngest";

const LOW_STOCK_THRESHOLD = 10;

// Create a client to send and receive events
export const inngest = new Inngest({ id: "grocery-delivery" });

// Low stock alert to Admin Email
const checkLowStock = inngest.createFunction(
  {
    id: "check-low-stock",
    name: "Low stock alert",
    triggers: [{ event: "inventory/stock.updated" }],
  },
  async ({ event, step }) => {
    const { productId } = event.data;

    // 1. Fetch the product safely inside a step
    const product = await step.run("fetch-product", async () => {
      return await prisma.product.findUnique({ where: { id: productId } });
    });

    // 2. Guard clause: Skip if product doesn't exist or has plenty of stock
    if (
      !product ||
      product.stock === null ||
      product.stock >= LOW_STOCK_THRESHOLD
    ) {
      return { skipped: true, stock: product?.stock };
    }

    // 3. Send the alert
    await step.run("send-low-stock-email", async () => {
      // Fetch your admin emails from Prisma or an env variable
      const adminEmails = process.env.ADMIN_EMAILS
        ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim())
        : [];
      if (adminEmails.length === 0)
        return { skipped: true, reason: "No admin emails" };

      await sendEmail({
        to: adminEmails.join(","),
        subject: `Low Stock Alert: ${product.name} `,
        body: `Alert: ${product.name} is down to ${product.stock} items left.`,
        html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Low Stock Alert</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 24px 0;">
    <tr>
      <td align="center">
        <table width="100%" maxWidth="600" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #fef3c7; padding: 16px 24px; border-bottom: 1px solid #fde68a;">
              <span style="color: #d97706; font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">⚠️ Inventory Alert</span>
            </td>
          </tr>
          <!-- Main Content -->
          <tr>
            <td style="padding: 24px;">
              <h1 style="margin: 0 0 12px 0; font-size: 20px; color: #0f172a; font-weight: 700;">Low Stock Warning</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; color: #475569; line-height: 1.5;">The following item has fallen below your minimum stock threshold of <strong>${LOW_STOCK_THRESHOLD}</strong> items.</p>
              
              <!-- Product Detail Box -->
              <table width="100%" border="0" cellspacing="0" cellpadding="16" style="background-color: #f1f5f9; border-radius: 6px; margin-bottom: 24px;">
                <tr>
                  <td>
                    <div style="font-size: 13px; color: #64748b; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em;">Product Name</div>
                    <div style="font-size: 16px; color: #0f172a; font-weight: 600; margin-bottom: 12px;">${product.name}</div>
                    
                    <div style="font-size: 13px; color: #64748b; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em;">Remaining Inventory</div>
                    <div style="font-size: 24px; color: #dc2626; font-weight: 700;">${product.stock} <span style="font-size: 14px; color: #64748b; font-weight: normal;">units left</span></div>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; color: #64748b;">Please log into your dashboard to restock this item as soon as possible.</p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 16px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #94a3b8;">
              Grocery Delivery System • Automated Notification
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
      });
     
    });
    return { alerted: true, product: product.name, stock: product.stock };
  },
);
// Monthly offers Email (1st of every month - payday)
const sendMonthlyOffers = inngest.createFunction({
  id: 'send-monthly-offers',
  name: 'Monthly Payday Offers',
  triggers: [{cron:'0 10 1 * *'}]
}, async ({step})=>{
  // Get top discounted products as featured deals
  const products = await prisma.product.findMany({
    where: {stock: {gt: 0}},
    orderBy: {originalPrice: 'desc'},
    take: 6
  })
  const allUsers = await prisma.user.findMany({
    select: {name:true, email: true,},
  
  })
    return{deals: products, users: allUsers}


if (allUsers.length === 0 || products.length === 0) {
  return { skipped: true, reason: 'No users or deals found' };
}
 let sentCount = 0;
const batchSize = 10;

// 1. Declare 'let i' and increment by batchSize (10) instead of 1
for (let i = 0; i < users.length; i += batchSize) {
  
  // 2. Correct the slice layout to cleanly capture chunks of 10
  const batch = users.slice(i, i + batchSize);  

  await step.run(`send-offers-batch-${i}`, async () => {
    for (const u of batch) {
      await sendEmail({
          to: u.email,
          subject: `Fresh picks just for you`,
          body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Standard Email Template</title>
  <style>
    /* Reset styles to ensure consistency across clients */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    table { border-collapse: collapse !important; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #f6f9fc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }

    /* Mobile responsive overrides */
    @media screen and (max-width: 600px) {
      .email-container { width: 100% !important; padding: 10px !important; }
      .fluid { max-width: 100% !important; height: auto !important; }
      .stack-column { display: block !important; width: 100% !important; max-width: 100% !important; direction: ltr !important; }
      .button-cta { display: block !important; width: 100% !important; box-sizing: border-box; text-align: center; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f6f9fc;">

  <!-- Microtable to center the email -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" width="100%" style="background-color: #f6f9fc;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        
        <!-- Email Body Wrapper : 600px is the industry standard width -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" width="600" class="email-container" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); overflow: hidden;">
          
          <!-- Header Logo / Brand -->
          <tr>
            <td align="center" style="padding: 40px 20px 20px 20px; background-color: #ffffff;">
              <img src="https://via.placeholder.com/150x50?text=YOUR+LOGO" alt="Company Logo" width="150" style="display: block; font-family: sans-serif; font-size: 15px; color: #333333;" />
            </td>
          </tr>

          <!-- Hero Image (Optional) -->
          <tr>
            <td align="center">
              <img src="https://via.placeholder.com/600x250?text=Welcome+Hero+Image" alt="Welcome Image" width="600" class="fluid" style="display: block; width: 100%; max-width: 100%; height: auto; background-color: #cccccc;" />
            </td>
          </tr>

          <!-- Main Content Area -->
          <tr>
            <td style="padding: 40px 30px; text-align: left; background-color: #ffffff;">
              <h1 style="margin: 0 0 16px 0; font-size: 24px; line-height: 30px; color: #1a1a1a; font-weight: 700;">
                Hello there,
              </h1>
              <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 24px; color: #4a4a4a;">
                Thank you for signing up! This is a clean, multi-purpose HTML email template designed to look great on both desktop monitors and smartphone screens. It uses inline CSS and nested tables to keep layout bugs at bay.
              </p>
              <p style="margin: 0 0 30px 0; font-size: 16px; line-height: 24px; color: #4a4a4a;">
                Ready to get started? Click the button below to jump right into your new dashboard.
              </p>
              
              <!-- Button Component -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="left" style="margin-bottom: 20px;">
                <tr>
                  <td class="button-cta" style="border-radius: 4px; background-color: #4f46e5; text-align: center;">
                    <a href="https://example.com" target="_blank" style="background-color: #4f46e5; border: 1px solid #4f46e5; border-radius: 4px; color: #ffffff; display: inline-block; font-family: sans-serif; font-size: 16px; font-weight: bold; line-height: 50px; text-align: center; text-decoration: none; width: 200px; -webkit-text-size-adjust: none; mso-hide: all;">
                      Get Started
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer Area -->
          <tr>
            <td style="padding: 30px; background-color: #f9fafb; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 10px 0; font-size: 12px; line-height: 18px; color: #9ca3af;">
                Sent with ❤️ from Your Company, Inc.<br>
                123 Innovation Way, Tech City, CA 94016
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 18px; color: #9ca3af;">
                You are receiving this email because you opted in at our website. <br>
                <a href="https://example.com/unsubscribe" style="color: #4f46e5; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>

        </table>
        <!-- End Email Body Wrapper -->

      </td>
    </tr>
  </table>

</body>
</html>`
        })
      }
    })
     sentCount += batch.length;
  }
  return {sent: sentCount}
 
})

// Auto-assign Rider after 5 min
const autoAssignRider = inngest.createFunction({
  id:'auto-assign-rider',
  name:'Auto Assign Delivery Rider',
  triggers: [{event: 'order/placed'}]
}, async ({event, step})=>{
  const {orderId} = event.data;

  // wait 5min before attempt
  await step.sleep('wait-5-min', '5min');
  const result = await step.run('assign-rider', async ()=>{
    const order = await prisma.order.findUnique({where: {id: orderId}})

    // skip if orderdoesn't exist, already assigned, or cancelled
    if(!order) return {skipped:true, reason: 'Order not found'};
    if(order.deliveryPartnerId) return {skipped: true, reason:'Already assigned'};
    if(['cancelled', 'Delivered'].includes(order.status)) return {skipped: true, reason: `Order is ${order.status}`}


    // Find an active rider not currently delivering
    const busyOrders = await prisma.order.findMany({
      where: {
        status: {in:['Assigned', 'Packed','Out for delivery']},
        deliveryPartnerId: {not: null}
      },
      select: {deliveryPartnerId: true}
    })
    const busyRiderIds = busyOrders.map((o)=>o.deliveryPartnerId)
  
  const availableRider = await prisma.deliveryPartner.findFirst({
    where:{
      isActive: true,
      id:{notIn:busyRiderId as string[]}
    }
  })
  if(!availableRider) return {skipped: true, reason: 'No riders available'}

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const history = (Array.isArray(order.statusHistory) ? order.statusHistory : []) as any[];
  history.push({
    status:'Assigned',
    timestamp: new Date(),
  })
  await prisma.order.update({
    where:{id: orderId},
    data: {
      deliveryPartnerId: availableRider.id,
      deliveryOtp: otp,
      status: 'Assigned',
      statusHistory: history,
    }
  })
  return {
    assigned: true,
    riderId: availableRider.id,
    riderName: availableRider.name,
    orderId: orderId
  }
  })
  return result

})

// Crucial: You must export the function here so Inngest can serve it!
export const functions = [checkLowStock, sendMonthlyOffers, autoAssignRider];