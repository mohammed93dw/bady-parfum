import { Timestamp } from "firebase/firestore";

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  createdAt: Timestamp;
};

export type Order = {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  productId: string;
  status: "new" | "confirmed" | "delivered";
  createdAt: Timestamp;
};

export type Settings = {
  storeName: string;
  whatsappNumber: string;
  currency: string;
  bannerText: string;
};
