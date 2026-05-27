"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

type OrderButtonProps = {
  quantity?: number;
  label?: string;
  className?: string;
};

export function OrderButton({ quantity = 1, label = "Order Now", className = "" }: OrderButtonProps) {
  const price = 1799;
  const delivery = 100;
  const href = `/checkout?product=${encodeURIComponent("MTB Shirt")}&quantity=${quantity}&price=${price}&delivery=${delivery}`;

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-clay px-5 py-3 text-sm font-black text-white shadow-lg shadow-clay/20 transition hover:-translate-y-0.5 hover:bg-clay/90 ${className}`}
    >
      <ShoppingBag size={18} />
      {label}
    </Link>
  );
}
