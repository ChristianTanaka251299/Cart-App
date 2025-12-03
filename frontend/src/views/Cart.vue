<!-- src/views/Cart.vue -->
<script setup lang="ts">
import { ref, computed, onMounted, type Ref, type ComputedRef } from "vue";
import { useRouter } from "vue-router";
import CartItem from "../components/CartItem.vue";
import { checkoutAPI } from "../services/api/checkout.api";
import { useAlert } from "../composables/useAlert";
import type { CartItem as CartItemType } from "../types/cart.types";
import type { CheckoutItem } from "../types/cart.types";

const router = useRouter();

// Use alert composable
const { showToast, showSuccess, showError, showWarning, showDeleteConfirm } =
  useAlert();

// State with types
const cart: Ref<CartItemType[]> = ref([]);
const loading: Ref<boolean> = ref(false);

// Load cart from localStorage
const loadCart = (): void => {
  const savedCart: string | null = localStorage.getItem("cart");
  cart.value = savedCart ? JSON.parse(savedCart) : [];
};

// Save cart to localStorage
const saveCart = (): void => {
  localStorage.setItem("cart", JSON.stringify(cart.value));
  window.dispatchEvent(new Event("cart-updated"));
};

// Update item quantity
const updateQuantity = (itemIndex: number, newQuantity: number): void => {
  if (newQuantity <= 0) {
    removeItem(itemIndex);
    return;
  }

  const item = cart.value[itemIndex];
  const product = item.product;

  if (newQuantity > product.stock) {
    showWarning(
      "Insufficient Stock",
      `Sorry, only ${product.stock} items available in stock`
    );
    return;
  }

  cart.value[itemIndex].quantity = newQuantity;
  saveCart();
};

// Remove item from cart
const removeItem = async (itemIndex: number): Promise<void> => {
  const item = cart.value[itemIndex];

  const confirmed = await showDeleteConfirm(
    "Remove Item?",
    `Remove ${item.product.name} from cart?`,
    "Yes, remove it"
  );

  if (confirmed) {
    cart.value.splice(itemIndex, 1);
    saveCart();
    showToast("Item removed from cart", "success");
  }
};

// Clear entire cart
const clearCart = async (): Promise<void> => {
  const confirmed = await showDeleteConfirm(
    "Clear Cart?",
    "Are you sure you want to clear your entire cart?",
    "Yes, clear it"
  );

  if (confirmed) {
    cart.value = [];
    saveCart();
    showToast("Cart cleared", "success");
  }
};

// Computed properties with types
const cartTotal: ComputedRef<number> = computed(() => {
  return cart.value.reduce((total: number, item: CartItemType) => {
    return total + item.product.price * item.quantity;
  }, 0);
});

const totalItems: ComputedRef<number> = computed(() => {
  return cart.value.reduce((total: number, item: CartItemType) => {
    return total + item.quantity;
  }, 0);
});

const formattedTotal: ComputedRef<string> = computed(() => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(cartTotal.value);
});

const isEmpty: ComputedRef<boolean> = computed(() => {
  return cart.value.length === 0;
});

// Checkout handler with stock update
const handleCheckout = async (): Promise<void> => {
  if (isEmpty.value) {
    return;
  }

  loading.value = true;

  try {
    // Prepare items for checkout
    const items: CheckoutItem[] = cart.value.map((item: CartItemType) => ({
      productId: item.product._id,
      quantity: item.quantity,
    }));

    // Call checkout API
    const result = await checkoutAPI.processCheckout(items);

    // Success
    await showSuccess(
      "Checkout Successful!",
      `Total: ${formattedTotal.value}\n\nStock has been updated.`,
      "Go to Catalog"
    );

    // Clear cart
    cart.value = [];
    saveCart();

    // Redirect to catalog
    router.push("/");
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || "Checkout failed. Please try again.";

    showError("Checkout Failed", errorMessage);
    console.error("Checkout error:", error);
  } finally {
    loading.value = false;
  }
};

// Load cart on mount
onMounted(() => {
  loadCart();
});
</script>

<template>
  <div class="cart-container">
    <div class="cart-header">
      <h1>Shopping Cart</h1>
      <p v-if="!isEmpty" class="item-count">{{ totalItems }} item(s)</p>
    </div>

    <!-- Empty Cart State -->
    <div v-if="isEmpty" class="empty-cart">
      <div class="empty-icon">🛒</div>
      <h2>Your cart is empty</h2>
      <p>Add some products to get started!</p>
      <router-link to="/" class="btn-shop">Browse Products</router-link>
    </div>

    <!-- Cart Content -->
    <div v-else class="cart-content">
      <!-- Cart Items -->
      <div class="cart-items">
        <CartItem
          v-for="(item, index) in cart"
          :key="item.product._id"
          :item="item"
          :index="index"
          @update-quantity="updateQuantity"
          @remove="removeItem"
        />
      </div>

      <!-- Cart Summary -->
      <div class="cart-summary">
        <h2>Order Summary</h2>

        <div class="summary-row">
          <span>Subtotal ({{ totalItems }} items)</span>
          <span>{{ formattedTotal }}</span>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <span class="free">FREE</span>
        </div>

        <div class="summary-divider"></div>

        <div class="summary-row total">
          <span>Total</span>
          <span>{{ formattedTotal }}</span>
        </div>

        <button
          class="btn-checkout"
          @click="handleCheckout"
          :disabled="loading"
        >
          {{ loading ? "Processing..." : "Proceed to Checkout" }}
        </button>

        <button class="btn-clear" @click="clearCart" :disabled="loading">
          Clear Cart
        </button>

        <router-link to="/" class="btn-continue">Continue Shopping</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.cart-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.cart-header {
  margin-bottom: 2rem;

  h1 {
    margin: 0 0 0.5rem 0;
    color: #2c3e50;
    font-size: 2rem;
  }

  .item-count {
    margin: 0;
    color: #666;
    font-size: 1rem;
  }
}

.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  .empty-icon {
    font-size: 5rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }

  h2 {
    margin: 0 0 0.5rem 0;
    color: #2c3e50;
    font-size: 1.75rem;
  }

  p {
    margin: 0 0 2rem 0;
    color: #666;
    font-size: 1.1rem;
  }

  .btn-shop {
    display: inline-block;
    padding: 0.75rem 2rem;
    background-color: #42b983;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 600;
    transition: all 0.3s;

    &:hover {
      background-color: #359268;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
    }
  }
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-summary {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
  position: sticky;
  top: 100px;

  h2 {
    margin: 0 0 1.5rem 0;
    color: #2c3e50;
    font-size: 1.5rem;
  }

  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    font-size: 1rem;

    &.total {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2c3e50;
      margin-top: 1rem;
    }

    .free {
      color: #42b983;
      font-weight: 600;
    }
  }

  .summary-divider {
    height: 1px;
    background-color: #e0e0e0;
    margin: 1rem 0;
  }

  .btn-checkout {
    width: 100%;
    padding: 1rem;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    margin-top: 1.5rem;

    &:hover:not(:disabled) {
      background-color: #359268;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }
  }

  .btn-clear {
    width: 100%;
    padding: 0.75rem;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    margin-top: 0.75rem;

    &:hover:not(:disabled) {
      background-color: #c0392b;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .btn-continue {
    display: block;
    width: 100%;
    padding: 0.75rem;
    background-color: #f5f5f5;
    color: #666;
    text-align: center;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 600;
    transition: all 0.3s;
    margin-top: 0.75rem;

    &:hover {
      background-color: #e0e0e0;
    }
  }
}

@media (max-width: 768px) {
  .cart-container {
    padding: 1rem;
  }

  .cart-header {
    h1 {
      font-size: 1.5rem;
    }
  }

  .cart-summary {
    position: static;
  }
}
</style>
