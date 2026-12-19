import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { orderSteps, type Service } from "./data";

export type CartItem = { id: string; name: string; price: number; qty: number; service: "food" | "shop"; source: string };
export type Order = {
  id: string; service: Service; title: string; lines: { name: string; qty: number; price: number }[];
  total: number; address: string; payment: string; status: number; cancelled?: boolean; createdAt: number;
  meta?: Record<string, string>;
};
export type Notice = { id: string; text: string; at: number; read?: boolean };

type Store = {
  cart: CartItem[];
  addToCart: (i: Omit<CartItem, "qty">) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  orders: Order[];
  placeOrder: (o: Omit<Order, "id" | "status" | "createdAt">) => Order;
  cancelOrder: (id: string) => void;
  notices: Notice[];
  markRead: () => void;
  address: string;
  setAddress: (a: string) => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "zappo-state-v1";
const uid = (p: string) => `${p}-${Math.floor(1000 + Math.random() * 9000)}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [address, setAddress] = useState("5th Block, Koramangala, Bengaluru");
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        setCart(s.cart ?? []); setOrders(s.orders ?? []); setNotices(s.notices ?? []);
        if (s.address) setAddress(s.address);
      }
    } catch { /* ignore */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (loaded.current) localStorage.setItem(KEY, JSON.stringify({ cart, orders, notices, address }));
  }, [cart, orders, notices, address]);

  const notify = (text: string) =>
    setNotices((n) => [{ id: uid("n"), text, at: Date.now() }, ...n].slice(0, 30));

  // Simulated progress for active deliveries
  useEffect(() => {
    const t = setInterval(() => {
      setOrders((list) => {
        let changed = false;
        const next = list.map((o) => {
          const max = orderSteps[o.service].length - 1;
          if (o.cancelled || o.status >= max) return o;
          changed = true;
          const status = o.status + 1;
          notify(`${o.title}: ${orderSteps[o.service][status]}`);
          return { ...o, status };
        });
        return changed ? next : list;
      });
    }, 12000);
    return () => clearInterval(t);
  }, []);

  const store: Store = {
    cart,
    addToCart: (i) =>
      setCart((c) => {
        const ex = c.find((x) => x.id === i.id);
        return ex ? c.map((x) => (x.id === i.id ? { ...x, qty: x.qty + 1 } : x)) : [...c, { ...i, qty: 1 }];
      }),
    setQty: (id, qty) => setCart((c) => (qty <= 0 ? c.filter((x) => x.id !== id) : c.map((x) => (x.id === id ? { ...x, qty } : x)))),
    clearCart: () => setCart([]),
    orders,
    placeOrder: (o) => {
      const order: Order = { ...o, id: uid("DS"), status: 0, createdAt: Date.now() };
      setOrders((l) => [order, ...l]);
      notify(`Payment successful · ${o.title} (${order.id})`);
      return order;
    },
    cancelOrder: (id) => {
      setOrders((l) => l.map((o) => (o.id === id ? { ...o, cancelled: true } : o)));
      notify(`Cancelled ${id}`);
    },
    notices,
    markRead: () => setNotices((n) => n.map((x) => ({ ...x, read: true }))),
    address,
    setAddress,
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
}
