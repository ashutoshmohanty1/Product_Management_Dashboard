
import axios from 'axios';
import type { Product } from '../types/product';

// FastAPI base URL
const API = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// GET - Fetch all products
export const getProducts = async (): Promise<Product[]> => {
  const response = await API.get<Product[]>('/products');
  return response.data;
};

// GET - Fetch product by ID
export const getProductById = async (id: number): Promise<Product> => {
  const response = await API.get<Product>(`/product/${id}`);
  return response.data;
};

// POST - Add product
export const addProduct = async (product: Product): Promise<Product> => {
  const response = await API.post<Product>('/products', product);
  return response.data;
};

// PUT - Update product
export const updateProduct = async (
  id: number,
  product: Product
): Promise<Product> => {
  const response = await API.put<Product>(`/products/${id}`, product);
  return response.data;
};

// DELETE - Delete product
export const deleteProduct = async (id: number): Promise<void> => {
  await API.delete(`/products/${id}`);
};
