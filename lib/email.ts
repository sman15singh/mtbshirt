import nodemailer from "nodemailer";
import type { OrderRecord } from "./order";

function money(value: number) {
  return `Rs. ${value.toLocaleString("en-IN")}`;
}

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error("SMTP credentials are missing. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });
}

const baseStyles = {
  page: "margin:0;padding:0;background:#f3f7f4;font-family:Arial,Helvetica,sans-serif;color:#15201c;",
  shell: "width:100%;max-width:640px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #d8e3dc;",
  header: "background:#15201c;color:#ffffff;padding:26px 28px;",
  body: "padding:28px;",
  title: "margin:0;font-size:24px;line-height:1.25;font-weight:800;",
  muted: "color:#64756c;font-size:14px;line-height:1.7;",
  sectionTitle: "font-size:13px;text-transform:uppercase;letter-spacing:1.3px;color:#4f8068;font-weight:800;margin:26px 0 10px;",
  table: "width:100%;border-collapse:collapse;font-size:14px;",
  cellLabel: "padding:10px 0;color:#64756c;border-bottom:1px solid #e6eee9;",
  cellValue: "padding:10px 0;text-align:right;font-weight:700;color:#15201c;border-bottom:1px solid #e6eee9;",
  callout: "background:#fff6ef;border:1px solid #f0d4c4;color:#7a3b20;border-radius:12px;padding:16px;margin-top:24px;font-weight:700;line-height:1.6;",
  footer: "padding:20px 28px;background:#eef5f0;color:#64756c;font-size:13px;line-height:1.6;"
};

function row(label: string, value: string | number) {
  return `<tr><td style="${baseStyles.cellLabel}">${label}</td><td style="${baseStyles.cellValue}">${value}</td></tr>`;
}

function businessEmailHtml(order: OrderRecord, brandName: string) {
  return `
  <body style="${baseStyles.page}">
    <div style="padding:24px;">
      <div style="${baseStyles.shell}">
        <div style="${baseStyles.header}">
          <div style="font-size:15px;font-weight:800;letter-spacing:1px;">${brandName}</div>
          <h1 style="${baseStyles.title};margin-top:12px;">New product order received</h1>
          <div style="display:inline-block;margin-top:14px;background:#be6a42;color:#ffffff;border-radius:999px;padding:8px 12px;font-size:13px;font-weight:800;">New Order</div>
        </div>
        <div style="${baseStyles.body}">
          <p style="${baseStyles.muted}">A customer submitted a Cash On Delivery order. Please review the details and call the customer soon.</p>
          <div style="${baseStyles.sectionTitle}">Order Details</div>
          <table style="${baseStyles.table}">
            ${row("Order ID", order.orderId)}
            ${row("Date & Time", order.dateTime)}
            ${row("Order Status", order.orderStatus)}
          </table>
          <div style="${baseStyles.sectionTitle}">Customer Details</div>
          <table style="${baseStyles.table}">
            ${row("Customer Name", order.customerName)}
            ${row("Phone Number", order.phone)}
            ${row("Email Address", order.email)}
            ${row("Exact Location", order.location)}
          </table>
          <div style="${baseStyles.sectionTitle}">Product Details</div>
          <table style="${baseStyles.table}">
            ${row("Product Name", order.productName)}
            ${row("Quantity", order.quantity)}
            ${row("Price Per Piece", money(order.pricePerPiece))}
            ${row("Total Price", money(order.totalPrice))}
          </table>
          <div style="${baseStyles.sectionTitle}">Payment Details</div>
          <table style="${baseStyles.table}">
            ${row("Payment Method", order.paymentMethod)}
            ${row("Order Status", order.orderStatus)}
          </table>
          <div style="${baseStyles.callout}">Please call the customer soon to confirm this order.</div>
        </div>
        <div style="${baseStyles.footer}">This email was sent from your ${brandName} Cash On Delivery order system.</div>
      </div>
    </div>
  </body>`;
}

function customerEmailHtml(order: OrderRecord, brandName: string, supportEmail: string) {
  return `
  <body style="${baseStyles.page}">
    <div style="padding:24px;">
      <div style="${baseStyles.shell}">
        <div style="${baseStyles.header}">
          <div style="font-size:15px;font-weight:800;letter-spacing:1px;">${brandName}</div>
          <h1 style="${baseStyles.title};margin-top:12px;">Thank you for your order!</h1>
        </div>
        <div style="${baseStyles.body}">
          <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">Hi ${order.customerName},</p>
          <p style="${baseStyles.muted};margin-top:0;">Thank you for your order. We have received your order successfully.</p>
          <div style="${baseStyles.sectionTitle}">Your Order Details</div>
          <table style="${baseStyles.table}">
            ${row("Order ID", order.orderId)}
            ${row("Product", order.productName)}
            ${row("Quantity", order.quantity)}
            ${row("Total Price", money(order.totalPrice))}
            ${row("Payment Method", order.paymentMethod)}
          </table>
          <div style="${baseStyles.callout}">Our sales representative will call you soon to confirm your order.</div>
          <p style="${baseStyles.muted};margin-top:24px;">For support, reply to this email or contact us at ${supportEmail}.</p>
          <p style="font-size:15px;line-height:1.7;margin:22px 0 0;">Thank you,<br><strong>${brandName}</strong></p>
        </div>
        <div style="${baseStyles.footer}">You are receiving this email because you placed a Cash On Delivery order with ${brandName}.</div>
      </div>
    </div>
  </body>`;
}

export async function sendOrderEmails(order: OrderRecord) {
  const businessEmail = process.env.BUSINESS_EMAIL;
  const emailFrom = process.env.EMAIL_FROM;
  const brandName = process.env.BRAND_NAME || "Sailendrams";

  if (!businessEmail || !emailFrom) {
    throw new Error("Email sender settings are missing. Please set BUSINESS_EMAIL and EMAIL_FROM.");
  }

  const transporter = getTransporter();
  const from = `${brandName} <${emailFrom}>`;

  await transporter.sendMail({
    from,
    to: businessEmail,
    replyTo: order.email,
    subject: `New Product Order Received - ${order.orderId}`,
    html: businessEmailHtml(order, brandName)
  });

  await transporter.sendMail({
    from,
    to: order.email,
    replyTo: emailFrom,
    subject: `Your Order Has Been Received - ${brandName}`,
    html: customerEmailHtml(order, brandName, emailFrom)
  });
}
