"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2, LockKeyhole, PackageCheck } from "lucide-react";
import { SiteHeader } from "@/components/Header";
import { formatPrice, product } from "@/data/product";

type FormState = {
  customerName: string;
  phone: string;
  email: string;
  location: string;
};

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>({
    customerName: "",
    phone: "",
    email: "",
    location: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const productName = searchParams.get("product") || product.name;
  const quantity = Math.max(1, Number(searchParams.get("quantity") || 1));
  const pricePerPiece = Number(searchParams.get("price") || product.offerPrice);
  const deliveryFee = Number(searchParams.get("delivery") || product.deliveryFee);
  const subtotal = useMemo(() => pricePerPiece * quantity, [pricePerPiece, quantity]);
  const totalPrice = subtotal + deliveryFee;

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");
    setErrors({});

    const payload = {
      ...form,
      productName,
      quantity,
      pricePerPiece,
      totalPrice,
      notes: `Delivery fee: ${formatPrice(deliveryFee)}`
    };

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrors(data.errors || {});
        setMessage(data.message || "Order submission failed. Please try again.");
        return;
      }

      const params = new URLSearchParams({
        orderId: data.order.orderId,
        product: data.order.productName,
        quantity: String(data.order.quantity),
        total: String(data.order.totalPrice)
      });

      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setMessage("Something went wrong while submitting your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <SiteHeader />
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-fern hover:text-ink">
            <ArrowLeft size={17} />
            Back to product
          </Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.72fr]">
            <form onSubmit={onSubmit} className="rounded-lg border border-line bg-white p-5 shadow-soft sm:p-8">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-fern">Cash On Delivery checkout</p>
                <h1 className="mt-3 text-3xl font-black text-ink">Complete your order</h1>
                <p className="mt-3 leading-7 text-ink/64">Enter your delivery details. Our sales representative will call you soon to confirm your order.</p>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" error={errors.customerName}>
                  <input
                    value={form.customerName}
                    onChange={(event) => updateField("customerName", event.target.value)}
                    className="focus-ring mt-2 w-full rounded-md border border-line px-4 py-3"
                    placeholder="Your full name"
                  />
                </Field>
                <Field label="Phone Number" error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    className="focus-ring mt-2 w-full rounded-md border border-line px-4 py-3"
                    placeholder="98XXXXXXXX"
                  />
                </Field>
                <Field label="Email Address" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    className="focus-ring mt-2 w-full rounded-md border border-line px-4 py-3"
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label="Exact Location" error={errors.location} className="sm:col-span-2">
                  <input
                    value={form.location}
                    onChange={(event) => updateField("location", event.target.value)}
                    className="focus-ring mt-2 w-full rounded-md border border-line px-4 py-3"
                    placeholder="Kindly share your exact location"
                  />
                </Field>
              </div>

              <div className="mt-8 rounded-lg border border-line bg-mist p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <ReadOnlyField label="Product Name" value={productName} />
                  <ReadOnlyField label="Quantity" value={quantity} />
                  <ReadOnlyField label="Price Per Piece" value={formatPrice(pricePerPiece)} />
                  <ReadOnlyField label="Total Price" value={formatPrice(totalPrice)} />
                </div>
              </div>

              {message ? <p className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{message}</p> : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-clay px-5 py-4 font-black text-white shadow-lg shadow-clay/20 transition hover:bg-clay/90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={19} />
                    Submitting Order...
                  </>
                ) : (
                  <>
                    <PackageCheck size={19} />
                    Order Now
                  </>
                )}
              </button>
            </form>

            <aside className="h-fit rounded-lg border border-line bg-white p-5 shadow-soft sm:p-6">
              <h2 className="text-xl font-black text-ink">Order summary</h2>
              <div className="mt-5 space-y-3 text-sm">
                <SummaryRow label="Product" value={productName} />
                <SummaryRow label="Quantity" value={quantity} />
                <SummaryRow label="Price per piece" value={formatPrice(pricePerPiece)} />
                <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
                <SummaryRow label="Delivery fee" value={formatPrice(deliveryFee)} />
                <div className="flex justify-between border-t border-line pt-4 text-lg font-black text-ink">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
              </div>
              <div className="mt-6 rounded-md bg-mist p-4">
                <p className="flex items-center gap-2 font-black text-ink">
                  <LockKeyhole size={18} />
                  Secure order handling
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/64">Your order is submitted through a server-side route. Private Google and email credentials are never exposed in the browser.</p>
              </div>
              <div className="mt-5 flex items-start gap-3 text-sm font-semibold text-ink/70">
                <CheckCircle2 className="mt-0.5 shrink-0 text-fern" size={18} />
                Payment method: Cash On Delivery
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block font-bold text-ink ${className}`}>
      {label}
      {children}
      {error ? <span className="mt-2 block text-sm font-semibold text-red-700">{error}</span> : null}
    </label>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string | number }) {
  return (
    <label className="block text-sm font-bold text-ink/65">
      {label}
      <input readOnly value={value} className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3 font-black text-ink" />
    </label>
  );
}

function SummaryRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex justify-between gap-4 text-ink/68">
      <span>{label}</span>
      <strong className="text-right text-ink">{value}</strong>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutContent />
    </Suspense>
  );
}
