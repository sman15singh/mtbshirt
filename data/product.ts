export const product = {
  name: "MTB Shirt",
  brandName: "Sailendrams",
  headline: "MTB Performance Riding Shirt",
  subheadline: "Built for mountain bikers who want breathable comfort, trail-ready durability, and unrestricted movement.",
  description:
    "Conquer every trail with confidence in our MTB Performance Riding Shirt, designed specifically for mountain bikers who demand comfort, durability, and freedom of movement. Lightweight, breathable, moisture-wicking fabric helps keep you cool and dry during intense climbs and fast descents.",
  regularPrice: 2499,
  offerPrice: 1799,
  deliveryFee: 100,
  currency: "Rs.",
  images: [
    "/products/mtb-shirt-purple.png",
    "/products/mtb-shirt-black.png",
    "/products/mtb-shirt-blue.png"
  ],
  reels: [
    "https://www.youtube.com/watch?v=zkmssTZ7GrA"
  ],
  benefits: [
    "Lightweight and breathable performance fabric",
    "Moisture-wicking technology keeps you dry and comfortable",
    "Quick-drying material for long rides and changing weather",
    "Relaxed MTB-specific fit for unrestricted movement",
    "Durable construction for trail and off-road riding",
    "Soft, comfortable fabric suitable for all-day wear",
    "Compatible with body armor and protective gear",
    "Stylish design for both riding and casual use"
  ],
  testimonials: [
    {
      quote: "Lightweight, breathable, and perfect for long trail rides. Worth every rupee!",
      name: "Ramesh S."
    },
    {
      quote: "The quick-dry fabric keeps me comfortable even on the toughest climbs.",
      name: "Sujan T."
    },
    {
      quote: "Great fit, premium quality, and looks amazing on the trail.",
      name: "Bikash G."
    },
    {
      quote: "After months of use, it still looks and feels brand new.",
      name: "Prakash K."
    },
    {
      quote: "Best MTB shirt I've purchased in Nepal.",
      name: "Aarav R."
    }
  ],
  faqs: [
    {
      question: "Is it sweat-resistant?",
      answer: "Yes, it features moisture-wicking quick-dry fabric."
    },
    {
      question: "Can I use it for long rides?",
      answer: "Absolutely. It's designed for all-day riding comfort."
    },
    {
      question: "Does the print fade?",
      answer: "No, the sublimation print remains vibrant after multiple washes."
    },
    {
      question: "Do you deliver outside Kathmandu Valley?",
      answer: "Yes, delivery is available across Nepal."
    },
    {
      question: "Can I exchange the size?",
      answer: "Yes, exchanges are available according to our exchange policy."
    }
  ]
};

export function formatPrice(value: number) {
  return `Rs. ${value.toLocaleString("en-IN")}`;
}
