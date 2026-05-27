import Image from "next/image";
import Link from "next/link";
import { Headphones, PackageCheck, Truck } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/88 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-black text-ink">
          <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-lg bg-white">
            <Image
              src="/brand/sailendra-logo.png"
              alt="Sailendra Man Singh logo"
              width={48}
              height={48}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span>Sailendrams</span>
        </Link>
        <div className="hidden items-center gap-5 text-sm font-semibold text-ink/70 md:flex">
          <span className="flex items-center gap-2">
            <PackageCheck size={17} />
            Cash on Delivery
          </span>
          <span className="flex items-center gap-2">
            <Truck size={17} />
            Fast delivery
          </span>
          <span className="flex items-center gap-2">
            <Headphones size={17} />
            Support
          </span>
        </div>
        <Link
          href="/checkout?product=MTB%20Shirt&quantity=1&price=1799&delivery=100"
          className="rounded-md bg-clay px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-clay/90"
        >
          Order Now
        </Link>
      </div>
    </header>
  );
}
