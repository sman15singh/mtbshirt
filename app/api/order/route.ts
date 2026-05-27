import { NextResponse } from "next/server";
import { appendOrderToGoogleSheet } from "@/lib/googleSheets";
import { createOrderRecord, normalizeOrderInput, validateOrderInput } from "@/lib/order";
import { sendOrderEmails } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = normalizeOrderInput(body);
    const validation = validateOrderInput(input);

    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the form and try again.",
          errors: validation.errors
        },
        { status: 400 }
      );
    }

    const order = createOrderRecord(input);

    if (process.env.ORDER_TEST_MODE === "true") {
      console.info("ORDER_TEST_MODE enabled. Skipping Google Sheets and email delivery.", order);
      return NextResponse.json({ success: true, order });
    }

    await appendOrderToGoogleSheet(order);
    await sendOrderEmails(order);

    return NextResponse.json({ success: true, order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Order submission failed.";
    console.error("Order submission failed:", error);

    return NextResponse.json(
      {
        success: false,
        message
      },
      { status: 500 }
    );
  }
}
