import api from "./index";
import type { Product } from "../../types/product.types";
import type { ApiResponse } from "../../types/api.types";

export const productAPI = {
  getAllProducts: async (): Promise<ApiResponse<Product[]>> => {
    try {
      // Type the response
      const response = await api.get<ApiResponse<Product[]>>("/products");
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get single product by ID
  getProductById: async (id: string): Promise<ApiResponse<Product>> => {
    try {
      const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create product with FormData
  createProduct: async (
    productData: FormData
  ): Promise<ApiResponse<Product>> => {
    try {
      const response = await api.post<ApiResponse<Product>>(
        "/products",
        productData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
