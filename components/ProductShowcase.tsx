"use client";

import { Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { formatPrice, product } from "@/data/product";
import { OrderButton } from "./OrderButton";
import { ProductGallery } from "./ProductGallery";

export function ProductShowcase() {
  const [quantity, setQuantity] = useState(1);
  const subtotal = useMemo(() => product.offerPrice * quantity, [quantity]);
  const total = subtotal + product.deliveryFee;

  return (
    <section id="order" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <ProductGallery images={product.images} name={product.name} />
        <div className="flex flex-col justify-center">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-fern">Trail-ready performance</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">{product.name}</h2>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <span className="text-4xl font-black text-ink">{formatPrice(product.offerPrice)}</span>
            <span className="pb-1 text-lg font-bold text-ink/45 line-through">{formatPrice(product.regularPrice)}</span>
            <span className="rounded-full bg-clay/10 px-3 py-1 text-sm font-black text-clay">Limited offer</span>
          </div>
          <ul className="mt-6 grid gap-3 text-sm font-semibold text-ink/78 sm:grid-cols-2">
            {product.benefits.slice(0, 6).map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <ShieldCheck className="mt-0.5 shrink-0 text-fern" size={18} />
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-lg border border-line bg-mist p-5">
            <div className="flex items-center justify-between gap-4">
              <span className="font-bold text-ink">Quantity</span>
              <div className="flex items-center rounded-md border border-line bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="grid h-11 w-11 place-items-center text-ink"
                  aria-label="Decrease quantity"
                >
                  <Minus size={18} />
                </button>
                <span className="grid h-11 w-12 place-items-center border-x border-line font-black">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((value) => value + 1)}
                  className="grid h-11 w-11 place-items-center text-ink"
                  aria-label="Increase quantity"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
            <div className="mt-5 grid gap-2 text-sm text-ink/70">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <strong className="text-ink">{formatPrice(subtotal)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <Truck size={16} />
                  Delivery fee
                </span>
                <strong className="text-ink">{formatPrice(product.deliveryFee)}</strong>
              </div>
              <div className="mt-2 flex justify-between border-t border-line pt-3 text-lg font-black text-ink">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <OrderButton quantity={quantity} label="Purchase Now" />
            <OrderButton quantity={quantity} label="Buy Now" className="bg-ink hover:bg-ink/90" />
          </div>
        </div>
      </div>
    </section>
  );
}
