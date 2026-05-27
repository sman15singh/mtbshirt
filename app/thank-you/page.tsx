"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, Home, PhoneCall } from "lucide-react";
import { SiteHeader } from "@/components/Header";
import { formatPrice, product } from "@/data/product";

function ThankYouContent() {
  const params = useSearchParams();
  const productName = params.get("product") || product.name;
  const quantity = Number(params.get("quantity") || 1);
  const total = Number(params.get("total") || product.offerPrice + product.deliveryFee);
  const orderId = params.get("orderId");

  return (
    <main>
      <SiteHeader />
      <section className="grid min-h-[calc(100vh-74px)] place-items-center px-4 py-14 sm:px-6">
        <div className="w-full max-w-2xl rounded-lg border border-line bg-white p-6 text-center shadow-soft sm:p-10">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-fern text-white">
            <CheckCircle2 size={34} />
          </div>
          <h1 className="mt-6 text-3xl font-black text-ink sm:text-4xl">Thank you for your order!</h1>
          <p className="mt-4 text-lg leading-8 text-ink/68">Our sales representative will call you soon to confirm your order.</p>

          <div className="mt-8 rounded-lg border border-line bg-mist p-5 text-left">
            <div className="grid gap-3 text-sm">
              {orderId ? <Row label="Order ID" value={orderId} /> : null}
              <Row label="Product ordered" value={productName} />
              <Row label="Quantity" value={quantity} />
              <Row label="Total price" value={formatPrice(total)} />
              <Row label="Payment method" value="Cash On Delivery" />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-bold text-ink/72">
            <PhoneCall size={18} className="text-fern" />
            Please keep your phone available for confirmation.
          </div>

          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-clay px-5 py-3 font-black text-white shadow-lg shadow-clay/20 transition hover:bg-clay/90"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
      <span className="text-ink/62">{label}</span>
      <strong className="text-right text-ink">{value}</strong>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense>
      <ThankYouContent />
    </Suspense>
  );
}
