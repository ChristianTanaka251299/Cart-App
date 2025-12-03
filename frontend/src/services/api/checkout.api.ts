// src/services/api/checkout.api.ts

import api from "./index";
import type { CheckoutItem, CheckoutResponse } from "../../types/cart.types";
import type { ApiResponse } from "../../types/api.types";

export const checkoutAPI = {
  processCheckout: async (
    items: CheckoutItem[] // array of CheckoutItem
  ): Promise<ApiResponse<CheckoutResponse>> => {
    try {
      const response = await api.post<ApiResponse<CheckoutResponse>>(
        "/checkout",
        { items }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
