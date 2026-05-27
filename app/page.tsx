import Image from "next/image";
import { Bike, CheckCircle2, Headphones, PackageCheck, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { SiteHeader } from "@/components/Header";
import { OrderButton } from "@/components/OrderButton";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ReelsSection } from "@/components/ReelsSection";
import { formatPrice, product } from "@/data/product";

const trustItems = [
  { icon: PackageCheck, title: "Cash on Delivery", text: "Pay only when your MTB Shirt arrives." },
  { icon: Truck, title: "Fast Delivery", text: "Reliable delivery across Nepal." },
  { icon: Headphones, title: "Customer Support", text: "Our team calls to confirm every order." },
  { icon: ShieldCheck, title: "Easy Order Process", text: "Choose quantity, submit details, and relax." }
];

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-black text-fern shadow-sm">
              <Bike size={17} />
              MTB Performance Riding Shirt
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
              Ride cooler, move easier, and stay trail-ready all day.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/72">{product.subheadline}</p>
            <p className="mt-4 max-w-2xl leading-7 text-ink/68">{product.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <OrderButton label="Purchase Now" />
              <OrderButton label="Order Now" className="bg-ink hover:bg-ink/90" />
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-black text-ink">{formatPrice(product.offerPrice)}</p>
                <p className="text-sm font-semibold text-ink/55">Offer price</p>
              </div>
              <div>
                <p className="text-2xl font-black text-ink">{formatPrice(product.deliveryFee)}</p>
                <p className="text-sm font-semibold text-ink/55">Delivery fee</p>
              </div>
              <div>
                <p className="text-2xl font-black text-ink">COD</p>
                <p className="text-sm font-semibold text-ink/55">Payment method</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-fern/10 blur-3xl" />
            <div className="relative rounded-lg border border-line bg-white p-6 shadow-soft">
              <Image
                src={product.images[0]}
                alt="Purple MTB performance riding shirt"
                width={720}
                height={720}
                className="h-auto w-full object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white/80 py-8">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-mist text-fern">
                <item.icon size={20} />
              </span>
              <div>
                <h3 className="font-black text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink/62">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProductShowcase />
      <ReelsSection reels={product.reels} />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-fern">Why riders buy it</p>
              <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Comfort, durability, and clean MTB style.</h2>
            </div>
            <OrderButton label="Buy Now" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.benefits.map((benefit) => (
              <div key={benefit} className="rounded-lg border border-line bg-white p-5 shadow-sm">
                <Sparkles className="text-clay" size={22} />
                <p className="mt-4 font-bold leading-7 text-ink">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-fern">Customer proof</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Trusted by riders in Nepal.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {product.testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-lg border border-line bg-mist p-6">
                <div className="flex gap-1 text-clay" aria-label="5 stars">
                  {"★★★★★"}
                </div>
                <p className="mt-4 leading-7 text-ink/76">"{testimonial.quote}"</p>
                <p className="mt-5 font-black text-ink">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-fern">FAQ</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Questions before ordering</h2>
          </div>
          <div className="mt-10 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white shadow-sm">
            {product.faqs.map((faq, index) => (
              <details key={faq.question} className="group p-5" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-ink">
                  {faq.question}
                  <CheckCircle2 className="shrink-0 text-fern transition group-open:rotate-180" size={20} />
                </summary>
                <p className="mt-3 leading-7 text-ink/68">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-white/60">Cash on Delivery</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Ready for your next trail ride?</h2>
            <p className="mt-4 leading-7 text-white/70">
              Place your order now. Our sales representative will call you soon to confirm the details.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <OrderButton label="Purchase Now" />
            <OrderButton label="Order Now" className="bg-white text-ink hover:bg-white/92" />
          </div>
        </div>
      </section>
    </main>
  );
}
