// API configuration and functions

const API_BASE_URL = 'http://localhost:3001/api';

// Type definitions
export interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  address?: string;
  created_at?: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  category: string;
}

export interface CartItem {
  cart_id: number;
  product_id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  quantity: number;
  subtotal: number;
}

export interface CartResponse {
  items: CartItem[];
  total: number;
}

// Get auth headers
export const getAuthHeaders = (): HeadersInit => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API request function
export const apiRequest = async <T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
};

// Auth API
export const authApi = {
  signup: (data: { name: string; email: string; password: string }) =>
    apiRequest<{ message: string; userId: number }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    apiRequest<{ message: string; token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getProfile: () => apiRequest<{ user: User }>('/users/me'),

  updateProfile: (data: { name?: string; phone?: string; address?: string }) =>
    apiRequest<{ message: string; user: User }>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// Product API
export const productApi = {
  getAll: () => apiRequest<{ products: Product[] }>('/products'),
  getById: (id: number) => apiRequest<{ product: Product }>(`/products/${id}`),
  getByCategory: (category: string) =>
    apiRequest<{ products: Product[] }>(`/products/category/${category}`),
};

// Cart API
export const cartApi = {
  getCart: () => apiRequest<CartResponse>('/cart'),

  addItem: (productId: number, quantity: number) =>
    apiRequest<{ message: string }>('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    }),

  updateItem: (productId: number, quantity: number) =>
    apiRequest<{ message: string }>('/cart', {
      method: 'PUT',
      body: JSON.stringify({ productId, quantity }),
    }),

  removeItem: (productId: number) =>
    apiRequest<{ message: string }>(`/cart/${productId}`, {
      method: 'DELETE',
    }),

  clearCart: () =>
    apiRequest<{ message: string }>('/cart', {
      method: 'DELETE',
    }),
};
