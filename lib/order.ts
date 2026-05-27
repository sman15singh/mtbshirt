export type OrderInput = {
  customerName: string;
  phone: string;
  email: string;
  location: string;
  productName: string;
  quantity: number;
  pricePerPiece: number;
  totalPrice: number;
  notes?: string;
};

export type OrderRecord = OrderInput & {
  orderId: string;
  dateTime: string;
  paymentMethod: "Cash On Delivery";
  orderStatus: "New Order";
};

export function createOrderId() {
  const date = new Date();
  const stamp = date.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `COD-${stamp}-${random}`;
}

export function validateOrderInput(input: Partial<OrderInput>) {
  const errors: Record<string, string> = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!input.customerName?.trim()) errors.customerName = "Full name is required.";
  if (!input.phone?.trim()) errors.phone = "Phone number is required.";
  if (!input.email?.trim() || !emailPattern.test(input.email)) errors.email = "A valid email address is required.";
  if (!input.location?.trim()) errors.location = "Exact location is required.";
  if (!input.productName?.trim()) errors.productName = "Product name is required.";
  if (!Number.isFinite(input.quantity) || Number(input.quantity) < 1) errors.quantity = "Quantity must be at least 1.";
  if (!Number.isFinite(input.pricePerPiece) || Number(input.pricePerPiece) <= 0) errors.pricePerPiece = "Price per piece must be valid.";
  if (!Number.isFinite(input.totalPrice) || Number(input.totalPrice) <= 0) errors.totalPrice = "Total price must be valid.";

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function normalizeOrderInput(body: Record<string, unknown>): OrderInput {
  return {
    customerName: String(body.customerName ?? "").trim(),
    phone: String(body.phone ?? "").trim(),
    email: String(body.email ?? "").trim(),
    location: String(body.location ?? "").trim(),
    productName: String(body.productName ?? "").trim(),
    quantity: Number(body.quantity),
    pricePerPiece: Number(body.pricePerPiece),
    totalPrice: Number(body.totalPrice),
    notes: String(body.notes ?? "").trim()
  };
}

export function createOrderRecord(input: OrderInput): OrderRecord {
  return {
    ...input,
    orderId: createOrderId(),
    dateTime: new Intl.DateTimeFormat("en-NP", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kathmandu"
    }).format(new Date()),
    paymentMethod: "Cash On Delivery",
    orderStatus: "New Order"
  };
}
