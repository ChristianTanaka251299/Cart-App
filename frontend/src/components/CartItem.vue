<script setup lang="ts">
import { computed, type ComputedRef } from "vue";
import type { CartItem } from "../types/cart.types";

// Define props with types
interface Props {
  item: CartItem;
  index: number;
}

const props = defineProps<Props>();

// Define emits with types
interface Emits {
  (event: "update-quantity", index: number, quantity: number): void;
  (event: "remove", index: number): void;
}

const emit = defineEmits<Emits>();

// Computed properties with types
const itemTotal: ComputedRef<number> = computed(() => {
  return props.item.product.price * props.item.quantity;
});

const formattedPrice: ComputedRef<string> = computed(() => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(props.item.product.price);
});

const formattedTotal: ComputedRef<string> = computed(() => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(itemTotal.value);
});

// Handlers with types
const increaseQuantity = (): void => {
  emit("update-quantity", props.index, props.item.quantity + 1);
};

const decreaseQuantity = (): void => {
  emit("update-quantity", props.index, props.item.quantity - 1);
};

const handleQuantityInput = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  const newQuantity: number = parseInt(target.value) || 1;
  emit("update-quantity", props.index, newQuantity);
};

const removeItem = (): void => {
  emit("remove", props.index);
};
</script>

<template>
  <div class="cart-item">
    <!-- Product Image -->
    <div class="item-image">
      <img
        :src="item.product.image || 'https://via.placeholder.com/300'"
        :alt="item.product.name"
      />
    </div>

    <!-- Product Info -->
    <div class="item-info">
      <h3 class="item-name">{{ item.product.name }}</h3>
      <p class="item-price">{{ formattedPrice }}</p>
      <p class="item-stock">Stock: {{ item.product.stock }}</p>
    </div>

    <!-- Quantity Controls -->
    <div class="item-quantity">
      <button
        class="qty-btn"
        @click="decreaseQuantity"
        :disabled="item.quantity <= 1"
      >
        -
      </button>
      <input
        type="number"
        class="qty-input"
        :value="item.quantity"
        @input="handleQuantityInput"
        min="1"
        :max="item.product.stock"
      />
      <button
        class="qty-btn"
        @click="increaseQuantity"
        :disabled="item.quantity >= item.product.stock"
      >
        +
      </button>
    </div>

    <!-- Item Total -->
    <div class="item-total">
      <p class="total-label">Total</p>
      <p class="total-price">{{ formattedTotal }}</p>
    </div>

    <!-- Remove Button -->
    <button class="btn-remove" @click="removeItem" title="Remove item">
      🗑️
    </button>
  </div>
</template>

<style scoped lang="scss">
.cart-item {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: 1.5rem;
  align-items: center;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
    padding: 1rem;
  }
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: 4px;
  overflow: hidden;
  background-color: #f5f5f5;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
  }
}

.item-info {
  .item-name {
    margin: 0 0 0.5rem 0;
    font-size: 1.1rem;
    color: #2c3e50;
    font-weight: 600;
  }

  .item-price {
    margin: 0 0 0.25rem 0;
    font-size: 1rem;
    color: #42b983;
    font-weight: 600;
  }

  .item-stock {
    margin: 0;
    font-size: 0.875rem;
    color: #666;
  }

  @media (max-width: 768px) {
    .item-name {
      font-size: 1rem;
    }

    .item-price {
      font-size: 0.95rem;
    }
  }
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .qty-btn {
    width: 32px;
    height: 32px;
    border: 1px solid #ddd;
    background-color: white;
    border-radius: 4px;
    font-size: 1.25rem;
    cursor: pointer;
    transition: all 0.3s;

    &:hover:not(:disabled) {
      background-color: #42b983;
      color: white;
      border-color: #42b983;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .qty-input {
    width: 60px;
    height: 32px;
    text-align: center;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;

    &:focus {
      outline: none;
      border-color: #42b983;
    }

    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    justify-content: center;
  }
}

.item-total {
  text-align: right;

  .total-label {
    margin: 0 0 0.25rem 0;
    font-size: 0.875rem;
    color: #666;
  }

  .total-price {
    margin: 0;
    font-size: 1.25rem;
    color: #2c3e50;
    font-weight: 700;
  }

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    text-align: center;
  }
}

.btn-remove {
  width: 40px;
  height: 40px;
  border: none;
  background-color: #fee;
  border-radius: 4px;
  font-size: 1.25rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: #e74c3c;
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    width: 100%;
    background-color: #e74c3c;
    color: white;
    padding: 0.75rem;

    &::after {
      content: " Remove";
    }
  }
}
</style>
