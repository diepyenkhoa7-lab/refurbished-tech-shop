import { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  image: string | null;
}

interface CartCtx {
  items: CartItem[];
  totalItems: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  updateQty: (product_id: string, qty: number) => void;
  removeItem: (product_id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);

  function addItem(item: Omit<CartItem, 'quantity'>) {
    setItems(prev => {
      const existing = prev.find(i => i.product_id === item.product_id);
      if (existing) {
        const newQty = Math.min(existing.quantity + 1, item.stock);
        return prev.map(i => i.product_id === item.product_id ? { ...i, quantity: newQty, stock: item.stock } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function updateQty(product_id: string, qty: number) {
    setItems(prev =>
      qty < 1
        ? prev.filter(i => i.product_id !== product_id)
        : prev.map(i => i.product_id === product_id ? { ...i, quantity: Math.min(qty, i.stock) } : i)
    );
  }

  function removeItem(product_id: string) {
    setItems(prev => prev.filter(i => i.product_id !== product_id));
  }

  function clear() { setItems([]); }

  return (
    <CartContext.Provider value={{ items, totalItems, addItem, updateQty, removeItem, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}
