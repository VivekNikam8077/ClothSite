// Simple in-memory data store using localStorage for persistence
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  inStock: boolean;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  businessName: string;
  supportHours: string;
}

export const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Floral Frock — Sunshine Yellow",
    price: 849,
    description:
      "A breezy, knee-length frock in cheerful yellow with delicate floral prints. Soft cotton fabric with a smocked waist and flutter sleeves — perfect for birthdays, outings, or everyday fun. Available in sizes 1–8 years.",
    image: "/products/product1.jpg",
    category: "Frocks",
    inStock: true,
  },
  {
    id: "2",
    name: "Princess Party Dress — Blush Pink",
    price: 1199,
    description:
      "Feel like royalty in this gorgeous blush-pink party dress. Features a tulle skirt, satin bodice with bow detail, and comfortable lining. Ideal for weddings, birthday parties, and festive occasions. Sizes 2–10 years.",
    image: "/products/product2.jpg",
    category: "Party Wear",
    inStock: true,
  },
  {
    id: "3",
    name: "Casual Cotton Co-ord Set",
    price: 699,
    description:
      "Adorable matching top-and-pant set in soft breathable cotton. Fun printed pattern with elasticated waist for easy dressing. Great for school, play dates, or lazy Sundays. Sizes 1–6 years.",
    image: "/products/product3.jpg",
    category: "Co-ord Sets",
    inStock: true,
  },
  {
    id: "4",
    name: "Boho Ruffle Dress — Mint",
    price: 949,
    description:
      "Sweet boho-style dress with tiered ruffle hem and puff sleeves. Lightweight mint fabric with a soft cotton lining. Easy zip-back closure. Perfect for summer days and casual outings. Sizes 2–8 years.",
    image: "/products/product4.jpg",
    category: "Frocks",
    inStock: true,
  },
  {
    id: "5",
    name: "Festive Lehenga Set — Rose Gold",
    price: 1549,
    description:
      "Stunning three-piece lehenga set with embroidered choli, flared skirt, and matching dupatta. Rose gold sequin work with soft inner lining. Perfect for festivals, pujas, and family events. Sizes 2–10 years.",
    image: "/products/product5.jpg",
    category: "Ethnic Wear",
    inStock: true,
  },
];

export const defaultContactInfo: ContactInfo = {
  email: "Pramodvv1999@gmail.com",
  phone: "+91 80036 14476",
  address: "V.Po. Balwantpura Chelasi, Tahsil - Nawalgarh, District - Jhunjhunu, Rajasthan - 333042",
  businessName: "APD Girls Boutique",
  supportHours: "Mon–Sat, 10am – 7pm IST",
};

const PRODUCTS_KEY = "shop_products";
const CONTACT_KEY = "shop_contact";

export function getProducts(): Product[] {
  if (typeof window === "undefined") return defaultProducts;
  try {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    return stored ? JSON.parse(stored) : defaultProducts;
  } catch {
    return defaultProducts;
  }
}

export function saveProducts(products: Product[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function getContactInfo(): ContactInfo {
  if (typeof window === "undefined") return defaultContactInfo;
  try {
    const stored = localStorage.getItem(CONTACT_KEY);
    return stored ? JSON.parse(stored) : defaultContactInfo;
  } catch {
    return defaultContactInfo;
  }
}

export function saveContactInfo(info: ContactInfo): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONTACT_KEY, JSON.stringify(info));
}
