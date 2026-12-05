const BASE = '';

export interface Product {
  id: string;
  name: string;
  category: string;
  grade: string;
  battery: number | null;
  price: number;
  stock: number;
  description: string | null;
  image: string | null;
}

export interface OrderLine {
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_address: string;
  subtotal: number;
  shipping_fee: number;
  total: number;
  status: string;
  created_at: string;
  lines: OrderLine[];
}

export interface CreateOrderRequest {
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_address: string;
  lines: { product_id: string; quantity: number }[];
}

export interface CreateOrderResponse {
  order_id: string;
  subtotal: number;
  shipping_fee: number;
  total: number;
}

export interface ProductIn {
  name: string;
  category: string;
  grade: string;
  battery: number | null;
  price: number;
  stock: number;
  description: string | null;
  image: string | null;
}

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const r = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({ detail: r.statusText }));
    throw new Error(err.detail ?? 'Request failed');
  }
  return r.json();
}

export const api = {
  getProducts: () => req<Product[]>('/products'),
  getProduct: (id: string) => req<Product>(`/products/${id}`),
  createProduct: (body: ProductIn) =>
    req<Product>('/products', { method: 'POST', body: JSON.stringify(body) }),
  updateProduct: (id: string, body: ProductIn) =>
    req<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  getOrders: () => req<Order[]>('/orders'),
  createOrder: (body: CreateOrderRequest) =>
    req<CreateOrderResponse>('/orders', { method: 'POST', body: JSON.stringify(body) }),
};
