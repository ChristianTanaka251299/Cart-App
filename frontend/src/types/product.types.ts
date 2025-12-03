// src/types/product.types.ts

// Product dari database (with _id, timestamps)
export interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  image?: string; // optional
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Product form data (untuk create/update)
export interface ProductFormData {
  name: string;
  price: number;
  stock: number;
  image?: File; // File object untuk upload
}

// Product input (tanpa _id, timestamps)
export interface ProductInput {
  name: string;
  price: number;
  stock: number;
  image?: string;
}

export interface ProductFormData {
  name: string;
  price: number;
  stock: number;
}

export interface ImageValidation {
  maxSize: number;
  allowedTypes: string[];
}
