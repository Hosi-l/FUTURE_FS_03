import { useCallback, useEffect, useState } from "react";
import { products as seedProducts, type Product } from "./products";

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Ready"
  | "Completed"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready",
  "Completed",
  "Cancelled",
];

export type Order = {
  id: string;
  reference: string;
  fullName: string;
  phone: string;
  occasion: string;
  cakeType: string;
  cakeSize: string;
  budget: string;
  pickupDate: string;
  cakeMessage: string;
  notes: string;
  status: OrderStatus;
  createdAt: string;
};

const ORDERS_KEY = "gb-orders";
const PRODUCTS_KEY = "gb-products";

const seedOrders: Order[] = [
  {
    id: "o1",
    reference: "GB-100241",
    fullName: "Selam Abebe",
    phone: "+251 911 223 344",
    occasion: "Birthday",
    cakeType: "Chocolate",
    cakeSize: "Medium (1 kg)",
    budget: "800 - 1,200 ETB",
    pickupDate: "2026-08-10",
    cakeMessage: "Happy Birthday Nati!",
    notes: "Please add gold candles.",
    status: "Pending",
    createdAt: "2026-08-04T09:12:00.000Z",
  },
  {
    id: "o2",
    reference: "GB-100238",
    fullName: "Dawit Tesfaye",
    phone: "+251 922 887 100",
    occasion: "Graduation",
    cakeType: "Vanilla",
    cakeSize: "Large (2 kg)",
    budget: "1,200 - 2,000 ETB",
    pickupDate: "2026-08-08",
    cakeMessage: "Congratulations Hana",
    notes: "Two tiers if possible.",
    status: "Preparing",
    createdAt: "2026-08-02T14:40:00.000Z",
  },
  {
    id: "o3",
    reference: "GB-100230",
    fullName: "Marta Girma",
    phone: "+251 913 556 902",
    occasion: "Anniversary",
    cakeType: "Red Velvet",
    cakeSize: "Small (0.5 kg)",
    budget: "600 - 800 ETB",
    pickupDate: "2026-07-30",
    cakeMessage: "10 Years Together",
    notes: "",
    status: "Completed",
    createdAt: "2026-07-27T11:05:00.000Z",
  },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("gb-store-change"));
}

export function createOrder(input: Omit<Order, "id" | "reference" | "status" | "createdAt">) {
  const orders = read<Order[]>(ORDERS_KEY, seedOrders);
  const reference = `GB-${Math.floor(100000 + Math.random() * 899999)}`;
  const order: Order = {
    ...input,
    id: crypto.randomUUID(),
    reference,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  write(ORDERS_KEY, [order, ...orders]);
  return order;
}

function useStore<T>(key: string, seed: T) {
  const [value, setValue] = useState<T>(seed);

  useEffect(() => {
    const sync = () => setValue(read<T>(key, seed));
    sync();
    window.addEventListener("gb-store-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("gb-store-change", sync);
      window.removeEventListener("storage", sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback((next: T) => write(key, next), [key]);
  return [value, update] as const;
}

export function useOrders() {
  const [orders, setOrders] = useStore<Order[]>(ORDERS_KEY, seedOrders);

  return {
    orders,
    updateStatus: (id: string, status: OrderStatus) =>
      setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o))),
    remove: (id: string) => setOrders(orders.filter((o) => o.id !== id)),
  };
}

export type AdminProduct = Product;

export function useAdminProducts() {
  const [items, setItems] = useStore<AdminProduct[]>(PRODUCTS_KEY, seedProducts);

  return {
    items,
    add: (p: AdminProduct) => setItems([p, ...items]),
    update: (p: AdminProduct) => setItems(items.map((i) => (i.id === p.id ? p : i))),
    remove: (id: string) => setItems(items.filter((i) => i.id !== id)),
  };
}
